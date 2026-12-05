CREATE TABLE public.promotions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL,
 kind text NOT NULL CHECK(kind IN ('buy_get','bundle','percent','fixed')),
 game_ids uuid[] NOT NULL DEFAULT '{}', bundle_quantities jsonb NOT NULL DEFAULT '{}',
 buy_quantity integer NOT NULL DEFAULT 2 CHECK(buy_quantity BETWEEN 1 AND 20),
 free_quantity integer NOT NULL DEFAULT 1 CHECK(free_quantity BETWEEN 1 AND 20),
 value integer NOT NULL DEFAULT 0 CHECK(value >= 0),
 min_order integer NOT NULL DEFAULT 0 CHECK(min_order >= 0),
 active boolean NOT NULL DEFAULT true, starts_at timestamptz, ends_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(),
 CHECK(ends_at IS NULL OR starts_at IS NULL OR ends_at > starts_at),
 CHECK(kind <> 'percent' OR value BETWEEN 1 AND 100)
);
GRANT SELECT ON public.promotions TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.promotions TO authenticated;
GRANT ALL ON public.promotions TO service_role;
ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public active promotions" ON public.promotions FOR SELECT TO anon,authenticated USING (active AND (starts_at IS NULL OR starts_at <= now()) AND (ends_at IS NULL OR ends_at > now()));
CREATE POLICY "superadmin manages promotions" ON public.promotions FOR ALL TO authenticated USING(public.has_role(auth.uid(),'super_admin')) WITH CHECK(public.has_role(auth.uid(),'super_admin'));
ALTER TABLE public.orders ADD COLUMN promotion_name text;

CREATE OR REPLACE FUNCTION public.validate_promotion() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
DECLARE k text; v jsonb;
BEGIN
 IF NEW.kind='bundle' THEN
  IF jsonb_typeof(NEW.bundle_quantities)<>'object' OR NEW.bundle_quantities='{}'::jsonb THEN RAISE EXCEPTION 'EMPTY_BUNDLE'; END IF;
  FOR k,v IN SELECT * FROM jsonb_each(NEW.bundle_quantities) LOOP
   IF jsonb_typeof(v)<>'number' OR v::text !~ '^[0-9]+$' OR (v::text)::int NOT BETWEEN 1 AND 20 THEN RAISE EXCEPTION 'INVALID_BUNDLE_QUANTITY'; END IF;
   IF NOT EXISTS(SELECT 1 FROM public.games WHERE id=k::uuid) THEN RAISE EXCEPTION 'INVALID_BUNDLE_GAME'; END IF;
  END LOOP;
 END IF;
 IF EXISTS(SELECT 1 FROM unnest(NEW.game_ids) id WHERE NOT EXISTS(SELECT 1 FROM public.games g WHERE g.id=id)) THEN RAISE EXCEPTION 'INVALID_PROMOTION_GAME'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER validate_promotion BEFORE INSERT OR UPDATE ON public.promotions FOR EACH ROW EXECUTE FUNCTION public.validate_promotion();

CREATE OR REPLACE FUNCTION public.quote_order(_items jsonb, _delivery_method_id uuid DEFAULT NULL, _coupon_code text DEFAULT '') RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE p public.promotions; dm public.delivery_methods; lines jsonb; subtotal integer; best integer:=0; candidate integer; label text; eligible integer; free_count integer; repeats integer; required_total integer; k text; v jsonb; have integer; cp jsonb; delivery integer:=0; coupon_applied text;
BEGIN
 IF jsonb_typeof(_items) IS DISTINCT FROM 'array' OR jsonb_array_length(_items) NOT BETWEEN 1 AND 30 THEN RAISE EXCEPTION 'EMPTY_CART'; END IF;
 IF EXISTS(SELECT 1 FROM jsonb_array_elements(_items) i WHERE (i->>'quantity') IS NULL OR (i->>'quantity') !~ '^[0-9]+$' OR (i->>'quantity')::int NOT BETWEEN 1 AND 20) THEN RAISE EXCEPTION 'INVALID_QUANTITY'; END IF;
 SELECT jsonb_agg(jsonb_build_object('game_id',g.id,'quantity',i.qty,'price',coalesce(g.sale_price,g.price),'title',g.title)), sum(i.qty*coalesce(g.sale_price,g.price)) INTO lines,subtotal
 FROM (SELECT (i->>'game_id')::uuid id,sum((i->>'quantity')::int)::int qty FROM jsonb_array_elements(_items) i GROUP BY 1) i JOIN public.games g ON g.id=i.id AND g.status='published';
 IF lines IS NULL OR jsonb_array_length(lines)<>(SELECT count(DISTINCT i->>'game_id') FROM jsonb_array_elements(_items) i) THEN RAISE EXCEPTION 'GAME_UNAVAILABLE'; END IF;
 IF EXISTS(SELECT 1 FROM jsonb_array_elements(lines) i WHERE (i->>'quantity')::int > 20) THEN RAISE EXCEPTION 'INVALID_QUANTITY'; END IF;
 FOR p IN SELECT * FROM public.promotions WHERE active AND (starts_at IS NULL OR starts_at<=now()) AND (ends_at IS NULL OR ends_at>now()) ORDER BY created_at,id LOOP
  candidate:=0;
  IF subtotal<p.min_order THEN CONTINUE; END IF;
  IF p.kind='bundle' THEN
   repeats:=20;required_total:=0;
   FOR k,v IN SELECT * FROM jsonb_each(p.bundle_quantities) LOOP
    SELECT coalesce(sum((i->>'quantity')::int),0),coalesce(sum((i->>'price')::int),0) INTO have,eligible FROM jsonb_array_elements(lines) i WHERE i->>'game_id'=k;
    repeats:=least(repeats,have/(v::text)::int);required_total:=required_total+eligible*(v::text)::int;
   END LOOP;
   candidate:=greatest(required_total-p.value,0)*repeats;
  ELSE
   SELECT coalesce(sum((i->>'quantity')::int*(i->>'price')::int),0) INTO eligible FROM jsonb_array_elements(lines) i WHERE cardinality(p.game_ids)=0 OR (i->>'game_id')::uuid=ANY(p.game_ids);
   IF p.kind='percent' THEN candidate:=eligible*p.value/100;
   ELSIF p.kind='fixed' THEN candidate:=least(eligible,p.value);
   ELSE
    SELECT coalesce(sum((i->>'quantity')::int),0)/(p.buy_quantity+p.free_quantity)*p.free_quantity INTO free_count FROM jsonb_array_elements(lines) i WHERE cardinality(p.game_ids)=0 OR (i->>'game_id')::uuid=ANY(p.game_ids);
    SELECT coalesce(sum(price),0) INTO candidate FROM (SELECT (i->>'price')::int price FROM jsonb_array_elements(lines) i CROSS JOIN LATERAL generate_series(1,(i->>'quantity')::int) n WHERE cardinality(p.game_ids)=0 OR (i->>'game_id')::uuid=ANY(p.game_ids) ORDER BY price LIMIT free_count) cheapest;
   END IF;
  END IF;
  IF candidate>best THEN best:=candidate;label:=p.name; END IF;
 END LOOP;
 IF coalesce(trim(_coupon_code),'')<>'' THEN
  cp:=public.check_coupon(_coupon_code,subtotal);
  IF NOT coalesce((cp->>'valid')::boolean,false) THEN RAISE EXCEPTION 'INVALID_COUPON'; END IF;
  IF (cp->>'discount')::int>best THEN best:=(cp->>'discount')::int;label:=upper(trim(_coupon_code));coupon_applied:=label; END IF;
 END IF;
 best:=least(best,subtotal);
 IF _delivery_method_id IS NOT NULL THEN
  SELECT * INTO dm FROM public.delivery_methods WHERE id=_delivery_method_id AND active;
  IF NOT FOUND THEN RAISE EXCEPTION 'INVALID_DELIVERY'; END IF;
  delivery:=CASE WHEN dm.free_above IS NOT NULL AND subtotal-best>=dm.free_above THEN 0 ELSE dm.price END;
 END IF;
 RETURN jsonb_build_object('lines',lines,'subtotal',subtotal,'discount',best,'promotion_name',label,'coupon_code',coupon_applied,'delivery_cost',delivery,'total',subtotal-best+delivery);
END $$;
REVOKE ALL ON FUNCTION public.quote_order(jsonb,uuid,text) FROM public;
GRANT EXECUTE ON FUNCTION public.quote_order(jsonb,uuid,text) TO anon,authenticated,service_role;

DO $migration$
DECLARE def text;
BEGIN
 SELECT pg_get_functiondef('public.place_order(jsonb,jsonb,uuid,text,text)'::regprocedure) INTO def;
 def:=replace(def,'_num text;','_num text; _quote jsonb;');
 def:=replace(def,'  _num :=', E'  PERFORM 1 FROM public.promotions WHERE active FOR SHARE;\n  IF coalesce(trim(_coupon_code),\'\') <> \'\' THEN\n    PERFORM 1 FROM public.coupons WHERE upper(code)=upper(trim(_coupon_code)) FOR UPDATE;\n  END IF;\n  _quote := public.quote_order(_items, _delivery_method_id, _coupon_code);\n  _items := _quote->\'lines\';\n  _num :=');
 def:=regexp_replace(def, E'  if coalesce\\(trim\\(_coupon_code\\),\'\'\\) <> \'\' then.*?  end if;\\n\\n  _delivery :=', E'  _discount := (_quote->>\'discount\')::int;\n  IF _quote->>\'coupon_code\' IS NOT NULL THEN\n    update public.coupons set used_count=used_count+1 where upper(code)=_quote->>\'coupon_code\';\n  END IF;\n\n  _delivery :=','s');
 def:=replace(def,'coupon_code = case when _discount > 0 then upper(trim(_coupon_code)) end','coupon_code = _quote->>''coupon_code'', promotion_name = _quote->>''promotion_name''');
 EXECUTE def;
END $migration$;

CREATE OR REPLACE FUNCTION public.delete_game(_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NOT public.has_role(auth.uid(),'super_admin') THEN RAISE EXCEPTION 'FORBIDDEN'; END IF;
 PERFORM 1 FROM public.games WHERE id=_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'GAME_NOT_FOUND'; END IF;
 IF EXISTS(SELECT 1 FROM public.promotions WHERE _id=ANY(game_ids) OR bundle_quantities ? _id::text) THEN RAISE EXCEPTION 'GAME_IN_PROMOTION'; END IF;
 UPDATE public.order_items SET game_id=NULL WHERE game_id=_id;
 DELETE FROM public.favorites WHERE game_id=_id;
 DELETE FROM public.reviews WHERE game_id=_id;
 DELETE FROM public.game_images WHERE game_id=_id;
 DELETE FROM public.games WHERE id=_id;
END $$;
REVOKE ALL ON FUNCTION public.delete_game(uuid) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.delete_game(uuid) TO authenticated,service_role;
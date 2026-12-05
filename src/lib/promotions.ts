import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { CartItem } from './cart';
import type { Database } from '@/integrations/supabase/types';
export type Promotion=Database['public']['Tables']['promotions']['Row'];
export type OrderQuote={subtotal:number;discount:number;delivery_cost:number;total:number;promotion_name:string|null;coupon_code:string|null;lines:{game_id:string;title:string;price:number;quantity:number}[]};
export function bundleQuantities(value:Promotion['bundle_quantities']):Record<string,number>{
 if(!value||Array.isArray(value)||typeof value!=='object')return {};
 return Object.fromEntries(Object.entries(value).filter((entry):entry is [string,number]=>typeof entry[1]==='number'&&entry[1]>0));
}
export function useOrderQuote(items:CartItem[],methodId?:string,coupon=''){
 return useQuery({queryKey:['order-quote',items.map(i=>({game_id:i.gameId,quantity:i.quantity})),methodId??'',coupon],enabled:items.length>0,queryFn:async()=>{
  const {data,error}=await supabase.rpc('quote_order',{_items:items.map(i=>({game_id:i.gameId,quantity:i.quantity})),...methodId?{_delivery_method_id:methodId}:{},_coupon_code:coupon});
  if(error)throw error;return data as unknown as OrderQuote;
 }});
}

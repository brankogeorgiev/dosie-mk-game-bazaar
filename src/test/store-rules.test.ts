import { describe, expect, it } from 'vitest';
import { unitPrice, deliveryCost, ORDER_STATUS_LABELS } from '@/lib/format';
describe('Store pricing',()=>{
 it('charges a discounted price instead of the regular price',()=>expect(unitPrice({price:1890,sale_price:1590})).toBe(1590));
 it('uses regular price without a sale',()=>expect(unitPrice({price:2190,sale_price:null})).toBe(2190));
 it('makes delivery free at the configured threshold',()=>{const m={price:150,free_above:3000};expect(deliveryCost(m,3000)).toBe(0);expect(deliveryCost(m,2999)).toBe(150);});
 it('keeps cancelled and returned statuses separate from delivered',()=>{expect(Object.keys(ORDER_STATUS_LABELS)).toEqual(['pending','confirmed','processing','shipped','delivered','cancelled','returned']);});
});
import { bundleQuantities } from '@/lib/promotions';
describe('Promotion setup',()=>{
 it('keeps only positive bundle quantities',()=>expect(bundleQuantities({a:2,b:0,c:'1'})).toEqual({a:2}));
});

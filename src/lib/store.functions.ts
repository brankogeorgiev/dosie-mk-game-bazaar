import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { publicStoreClient } from './public-store.server';
export const getPublicGames=createServerFn({method:'GET'}).handler(async()=>{
 const db=publicStoreClient();const {data,error}=await db.from('games').select('*, categories(name, slug)').in('status',['published','coming_soon','out_of_stock']).order('sort_order');if(error)throw error;return data;
});
export const getPublicGame=createServerFn({method:'GET'}).inputValidator((v:unknown)=>z.object({slug:z.string().min(1).max(200)}).parse(v)).handler(async({data:d})=>{
 const db=publicStoreClient();const {data,error}=await db.from('games').select('*, categories(name, slug), game_images(*)').eq('slug',d.slug).maybeSingle();if(error)throw error;return data;
});
export const getPublicDelivery=createServerFn({method:'GET'}).handler(async()=>{const {data,error}=await publicStoreClient().from('delivery_methods').select('*').eq('active',true).order('sort_order');if(error)throw error;return data;});
export const getPublicSettings=createServerFn({method:'GET'}).handler(async()=>{const {data,error}=await publicStoreClient().from('site_settings').select('key,value');if(error)throw error;return data;});

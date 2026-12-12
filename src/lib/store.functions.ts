import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { productSchema, settingsSchema } from './store-schema';
import type { Database, Json } from '@/integrations/supabase/types';
import type { Product } from './products';

export const readStore=createServerFn({method:'GET'}).handler(async()=>{
 const url=process.env['SUPABASE_URL'];const key=process.env['SUPABASE_PUBLISHABLE_KEY'];
 if(!url||!key) throw new Error('Store connection unavailable');
 const db=createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(key.startsWith('sb_')&&h.get('Authorization')===`Bearer ${key}`)h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
 const [products,settings]=await Promise.all([db.from('products').select('*').order('created_at').limit(1000),db.from('store_settings').select('settings').eq('id',1).single()]);
 if(products.error||settings.error)throw new Error('Unable to load store');
 const raw=settingsSchema.parse(settings.data.settings);
 const resolve=async(v:string)=>{if(!v.startsWith('storage:'))return v;const {data,error}=await db.storage.from('store-media').createSignedUrl(v.slice(8),3600);if(error)throw new Error('Unable to load photo');return data.signedUrl;};
 const list=await Promise.all(products.data.map(async p=>({...p,image:await resolve(p.image)})));
 const slides=await Promise.all(raw.slides.map(async s=>({...s,image:await resolve(s.image)})));
 return {products:list as Product[],settings:{...raw,slides,offer:{...raw.offer,image:await resolve(raw.offer.image)}},rawSettings:raw,rawProducts:products.data};
});
export const checkAdmin=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const {data,error}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});if(error||!data)throw new Error('Administrator access required');return true;
});
const action=z.discriminatedUnion('kind',[z.object({kind:z.literal('product'),product:productSchema}),z.object({kind:z.literal('delete'),slug:z.string().min(1)}),z.object({kind:z.literal('settings'),settings:settingsSchema})]);
export const saveStore=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).validator(v=>action.parse(v)).handler(async({data,context})=>{
 const {data:allowed,error}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});if(error||!allowed)throw new Error('Administrator access required');
 if(data.kind==='settings'){
  const current=await context.supabase.from('store_settings').select('settings').eq('id',1).maybeSingle();
  const existing=(current.data?.settings&&typeof current.data.settings==='object'&&!Array.isArray(current.data.settings))?(current.data.settings as Record<string,Json|undefined>):{};
  const merged:Json={...data.settings,...(data.settings.rates===undefined&&existing['rates']!==undefined?{rates:existing['rates']}:{})};
  const result=await context.supabase.from('store_settings').update({settings:merged}).eq('id',1);
  if(result.error)throw new Error('Changes could not be saved');return {ok:true};
 }
 const result=data.kind==='product'?await context.supabase.from('products').upsert(data.product):await context.supabase.from('products').delete().eq('slug',data.slug);
 if(result.error)throw new Error('Changes could not be saved');return {ok:true};
});

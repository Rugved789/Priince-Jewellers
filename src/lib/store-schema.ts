import { z } from 'zod';
import { metalRatesSchema } from './rates-schema';
export const safeLink = z.string().refine(v => !v || (v.startsWith('/') && !v.startsWith('//')) || /^https:\/\//i.test(v), 'Use an HTTPS URL or local page path');
export const imageLink = z.string().refine(v => !v || v.startsWith('storage:') || (v.startsWith('/') && !v.startsWith('//')) || /^https:\/\//i.test(v), 'Use an image URL or upload');
export const productSchema = z.object({ slug:z.string().regex(/^[a-z0-9-]+$/), name:z.string().min(1), category:z.string().min(1), metal:z.string().min(1), price:z.coerce.number().min(0), weight:z.string(), image:imageLink.refine(v=>!!v,'Image required'), description:z.string(), in_stock:z.boolean() });
export const slideSchema=z.object({image:imageLink,title:z.string().min(1),text:z.string(),link:safeLink});
export const settingsSchema=z.object({phone:z.string(),email:z.string().email(),whatsappNumber:z.string().regex(/^\d{8,15}$/),instagram:safeLink,facebook:safeLink,mapUrl:safeLink,chatMessage:z.string(),offer:z.object({enabled:z.boolean(),title:z.string(),text:z.string(),image:imageLink,link:safeLink,version:z.string().min(1)}),slides:z.array(slideSchema).max(10),rates:metalRatesSchema.optional()});
export type StoreSettings=z.infer<typeof settingsSchema>;
export function shouldShowOffer(enabled:boolean, seen:string|null, version:string){return enabled && seen!==version;}
export function canOrder(p:{in_stock?:boolean}){return p.in_stock!==false;}

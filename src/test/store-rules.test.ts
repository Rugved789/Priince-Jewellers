import { describe,it,expect } from 'vitest';
import { menuFilters } from '@/lib/menu-filters';
import { shouldShowOffer,canOrder,productSchema,settingsSchema } from '@/lib/store-schema';
describe('Store rules',()=>{
 it('does not repeat the same offer on refresh or revisit',()=>expect(shouldShowOffer(true,'1','1')).toBe(false));
 it('can show a new enabled campaign once',()=>expect(shouldShowOffer(true,'1','2')).toBe(true));
 it('never shows disabled offers',()=>expect(shouldShowOffer(false,null,'1')).toBe(false));
 it('filters gold rings by both category and metal',()=>expect(menuFilters('Gold Rings')).toEqual({q:'',category:'Rings',metal:'Gold'}));
 it('filters finger rings to rings',()=>expect(menuFilters('Finger Rings').category).toBe('Rings'));
 it('does not show all products for missing mangalsutra category',()=>expect(menuFilters('Mangalsutra').category).toBe('Mangalsutra'));
 it('prevents ordering an out of stock product',()=>expect(canOrder({in_stock:false})).toBe(false));
 it('rejects negative product prices',()=>expect(productSchema.safeParse({slug:'ring',name:'Ring',category:'Rings',metal:'Gold',price:-1,weight:'1g',image:'/ring.jpg',description:'',in_stock:true}).success).toBe(false));
});

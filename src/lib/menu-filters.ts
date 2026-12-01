export function menuFilters(label:string){
 const text=label.trim().replace(/^All /i,'');
 const low=text.toLowerCase();
 let category='';
 if(/pendants?\s*&\s*earring/.test(low))return {q:text,category:'',metal:''};
 if(/ring/.test(low)&&!/earring/.test(low))category='Rings';
 else if(/earring/.test(low))category='Earrings';
 else if(/pendant/.test(low))category='Pendants';
 else if(/bracelet/.test(low))category='Bracelets';
 else if(/necklace/.test(low))category='Necklaces';
 else if(/bangle/.test(low))category='Bangles';
 else if(/mangalsutra/.test(low))category='Mangalsutra';
 else if(/chain/.test(low))category='Chains';
 else if(/nose pin/.test(low))category='Nose Pins';
 const metal=/rose gold/.test(low)?'Rose Gold':/diamond/.test(low)?'Diamond':/gold/.test(low)?'Gold':'';
 const generic=/^(all jewellery|view all|explore now|shop now)$/i.test(text);
 return {q:category||metal||generic?'':text,category,metal};
}
export function menuUrl(label:string){return '/products?'+new URLSearchParams({...menuFilters(label),sort:'',page:'1'}).toString();}

import { useEffect,useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from './StoreProvider';
import { shouldShowOffer } from '@/lib/store-schema';
export function OfferPopup(){const {settings:{offer}}=useStore();const [open,setOpen]=useState(false);
 useEffect(()=>{try{if(shouldShowOffer(offer.enabled,localStorage.getItem('priince-offer-seen'),offer.version)){localStorage.setItem('priince-offer-seen',offer.version);setOpen(true);}}catch{setOpen(false);}},[offer.enabled,offer.version]);
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false);};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[]);
 if(!open)return null;return <div className="offer-overlay" onClick={()=>setOpen(false)}><section role="dialog" aria-modal="true" aria-label="Store offer" className="offer-panel" onClick={e=>e.stopPropagation()}><Button variant="ghost" size="icon" aria-label="Close offer" className="absolute right-3 top-3 z-10 rounded-full bg-background/90 text-foreground shadow-sm hover:bg-background" onClick={()=>setOpen(false)}><X/></Button>{offer.image&&<img src={offer.image} alt={offer.title} />}
 <div className="offer-panel-content"><p className="offer-kicker">Priince Jewellers · Special offer</p><h2>{offer.title}</h2><p>{offer.text}</p><Button asChild><a href={offer.link||'/products'} onClick={()=>setOpen(false)}>Explore the offer</a></Button></div></section></div>;
}

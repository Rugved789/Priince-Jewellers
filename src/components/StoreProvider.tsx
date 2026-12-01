import { createContext,useContext,type ReactNode } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { storeQuery } from '@/lib/store-query';
import { STORE } from '@/lib/store-info';
import type { readStore } from '@/lib/store.functions';
const Context=createContext<Awaited<ReturnType<typeof readStore>>|null>(null);
export function StoreProvider({children,initialData}:{children:ReactNode;initialData:Awaited<ReturnType<typeof readStore>>}){const {data}=useSuspenseQuery({...storeQuery,initialData});return <Context.Provider value={data}>{children}</Context.Provider>;}
export function useStore(){const data=useContext(Context);if(!data)throw new Error('Store unavailable');return data;}
export function useStoreInfo(){const {settings}=useStore();return {...STORE,...settings,phoneHref:`tel:${settings.phone.replace(/[^+\d]/g,'')}`,whatsappDisplay:`+${settings.whatsappNumber}`};}

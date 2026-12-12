import { useEffect, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { LogOut, Plus, Trash2, Save, Upload, Pencil, Package, Images, BadgePercent, ContactRound, Coins } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { checkAdmin, saveStore } from '@/lib/store.functions';
import { useStore } from './StoreProvider';
import { settingsSchema, productSchema, type StoreSettings } from '@/lib/store-schema';
import { AdminRatesSection } from './AdminRatesSection';

const blank = { slug: '', name: '', category: 'Rings', metal: 'Gold', price: 0, weight: '', image: '', description: '', in_stock: true };
const field = 'admin-field';
const sections = [
  { label: 'Products', icon: Package },
  { label: 'Gold & Silver Rates', icon: Coins },
  { label: 'Slideshow', icon: Images },
  { label: 'Offer', icon: BadgePercent },
  { label: 'Contact', icon: ContactRound },
] as const;

export function AdminCenter() {
  const store = useStore();
  const query = useQueryClient();
  const navigate = useNavigate();
  const verify = useServerFn(checkAdmin);
  const save = useServerFn(saveStore);
  const [status, setStatus] = useState<'checking' | 'signedout' | 'allowed' | 'denied'>('checking');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<(typeof sections)[number]['label']>('Products');
  const [product, setProduct] = useState(blank);
  const [editing, setEditing] = useState(false);
  const [settings, setSettings] = useState<StoreSettings>(store.rawSettings);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { setStatus('signedout'); return; }
      try { await verify(); setStatus('allowed'); } catch { setStatus('denied'); }
    });
  }, [verify]);

  const logout = async () => {
    await query.cancelQueries();
    query.clear();
    await supabase.auth.signOut();
    setStatus('signedout');
    await navigate({ to: '/colortouch', replace: true });
  };

  const commit = async (data: { kind: 'product'; product: typeof blank } | { kind: 'delete'; slug: string } | { kind: 'settings'; settings: StoreSettings }) => {
    setBusy(true);
    try {
      await save({ data });
      await query.invalidateQueries({ queryKey: ['store'] });
      toast.success('Saved');
      return true;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save');
      return false;
    } finally { setBusy(false); }
  };

  const upload = async (file: File | undefined, apply: (url: string) => void) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type) || file.size > 10 * 1024 * 1024) {
      toast.error('Choose a JPG, PNG, WEBP or GIF under 10 MB');
      return;
    }
    setBusy(true);
    try {
      const path = `${crypto.randomUUID()}.${file.name.split('.').pop()}`;
      const { error } = await supabase.storage.from('store-media').upload(path, file);
      if (error) throw error;
      apply(`storage:${path}`);
      toast.success('Photo uploaded; save to publish it');
    } catch { toast.error('Upload failed'); } finally { setBusy(false); }
  };

  const photo = (value: string, onChange: (next: string) => void) => (
    <div className="flex flex-wrap items-center gap-3">
      <input aria-label="Image URL" className={field} value={value} onChange={event => onChange(event.target.value)} />
      <label className="admin-social flex cursor-pointer items-center gap-2 text-sm font-medium">
        <Upload size={16} /> Upload photo
        <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" onChange={event => upload(event.target.files?.[0], onChange)} />
      </label>
    </div>
  );

  if (status === 'checking') return <main className="admin-page grid min-h-screen place-items-center"><p className="text-sm text-muted-foreground">Checking access…</p></main>;

  if (status !== 'allowed') return (
    <main className="admin-page grid min-h-screen place-items-center px-5 py-10">
      <section className="w-full max-w-md border border-border bg-background p-7 shadow-sm sm:p-9">
        <div className="mb-7 border-b border-border pb-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-foreground">Priince Jewellers</p>
          <h1 className="text-2xl font-semibold text-primary">Administration</h1>
          <p className="mt-2 text-sm text-muted-foreground">Secure access for store administrators.</p>
        </div>
        {status === 'denied' ? <div className="space-y-4"><p className="text-sm text-muted-foreground">Administrator access is required for this page.</p><Button onClick={logout}>Sign out</Button></div> : (
          <form className="space-y-4" onSubmit={async event => {
            event.preventDefault(); setBusy(true);
            try {
              const { error } = await supabase.auth.signInWithPassword({ email, password });
              if (error) throw error;
              setPassword(''); await verify(); setStatus('allowed');
            } catch { toast.error('Sign-in failed or administrator access missing'); }
            finally { setBusy(false); }
          }}>
            <label className="block text-sm font-medium">Email<input type="email" autoComplete="username" required className={field} value={email} onChange={event => setEmail(event.target.value)} /></label>
            <label className="block text-sm font-medium">Password<input type="password" autoComplete="current-password" required className={field} value={password} onChange={event => setPassword(event.target.value)} /></label>
            <Button disabled={busy} type="submit" className="mt-2 w-full">Sign in</Button>
          </form>
        )}
      </section>
    </main>
  );

  return (
    <main className="admin-page min-h-screen">
      <header className="admin-topline">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div><p className="text-xs font-semibold uppercase tracking-[0.15em]">Priince Jewellers · A Unit Of SBSKK</p><h1 className="mt-1 text-xl font-semibold sm:text-2xl">Store administration</h1></div>
          <Button variant="outline" className="border-site-import-primary-foreground/40 bg-transparent text-site-import-primary-foreground hover:bg-site-import-primary-foreground/10 hover:text-site-import-primary-foreground" onClick={logout}><LogOut /> Sign out</Button>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <nav aria-label="Store administration sections" className="mb-7 flex flex-wrap gap-1 border-b border-border">
          {sections.map(({ label, icon: Icon }) => <Button key={label} type="button" variant="ghost" aria-current={tab === label ? 'page' : undefined} className={`admin-tab rounded-none px-3 py-3 text-sm ${tab === label ? 'text-primary' : 'text-muted-foreground'}`} onClick={() => setTab(label)}><Icon />{label}</Button>)}
        </nav>
        {tab === 'Products' ? (
          <section>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-xl font-semibold">Products</h2><p className="mt-1 text-sm text-muted-foreground">{store.rawProducts.length} items in the catalogue</p></div><Button onClick={() => { setProduct(blank); setEditing(true); }}><Plus /> Add product</Button></div>
            {editing && <form className="admin-section mb-6 grid gap-4 md:grid-cols-2" onSubmit={async event => {
              event.preventDefault();
              const result = productSchema.safeParse(product);
              if (!result.success) { toast.error(result.error.issues[0]?.message); return; }
              if (await commit({ kind: 'product', product: result.data })) setEditing(false);
            }}>
              {(['slug', 'name', 'category', 'metal', 'price', 'weight'] as const).map(key => <label key={key} className="block text-sm font-medium capitalize">{key}<input required={key !== 'weight'} disabled={key === 'slug' && store.rawProducts.some(item => item.slug === product.slug)} className={field} type={key === 'price' ? 'number' : 'text'} min={key === 'price' ? 0 : undefined} value={product[key]} onChange={event => setProduct({ ...product, [key]: key === 'price' ? Number(event.target.value) : event.target.value })} /></label>)}
              <label className="block text-sm font-medium">Description<textarea className={field} value={product.description} onChange={event => setProduct({ ...product, description: event.target.value })} /></label>
              <label className="block text-sm font-medium">Photo{photo(product.image, image => setProduct({ ...product, image }))}</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={product.in_stock} onChange={event => setProduct({ ...product, in_stock: event.target.checked })} />In stock</label>
              <div className="flex gap-2"><Button type="submit" disabled={busy}><Save /> Save product</Button><Button variant="outline" type="button" onClick={() => setEditing(false)}>Cancel</Button></div>
            </form>}
            <div className="overflow-x-auto border-y border-border"><table className="w-full min-w-[560px] text-left text-sm"><thead><tr className="border-b border-border text-muted-foreground"><th className="p-3 font-medium">Product</th><th className="p-3 font-medium">Price</th><th className="p-3 font-medium">Availability</th><th className="p-3 font-medium">Actions</th></tr></thead><tbody>{store.rawProducts.map(item => <tr key={item.slug} className="border-b border-border last:border-0"><td className="p-3 font-medium">{item.name}<span className="mt-1 block text-xs font-normal text-muted-foreground">{item.category} · {item.metal}</span></td><td className="p-3">₹{item.price.toLocaleString('en-IN')}</td><td className="p-3"><label className="flex items-center gap-2"><input aria-label={`In stock: ${item.name}`} type="checkbox" checked={item.in_stock} disabled={busy} onChange={() => commit({ kind: 'product', product: productSchema.parse({ ...item, in_stock: !item.in_stock }) })} />{item.in_stock ? 'In stock' : 'Out of stock'}</label></td><td className="p-3"><div className="flex gap-1"><Button aria-label={`Edit ${item.name}`} variant="ghost" size="icon" onClick={() => { setProduct(productSchema.parse(item)); setEditing(true); }}><Pencil /></Button><Button aria-label={`Delete ${item.name}`} variant="ghost" size="icon" disabled={busy} onClick={() => { if (confirm(`Delete ${item.name}?`)) commit({ kind: 'delete', slug: item.slug }); }}><Trash2 /></Button></div></td></tr>)}</tbody></table></div>
          </section>
        ) : tab === 'Gold & Silver Rates' ? (
          <AdminRatesSection />
        ) : (
          <form className="max-w-3xl" onSubmit={event => {
            event.preventDefault(); const result = settingsSchema.safeParse(settings);
            if (!result.success) { toast.error(result.error.issues[0]?.message); return; }
            commit({ kind: 'settings', settings: result.data });
          }}>
            {tab === 'Contact' && <div className="grid gap-x-6 md:grid-cols-2">{(['phone', 'email', 'whatsappNumber', 'instagram', 'facebook', 'mapUrl', 'chatMessage'] as const).map(key => <label key={key} className="admin-section block text-sm font-medium">{{ phone: 'Contact phone', email: 'Contact email', whatsappNumber: 'WhatsApp number (country code, digits only)', instagram: 'Instagram URL', facebook: 'Facebook URL', mapUrl: 'Google Maps URL', chatMessage: 'Default WhatsApp message' }[key]}<input className={field} value={settings[key]} onChange={event => setSettings({ ...settings, [key]: event.target.value })} /></label>)}</div>}
            {tab === 'Offer' && <section className="admin-section space-y-4"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={settings.offer.enabled} onChange={event => setSettings({ ...settings, offer: { ...settings.offer, enabled: event.target.checked } })} />Enable offer popup</label>{(['title', 'text', 'link', 'version'] as const).map(key => <label key={key} className="block text-sm font-medium capitalize">{key === 'version' ? 'Campaign ID' : key}<input className={field} value={settings.offer[key]} onChange={event => setSettings({ ...settings, offer: { ...settings.offer, [key]: event.target.value } })} /></label>)}<label className="block text-sm font-medium">Offer photo{photo(settings.offer.image, image => setSettings({ ...settings, offer: { ...settings.offer, image } }))}</label></section>}
            {tab === 'Slideshow' && <section>{settings.slides.map((slide, index) => <div key={`${slide.title}-${index}`} className="admin-section space-y-3"><div className="flex items-center justify-between"><h2 className="font-semibold">Slide {index + 1}</h2><Button type="button" variant="ghost" size="icon" aria-label={`Delete slide ${index + 1}`} onClick={() => setSettings({ ...settings, slides: settings.slides.filter((_, itemIndex) => itemIndex !== index) })}><Trash2 /></Button></div>{(['title', 'text', 'link'] as const).map(key => <label key={key} className="block text-sm font-medium capitalize">{key}<input className={field} value={slide[key]} onChange={event => setSettings({ ...settings, slides: settings.slides.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: event.target.value } : item) })} /></label>)}<label className="block text-sm font-medium">Photo{photo(slide.image, image => setSettings({ ...settings, slides: settings.slides.map((item, itemIndex) => itemIndex === index ? { ...item, image } : item) }))}</label></div>)}<Button type="button" variant="outline" className="mt-4" onClick={() => setSettings({ ...settings, slides: [...settings.slides, { title: 'New collection', text: '', image: '', link: '/products' }] })}><Plus /> Add slide</Button></section>}
            <Button type="submit" disabled={busy} className="mt-6"><Save /> Save changes</Button>
          </form>
        )}
      </div>
    </main>
  );
}
CREATE TYPE public.app_role AS ENUM ('admin');
CREATE TABLE public.user_roles (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE, role public.app_role NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(user_id,role));
GRANT SELECT ON public.user_roles TO authenticated; GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_roles ON public.user_roles FOR SELECT TO authenticated USING(user_id=auth.uid());
CREATE FUNCTION public.has_role(_user_id uuid, _role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=_user_id AND role=_role) $$;
CREATE TABLE public.products (slug text PRIMARY KEY, name text NOT NULL, category text NOT NULL, metal text NOT NULL, price numeric NOT NULL DEFAULT 0, weight text NOT NULL DEFAULT '', image text NOT NULL, description text NOT NULL DEFAULT '', in_stock boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.products TO anon; GRANT SELECT,INSERT,UPDATE,DELETE ON public.products TO authenticated; GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY public_products ON public.products FOR SELECT TO anon,authenticated USING(true);
CREATE POLICY admin_products ON public.products FOR ALL TO authenticated USING(public.has_role(auth.uid(),'admin')) WITH CHECK(public.has_role(auth.uid(),'admin'));
CREATE TABLE public.store_settings (id integer PRIMARY KEY DEFAULT 1, settings jsonb NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.store_settings TO anon; GRANT SELECT,UPDATE ON public.store_settings TO authenticated; GRANT ALL ON public.store_settings TO service_role;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY public_settings ON public.store_settings FOR SELECT TO anon,authenticated USING(true);
CREATE POLICY admin_settings ON public.store_settings FOR UPDATE TO authenticated USING(public.has_role(auth.uid(),'admin')) WITH CHECK(public.has_role(auth.uid(),'admin'));
CREATE FUNCTION public.touch_updated_at() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN NEW.updated_at=now(); RETURN NEW; END $$;
CREATE TRIGGER products_updated BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER settings_updated BEFORE UPDATE ON public.store_settings FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
INSERT INTO public.products(slug,name,category,metal,price,weight,image,description) VALUES
('leaf-vine-diamond-ring','Leaf Vine Diamond Ring','Rings','Rose Gold',48500,'3.2 g','/site-assets/2efd015d36c9487c.jpg','A sweeping vine of marquise diamonds set in 18KT rose gold.'),
('marquise-halo-pendant','Marquise Halo Pendant','Pendants','Diamond',36900,'2.4 g','/site-assets/c80e52c2d02b4588.jpg','A marquise centre framed by a sparkling diamond halo on a yellow gold chain.'),
('solitaire-cuff-bracelet','Solitaire Cuff Bracelet','Bracelets','Rose Gold',72400,'8.6 g','/site-assets/e2ae71b85eebf941.jpg','A pavé rose gold bangle bracelet with a square solitaire cluster.'),
('crossover-diamond-ring','Crossover Diamond Ring','Rings','Gold',41200,'3.8 g','/site-assets/bd489986e613719f.webp','Two diamond-studded bands intertwine around a brilliant centre stone.'),
('royal-kundan-bridal-set','Royal Kundan Bridal Set','Necklaces','Gold',285000,'62 g','/site-assets/priince-wedding-hero.jpg','A grand 22KT gold bridal necklace with matching jhumkas for the wedding day.'),
('emerald-pearl-necklace','Emerald Pearl Necklace','Necklaces','Diamond',198000,'41 g','/site-assets/priince-diamond-hero.jpg','Diamonds, emeralds and pearl drops set in a temple-inspired collar.'),
('blue-cascade-collection','Blue Cascade Collection','Necklaces','Rose Gold',89900,'14 g','/site-assets/56c04a6582edfa00.jpg','Delicate rose gold necklace and earring pieces for evening wear.'),
('diamond-hour-drop-earrings','Diamond Hour Drop Earrings','Earrings','Diamond',56700,'4.1 g','/site-assets/58bc918b195e8dd1.webp','Linear diamond drops that move gracefully with every turn.'),
('everyday-layered-chain','Everyday Layered Chain','Necklaces','Gold',32500,'6.3 g','/site-assets/884158cbbb5d448f.jpg','A fine layered gold chain made for daily styling.'),
('petal-glow-earrings','Petal Glow Earrings','Earrings','Gold',27800,'3.5 g','/site-assets/fcf837a3c8cdcdfe.webp','Light gold earrings with a petal motif and a soft polished finish.');
INSERT INTO public.store_settings(id,settings) VALUES(1,'{"phone":"+91 98765 43210","email":"hello@priincejewellers.example","whatsappNumber":"917709154907","instagram":"https://www.instagram.com/","facebook":"https://www.facebook.com/","mapUrl":"https://www.google.com/maps/search/?api=1&query=Jewellery+Store+Varanasi","chatMessage":"Hi Priince Jewellers I Have Some Queries!","offer":{"enabled":true,"title":"Best Picks for Your Budget","text":"Discover our festive jewellery offer","image":"","link":"/products","version":"1"},"slides":[{"image":"/site-assets/priince-wedding-hero.jpg","title":"Bridal Gold Collection","text":"Heirloom craftsmanship for your special day","link":"/products?category=Necklaces"},{"image":"/site-assets/priince-diamond-hero.jpg","title":"Diamond Elegance","text":"Brilliant designs for every celebration","link":"/products?metal=Diamond"},{"image":"/site-assets/2efd015d36c9487c.jpg","title":"Everyday Diamond Rings","text":"Light, graceful pieces made to be worn daily","link":"/products?category=Rings"}]}');
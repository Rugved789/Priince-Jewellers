CREATE TABLE IF NOT EXISTS public.metal_rates (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  heading text NOT NULL DEFAULT 'Today''s Rates',
  gold_price numeric NOT NULL CHECK (gold_price > 0),
  gold_unit text NOT NULL DEFAULT 'Per 10 Grams',
  gold_purity text NOT NULL DEFAULT '999 Purity',
  gold_daily_change numeric NOT NULL DEFAULT 0 CHECK (gold_daily_change >= 0),
  gold_change_direction text NOT NULL DEFAULT 'increased' CHECK (gold_change_direction IN ('increased', 'decreased')),
  gold_enabled boolean NOT NULL DEFAULT true,
  silver_price numeric NOT NULL CHECK (silver_price > 0),
  silver_unit text NOT NULL DEFAULT 'Per 1 Kilogram',
  silver_purity text NOT NULL DEFAULT '999 Fine',
  silver_daily_change numeric NOT NULL DEFAULT 0 CHECK (silver_daily_change >= 0),
  silver_change_direction text NOT NULL DEFAULT 'decreased' CHECK (silver_change_direction IN ('increased', 'decreased')),
  silver_enabled boolean NOT NULL DEFAULT true,
  is_popup_enabled boolean NOT NULL DEFAULT true,
  auto_display boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.metal_rates TO anon;
GRANT SELECT, INSERT, UPDATE ON public.metal_rates TO authenticated;
GRANT ALL ON public.metal_rates TO service_role;

ALTER TABLE public.metal_rates ENABLE ROW LEVEL SECURITY;

CREATE POLICY public_metal_rates
  ON public.metal_rates
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY admin_metal_rates
  ON public.metal_rates
  FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER metal_rates_updated
  BEFORE UPDATE ON public.metal_rates
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_updated_at();

INSERT INTO public.metal_rates (
  id,
  heading,
  gold_price,
  gold_unit,
  gold_purity,
  gold_daily_change,
  gold_change_direction,
  gold_enabled,
  silver_price,
  silver_unit,
  silver_purity,
  silver_daily_change,
  silver_change_direction,
  silver_enabled,
  is_popup_enabled,
  auto_display
) VALUES (
  1,
  'Today''s Rates',
  135000,
  'Per 10 Grams',
  '999 Purity',
  850,
  'increased',
  true,
  245000,
  'Per 1 Kilogram',
  '999 Fine',
  1500,
  'decreased',
  true,
  true,
  true
)
ON CONFLICT (id) DO NOTHING;

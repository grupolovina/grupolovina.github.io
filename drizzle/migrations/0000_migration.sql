CREATE TABLE public.menu_docs (
  key text PRIMARY KEY,
  data jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.menu_docs TO anon, authenticated;
GRANT ALL ON public.menu_docs TO service_role;
ALTER TABLE public.menu_docs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Cardápios são públicos" ON public.menu_docs FOR SELECT TO anon, authenticated USING (true);
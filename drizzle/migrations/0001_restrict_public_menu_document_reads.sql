ALTER POLICY "Cardápios são públicos" ON public.menu_docs
TO anon, authenticated
USING (key IN (
  'foods',
  'wines',
  'wines:lovinapontadecampina',
  'drinks:fullanopraia',
  'drinks:golfinhobar',
  'drinks:lovinaseixas',
  'drinks:lovinapontadecampina'
));
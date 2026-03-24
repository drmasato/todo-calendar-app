ALTER TABLE public.todos ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE public.todos ALTER COLUMN "createdAt" SET DEFAULT (extract(epoch from now()) * 1000);

-- Create the todos table
CREATE TABLE public.todos (
  id UUID NOT NULL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  date TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT false,
  "createdAt" BIGINT NOT NULL
);

-- Turn on Row Level Security
ALTER TABLE public.todos ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to access the todos table
-- In a real app with auth, you would restrict this to authenticated users
CREATE POLICY "Allow anonymous read access" ON public.todos FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert access" ON public.todos FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous update access" ON public.todos FOR UPDATE USING (true);
CREATE POLICY "Allow anonymous delete access" ON public.todos FOR DELETE USING (true);

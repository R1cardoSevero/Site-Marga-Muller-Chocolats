-- Supabase Storage: bucket das fotos dos produtos.
-- Rodar com `pnpm db:storage` (pode rodar de novo: só cria/ajusta o bucket).
--
-- Público: qualquer pessoa pode VER as fotos pela URL (o site precisa disso).
-- Não há políticas de RLS em storage.objects para este bucket, então ninguém
-- consegue enviar ou apagar arquivos com a chave pública; só com a chave
-- secreta (usada pelo `pnpm fotos`) ou pelo painel do Supabase.

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'produtos',
  'produtos',
  true,
  10485760, -- 10 MB por arquivo
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

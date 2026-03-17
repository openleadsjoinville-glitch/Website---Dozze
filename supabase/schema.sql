-- ============================================================
-- DOZZE Site — Supabase Schema
-- Execute este SQL no Supabase Dashboard > SQL Editor
-- ============================================================

-- ── Analytics: Visualizações de Página ──────────────────────
CREATE TABLE IF NOT EXISTS page_views (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  page_path  TEXT        NOT NULL,
  referrer   TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;

-- Qualquer visitante pode registrar uma visita
CREATE POLICY "insert_page_views"
  ON page_views FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Apenas admins autenticados podem ler
CREATE POLICY "read_page_views"
  ON page_views FOR SELECT TO authenticated
  USING (true);

-- ── Conteúdo do Site ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS site_content (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  key        TEXT        UNIQUE NOT NULL,
  value      JSONB       NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- Todos podem ler o conteúdo (usado pelo site)
CREATE POLICY "public_read_site_content"
  ON site_content FOR SELECT TO anon, authenticated
  USING (true);

-- Apenas admins podem modificar
CREATE POLICY "authenticated_write_site_content"
  ON site_content FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_site_content_updated_at ON site_content;
CREATE TRIGGER update_site_content_updated_at
  BEFORE UPDATE ON site_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Dados Iniciais ────────────────────────────────────────────
INSERT INTO site_content (key, value) VALUES
  ('whatsapp', '{"number": "554730302218", "message": "Olá! Vim pelo site da DOZZE e gostaria de saber mais."}'),
  ('hero',     '{"headline": "Ativamos a identidade de líderes para gerar fluidez, performance e crescimento sustentável.", "subheadline": "Consultoria e treinamentos especializados para o mercado de hospitalidade."}'),
  ('contact',  '{"email": "contato@dozze.com.br", "address": "Balneário Camboriú, SC"}')
ON CONFLICT (key) DO NOTHING;

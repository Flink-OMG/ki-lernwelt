-- ============================================================
-- KI Lernwelt – Supabase Setup
-- Dieses Script im Supabase SQL-Editor ausführen
-- ============================================================

-- 1. profiles-Tabelle erstellen
CREATE TABLE IF NOT EXISTS profiles (
  id         UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name       TEXT NOT NULL,                          -- Anzeigename (z.B. "Max Mustermann")
  username   TEXT UNIQUE,                            -- Benutzername zum Einloggen (z.B. "max_5a")
  role       TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  class      TEXT,                                   -- Klasse/Gruppe (optional, z.B. "5a")
  avatar     TEXT DEFAULT '🚀',
  disabled   BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Row Level Security aktivieren
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- 3. Hilfsfunktion: prüft ob der aktuelle User Admin ist
--    (SECURITY DEFINER verhindert Endlosrekursion in RLS-Policies)
CREATE OR REPLACE FUNCTION is_admin(check_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles WHERE id = check_id AND role = 'admin'
  );
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- 4. RLS-Policies
-- Jeder eingeloggte User sieht sein eigenes Profil; Admins sehen alle
CREATE POLICY "Profil lesen" ON profiles
  FOR SELECT USING (
    auth.uid() = id OR is_admin(auth.uid())
  );

-- Nur Admins dürfen neue Profile anlegen (via Edge Function)
CREATE POLICY "Profil anlegen" ON profiles
  FOR INSERT WITH CHECK (
    is_admin(auth.uid())
  );

-- User darf eigenes Profil ändern; Admin darf alle ändern
CREATE POLICY "Profil ändern" ON profiles
  FOR UPDATE USING (
    auth.uid() = id OR is_admin(auth.uid())
  );

-- Admins dürfen Profile löschen
CREATE POLICY "Profil löschen" ON profiles
  FOR DELETE USING (
    is_admin(auth.uid())
  );

-- ============================================================
-- 5. Wichtige Supabase-Einstellungen (im Dashboard vornehmen)
-- ============================================================
-- Dashboard → Authentication → Settings:
--   • "Enable email confirmations" → AUSSCHALTEN
--   • "Disable sign ups" → EINSCHALTEN (verhindert Selbstregistrierung)
--
-- Dashboard → Authentication → URL Configuration:
--   Keine Änderungen nötig (wir nutzen keine echten E-Mails)

-- ============================================================
-- 6. Ersten Admin-Account anlegen
-- ============================================================
-- Option A (empfohlen): Über das Supabase Dashboard
--   Authentication → Users → Add user
--   Email: ferdinand@ki-lernwelt.app   ← Benutzername "ferdinand"
--   Password: dein-passwort
--   "Auto confirm user": YES
--   Dann in SQL:
--   INSERT INTO profiles (id, name, username, role)
--   VALUES ('DEINE-USER-UUID', 'Ferdinand', 'ferdinand', 'admin');
--
-- Option B: Direkt per SQL (wenn du die UUID bereits kennst)
--   UPDATE profiles SET role = 'admin' WHERE username = 'ferdinand';

-- ============================================================
-- 7. Wie der Benutzername-Login funktioniert
-- ============================================================
-- Das Frontend wandelt den Benutzernamen in eine interne E-Mail um:
--   "max_5a" → "max_5a@ki-lernwelt.app"
-- Supabase sieht nur diese interne Adresse (echte E-Mails werden nicht benötigt).
-- Die Edge Function create-user macht dasselbe beim Anlegen.

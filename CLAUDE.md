# KI Lernwelt – Projektkontext für Claude Code

## Was ist dieses Projekt?
Eine deutschsprachige, kindgerechte Web-App zum Thema **Künstliche Intelligenz** für Kinder im Alter von **8–12 Jahren**. Die App soll Kinder spielerisch und verständlich an KI heranführen – mit Lernkapiteln, Quizzes, Minispielen und Lernvideos.

Das Projekt wurde gemeinsam mit Claude (claude.ai) konzipiert und wird nun mit Claude Code weiterentwickelt.

---

## Tech-Stack
- **Frontend:** React + Vite (JSX)
- **Styling:** Inline CSS + CSS-in-JS (kein Tailwind, kein externes CSS-Framework)
- **Hosting:** Cloudflare Pages (verbunden mit GitHub, Auto-Deploy)
- **Datenbank & Auth:** Supabase (PostgreSQL, Row Level Security)
- **Sprache:** Deutsch (komplett – UI, Inhalte, Fehlermeldungen)

---

## Design-Philosophie
- **Dunkles Weltraum-Theme** (#060d24 Hintergrund, animierte Sterne)
- **Farben:** Jedes Kapitel hat eine eigene Akzentfarbe (cyan, lila, grün, amber, pink, rot)
- **Schriften:** Fredoka One (Überschriften) + Nunito (Fließtext) – von Google Fonts
- **Stil:** Verspielt aber nicht kitschig. Kindgerecht aber nicht babyish.
- **Animationen:** float, fadeUp, slideIn, twinkle – alle in CSS definiert
- **Mobile-first:** Max-Breite 500px, Navigation unten (wie eine native App)

---

## App-Struktur

```
src/
├── App.jsx          # Haupt-App (aktuell alles in einer Datei)
├── main.jsx         # React-Einstiegspunkt
├── supabase.js      # Supabase-Client (URL + Key)
└── components/      # (geplant – noch nicht angelegt)
```

### Aktuelle Navigation (Bottom Nav)
- 🏠 **Start** – Kapitel-Übersicht + Gesamtfortschritt
- 🎮 **Spiele** – 3 Lernspiele
- 👤 **Profil** – Statistiken, Quiz-Ergebnisse, Fortschritt zurücksetzen

---

## Lerninhalt – 6 Kapitel

| # | Titel | Emoji | Farbe |
|---|-------|-------|-------|
| 1 | Was ist KI? | 🤖 | #00d4ff |
| 2 | Wie lernt KI? | 🧠 | #a855f7 |
| 3 | Sprach-KI & LLMs | 💬 | #10b981 |
| 4 | Bild- & Kreativ-KI | 🎨 | #f59e0b |
| 5 | KI & Programmieren | 💻 | #ec4899 |
| 6 | KI & die Zukunft | 🚀 | #f43f5e |

Jedes Kapitel hat:
- 3 Lernabschnitte (mit Markdown-ähnlichem Text, **fett** wird gerendert)
- 4 Quiz-Fragen (Multiple Choice, mit Erklärung nach Antwort)
- Farbige Fortschrittsleiste

---

## Lernspiele (3 Stück)

1. **Wort-Vorhersager** 🎯 – Wie ein LLM: das wahrscheinlichste nächste Wort raten
2. **KI oder Mensch?** 🕵️ – Texte als KI- oder Menschengeschrieben erkennen
3. **KI-Trainer** 🏋️ – Daten in Kategorien sortieren (überwachtes Lernen simulieren)

---

## Fortschritt-Speicherung

### Aktuell (localStorage)
```js
const STORE_KEY = 'ki_lernwelt_v2'
// Struktur: { completed: {1: true, 2: true, ...}, scores: {1: {score: 3, total: 4}, ...} }
```

### Geplant (Supabase)
Sobald Supabase eingerichtet ist, soll der Fortschritt pro Benutzer in der Cloud gespeichert werden:

```sql
-- Tabelle bereits erstellt:
CREATE TABLE progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  completed JSONB DEFAULT '{}',
  scores JSONB DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Supabase-Setup

Die Datei `src/supabase.js` muss folgendes enthalten:
```js
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://DEINE-URL.supabase.co'
const SUPABASE_KEY = 'DEIN-ANON-KEY'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)
```

**Benötigte Supabase-Features:**
- Email/Passwort Auth (für Eltern/Lehrer-Accounts)
- Magic Link Login (einfacher für Kinder)
- Row Level Security (jeder sieht nur seine eigenen Daten)

---

## Lernvideos (geplant)

Für jedes der 6 Kapitel soll ein kurzes Lernvideo (3–5 Min.) entstehen.

**Workflow:**
1. Claude erstellt Videoskript (Sprecher-Text + Einblendungen + Zeitmarkierungen)
2. Video wird mit HeyGen oder Canva Video produziert
3. Upload zu YouTube (zunächst als „nicht gelistet")
4. YouTube-Player wird direkt in den Kapitel-Screen eingebettet

**Zielkanal:** YouTube-Kanal für deutschsprachige Kinder (Name noch offen)

**Einbettung in App:** Pro Kapitel ein Video-Button der einen eingebetteten YouTube-Player öffnet (Modal oder eigener Screen).

---

## Geplante Features (Backlog)

- [ ] Supabase Auth (Login/Registrierung)
- [ ] Fortschritt in Supabase speichern (statt localStorage)
- [ ] Lernvideos pro Kapitel einbetten (YouTube-Player)
- [ ] Benutzer-Avatare / Charaktere wählen
- [ ] Lernstreak (täglich lernen → Flamme 🔥)
- [ ] Eltern-/Lehreransicht (Fortschritt mehrerer Kinder)
- [ ] Mehr Minispiele pro Kapitel
- [ ] Kapitel-Zertifikate als Download (PDF)
- [ ] Mehr Kapitel: Robotik, Ethik vertieft, Programmieren mit Scratch

---

## Wichtige Designentscheidungen

1. **Alles auf Deutsch** – keine englischen UI-Elemente
2. **Keine externen UI-Libraries** (kein MUI, kein Chakra) – alles eigenes CSS
3. **Kein Router** – einfache State-basierte Navigation (für Einsteiger verständlich)
4. **Mobile-first** – die App ist primär fürs Smartphone gedacht
5. **Keine Werbung, keine Tracker** – kindgerecht und datenschutzkonform (DSGVO)
6. **Fortschritt nie verlieren** – bei Supabase-Fehler immer auf localStorage fallen

---

## Entwicklungs-Hinweise für Claude Code

- Immer **Deutsch** in der UI verwenden
- Beim Ändern der `App.jsx` bitte **alle bestehenden Kapitel und Spieledaten** erhalten
- CSS immer als **Inline-Styles oder Style-Tags** – keine externen CSS-Dateien
- Animationen über **CSS keyframes** in einem globalen `<style>` Tag in der Komponente
- Vor größeren Refactorings bitte kurz fragen
- Bei Supabase-Fehlern immer auf localStorage-Fallback zurückgreifen
- Kommentare im Code auf **Deutsch oder Englisch** (beides ok)

---

## Projektinhaber
Ferdinand – baut diese App für deutschsprachige Kinder (8–12 Jahre).
Technischer Hintergrund: Einsteiger, braucht klare Erklärungen zu Terminal-Befehlen.
Ziel: App öffentlich zugänglich machen, YouTube-Kanal mit Lernvideos aufbauen.

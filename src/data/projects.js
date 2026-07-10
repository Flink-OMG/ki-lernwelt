// ============================================================
// KI Lernwelt – Sommermissionen (Projekte-Tab)
// Inhaltsdatei: Hier werden alle Missionen gepflegt.
// Struktur pro Mission:
//   id, title, emoji, color, level (1=🌱 2=🌿 3=🌳), levelLabel,
//   duration, type ('solo' | 'familie'), briefing, learns[],
//   steps[] { title, text, prompt?, checkpoint? },
//   bonus { title, text, prompt? }, reflect[], badge { emoji, name }
// Texte unterstützen **fett** wie in den Kapiteln.
// ============================================================

export const PROJECTS = [

  // ------------------------------------------------------------
  // MISSION 1 – Witze-Maschine (🌱 Einsteiger, 30–60 Min)
  // ------------------------------------------------------------
  {
    id: 1,
    title: "Witze-Maschine",
    emoji: "😂",
    color: "#00d4ff",
    level: 1,
    levelLabel: "🌱 Einsteiger",
    duration: "30–60 Minuten",
    type: "solo",
    briefing: `Du baust eine Webseite mit einem großen Knopf. Jedes Mal, wenn man draufklickt, erscheint ein **zufälliger Witz** – aus DEINER eigenen Witzesammlung!\n\nDas ist übrigens genau das Prinzip, mit dem viele Programme arbeiten: Eine Liste von Dingen + Zufall = Überraschung! 🎲`,
    learns: [
      "Wie du ein Projekt in VS Code startest",
      "Wie Zufall im Code funktioniert",
      "Wie du Claude genau sagst, was du willst",
    ],
    steps: [
      {
        title: "Projekt-Ordner anlegen",
        text: `Erstelle einen neuen Ordner **witze-maschine** in deinem Projekte-Ordner. Öffne ihn in VS Code und starte Claude Code.`,
      },
      {
        title: "Deine Witze sammeln",
        text: `**Wichtig: Zuerst DU, dann der Computer!** Schreib deine **5 Lieblingswitze** auf – auf Papier oder in eine Textdatei.\n\nEs ist DEINE Maschine, also gehören DEINE Witze hinein. Frag auch mal die Familie nach ihrem besten Witz!`,
      },
      {
        title: "Die Maschine bauen lassen",
        text: `Jetzt kommt Claude ins Spiel. Nutze die Prompt-Karte – aber **ersetze den Platzhalter durch deine eigenen Witze!**`,
        prompt: `Erstelle eine Datei witze.html: eine Webseite mit dunklem Hintergrund und einem großen, bunten Knopf mit der Aufschrift "Neuer Witz!". Wenn man auf den Knopf klickt, erscheint zufällig einer dieser Witze in großer Schrift: [SCHREIBE HIER DEINE 5 WITZE HIN]`,
      },
      {
        title: "Testen!",
        text: `Öffne die Datei **witze.html** im Browser (Doppelklick auf die Datei). Klicke mindestens **10 Mal** auf den Knopf.\n\n🔍 Prüfe: Kommt jeder Witz irgendwann mal dran? Kommt manchmal derselbe zweimal hintereinander? (Das ist bei echtem Zufall normal!)`,
      },
      {
        title: "Verstehen, was da passiert",
        text: `Ein echter Programmierer versteht seinen Code! Frag Claude mit der Prompt-Karte – und lies die Antwort wirklich durch.`,
        prompt: `Erkläre mir Schritt für Schritt, wie der Zufall in meinem Code funktioniert. Erkläre es so, dass es ein Kind versteht, das gerade programmieren lernt.`,
      },
      {
        title: "Zeig deine Maschine!",
        text: `Hol jemanden aus der Familie und lass ihn einen Witz "ziehen". Erkläre in einem Satz, wie der Zufall funktioniert – mit deinen eigenen Worten!`,
        checkpoint: true,
      },
      {
        title: "Verschönern",
        text: `Jetzt darfst du kreativ werden: andere Farben? Ein Emoji, das bei jedem Witz wackelt? Ein lustiger Titel oben?\n\n**Regel: Ein Wunsch = ein Prompt.** Sag Claude immer nur EINE Änderung auf einmal – so behältst du den Überblick.`,
      },
    ],
    bonus: {
      title: "Witze-Kategorien",
      text: `Baue **zwei Knöpfe**: einen für Tierwitze 🐶 und einen für Schulwitze 🏫. Jeder Knopf zieht nur Witze aus seiner eigenen Liste. Dafür brauchst du mindestens 3 Witze pro Kategorie!`,
      prompt: `Erweitere meine Witze-Maschine: Ich möchte zwei Knöpfe haben – "Tierwitze" und "Schulwitze". Jeder Knopf soll nur zufällige Witze aus seiner eigenen Liste anzeigen. Hier sind meine Witze: [DEINE WITZE, SORTIERT NACH KATEGORIE]`,
    },
    reflect: [
      "Was war einfacher als gedacht – und was schwieriger?",
      "Hat Claude beim ersten Versuch alles richtig verstanden? Wenn nein: Wie hast du es korrigiert?",
      "Wo könntest du das Zufalls-Prinzip noch überall einbauen?",
    ],
    badge: { emoji: "😂", name: "Witze-Profi" },
  },

  // ------------------------------------------------------------
  // MISSION 2 – Mein Steckbrief (🌱 Einsteiger, 30–60 Min)
  // ------------------------------------------------------------
  {
    id: 2,
    title: "Mein Steckbrief",
    emoji: "🌟",
    color: "#10b981",
    level: 1,
    levelLabel: "🌱 Einsteiger",
    duration: "30–60 Minuten",
    type: "solo",
    briefing: `Du baust deine **eigene Webseite über dich**: mit deinem Avatar, deinen Hobbys und Fun Facts, die kaum jemand über dich weiß!\n\nSo eine "Über mich"-Seite ist das klassische erste Projekt von Webentwicklern auf der ganzen Welt. 🌍`,
    learns: [
      "Wie eine Webseite aufgebaut ist (Überschriften, Listen, Bilder)",
      "Wie du das Aussehen mit Farben und Stilen veränderst",
      "Was ins Internet gehört – und was privat bleibt",
    ],
    steps: [
      {
        title: "Projekt-Ordner anlegen",
        text: `Erstelle den Ordner **mein-steckbrief**, öffne ihn in VS Code und starte Claude Code.`,
      },
      {
        title: "Planen: Was kommt drauf?",
        text: `Schreib auf Papier auf:\n\n✏️ Dein Vorname oder Spitzname\n🎨 Deine 3 liebsten Hobbys\n🐾 Dein Lieblingstier\n💡 3 Fun Facts über dich\n\n🔒 **Wichtige Regel:** Kein Nachname, keine Adresse, keine Schule, keine Telefonnummer! Eine Webseite kann später mal im Internet landen – **private Infos bleiben privat.**`,
      },
      {
        title: "Die Seite bauen lassen",
        text: `Nutze die Prompt-Karte und setz deine Infos vom Papier ein.`,
        prompt: `Erstelle eine Datei steckbrief.html: eine bunte Webseite über mich. Oben ein großes Emoji als Avatar: [DEIN LIEBLINGS-EMOJI]. Darunter mein Name: [SPITZNAME]. Dann drei Bereiche: "Meine Hobbys" (als Liste), "Mein Lieblingstier" und "3 Fun Facts über mich". Hier sind meine Infos: [DEINE INFOS VOM PAPIER]`,
      },
      {
        title: "Anschauen und anpassen",
        text: `Öffne die Seite im Browser. Gefällt dir alles? Wahrscheinlich nicht alles – das ist normal!\n\n**Regel: Ein Wunsch = ein Prompt.** Zum Beispiel: "Mach den Hintergrund dunkelblau" oder "Mach die Überschrift größer".`,
      },
      {
        title: "Verstehen: Was ist HTML?",
        text: `Schau dir die Datei **steckbrief.html** in VS Code an. Siehst du die spitzen Klammern wie \\<h1\\> und \\<li\\>? Frag Claude, was die bedeuten.`,
        prompt: `Schau dir meine steckbrief.html an und erkläre mir die 5 wichtigsten HTML-Elemente darin. Was bedeuten die spitzen Klammern? Erkläre es kindgerecht.`,
      },
      {
        title: "Zeig deine Seite!",
        text: `Präsentiere deinen Steckbrief der Familie. Extra-Aufgabe: Zeig auf ein Element der Seite und erkläre, wie es im HTML-Code heißt!`,
        checkpoint: true,
      },
    ],
    bonus: {
      title: "Animation einbauen",
      text: `Lass dein Avatar-Emoji **schweben oder wackeln** – mit einer CSS-Animation! Oder baue eine zweite Seite ("Meine Lieblingsspiele") und verlinke sie mit deinem Steckbrief.`,
      prompt: `Füge meinem Steckbrief eine CSS-Animation hinzu: Das große Emoji oben soll sanft auf und ab schweben, so als würde es fliegen. Erkläre mir danach kurz, wie die Animation funktioniert.`,
    },
    reflect: [
      "Warum gehören manche Infos nicht auf eine Webseite?",
      "Welches HTML-Element hast du dir gemerkt und was macht es?",
      "Was würdest du auf deiner Seite als Nächstes ändern?",
    ],
    badge: { emoji: "🌟", name: "Webseiten-Baumeister" },
  },

  // ------------------------------------------------------------
  // MISSION 3 – Fang das Emoji (🌿 Fortgeschritten, 1–2 Nachmittage)
  // ------------------------------------------------------------
  {
    id: 3,
    title: "Fang das Emoji",
    emoji: "🎯",
    color: "#a855f7",
    level: 2,
    levelLabel: "🌿 Fortgeschritten",
    duration: "1–2 Nachmittage",
    type: "solo",
    briefing: `Du baust dein **erstes richtiges Spiel**: Ein Emoji taucht an zufälligen Stellen auf dem Bildschirm auf – fang es mit einem Klick, bevor es wieder verschwindet! Jeder Treffer gibt einen Punkt, und nach 30 Sekunden ist Schluss.\n\nAm Ende gibt's ein **Familien-Turnier**. 🏆`,
    learns: [
      "Wie Spiele funktionieren: Punkte, Timer, Game Over",
      "Wie du Fehler findest und Claude richtig beschreibst",
      "Dass große Projekte in kleinen Schritten entstehen",
    ],
    steps: [
      {
        title: "Projekt-Ordner anlegen",
        text: `Erstelle den Ordner **fang-das-emoji**, öffne ihn in VS Code und starte Claude Code.`,
      },
      {
        title: "Dein Spiel planen",
        text: `Entscheide, bevor du baust:\n\n🎯 Welches Emoji soll man fangen? (z.B. 🐭, 👾, 🍩...)\n⏱️ Wie lange bleibt es an einer Stelle? (Tipp: 1 Sekunde ist schon schwer!)\n🏷️ Wie soll dein Spiel heißen?`,
      },
      {
        title: "Das Grundspiel bauen",
        text: `Erst mal nur das Wichtigste – **ohne** Timer und Schnickschnack. Kleine Schritte!`,
        prompt: `Erstelle eine Datei spiel.html: Ein Spiel mit dunklem Hintergrund. Ein [DEIN EMOJI] erscheint an einer zufälligen Stelle auf dem Bildschirm. Wenn ich es anklicke, bekomme ich einen Punkt und es springt sofort an eine neue zufällige Stelle. Oben soll mein Punktestand stehen.`,
      },
      {
        title: "Testen und Fehler melden wie ein Profi",
        text: `Spiel dein Spiel! Klappt etwas nicht? Dann lerne jetzt die **wichtigste Programmierer-Fähigkeit**: Fehler genau beschreiben.\n\n👎 Schlecht: "Es geht nicht!"\n👍 Gut: "Wenn ich auf das Emoji klicke, bekomme ich keinen Punkt. Ich erwarte, dass der Zähler von 0 auf 1 springt."\n\nJe genauer du beschreibst **was passiert** und **was du erwartet hast**, desto schneller findet Claude den Fehler!`,
      },
      {
        title: "Timer einbauen",
        text: `Jetzt kommt der Zeitdruck ins Spiel!`,
        prompt: `Erweitere mein Spiel: Es soll einen Countdown von 30 Sekunden geben, gut sichtbar oben. Das Emoji soll außerdem von selbst alle [DEINE ZEIT] Sekunden an eine neue Stelle springen, auch ohne Klick. Wenn die Zeit abgelaufen ist, soll das Spiel stoppen.`,
      },
      {
        title: "Game-Over-Bildschirm",
        text: `Was passiert, wenn die Zeit um ist? Bau einen richtigen Abschluss!`,
        prompt: `Wenn die Zeit abgelaufen ist, soll ein Game-Over-Bildschirm erscheinen: "Zeit abgelaufen!" mit meiner Punktzahl groß in der Mitte und einem Knopf "Nochmal spielen", der das Spiel neu startet.`,
      },
      {
        title: "Zwischenstand zeigen",
        text: `Zeig dein Spiel jemandem aus der Familie und lass ihn eine Runde spielen. Frag: Was würdest du am Spiel noch verbessern? Such dir **eine** Idee aus und setz sie mit Claude um.`,
        checkpoint: true,
      },
      {
        title: "Familien-Turnier! 🏆",
        text: `Jeder in der Familie spielt **3 Runden**, der beste Versuch zählt. Schreib die Ergebnisse auf. Wer ist der Emoji-Fang-Champion? (Psst: Du hast einen Heimvorteil – du kennst das Spiel am besten!)`,
        checkpoint: true,
      },
    ],
    bonus: {
      title: "Highscore + Schwierigkeitsstufen",
      text: `Zwei Profi-Erweiterungen:\n\n1️⃣ Ein **Highscore, der gespeichert bleibt** – auch wenn man die Seite neu lädt!\n2️⃣ **Drei Schwierigkeitsstufen** zur Auswahl: Leicht 🐢, Mittel 🐇, Schwer ⚡ (das Emoji springt immer schneller).`,
      prompt: `Erweitere mein Spiel um einen Highscore, der mit localStorage gespeichert wird und auch nach dem Neuladen der Seite noch da ist. Erkläre mir danach kindgerecht, was localStorage ist und wo der Wert gespeichert wird.`,
    },
    reflect: [
      "Welchen Fehler hast du gefunden und wie hast du ihn Claude beschrieben?",
      "Warum ist es schlau, das Spiel in kleinen Schritten zu bauen statt alles auf einmal?",
      "Was macht dein Spiel schwer oder leicht – welche 'Stellschrauben' gibt es?",
    ],
    badge: { emoji: "🎯", name: "Spiele-Entwickler" },
  },

  // ------------------------------------------------------------
  // MISSION 4 – Baue dein eigenes Quiz (🌿 Fortgeschritten, 1–2 Nachmittage)
  // ------------------------------------------------------------
  {
    id: 4,
    title: "Baue dein eigenes Quiz",
    emoji: "🧠",
    color: "#f59e0b",
    level: 2,
    levelLabel: "🌿 Fortgeschritten",
    duration: "1–2 Nachmittage",
    type: "solo",
    briefing: `Du kennst die Quizze hier in der KI Lernwelt – jetzt baust du **dein eigenes Quiz** zu DEINEM Lieblingsthema! Fußball, Pferde, Minecraft, Dinosaurier, Weltraum... du bist der Experte.\n\nDas Beste: Danach weißt du, wie diese App hier unter der Haube ungefähr funktioniert! 🔧`,
    learns: [
      "Wie man Wissen in Fragen und Daten verwandelt",
      "Wie ein Quiz-Programm Antworten prüft",
      "Dass DU der Experte bist – Claude ist nur der Helfer",
    ],
    steps: [
      {
        title: "Projekt-Ordner anlegen",
        text: `Erstelle den Ordner **mein-quiz**, öffne ihn in VS Code und starte Claude Code.`,
      },
      {
        title: "Dein Expertenthema wählen",
        text: `Wähle ein Thema, bei dem DU dich richtig gut auskennst. Das ist wichtig: **Du schreibst die Fragen selbst – nicht Claude!**\n\nWarum? Claude kennt dein Lieblingsthema nicht so gut wie du – und macht manchmal Fehler (erinnerst du dich an **Halluzinationen** aus Kapitel 3?). Der Experte bist du!`,
      },
      {
        title: "Fragen schreiben",
        text: `Schreib **6 bis 8 Fragen** auf – Papier oder Textdatei. Für jede Frage brauchst du:\n\n❓ Die Frage\n🅰️ 4 Antwortmöglichkeiten (nur eine richtig!)\n💡 Eine kurze Erklärung, warum die Antwort stimmt\n\n**Profi-Tipp:** Die falschen Antworten sollen nicht zu leicht sein. "Wie viele Beine hat ein Pferd? – A: 4, B: 100" ist langweilig! 😄`,
      },
      {
        title: "Das Quiz bauen lassen",
        text: `Jetzt darf Claude ran – mit deinen Fragen!`,
        prompt: `Erstelle eine Datei quiz.html: ein Quiz zum Thema [DEIN THEMA]. Es zeigt immer eine Frage mit 4 Antwort-Knöpfen. Nach dem Klick wird die richtige Antwort grün und falsche rot markiert, und eine Erklärung erscheint. Dann geht es mit einem "Weiter"-Knopf zur nächsten Frage. Am Ende wird mein Punktestand angezeigt. Hier sind meine Fragen mit Antworten und Erklärungen: [DEINE FRAGEN VOM PAPIER]`,
      },
      {
        title: "Selbst testen",
        text: `Spiel dein Quiz komplett durch – und zwar **zweimal**: Einmal mit allen richtigen Antworten, einmal mit absichtlich falschen. Funktioniert beides? Werden Punkte richtig gezählt?`,
      },
      {
        title: "Der große Test",
        text: `Lass jemanden aus der Familie dein Quiz spielen! Beobachte still: Versteht er alle Fragen? Wo muss er lange überlegen? Danach darfst du eine Frage verbessern, die zu leicht oder unklar war.`,
        checkpoint: true,
      },
    ],
    bonus: {
      title: "Auswertung mit Prozent",
      text: `Am Ende soll dein Quiz ausrechnen, **wie viel Prozent** richtig waren – und je nach Ergebnis anders reagieren: 🏆 ab 90%, 😎 ab 70%, 💪 ab 50%, 📚 darunter. Frag Claude danach, wie man Prozent ausrechnet!`,
      prompt: `Erweitere mein Quiz: Am Ende soll stehen, wie viel Prozent der Fragen ich richtig hatte. Je nach Ergebnis soll ein anderes Emoji und ein anderer Spruch erscheinen: ab 90% ein Pokal, ab 70% cool, ab 50% motivierend, darunter aufmunternd. Erkläre mir danach, wie die Prozentrechnung im Code funktioniert.`,
    },
    reflect: [
      "Warum war es wichtig, dass DU die Fragen geschrieben hast und nicht Claude?",
      "Was passiert im Code, wenn man auf eine Antwort klickt? Erkläre es in eigenen Worten.",
      "Fällt dir auf, dass die KI Lernwelt genauso funktioniert? Fragen + Antworten + Erklärungen sind auch hier nur Daten!",
    ],
    badge: { emoji: "🧠", name: "Quiz-Meister" },
  },

  // ------------------------------------------------------------
  // MISSION 5 – Trainiere deine eigene KI (🌿 Fortgeschritten, 1–2 Nachmittage)
  // ------------------------------------------------------------
  {
    id: 5,
    title: "Trainiere deine eigene KI",
    emoji: "🤖",
    color: "#ec4899",
    level: 2,
    levelLabel: "🌿 Fortgeschritten",
    duration: "1–2 Nachmittage",
    type: "solo",
    briefing: `In Kapitel 2 hast du gelernt, wie KI trainiert wird. Jetzt machst du es **selbst**: Du trainierst eine echte Bild-KI, die zwei Gegenstände unterscheiden kann – mit deiner Kamera! Danach baust du sie in deine eigene Webseite ein.\n\nDu brauchst: einen Laptop mit Kamera und zwei Gegenstände (z.B. einen Stift und eine Schere).`,
    learns: [
      "Wie überwachtes Lernen in echt funktioniert (Kapitel 2 zum Anfassen!)",
      "Warum Trainingsdaten so wichtig sind",
      "Wie man eine fertige KI in eine Webseite einbaut",
    ],
    steps: [
      {
        title: "Teachable Machine öffnen",
        text: `Öffne im Browser: **teachablemachine.withgoogle.com** → "Los geht's" → **Bildprojekt** → Standard-Bildmodell.\n\n📸 Die Seite fragt nach Kamera-Erlaubnis – **hol dazu erst Mama oder Papa dazu!**`,
        checkpoint: true,
      },
      {
        title: "Zwei Klassen anlegen",
        text: `Wähle zwei Gegenstände, die sich gut unterscheiden. Benenne die zwei Klassen um, z.B. "Stift" und "Schere".\n\nDas sind deine **Labels** – genau wie in Kapitel 2: "Foto A = Hund, Foto B = Katze"!`,
      },
      {
        title: "Trainingsdaten sammeln",
        text: `Mach mit der Kamera **mindestens 30 Fotos pro Gegenstand** – und zwar schlau:\n\n🔄 Aus verschiedenen Richtungen\n📏 Nah und weit weg\n💡 Heller und dunkler gehalten\n\nJe **vielfältiger** deine Daten, desto klüger deine KI. Erinnerst du dich? "Je mehr gute Daten, desto klüger die KI!"`,
      },
      {
        title: "Trainieren und testen",
        text: `Klicke auf **"Modell trainieren"** und warte kurz. Dann halte deine Gegenstände vor die Kamera – die KI zeigt live an, was sie erkennt!\n\n🧪 **Wichtiges Experiment:** Halte jetzt einen DRITTEN Gegenstand vor die Kamera, den die KI nie gesehen hat (z.B. eine Banane). Was passiert? 🍌`,
      },
      {
        title: "Das Experiment verstehen",
        text: `Die KI hat bei der Banane trotzdem "Stift" oder "Schere" angezeigt – mit ein paar Prozent Sicherheit. Warum?\n\n**Eine KI kennt nur, was sie gelernt hat!** Sie MUSS sich zwischen ihren zwei Klassen entscheiden – "keine Ahnung" hat sie nie gelernt. Das ist eine der wichtigsten Schwächen von KI. Merk dir das gut!`,
      },
      {
        title: "Modell exportieren",
        text: `Klicke auf **"Modell exportieren"** → Tab "Tensorflow.js" → **"Modell hochladen"**. Du bekommst einen Link (er beginnt mit https://teachablemachine.withgoogle.com/models/...). Kopiere ihn!`,
      },
      {
        title: "In deine Webseite einbauen",
        text: `Erstelle den Ordner **meine-ki** in VS Code, starte Claude Code und nutze die Prompt-Karte mit deinem Link.`,
        prompt: `Erstelle eine Datei meine-ki.html: eine Webseite, die mein Teachable-Machine-Modell nutzt. Hier ist mein Modell-Link: [DEIN LINK]. Die Seite soll meine Kamera zeigen und live anzeigen, welchen Gegenstand die KI erkennt – groß und bunt, mit dem Namen der Klasse. Titel der Seite: "Meine eigene KI"`,
      },
      {
        title: "Die große KI-Show",
        text: `Führe deine KI der Familie vor! Lass sie raten, wie viele Fotos du gebraucht hast. Zeig auch das Banane-Experiment 🍌 und erkläre, warum die KI dabei versagt.`,
        checkpoint: true,
      },
    ],
    bonus: {
      title: "Drei Klassen + Sicherheits-Anzeige",
      text: `Trainiere dein Modell neu mit einer **dritten Klasse** – zum Beispiel "Nichts" (leerer Hintergrund). So lernt deine KI eine Art "keine Ahnung"! Zeig außerdem auf deiner Webseite an, **wie sicher** sich die KI ist (in Prozent).`,
      prompt: `Erweitere meine-ki.html: Zeige zusätzlich als Balken an, wie sicher sich die KI bei ihrer Erkennung ist – in Prozent für jede Klasse. Der sicherste Wert soll farbig hervorgehoben werden.`,
    },
    reflect: [
      "Was sind bei deiner KI die Trainingsdaten und was die Labels? (Denk an Kapitel 2!)",
      "Warum hat die KI bei der Banane trotzdem eine Antwort gegeben?",
      "Wo könnte so eine Bild-Erkennung im echten Leben nützlich sein – und wo gefährlich?",
    ],
    badge: { emoji: "🤖", name: "KI-Trainer" },
  },

  // ------------------------------------------------------------
  // MISSION 6 – Text-Adventure (🌳 Profi, mehrere Tage)
  // ------------------------------------------------------------
  {
    id: 6,
    title: "Text-Adventure",
    emoji: "📖",
    color: "#f43f5e",
    level: 3,
    levelLabel: "🌳 Profi",
    duration: "Mehrere Tage",
    type: "solo",
    briefing: `Du baust ein **Abenteuerspiel zum Durchklicken**: Der Spieler liest deine Geschichte und trifft Entscheidungen – jede Entscheidung führt zu einer anderen Szene. Wie ein Buch, in dem DU bestimmst, wie es weitergeht!\n\nDas ist deine bisher größte Mission. Geheimnis des Erfolgs: **Erst planen, dann bauen – Tag für Tag.**`,
    learns: [
      "Wie man ein großes Projekt über mehrere Tage plant",
      "Wie Verzweigungen funktionieren (wenn A, dann Szene X)",
      "Geschichten erzählen + Programmieren = Gamedesign!",
    ],
    steps: [
      {
        title: "Deine Geschichte erfinden",
        text: `**Noch kein Computer!** Nimm Papier und Stift und beantworte:\n\n🦸 Wer ist der Held? (Der Spieler selbst? Ein Tier? Ein Astronaut?)\n🗺️ Wo spielt die Geschichte? (Dschungel, Raumschiff, verlassene Schule...)\n🎯 Was ist das Ziel? (Schatz finden, entkommen, jemanden retten...)`,
      },
      {
        title: "Den Story-Baum zeichnen",
        text: `Zeichne deine Geschichte als **Baum** auf ein großes Blatt:\n\n⬜ Jedes Kästchen = eine Szene\n➡️ Jeder Pfeil = eine Entscheidung\n\nRegeln für den Anfang: **mindestens 2 Entscheidungen** und **mindestens 2 verschiedene Enden** (ein gutes 🏆 und ein schlechtes 💀). Nicht zu groß planen – 6 bis 8 Szenen reichen völlig!`,
      },
      {
        title: "Plan-Besprechung",
        text: `Zeig deinen Story-Baum, **bevor** du baust! Erkläre: Wo beginnt die Geschichte, welche Wege gibt es, wie sind die Enden? Profi-Entwickler besprechen ihre Pläne auch immer erst im Team.`,
        checkpoint: true,
      },
      {
        title: "Die erste Szene bauen",
        text: `Jetzt geht's los – aber nur mit dem Anfang!`,
        prompt: `Erstelle eine Datei abenteuer.html für ein Text-Adventure. Es zeigt immer eine Szene: einen Erzähltext und darunter Entscheidungs-Knöpfe. Baue erst mal nur die Start-Szene mit 2 Entscheidungen, die zu 2 verschiedenen Folgeszenen führen. Der Stil: dunkler Hintergrund, Text gut lesbar, passende Emojis. Hier ist meine Start-Szene: [DEIN TEXT + DIE 2 ENTSCHEIDUNGEN + WAS DANACH PASSIERT]`,
      },
      {
        title: "Szene für Szene erweitern",
        text: `Bau jetzt jeden Tag ein paar Szenen von deinem Story-Baum ein. **Immer nur 1–2 Szenen pro Prompt** – dann behältst du die Kontrolle.\n\n✅ Hak auf deinem Papier-Baum ab, welche Szenen schon im Spiel sind!`,
        prompt: `Füge meinem Abenteuer eine neue Szene hinzu: Wenn der Spieler in Szene [X] die Entscheidung [Y] wählt, kommt er zu dieser Szene: [DEIN TEXT + ENTSCHEIDUNGEN]`,
      },
      {
        title: "Die Enden einbauen",
        text: `Baue deine mindestens 2 Enden ein. Ein Ende braucht einen besonderen Bildschirm – groß und deutlich: "🏆 GESCHAFFT!" oder "💀 GAME OVER" – und natürlich einen Knopf "Nochmal von vorne".`,
      },
      {
        title: "Testen lassen",
        text: `Lass dein Geschwister oder deine Eltern das Abenteuer spielen – **ohne zu helfen!** Beobachte: Verstehen sie die Geschichte? Finden sie beide Enden? Notiere, was verwirrend war, und verbessere EINE Sache.`,
        checkpoint: true,
      },
      {
        title: "Premiere! 🎬",
        text: `Großes Familien-Spielen: Alle zusammen spielen dein Abenteuer am Fernseher oder Laptop und stimmen bei jeder Entscheidung ab! Du bist der Spielleiter.`,
        checkpoint: true,
      },
    ],
    bonus: {
      title: "Inventar-System",
      text: `Die Königsklasse: Der Spieler kann unterwegs **Gegenstände einsammeln** (z.B. einen Schlüssel 🗝️) – und nur wer den Gegenstand hat, kann später bestimmte Wege gehen ("Die Tür ist verschlossen... hast du den Schlüssel?"). Dafür muss sich dein Spiel etwas MERKEN – frag Claude, wie das geht!`,
      prompt: `Erweitere mein Abenteuer um ein Inventar: In Szene [X] kann der Spieler einen [GEGENSTAND] einsammeln. In Szene [Y] gibt es eine Entscheidung, die nur funktioniert, wenn der Spieler den Gegenstand hat – sonst erscheint ein anderer Text. Das Inventar soll oben klein angezeigt werden. Erkläre mir danach, wie sich das Spiel den Gegenstand merkt.`,
    },
    reflect: [
      "Was war schwieriger: die Geschichte ausdenken oder sie bauen?",
      "Hat dir der Story-Baum geholfen? Was wäre ohne Plan passiert?",
      "Welche Entscheidung in deinem Spiel finden die Spieler am spannendsten – und warum?",
    ],
    badge: { emoji: "📖", name: "Geschichten-Programmierer" },
  },

  // ------------------------------------------------------------
  // MISSION 7 – Ferientagebuch (🌳 Profi, Familie, mehrere Tage)
  // ------------------------------------------------------------
  {
    id: 7,
    title: "Ferientagebuch",
    emoji: "🏖️",
    color: "#38bdf8",
    level: 3,
    levelLabel: "🌳 Profi",
    duration: "Den ganzen Sommer (immer wieder)",
    type: "familie",
    briefing: `**Gemeinsam-Mission für die ganze Familie!** Ihr baut zusammen EINE Webseite: euer Ferientagebuch. Jeder schreibt eigene Einträge über Ausflüge, beste Momente und Ferien-Erlebnisse – und am Ende des Sommers habt ihr eine Erinnerung für immer. 📔\n\nNebenbei lernt ihr, wie **echte Entwickler-Teams** zusammenarbeiten, ohne sich gegenseitig die Arbeit kaputtzumachen.`,
    learns: [
      "Wie mehrere Leute an EINEM Projekt arbeiten",
      "Was 'Speicherpunkte' (Commits) sind und wozu Git gut ist",
      "Dranbleiben: ein Projekt über Wochen wachsen lassen",
    ],
    steps: [
      {
        title: "Familien-Planung",
        text: `Setzt euch zusammen und entscheidet:\n\n📔 Wie soll euer Tagebuch heißen?\n🎨 Welche Farben/welcher Stil? (Strand? Weltraum? Dschungel?)\n✍️ Was kommt in einen Eintrag? (Vorschlag: Datum, Titel, Text, Foto oder Emoji, Sterne-Bewertung des Tages)`,
        checkpoint: true,
      },
      {
        title: "Das Grundgerüst bauen",
        text: `Papa/Mama legt den Projekt-Ordner **ferientagebuch** an. Baut die Startseite **gemeinsam** – ein Kind tippt den Prompt, alle entscheiden mit!`,
        prompt: `Erstelle eine Datei index.html: unser Familien-Ferientagebuch mit dem Titel "[EUER NAME]". Design: [EUER STIL]. Die Einträge sollen als Karten untereinander stehen, die neuesten oben. Jede Karte hat: Datum, Titel, Text, ein großes Emoji und eine Sterne-Bewertung (1-5 Sterne). Baue 1 Beispiel-Eintrag ein, damit wir sehen wie es aussieht.`,
      },
      {
        title: "Speicherpunkte verstehen (Git!)",
        text: `Bevor alle mitmachen, lernt ihr den wichtigsten Team-Trick: **Git**.\n\nStellt euch Git wie **Speicherpunkte in einem Videospiel** vor: Nach jedem guten Schritt speichert man ab. Geht später etwas schief, springt man einfach zum letzten Speicherpunkt zurück – nichts ist je verloren!\n\nBittet Claude Code: "Richte Git für dieses Projekt ein und mache einen ersten Commit." Ab jetzt gilt: **Nach jedem neuen Eintrag ein Commit!**`,
      },
      {
        title: "Jeder schreibt seinen ersten Eintrag",
        text: `Jetzt seid ihr Kinder dran – **jeder für sich**: Schreib deinen ersten Tagebuch-Eintrag über einen Ferientag. Sag Claude Code, was der Eintrag enthalten soll. Danach: Commit als Speicherpunkt!\n\n**Team-Regel:** Immer nur EINER arbeitet am Tagebuch, nie beide gleichzeitig. So kommt ihr euch nicht in die Quere.`,
        prompt: `Füge einen neuen Eintrag oben im Tagebuch hinzu: Datum [DATUM], Titel "[DEIN TITEL]", Sterne: [1-5]. Der Text: [DEIN ERLEBNIS IN 3-5 SÄTZEN]. Passendes Emoji: [EMOJI]. Danach mache bitte einen Git-Commit mit einer kurzen Beschreibung.`,
      },
      {
        title: "Die Sommer-Routine",
        text: `Ab jetzt läuft das Tagebuch den ganzen Sommer:\n\n🗓️ Nach jedem Ausflug oder besonderen Tag schreibt jemand einen Eintrag\n💾 Nach jedem Eintrag: Commit!\n🔍 Schaut ab und zu gemeinsam durch, was schon zusammengekommen ist\n\n**Ziel: Mindestens 10 Einträge bis zum Ferienende!**`,
      },
      {
        title: "Zeitreise mit Git",
        text: `Wenn ihr ein paar Einträge habt, probiert die Superkraft aus: Bittet Claude Code, euch die **Liste aller Speicherpunkte** zu zeigen (git log). Ihr seht die ganze Geschichte eures Tagebuchs – wer wann was gemacht hat. Wie eine Zeitmaschine! ⏰`,
      },
      {
        title: "Sommer-Finale",
        text: `Am Ende der Ferien: Schaut euch das ganze Tagebuch zusammen am Fernseher an! Jeder liest seinen Lieblingseintrag vor. Papa entscheidet: Soll das Tagebuch (ohne private Infos!) online gehen wie die KI Lernwelt? 🚀`,
        checkpoint: true,
      },
    ],
    bonus: {
      title: "Ausflugs-Landkarte",
      text: `Baut eine **Landkarte** in euer Tagebuch ein, auf der alle Ausflugsorte markiert sind! Oder: eine Statistik-Box oben, die automatisch zählt – wie viele Einträge, wie viele 5-Sterne-Tage, wer hat am meisten geschrieben?`,
      prompt: `Füge oben im Tagebuch eine Statistik-Box hinzu, die automatisch zählt: Anzahl der Einträge, Anzahl der 5-Sterne-Tage und die durchschnittliche Sterne-Bewertung unseres Sommers.`,
    },
    reflect: [
      "Warum sind Speicherpunkte (Commits) im Team so wichtig?",
      "Was war schwieriger: alleine bauen oder im Team? Was war schöner?",
      "Welcher Ferientag hat die meisten Sterne verdient – und hätte er ohne Tagebuch-Eintrag eine Erinnerung hinterlassen?",
    ],
    badge: { emoji: "🏖️", name: "Team-Entwickler" },
  },

  // ------------------------------------------------------------
  // MISSION 8 – Euer Kapitel für KI Lernwelt (🌳 Profi, Familie, Abschluss)
  // ------------------------------------------------------------
  {
    id: 8,
    title: "Euer Kapitel für KI Lernwelt",
    emoji: "🏆",
    color: "#fbbf24",
    level: 3,
    levelLabel: "🌳 Profi · Abschluss-Mission",
    duration: "Mehrere Tage",
    type: "familie",
    briefing: `Die **Abschluss-Mission des Sommers**: Ihr schreibt ein ECHTES neues Kapitel für diese App hier – die KI Lernwelt! Mit euren Texten, euren Quizfragen. Und am Ende wird es live geschaltet, sodass es wirklich in der App erscheint. 🌍\n\nIhr seid dann nicht mehr nur Nutzer dieser App – ihr seid ihre **Entwickler**.`,
    learns: [
      "Wie man selbst Lerninhalte erstellt (der beste Weg, etwas WIRKLICH zu verstehen!)",
      "Wie diese App im Code aufgebaut ist",
      "Wie eine Webseite live ins Internet kommt (Deployment)",
    ],
    steps: [
      {
        title: "Euer Thema wählen",
        text: `Familienkonferenz! Wählt ein KI-Thema, das in der Lernwelt noch fehlt und EUCH interessiert. Ideen:\n\n🤖 Roboter – KI mit Körper\n🎮 KI in Videospielen\n🕵️ Deepfakes erkennen\n🚗 Selbstfahrende Autos\n🏠 Smarte Geräte zu Hause\n\nOder etwas ganz Eigenes!`,
        checkpoint: true,
      },
      {
        title: "Experten werden",
        text: `Bevor ihr schreibt, müsst ihr das Thema verstehen! Recherchiert gemeinsam: Fragt Claude, schaut ein Kinder-Erklärvideo, lest nach.\n\n⚠️ **Denkt an Kapitel 3:** KI kann halluzinieren! Prüft wichtige Fakten in einer zweiten Quelle, bevor sie in euer Kapitel kommen.`,
      },
      {
        title: "Die 3 Abschnitte schreiben",
        text: `Jedes Kapitel der Lernwelt hat **3 Abschnitte**. Teilt euch auf: Jedes Kind übernimmt einen Abschnitt, einen macht ihr zusammen.\n\n**Wichtigste Regel:** IHR bestimmt den Inhalt und die Beispiele – Claude hilft nur beim Formulieren! Schreibt so, wie ihr es selbst gern lesen würdet: mit Vergleichen aus eurem Alltag, Emojis und Spaßfakten.`,
        prompt: `Ich schreibe einen Lernabschnitt für Kinder (8-12 Jahre) zum Thema [EUER ABSCHNITT]. Hier sind meine Stichpunkte und Beispiele: [EURE NOTIZEN]. Hilf mir, daraus einen Text zu machen, der so klingt wie ich – kindgerecht, mit Emojis, nicht länger als 150 Wörter. Ändere meine Beispiele nicht!`,
      },
      {
        title: "4 Quizfragen ausdenken",
        text: `Denkt euch **4 Quizfragen** zu eurem Kapitel aus – wie in Mission 4: Frage, 4 Antworten, Erklärung. Testet die Fragen gegenseitig: Kann das andere Kind sie nach dem Lesen eurer Abschnitte beantworten? Wenn nicht: Frage oder Text verbessern!`,
      },
      {
        title: "Blick hinter die Kulissen",
        text: `Papa zeigt euch jetzt den **echten Code** der KI Lernwelt: Wie sieht ein Kapitel in der Datei aus? Wo stehen die Texte, wo die Quizfragen?\n\nÜberraschung: Es sieht fast genauso aus wie euer Quiz aus Mission 4! 🤯 Sucht gemeinsam aus: Welches Emoji und welche Farbe bekommt euer Kapitel?`,
        checkpoint: true,
      },
      {
        title: "Das Kapitel einbauen",
        text: `Jetzt wird es ernst: Baut euer Kapitel **gemeinsam mit Papa** in den Code ein. Ein Kind diktiert Claude Code den Auftrag, alle kontrollieren das Ergebnis in der Vorschau. Prüft alles doppelt: Tippfehler? Stimmen die richtigen Antworten?`,
      },
      {
        title: "3... 2... 1... LIVE! 🚀",
        text: `Der große Moment: Papa pusht euer Kapitel und die App wird automatisch neu veröffentlicht. Wartet kurz... und dann öffnet die KI Lernwelt: **Euer Kapitel ist echt drin!**\n\nMacht das Quiz eures eigenen Kapitels und feiert – ihr habt es euch verdient. Ihr seid jetzt offizielle Lernwelt-Entwickler! 🎉`,
        checkpoint: true,
      },
    ],
    bonus: {
      title: "Die Lernwelt wächst weiter",
      text: `Euer Kapitel hat noch keine animierte Visualisierung wie die anderen? Überlegt euch eine Idee: Was könnte man bei eurem Thema animieren? Skizziert es auf Papier und baut es mit Papa und Claude Code als nächstes Familienprojekt!`,
    },
    reflect: [
      "Habt ihr euer Thema jetzt besser verstanden als vorher? Warum lernt man beim Erklären so viel?",
      "Was war anders, als am ECHTEN Code der App zu arbeiten statt an einem eigenen Projekt?",
      "Welches Kapitel sollte die Lernwelt als nächstes bekommen – und traut ihr euch das alleine zu?",
    ],
    badge: { emoji: "🏆", name: "Lernwelt-Legende" },
  },

];

// Level-Beschriftungen für die Übersicht
export const LEVELS = [
  { id: 1, label: "🌱 Einsteiger", desc: "Kurze Missionen zum Warmwerden" },
  { id: 2, label: "🌿 Fortgeschritten", desc: "Richtige Projekte – 1 bis 2 Nachmittage" },
  { id: 3, label: "🌳 Profi", desc: "Große Missionen über mehrere Tage" },
];

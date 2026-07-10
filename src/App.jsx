import { useState, useEffect, useRef } from "react";
import { getVisualization } from "./components/Visualizations";
import { supabase } from "./supabase";
import { ProjectsView, ProjectView } from "./components/Projects";
import { PROJECTS, LEVELS } from "./data/projects";

const CHAPTERS = [
  {
    id:1, title:"Was ist KI?", subtitle:"Dein erster Schritt in die KI-Welt",
    emoji:"🤖", color:"#00d4ff", dark:"#0055cc",
    sections:[
      { title:"Die einfache Erklärung", icon:"💡", content:`Stell dir vor, du bringst deinem Hund bei, auf „Sitz!" zu hören. Du zeigst es ihm viele Male, gibst Leckerlis wenn es klappt – und irgendwann kann er es immer besser!\n\n**Künstliche Intelligenz (KI)** funktioniert ähnlich: Ein Computer lernt aus vielen Beispielen und Daten und wird dabei immer klüger.\n\n🔵 **Normaler Computer:** Befolgt nur exakte Anweisungen – wie ein Kochrezept. Keine Anweisung? Kein Ergebnis.\n\n🟢 **KI-Computer:** Lernt selbst aus Erfahrungen und kann neue, unbekannte Situationen meistern!\n\nDas Wort „künstlich" bedeutet: von Menschen erschaffen. Die KI denkt nicht wirklich – aber sie verhält sich so, als ob sie es tut!` },
      { title:"KI ist überall!", icon:"🌍", content:`Du nutzt KI wahrscheinlich jeden Tag – ohne es zu wissen!\n\n🎵 **Spotify / Apple Music** – empfiehlt Lieder, die dir gefallen könnten\n\n📸 **Handykamera** – erkennt Gesichter automatisch beim Fotografieren\n\n🎮 **Videospiele** – Gegner passen sich an deinen Spielstil an\n\n🗣️ **Siri & Alexa** – verstehen deine gesprochene Sprache\n\n🔍 **Google** – findet die besten Suchergebnisse für dich\n\n🎬 **Netflix & YouTube** – empfehlen Videos nach deinem Geschmack\n\n🚗 **Google Maps** – findet die schnellste Route in Echtzeit` },
      { title:"Die Geschichte der KI", icon:"📚", content:`Die Idee von „denkenden Maschinen" ist gar nicht so neu!\n\n🕰️ **1950** – Mathematiker Alan Turing fragt: „Können Maschinen denken?" und erfindet den Turing-Test.\n\n♟️ **1997** – Der Computer „Deep Blue" besiegt Schach-Weltmeister Kasparov!\n\n🎯 **2011** – Die KI „Watson" gewinnt die Quizshow Jeopardy gegen Menschen.\n\n🚀 **2022** – ChatGPT erscheint: Eine KI, die wie ein Mensch schreiben und diskutieren kann.\n\n🌟 **Heute** – KI kann Bilder malen, Musik schreiben, Code programmieren und Krankheiten erkennen!` }
    ],
    quiz:[
      {q:"Was unterscheidet KI von einem normalen Computer?",opts:["KI ist schneller","KI lernt aus Daten und Erfahrungen","KI hat ein echtes Gehirn","KI ist teurer"],a:1,e:"KI lernt aus vielen Beispielen und Daten – ein normaler Computer befolgt nur feste Anweisungen!"},
      {q:"Welches ist KEIN Beispiel für KI im Alltag?",opts:["Musik-Empfehlung bei Spotify","Ein Taschenrechner","Gesichtserkennung beim Foto","Netflix-Empfehlungen"],a:1,e:"Ein Taschenrechner rechnet nach festen Regeln – er lernt nicht und ist keine KI."},
      {q:"Was hat der Computer 'Deep Blue' 1997 getan?",opts:["Musik komponiert","Den Schach-Weltmeister besiegt","Bilder gemalt","Texte geschrieben"],a:1,e:"Deep Blue besiegte 1997 Schach-Weltmeister Kasparov – ein historischer Moment!"},
      {q:"Was bedeutet 'künstlich' in Künstlicher Intelligenz?",opts:["Die KI ist sehr klug","Sie wurde von Menschen erschaffen","Sie ist aus Plastik","Sie wohnt in einem Roboter"],a:1,e:"Künstlich bedeutet: von Menschen gemacht – die Intelligenz wurde von Menschen erschaffen!"}
    ]
  },
  {
    id:2, title:"Wie lernt KI?", subtitle:"Das Training hinter der Intelligenz",
    emoji:"🧠", color:"#a855f7", dark:"#7c3aed",
    sections:[
      { title:"Daten – das Futter der KI", icon:"📊", content:`Eine KI lernt aus **Daten**. Daten sind alle Informationen, die man speichern kann:\n\n📸 **Millionen von Fotos** – damit KI lernt, was eine Katze ist\n\n📝 **Milliarden von Texten** – damit KI Sprache versteht\n\n🎵 **Millionen von Liedern** – damit KI Musik analysiert\n\n📊 **Riesige Datentabellen** – damit KI Muster erkennt\n\nJe mehr **gute** Daten, desto klüger kann die KI werden!\n\n🌟 **Spaßfakt:** ChatGPT hat von einem riesigen Teil des gesamten Internets gelernt. Würde man das ausdrucken, wäre der Papierstapel höher als der Mond! 🌙` },
      { title:"Training – wie beim Sport!", icon:"🏋️", content:`KI-Training funktioniert ähnlich wie Sporttraining:\n\n1️⃣ **ÜBEN:** KI bekommt viele Beispiele gezeigt\n→ „Das ist eine Katze 🐱" (tausende Fotos)\n\n2️⃣ **RATEN:** KI versucht das Richtige zu erkennen\n→ „Ich glaube, das ist... ein Hund?"\n\n3️⃣ **FEEDBACK:** KI erfährt ob sie richtig lag\n→ „Nein! Das war eine Katze!"\n\n4️⃣ **VERBESSERN:** KI passt sich an und lernt den Unterschied\n\n5️⃣ **WIEDERHOLEN:** Das passiert **millionenfach** – automatisch!\n\n→ Das nennt sich **Maschinelles Lernen** (Machine Learning)` },
      { title:"Drei Arten des Lernens", icon:"🎓", content:`KI kann auf drei verschiedene Arten lernen:\n\n📚 **ÜBERWACHTES LERNEN**\nKI bekommt Beispiele **mit** richtigen Antworten:\n„Foto A = Hund 🐕", „Foto B = Katze 🐱"\nDie KI lernt: Was macht einen Hund aus?\n\n🔍 **UNÜBERWACHTES LERNEN**\nKI bekommt Daten **ohne** Antworten:\nSie muss selbst Gruppen und Muster finden!\n\n🎮 **VERSTÄRKENDES LERNEN**\nKI lernt durch Belohnungen – wie beim Hundetraining!\n✅ Richtig gemacht → Belohnungspunkt 🏆\n❌ Falsch gemacht → Kein Punkt\n→ So lernten KIs Videospiele besser spielen als jeder Mensch!` }
    ],
    quiz:[
      {q:"Was braucht eine KI hauptsächlich zum Lernen?",opts:["Strom und Daten","Nur viel Strom","Ein echtes Gehirn","Bücher und Stifte"],a:0,e:"KI braucht Daten (Informationen) und Strom für den Computer!"},
      {q:"Was passiert, wenn KI beim Training einen Fehler macht?",opts:["Sie wird ausgeschaltet","Sie passt sich an und lernt daraus","Nichts passiert","Ein Mensch korrigiert jeden Fehler manuell"],a:1,e:"Aus Fehlern lernen ist das Herzstück des KI-Trainings – genauso wie beim Sport!"},
      {q:"Was ist 'Überwachtes Lernen'?",opts:["KI wird von einem Lehrer überwacht","KI lernt aus Beispielen mit richtigen Antworten","KI lernt ohne Daten","KI spielt Videospiele"],a:1,e:"Beim überwachten Lernen bekommt die KI Beispiele mit bekannten Antworten!"},
      {q:"Beim 'Verstärkenden Lernen' lernt KI durch...",opts:["Bücher lesen","Belohnungen für richtige Aktionen","Menschliche Hilfe bei jedem Schritt","Zufälliges Raten"],a:1,e:"Beim Verstärkenden Lernen bekommt die KI Belohnungen für richtige Aktionen!"}
    ]
  },
  {
    id:3, title:"Sprach-KI & LLMs", subtitle:"Wie ChatGPT und Co. funktionieren",
    emoji:"💬", color:"#10b981", dark:"#059669",
    sections:[
      { title:"Was ist ein LLM?", icon:"📖", content:`**LLM** steht für **„Large Language Model"** – auf Deutsch: **Großes Sprachmodell**.\n\nStell dir eine riesige Bibliothek vor 📚 – mit Milliarden von Büchern, Webseiten und Texten. Eine KI hat all das gelesen und dabei gelernt:\n\n✍️ Wie Sätze aufgebaut werden\n\n🔗 Welche Wörter zusammenpassen\n\n💭 Wie man Fragen beantwortet\n\nDas Ergebnis? Eine KI, die fast wie ein Mensch schreiben und kommunizieren kann!\n\n**Bekannte LLMs:**\n💙 **ChatGPT** (von OpenAI)\n🟠 **Claude** (von Anthropic – das bin ich! 👋)\n🔵 **Gemini** (von Google)\n🟣 **Llama** (von Meta – kostenlos nutzbar)` },
      { title:"Wie schreibt ein LLM?", icon:"🎯", content:`Das große Geheimnis: LLMs **raten immer das wahrscheinlichste nächste Wort!**\n\n**Beispiel:**\n„Die Katze sitzt auf dem ___"\n→ KI überlegt: Was kommt hier oft vor?\n→ Stuhl? Sofa? Dach? Tisch? Mond?\n→ „Dach" ist sehr wahrscheinlich – „Mond" weniger!\n\nDie KI macht das **millionenfach** – Wort für Wort, in Millisekunden!\n\nDas nennt sich **„Next Token Prediction"** – Vorhersage des nächsten Tokens.\n\n🌟 **Was ist ein Token?** Oft Wortteile:\n„Unvorstellbar" = „Un" + „vor" + „stell" + „bar"\n\nKlingt simpel – aber mit Billionen von Texten trainiert entstehen erstaunlich kluge Antworten!` },
      { title:"Prompts & KI-Fehler", icon:"🗣️", content:`Ein **Prompt** ist deine Nachricht an die KI. Je besser der Prompt, desto besser die Antwort!\n\n👎 **SCHLECHTER PROMPT:** „Erkläre mir was"\n→ Viel zu ungenau!\n\n👍 **GUTER PROMPT:** „Erkläre mir wie Vulkane entstehen, für einen 10-Jährigen"\n\n🌟 **SUPER PROMPT:** „Du bist Lehrer. Erkläre in 3 Schritten wie Vulkane entstehen, mit einem deutschen Beispiel."\n\n**Warum macht KI manchmal Fehler?**\n🎭 **Halluzinationen:** KI erfindet manchmal Fakten – immer prüfen!\n📅 **Veraltetes Wissen:** KI kennt nicht die neuesten Ereignisse\n🌍 **Bias:** KI kann Vorurteile aus Trainingsdaten übernehmen\n\n→ Nutze KI als **Hilfsmittel** – nicht als absolute Wahrheit!` }
    ],
    quiz:[
      {q:"Was bedeutet 'LLM'?",opts:["Lernende Logische Maschine","Large Language Model","Lustiges Lese-Medium","Langes Lern-Modul"],a:1,e:"LLM steht für 'Large Language Model' – auf Deutsch 'Großes Sprachmodell'!"},
      {q:"Wie entscheidet ein LLM, was es schreibt?",opts:["Es denkt wie ein Mensch","Es wählt zufällig ein Wort","Es sagt das wahrscheinlichste nächste Wort voraus","Ein Mensch tippt heimlich mit"],a:2,e:"LLMs sagen immer das wahrscheinlichste nächste Wort voraus – das nennt sich 'Next Token Prediction'!"},
      {q:"Was ist eine 'Halluzination' bei KI?",opts:["Wenn die KI Bilder sieht","Wenn die KI falsche Fakten erfindet","Wenn die KI sehr schnell antwortet","Wenn die KI abstürzt"],a:1,e:"KI-'Halluzination' nennt man es, wenn KI Informationen erfindet, die gar nicht stimmen."},
      {q:"Welches ist ein GUTER Prompt?",opts:["'Hilf mir!'","'Was?'","'Erkläre Photosynthese in 5 Sätzen für einen 11-Jährigen'","'Mach was Cooles'"],a:2,e:"Ein guter Prompt ist spezifisch – er gibt Thema, Format und Zielgruppe an!"}
    ]
  },
  {
    id:4, title:"Bild- & Kreativ-KI", subtitle:"Wenn KI malt und Musik macht",
    emoji:"🎨", color:"#f59e0b", dark:"#d97706",
    sections:[
      { title:"Computer Vision", icon:"👁️", content:`Für uns ist ein Foto sofort klar: „Das ist ein Hund! 🐕"\n\nFür einen Computer ist ein Bild zunächst nur **Zahlen!**\n→ Jeder winzige Bildpunkt (Pixel) = Zahlen für Rot, Grün und Blau\n\n**Wie lernt KI, darin Hunde zu erkennen?**\n\n1️⃣ Millionen Fotos zeigen (mit dem Label „Hund")\n\n2️⃣ KI lernt: Was haben alle Hunde gemeinsam?\n→ Vierbeiner, Fell, bestimmte Ohren-Form...\n\n3️⃣ KI lernt: Was unterscheidet Hunde von Katzen?\n\n4️⃣ Nach dem Training erkennt sie Hunde auf neuen Fotos!\n\nDas nennt sich **„Computer Vision"** – Computersehen.\n\nGenutzt für: Gesichtserkennung, selbstfahrende Autos, Medizin!` },
      { title:"KI-Bildgeneratoren", icon:"🖼️", content:`KI-Bildgeneratoren erstellen aus Text echte Bilder – fast wie Magie!\n\nDu schreibst: **„Ein Astronaut reitet auf einem Pferd auf dem Mars"** 🚀🐴\n→ KI erstellt sofort ein echtes Bild davon!\n\n**Wie funktioniert das?**\n\n1️⃣ KI lernte aus Millionen Bild-Text-Paaren\n\n2️⃣ Sie lernte: Welche Wörter gehören zu welchen Bildteilen?\n\n3️⃣ Bei neuem Text kombiniert sie alles kreativ!\n\n**Bekannte Bild-KIs:**\n🔵 **DALL-E** (von OpenAI)\n🟣 **Midjourney** (sehr beliebt bei Künstlern)\n🟠 **Stable Diffusion** (Open Source, kostenlos)\n\n**Wichtig:** KI-Bilder können täuschend echt aussehen – sei kritisch!` },
      { title:"KI, Musik & Ethik", icon:"🎵", content:`KI kann auch Musik komponieren!\n\n🎼 **Suno.ai** erstellt ganze Lieder mit Melodie und Gesang aus einem Text:\n„Fröhliches Pop-Lied über einen Sommertag" → fertiges Lied!\n\n**Das wirft wichtige Fragen auf:**\n\n🤔 Wenn KI einen Song schreibt – ist das dann Kunst? Wer hat ihn wirklich erschaffen?\n\n📸 KI lernte aus Bildern vieler Künstler – ohne deren Erlaubnis!\n→ Viele Künstler finden das unfair: „Mein Stil wurde kopiert!"\n\n**Deepfakes – eine echte Gefahr:**\nKI kann täuschend echte Fotos und Videos erstellen, die nie passiert sind!\n\n✅ **Merke dir:**\n→ Nicht alles was echt aussieht, ist echt!\n→ Frag immer: Woher kommt dieses Bild oder Video?` }
    ],
    quiz:[
      {q:"Wie 'sieht' ein Computer ein Bild?",opts:["Genauso wie ein Mensch","Als Sammlung von Zahlen für jeden Bildpunkt","Als Gemälde","Er kann keine Bilder sehen"],a:1,e:"Für Computer sind Bilder nur Zahlen – jeder Pixel hat Zahlenwerte für Rot, Grün und Blau!"},
      {q:"Was ist ein 'Deepfake'?",opts:["Ein sehr tiefes Foto","Ein KI-generiertes täuschend echtes Bild/Video","Ein Unterwasserfoto","Ein besonders gutes Selfie"],a:1,e:"Deepfakes sind KI-generierte Bilder oder Videos, die täuschend echt aussehen, aber nicht real sind!"},
      {q:"Was kann die KI 'Suno.ai' erstellen?",opts:["Fotos","Texte","Ganze Lieder mit Melodie und Gesang","3D-Modelle"],a:2,e:"Suno.ai ist eine KI, die ganze Musikstücke aus einem kurzen Textprompt erstellen kann!"},
      {q:"Warum sind manche Künstler wegen KI-Kunst besorgt?",opts:["KI-Kunst ist zu hässlich","KI nutzte ihre Werke ohne Erlaubnis zum Training","KI ist zu langsam","KI ist zu teuer"],a:1,e:"Viele Künstler wurden nicht gefragt, ob ihre Werke zum Training von KI genutzt werden dürfen."}
    ]
  },
  {
    id:5, title:"KI & Programmieren", subtitle:"Wie du selbst mit KI arbeiten kannst",
    emoji:"💻", color:"#ec4899", dark:"#db2777",
    sections:[
      { title:"Was ist Programmieren?", icon:"⌨️", content:`Programmieren bedeutet: einem Computer **genaue Anweisungen** geben!\n\nStell dir vor, du erklärst einem Roboter wie er ein Sandwich macht:\n\n1️⃣ Nimm zwei Brotscheiben\n2️⃣ Streiche Butter auf eine Scheibe\n3️⃣ Lege Käse auf die Butter\n4️⃣ Lege die zweite Scheibe obendrauf\n\n→ Das ist quasi ein „Programm"!\n\n**Beliebte Sprachen:**\n🐱 **Scratch** (scratch.mit.edu) – für Kinder, drag & drop!\n🐍 **Python** – einfach zu lernen, perfekt für KI!\n☕ **JavaScript** – für Webseiten und Apps\n\n**Warum lernen?**\n→ Du kannst eigene Spiele, Apps und KI bauen!\n→ Du verstehst wie die digitale Welt funktioniert\n→ Es ist eine Superpower für die Zukunft! 🦸` },
      { title:"KI hilft beim Programmieren", icon:"🤝", content:`KI hat das Programmieren komplett verändert!\n\n**KI-Coding-Assistenten** wie GitHub Copilot oder Claude helfen:\n\nDu sagst: „Schreib ein Programm, das von 1 bis 10 zählt"\n→ KI schreibt sofort den fertigen Code!\n\n**Super für:**\n✅ Anfänger – lerne durch fertige Beispiele\n✅ Erfahrene – arbeite 10x schneller\n✅ Alle – KI erklärt Fehler im Code\n\n⚠️ **Wichtig:**\nKI-Code enthält manchmal Fehler!\nDu musst immer noch verstehen, was der Code tut.\n**KI ist ein Hilfsmittel – keine Abkürzung zum echten Lernen!**` },
      { title:"Jetzt selbst ausprobieren!", icon:"🔬", content:`Du kannst **sofort** loslegen – kostenlos!\n\n🐱 **Scratch** – scratch.mit.edu\n→ Visuelle Programmiersprache vom MIT\n→ Drag & Drop Blöcke – kein Tippen nötig!\n→ 100 Millionen Projekte von Kindern weltweit!\n\n🌊 **Teachable Machine** – teachablemachine.withgoogle.com\n→ Trainiere deine eigene KI im Browser!\n→ So geht's:\n1️⃣ Mache Fotos von Gegenstand A (z.B. Stift)\n2️⃣ Mache Fotos von Gegenstand B (z.B. Schere)\n3️⃣ Klicke „Trainieren" – fertig!\n4️⃣ Teste deine eigene KI! 🎉\n\n🎮 **code.org**\n→ Programmieren lernen mit Minecraft und Star Wars!` }
    ],
    quiz:[
      {q:"Was ist Scratch?",opts:["Ein Kratzer am Auto","Eine Programmiersprache für Kinder","Ein KI-Chatbot","Ein Videospiel"],a:1,e:"Scratch ist eine visuelle Programmiersprache vom MIT – speziell für Kinder und Einsteiger!"},
      {q:"Was kann ein KI-Coding-Assistent?",opts:["Nur Fehler finden","Code aus Textbeschreibungen generieren","Computer reparieren","Internet surfen"],a:1,e:"KI-Coding-Assistenten können aus einfachen Textbeschreibungen fertigen Code schreiben!"},
      {q:"Was ist 'Teachable Machine' von Google?",opts:["Ein teures Gerät","Ein Lehrer-Roboter","Ein kostenloses Browser-Tool zum Trainieren eigener KI","Eine Lern-App fürs Handy"],a:2,e:"Teachable Machine ist kostenlos und erlaubt dir direkt im Browser deine eigene KI zu trainieren!"},
      {q:"Warum sollte man KI-Code nicht blind kopieren?",opts:["Weil es verboten ist","Weil man nichts lernt und der Code Fehler enthalten kann","Weil KI-Code zu lang ist","Weil es zu teuer ist"],a:1,e:"Wenn du blindlings kopierst, lernst du nichts – und merkst nicht wenn der Code Fehler enthält!"}
    ]
  },
  {
    id:6, title:"KI & die Zukunft", subtitle:"Ethik, Chancen und deine Rolle",
    emoji:"🚀", color:"#f43f5e", dark:"#e11d48",
    sections:[
      { title:"Was KI kann – und was nicht", icon:"⚖️", content:`KI ist unglaublich mächtig – aber kein Alleskönner!\n\n✅ **WAS KI GUT KANN:**\n→ Riesige Datenmengen blitzschnell analysieren\n→ Muster finden, die Menschen übersehen\n→ Texte schreiben, übersetzen, zusammenfassen\n→ Bilder und Musik erstellen\n→ Schach besser spielen als jeder Mensch\n\n❌ **WAS KI SCHLECHT KANN:**\n→ Echte Kreativität und echtes Verstehen\n→ Gesunden Menschenverstand anwenden\n→ Emotionen wirklich fühlen\n→ Moralische Urteile treffen\n→ Wirklich „neue" Ideen erfinden\n\n🤔 **Interessante Frage:** Wann ist etwas wirklich „intelligent"?` },
      { title:"KI, Fairness & Datenschutz", icon:"🌍", content:`**KI kann ungerecht sein** – und das ist ein ernstes Problem!\n\nWarum? KI lernt aus menschlichen Daten – und Menschen haben manchmal Vorurteile.\n\n**Echte Beispiele:**\n→ Gesichtserkennung funktionierte bei manchen Hautfarben schlechter\n→ Bewerbungs-KI lehnte bestimmte Gruppen häufiger ab\n\n**Was dagegen hilft:**\n✅ Vielfältige Trainingsdaten nutzen\n✅ KI-Entscheidungen regelmäßig überprüfen\n✅ Menschen in wichtige Entscheidungen einbeziehen\n\n**Deine Daten gehören dir!**\n🔒 KI braucht Daten – teile nur was nötig ist\n🇪🇺 Die **DSGVO** in Europa schützt deine Daten\n→ Du hast das Recht, deine Daten löschen zu lassen!` },
      { title:"Die Zukunft gehört dir!", icon:"🔭", content:`KI verändert die Arbeitswelt und schafft **neue spannende Berufe!**\n\n🆕 **NEUE BERUFE:**\n✍️ **Prompt Engineer** – Experte für optimale KI-Anweisungen\n⚖️ **KI-Ethiker** – Sorgt für faire und sichere KI\n📊 **Data Scientist** – Analysiert riesige Datenmengen\n🦾 **Robotik-Ingenieur** – Baut und programmiert Roboter\n\n🌟 **Was wirklich wichtig wird:**\n🧠 **Kritisches Denken** – KI-Antworten hinterfragen\n🤝 **Soziale Kompetenz** – echte menschliche Verbindungen\n🎨 **Kreativität** – originelle Ideen entwickeln\n💡 **KI-Kompetenz** – KI sinnvoll einsetzen können\n\n**Du wächst mit KI auf** – das ist eine riesige Chance!\nDu bist die Generation, die entscheidet wie KI die Welt gestaltet. 🚀` }
    ],
    quiz:[
      {q:"Was ist 'Bias' (Vorurteil) in einer KI?",opts:["Wenn KI zu langsam ist","Wenn KI unfaire Entscheidungen trifft durch verzerrte Daten","Wenn KI zu viel Strom verbraucht","Wenn KI einen Rechenfehler macht"],a:1,e:"KI-Bias entsteht, wenn Trainingsdaten Vorurteile enthalten, die die KI dann übernimmt."},
      {q:"Was bedeutet DSGVO?",opts:["Deutsche Schule Gibt Viele Optionen","Datenschutz-Grundverordnung","Daten Sind Gut Verwaltet Online","Digital-Sicherheits-Grundverordnung"],a:1,e:"Die DSGVO (Datenschutz-Grundverordnung) ist ein europäisches Gesetz, das deine Daten schützt!"},
      {q:"Was kann KI NICHT gut?",opts:["Bilder erkennen","Texte übersetzen","Echte Gefühle haben und moralisch urteilen","Muster in Daten finden"],a:2,e:"KI kann keine echten Gefühle haben und keine echten moralischen Urteile treffen."},
      {q:"Was ist ein 'Prompt Engineer'?",opts:["Jemand der Motoren baut","Ein Experte für optimale KI-Anweisungen","Ein KI-Roboter","Jemand der Daten sammelt"],a:1,e:"Ein Prompt Engineer ist jemand, der weiß wie man KI am besten Anweisungen gibt – ein echter Zukunftsberuf!"}
    ]
  }
];

const WORD_QS = [
  {s:"Die Sonne scheint heute sehr ___.",o:["kalt","hell","laut","nass"],a:1},
  {s:"Der Hund bellt und wedelt mit dem ___.",o:["Arm","Schwanz","Buch","Auto"],a:1},
  {s:"Zum Frühstück esse ich Brot mit ___.",o:["Sand","Steine","Butter","Eis"],a:2},
  {s:"Es regnet stark, ich brauche einen ___.",o:["Schirm","Sonnenhut","Schlitten","Kaktus"],a:0},
  {s:"Die KI lernt aus vielen ___.",o:["Autos","Daten","Vögeln","Steinen"],a:1},
  {s:"Im Winter ist es sehr ___ draußen.",o:["heiß","kalt","bunt","laut"],a:1},
  {s:"Das Licht geht aus, wenn man den ___ drückt.",o:["Ball","Tisch","Schalter","Apfel"],a:2},
];

const AIH_QS = [
  {t:"Das Wetter heute ist wirklich toll! Die Sonne scheint und ich freu mich so auf meinen Geburtstag 🎂😊",a:"m",e:"Mensch! Das persönliche Gefühl zum eigenen Geburtstag, der informelle Stil und das Emoji sind typisch menschlich."},
  {t:"Photosynthese ist der biochemische Prozess, durch den Pflanzen mithilfe von Lichtenergie Kohlendioxid und Wasser in Glukose und Sauerstoff umwandeln.",a:"k",e:"KI! Präzise, vollständige wissenschaftliche Definition ohne persönliche Note – typischer KI-Schreibstil."},
  {t:"ugh ich hab schon wieder meinen bus verpasst!! das dritte mal diese woche 😭😭 warum passiert mir das immer",a:"m",e:"Mensch! Keine Großschreibung, viele Ausrufezeichen, emotionale Frustration – sehr typisch menschlich."},
  {t:"Ich freue mich, Ihnen mitteilen zu dürfen, dass ich bei dieser Frage behilflich sein kann. Die Antwort lautet wie folgt:",a:"k",e:"KI! Dieser formelle, strukturierte Einleitungsstil ist sehr typisch für KI-Chatbots."},
  {t:"Meine Oma macht die besten Kekse 🥰 wenn ich bei ihr bin riecht das ganze Haus nach Zimt!",a:"m",e:"Mensch! Persönliche Erinnerung, Sinnesbeschreibungen und Emotionen sind sehr menschlich."},
  {t:"Basierend auf den verfügbaren Informationen kann ich folgende Zusammenfassung der wichtigsten Punkte bereitstellen:",a:"k",e:"KI! 'Basierend auf verfügbaren Informationen' und 'bereitstellen' sind typische KI-Formulierungen."},
];

const SORT_ROUNDS = [
  {title:"Früchte oder Gemüse?",cats:["🍎 Früchte","🥕 Gemüse"],items:[
    {l:"Apfel 🍎",c:0},{l:"Karotte 🥕",c:1},{l:"Banane 🍌",c:0},{l:"Brokkoli 🥦",c:1},
    {l:"Erdbeere 🍓",c:0},{l:"Gurke 🥒",c:1},{l:"Kirsche 🍒",c:0},{l:"Paprika 🫑",c:1},
  ]},
  {title:"KI oder Kein KI?",cats:["🤖 KI","📱 Kein KI"],items:[
    {l:"Spracherkennung",c:0},{l:"Taschenrechner",c:1},{l:"Foto-Filter",c:0},{l:"Wecker",c:1},
    {l:"Musik-Empfehlung",c:0},{l:"Taschenlampe",c:1},{l:"Chatbot",c:0},{l:"Kopfhörer",c:1},
  ]},
];

// ---- AUTH (Supabase) ----

// Benutzername → interne Fake-Email (Supabase braucht eine Email-Adresse)
function usernameToEmail(username) {
  return `${username.trim().toLowerCase().replace(/\s+/g, '_')}@ki-lernwelt.app`;
}

function LandingPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const mapError = (msg) => {
    if (msg.includes('Invalid login credentials') || msg.includes('invalid_credentials'))
      return 'Falscher Benutzername oder falsches Passwort. Versuch es nochmal! 🔐';
    if (msg.includes('Too many requests'))
      return 'Zu viele Versuche. Warte kurz und versuch es nochmal! ⏳';
    return 'Anmeldung fehlgeschlagen. Versuch es nochmal! ❌';
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) return;
    setLoading(true);
    setError('');
    const { error: err } = await supabase.auth.signInWithPassword({
      email: usernameToEmail(username),
      password,
    });
    if (err) setError(mapError(err.message));
    setLoading(false);
  };

  const inputStyle = (active) => ({
    width: '100%', padding: '13px 16px', borderRadius: 12,
    border: active ? '2px solid rgba(0,212,255,.5)' : '2px solid rgba(255,255,255,.1)',
    background: 'rgba(255,255,255,.06)', color: 'white',
    fontSize: 15, fontFamily: "'Nunito',sans-serif", outline: 'none',
    transition: 'border .2s',
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 20px', position: 'relative', zIndex: 10 }}>
      <div style={{ textAlign: 'center', marginBottom: 32, animation: 'slideUp .6s ease' }}>
        <div style={{ fontSize: 72, marginBottom: 12, animation: 'float 3s ease-in-out infinite', filter: 'drop-shadow(0 0 28px #00d4ff80)' }}>🚀</div>
        <h1 style={{ fontFamily: "'Fredoka One',sans-serif", fontSize: 38, background: 'linear-gradient(135deg,#00d4ff,#a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 10 }}>KI Lernwelt</h1>
        <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.6 }}>Entdecke die Welt der Künstlichen Intelligenz! 🤖✨</p>
      </div>

      <div style={{ width: '100%', maxWidth: 380, background: 'rgba(255,255,255,.06)', borderRadius: 24, border: '1px solid rgba(255,255,255,.12)', padding: '28px 24px', backdropFilter: 'blur(16px)', animation: 'slideUp .6s ease .12s both', boxShadow: '0 8px 40px rgba(0,0,0,.4)' }}>
        <h2 style={{ fontFamily: "'Fredoka One',sans-serif", fontSize: 23, color: 'white', marginBottom: 6, textAlign: 'center' }}>Einloggen 🔐</h2>
        <p style={{ color: '#475569', fontSize: 13, marginBottom: 24, textAlign: 'center', lineHeight: 1.5 }}>Melde dich mit deinem Benutzernamen an!</p>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, color: '#64748b', fontWeight: 800, marginBottom: 6, letterSpacing: .5, textTransform: 'uppercase' }}>Benutzername</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="dein-benutzername"
              autoComplete="username"
              autoCapitalize="none"
              style={inputStyle(username)}
            />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 11, color: '#64748b', fontWeight: 800, marginBottom: 6, letterSpacing: .5, textTransform: 'uppercase' }}>Passwort</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              style={inputStyle(password)}
            />
          </div>

          {error && (
            <div style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(244,63,94,.12)', border: '1px solid rgba(244,63,94,.3)', marginBottom: 18 }}>
              <p style={{ color: '#fca5a5', fontSize: 13, lineHeight: 1.5 }}>{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !username.trim() || !password}
            style={{ width: '100%', padding: '15px', borderRadius: 14, border: 'none', background: !loading && username.trim() && password ? 'linear-gradient(135deg,#00d4ff,#a855f7)' : 'rgba(255,255,255,.08)', color: 'white', fontWeight: 800, fontSize: 17, fontFamily: "'Fredoka One',sans-serif", cursor: !loading && username.trim() && password ? 'pointer' : 'default', opacity: !loading && username.trim() && password ? 1 : 0.5, transition: 'all .2s' }}
          >
            {loading ? '⏳ Einloggen...' : 'Einloggen →'}
          </button>
        </form>
      </div>

      <p style={{ marginTop: 24, color: '#334155', fontSize: 13, textAlign: 'center', lineHeight: 1.6 }}>
        Noch kein Account? Bitte deinen<br />Lehrer oder deine Lehrerin! 👩‍🏫
      </p>
    </div>
  );
}

function AdminPanel({ currentUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: '', username: '', password: '', class: '' });
  const [creating, setCreating] = useState(false);
  const [msg, setMsg] = useState({ text: '', ok: true });

  const loadUsers = async () => {
    setLoading(true);
    const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
    setUsers(data || []);
    setLoading(false);
  };

  useEffect(() => { loadUsers(); }, []);

  const createUser = async () => {
    if (!form.username || !form.name || !form.password) return;
    setCreating(true);
    setMsg({ text: '', ok: true });
    const { data, error } = await supabase.functions.invoke('create-user', {
      body: { username: form.username, password: form.password, name: form.name, class: form.class },
    });
    if (error || data?.error) {
      setMsg({ text: data?.error || 'Fehler beim Anlegen. Ist die Edge Function eingerichtet? Lies die Anleitung in supabase/setup.sql.', ok: false });
    } else {
      setMsg({ text: `${form.name} wurde erfolgreich angelegt! ✅`, ok: true });
      setForm({ name: '', username: '', password: '', class: '' });
      setShowCreate(false);
      loadUsers();
    }
    setCreating(false);
  };

  const toggleDisable = async (uid, cur) => {
    await supabase.from('profiles').update({ disabled: !cur }).eq('id', uid);
    loadUsers();
  };

  const fieldStyle = {
    width: '100%', padding: '11px 14px', borderRadius: 10,
    border: '2px solid rgba(255,255,255,.1)', background: 'rgba(255,255,255,.05)',
    color: 'white', fontSize: 14, fontFamily: "'Nunito',sans-serif", outline: 'none', marginBottom: 12,
  };

  return (
    <div style={{ padding: '20px 16px', paddingBottom: 100 }}>
      <div style={{ background: 'linear-gradient(135deg,rgba(244,63,94,.12),rgba(168,85,247,.1))', borderRadius: 20, border: '1px solid rgba(244,63,94,.2)', padding: '20px', marginBottom: 24, textAlign: 'center' }}>
        <div style={{ fontSize: 44, marginBottom: 8, animation: 'float 3s ease-in-out infinite' }}>⚙️</div>
        <h2 style={{ fontFamily: "'Fredoka One',sans-serif", fontSize: 24, color: 'white', marginBottom: 4 }}>Admin-Panel</h2>
        <p style={{ color: '#64748b', fontSize: 13 }}>Benutzer verwalten · {users.length} Accounts</p>
      </div>

      <button
        onClick={() => { setShowCreate(!showCreate); setMsg({ text: '', ok: true }); }}
        style={{ width: '100%', padding: '14px', borderRadius: 14, border: showCreate ? '2px solid rgba(255,255,255,.12)' : 'none', background: showCreate ? 'rgba(255,255,255,.06)' : 'linear-gradient(135deg,#10b981,#059669)', color: 'white', fontWeight: 800, fontSize: 15, fontFamily: "'Fredoka One',sans-serif", cursor: 'pointer', marginBottom: 16 }}
      >
        {showCreate ? '✕ Abbrechen' : '+ Neuen Benutzer anlegen'}
      </button>

      {showCreate && (
        <div style={{ background: 'rgba(255,255,255,.055)', borderRadius: 18, border: '1px solid rgba(16,185,129,.25)', padding: 22, marginBottom: 20, animation: 'fadeUp .3s ease' }}>
          <h3 style={{ fontFamily: "'Fredoka One',sans-serif", color: '#10b981', marginBottom: 16, fontSize: 18 }}>Neuer Benutzer</h3>
          {[
            { key: 'name', label: 'Anzeigename', placeholder: 'Max Mustermann', type: 'text' },
            { key: 'username', label: 'Benutzername (zum Einloggen)', placeholder: 'max_5a', type: 'text' },
            { key: 'password', label: 'Passwort', placeholder: 'Sicheres Passwort...', type: 'password' },
            { key: 'class', label: 'Klasse (optional)', placeholder: 'z.B. 5a', type: 'text' },
          ].map(f => (
            <div key={f.key}>
              <label style={{ display: 'block', fontSize: 11, color: '#64748b', fontWeight: 800, marginBottom: 4, letterSpacing: .4, textTransform: 'uppercase' }}>{f.label}</label>
              <input
                type={f.type}
                value={form[f.key]}
                onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                placeholder={f.placeholder}
                style={fieldStyle}
              />
            </div>
          ))}
          {msg.text && (
            <p style={{ fontSize: 13, color: msg.ok ? '#6ee7b7' : '#f87171', marginBottom: 10, lineHeight: 1.4 }}>{msg.text}</p>
          )}
          <button
            onClick={createUser}
            disabled={creating || !form.username || !form.name || !form.password}
            style={{ width: '100%', padding: '13px', borderRadius: 12, border: 'none', background: 'linear-gradient(135deg,#10b981,#059669)', color: 'white', fontWeight: 800, fontSize: 15, fontFamily: "'Fredoka One',sans-serif", cursor: 'pointer', opacity: creating || !form.username || !form.name || !form.password ? 0.5 : 1 }}
          >
            {creating ? '⏳ Wird angelegt...' : '✓ Benutzer anlegen'}
          </button>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#475569' }}>⏳ Lade Benutzer...</div>
      ) : (
        <>
          <p style={{ fontSize: 11, color: '#475569', fontWeight: 800, letterSpacing: .5, textTransform: 'uppercase', marginBottom: 12 }}>👥 Alle Benutzer</p>
          {users.length === 0 && (
            <p style={{ textAlign: 'center', color: '#475569', padding: 30 }}>Noch keine Benutzer angelegt.</p>
          )}
          {users.map(u => (
            <div key={u.id} style={{ background: 'rgba(255,255,255,.04)', borderRadius: 14, border: `1px solid ${u.disabled ? 'rgba(244,63,94,.2)' : 'rgba(255,255,255,.08)'}`, padding: '14px 16px', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: 26, opacity: u.disabled ? 0.35 : 1 }}>{u.avatar || '👤'}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 14, fontWeight: 800, color: u.disabled ? '#475569' : 'white', marginBottom: 2 }}>
                  {u.name}
                  {u.role === 'admin' && <span style={{ fontSize: 11, color: '#f43f5e', marginLeft: 6 }}>⚙️ Admin</span>}
                  {u.id === currentUser.id && <span style={{ fontSize: 11, color: '#64748b', marginLeft: 4 }}>(Du)</span>}
                </p>
                <p style={{ fontSize: 11, color: '#475569' }}>
                  {u.class ? `Klasse ${u.class} · ` : ''}
                  {u.disabled ? 'Gesperrt' : u.role === 'admin' ? 'Administrator' : 'Schüler/in'}
                </p>
              </div>
              {u.id !== currentUser.id && (
                <button
                  onClick={() => toggleDisable(u.id, u.disabled)}
                  style={{ padding: '7px 12px', borderRadius: 8, border: 'none', background: u.disabled ? 'rgba(16,185,129,.15)' : 'rgba(244,63,94,.12)', color: u.disabled ? '#10b981' : '#f87171', fontSize: 11, fontWeight: 800, cursor: 'pointer', flexShrink: 0 }}
                >
                  {u.disabled ? '✓ Entsperren' : '✕ Sperren'}
                </button>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
}

// ---- helpers ----
export function renderMd(text) {
  return text.split('\n').filter(l=>l.trim()).map((line,i)=>{
    const parts = line.split(/\*\*(.*?)\*\*/g);
    const el = parts.map((p,j)=> j%2===1 ? <strong key={j} style={{color:'#fff',fontWeight:900}}>{p}</strong> : p);
    const indent = /^[→✅❌🎵🎮🔍📚🎓1️2️3️4️5️]/.test(line.trim());
    return <p key={i} style={{fontSize:14.5,lineHeight:1.75,color:indent?'#cbd5e1':'#e2e8f0',marginLeft:indent?6:0,marginBottom:3}}>{el}</p>;
  });
}

export function ProgBar({val,max,color,h=7}) {
  const pct = max>0 ? Math.min(100,(val/max)*100) : 0;
  return (
    <div style={{height:h,background:'rgba(255,255,255,.08)',borderRadius:4,overflow:'hidden'}}>
      <div style={{height:'100%',width:`${pct}%`,background:color,borderRadius:4,transition:'width .5s ease'}}/>
    </div>
  );
}

// ---- STARS ----
function Stars() {
  const stars = useRef(Array.from({length:50},(_,i)=>({
    id:i,x:Math.random()*100,y:Math.random()*100,
    s:Math.random()*2+.4,dur:Math.random()*3+2,del:Math.random()*4
  }))).current;
  return (
    <div style={{position:'fixed',inset:0,pointerEvents:'none',zIndex:0,overflow:'hidden'}}>
      {stars.map(s=>(
        <div key={s.id} style={{
          position:'absolute',left:`${s.x}%`,top:`${s.y}%`,
          width:s.s,height:s.s,background:'white',borderRadius:'50%',
          animation:`twinkle ${s.dur}s ${s.del}s infinite`
        }}/>
      ))}
    </div>
  );
}

// ---- QUIZ ----
function QuizView({chapter,onDone,onBack}) {
  const [qi,setQi]=useState(0);
  const [sel,setSel]=useState(null);
  const [score,setScore]=useState(0);
  const [done,setDone]=useState(false);
  const q=chapter.quiz[qi];

  const pick=(i)=>{
    if(sel!==null)return;
    setSel(i);
    if(i===q.a)setScore(s=>s+1);
  };
  const next=()=>{
    if(qi+1<chapter.quiz.length){setQi(qi+1);setSel(null);}
    else setDone(true);
  };

  if(done){
    const pct=Math.round((score/chapter.quiz.length)*100);
    return(
      <div style={{padding:'20px 16px',paddingBottom:100,textAlign:'center'}}>
        <div style={{fontSize:72,marginBottom:12,animation:'float 3s ease-in-out infinite'}}>{chapter.emoji}</div>
        <h2 style={{fontFamily:"'Fredoka One',sans-serif",fontSize:30,color:'white',marginBottom:6}}>
          {pct===100?'🏆 Perfekt!':pct>=75?'🌟 Super!':pct>=50?'👍 Gut!':'💪 Weiter üben!'}
        </h2>
        <p style={{color:'#64748b',fontSize:14,marginBottom:24}}>{chapter.title} – Quiz fertig!</p>
        <div style={{background:'rgba(255,255,255,.055)',borderRadius:18,border:'1px solid rgba(255,255,255,.1)',padding:28,marginBottom:20}}>
          <div style={{fontFamily:"'Fredoka One',sans-serif",fontSize:60,color:'white'}}>{score}/{chapter.quiz.length}</div>
          <p style={{color:'#94a3b8',marginBottom:16}}>Richtige Antworten</p>
          <ProgBar val={score} max={chapter.quiz.length} color={pct>=75?'linear-gradient(90deg,#10b981,#059669)':'linear-gradient(90deg,#f59e0b,#d97706)'} h={10}/>
          <p style={{color:'#64748b',fontSize:13,marginTop:8}}>{pct}%</p>
        </div>
        <button onClick={()=>onDone(score,chapter.quiz.length)} style={{width:'100%',marginBottom:10,padding:'14px',borderRadius:14,border:'none',background:`linear-gradient(135deg,${chapter.color},${chapter.dark})`,color:'white',fontWeight:800,fontSize:15,cursor:'pointer'}}>
          🏠 Zurück zur Übersicht
        </button>
        <button onClick={()=>{setQi(0);setSel(null);setScore(0);setDone(false);}} style={{width:'100%',padding:'14px',borderRadius:14,border:'2px solid rgba(255,255,255,.15)',background:'rgba(255,255,255,.06)',color:'white',fontWeight:800,fontSize:15,cursor:'pointer'}}>
          🔄 Nochmal versuchen
        </button>
      </div>
    );
  }

  return(
    <div style={{padding:'20px 16px',paddingBottom:100}}>
      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:20}}>
        <button onClick={onBack} style={{background:'rgba(255,255,255,.08)',border:'none',color:'#94a3b8',padding:'8px 14px',borderRadius:10,cursor:'pointer',fontSize:18,fontWeight:800}}>←</button>
        <div style={{flex:1}}>
          <p style={{fontSize:11,color:'#475569',fontWeight:800,letterSpacing:.5,textTransform:'uppercase',marginBottom:4}}>Quiz · {chapter.title}</p>
          <ProgBar val={qi} max={chapter.quiz.length} color={`linear-gradient(90deg,${chapter.color},${chapter.dark})`}/>
        </div>
        <span style={{fontSize:12,color:'#475569',fontWeight:800}}>{qi+1}/{chapter.quiz.length}</span>
      </div>
      <div style={{background:'rgba(255,255,255,.055)',borderRadius:18,border:'1px solid rgba(255,255,255,.1)',padding:22,marginBottom:16}}>
        <div style={{fontSize:28,marginBottom:10}}>🤔</div>
        <p style={{fontSize:16,fontWeight:800,color:'white',lineHeight:1.5}}>{q.q}</p>
      </div>
      {q.opts.map((opt,i)=>{
        let bg='rgba(255,255,255,.04)'; let bc='rgba(255,255,255,.13)'; let col='#e2e8f0';
        if(sel!==null){
          if(i===q.a){bg='rgba(16,185,129,.18)';bc='#10b981';col='#6ee7b7';}
          else if(i===sel){bg='rgba(244,63,94,.18)';bc='#f43f5e';col='#fca5a5';}
        }
        return(
          <button key={i} onClick={()=>pick(i)} disabled={sel!==null} style={{
            width:'100%',textAlign:'left',padding:'13px 16px',borderRadius:12,
            border:`2px solid ${bc}`,background:bg,color:col,
            fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:700,cursor:sel!==null?'default':'pointer',
            transition:'all .2s',marginBottom:9,display:'flex',alignItems:'center',gap:10
          }}>
            <span style={{minWidth:28,height:28,borderRadius:'50%',background:'rgba(255,255,255,.1)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:900,flexShrink:0}}>
              {['A','B','C','D'][i]}
            </span>
            {opt}
          </button>
        );
      })}
      {sel!==null&&(
        <>
          <div style={{padding:14,borderRadius:12,marginBottom:14,background:sel===q.a?'rgba(16,185,129,.15)':'rgba(244,63,94,.15)',border:`1px solid ${sel===q.a?'#10b981':'#f43f5e'}`}}>
            <p style={{fontSize:17,marginBottom:5}}>{sel===q.a?'🎉 Richtig!':'😅 Fast...'}</p>
            <p style={{fontSize:13,color:'#cbd5e1',lineHeight:1.5}}>{q.e}</p>
          </div>
          <button onClick={next} style={{width:'100%',padding:'14px',borderRadius:14,border:'none',background:`linear-gradient(135deg,${chapter.color},${chapter.dark})`,color:'white',fontWeight:800,fontSize:16,cursor:'pointer'}}>
            {qi+1<chapter.quiz.length?'Nächste Frage →':'Ergebnis sehen 🏆'}
          </button>
        </>
      )}
    </div>
  );
}

// ---- CHAPTER VIEW ----
function ChapterView({chapter,onBack,onQuiz,completed}) {
  const [si,setSi]=useState(0);
  const [showViz,setShowViz]=useState(false);
  const sec=chapter.sections[si];
  const VizComponent=getVisualization(chapter.id);

  return(
    <div style={{padding:'20px 16px',paddingBottom:110}}>
      {showViz&&VizComponent&&(
        <div style={{position:'fixed',inset:0,zIndex:999,display:'flex',alignItems:'flex-end',justifyContent:'center',background:'rgba(0,0,0,.7)',backdropFilter:'blur(6px)'}}
          onClick={e=>{if(e.target===e.currentTarget)setShowViz(false);}}>
          <div style={{
            width:'100%',maxWidth:500,
            background:'#0d1628',
            borderRadius:'24px 24px 0 0',
            border:'1px solid rgba(255,255,255,.12)',
            borderBottom:'none',
            padding:'0 0 32px',
            maxHeight:'90vh',
            overflowY:'auto',
            animation:'slideUp .35s ease'
          }}>
            <div style={{
              padding:'16px 20px 14px',
              borderBottom:`1px solid ${chapter.color}25`,
              display:'flex',alignItems:'center',gap:12,
              background:`linear-gradient(135deg,${chapter.color}10,transparent)`,
              position:'sticky',top:0,backdropFilter:'blur(12px)'
            }}>
              <span style={{fontSize:28}}>{chapter.emoji}</span>
              <div style={{flex:1}}>
                <p style={{fontSize:11,color:chapter.color,fontWeight:800,textTransform:'uppercase',letterSpacing:.5}}>Interaktive Demo</p>
                <p style={{fontSize:15,fontWeight:900,color:'white'}}>{chapter.title}</p>
              </div>
              <button onClick={()=>setShowViz(false)} style={{
                width:32,height:32,borderRadius:'50%',border:'none',
                background:'rgba(255,255,255,.1)',color:'white',
                fontSize:16,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0
              }}>✕</button>
            </div>
            <div style={{padding:'20px 20px 0'}}>
              <VizComponent color={chapter.color}/>
            </div>
          </div>
        </div>
      )}

      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:20}}>
        <button onClick={onBack} style={{background:'rgba(255,255,255,.08)',border:'none',color:'#94a3b8',padding:'8px 14px',borderRadius:10,cursor:'pointer',fontSize:18,fontWeight:800}}>←</button>
        <div style={{flex:1}}>
          <p style={{fontSize:11,color:'#475569',fontWeight:800,letterSpacing:.5,textTransform:'uppercase',marginBottom:4}}>Kapitel {chapter.id} / {CHAPTERS.length}</p>
          <ProgBar val={si+1} max={chapter.sections.length} color={`linear-gradient(90deg,${chapter.color},${chapter.dark})`}/>
        </div>
        <span style={{fontSize:12,color:'#475569',fontWeight:800}}>{si+1}/{chapter.sections.length}</span>
      </div>
      <div style={{textAlign:'center',marginBottom:24}}>
        <div style={{
          fontSize:60,marginBottom:10,display:'inline-block',
          animation:'float 3s ease-in-out infinite',
          filter:`drop-shadow(0 0 16px ${chapter.color}60)`
        }}>{chapter.emoji}</div>
        <h1 style={{fontFamily:"'Fredoka One',sans-serif",fontSize:27,background:`linear-gradient(135deg,${chapter.color},${chapter.dark})`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',marginBottom:4}}>{chapter.title}</h1>
        <p style={{color:'#64748b',fontSize:13}}>{chapter.subtitle}</p>
      </div>
      <div style={{display:'flex',justifyContent:'center',gap:8,marginBottom:18}}>
        {chapter.sections.map((_,i)=>(
          <button key={i} onClick={()=>setSi(i)} style={{width:si===i?28:10,height:10,borderRadius:5,background:si===i?chapter.color:'rgba(255,255,255,.15)',border:'none',cursor:'pointer',transition:'all .3s'}}/>
        ))}
      </div>
      <div key={si} style={{background:'rgba(255,255,255,.055)',borderRadius:18,border:`1px solid ${chapter.color}20`,padding:22,marginBottom:16,animation:'slideIn .3s ease',boxShadow:`0 4px 24px ${chapter.color}10`}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:14}}>
          <span style={{fontSize:26,filter:`drop-shadow(0 0 8px ${chapter.color}80)`}}>{sec.icon}</span>
          <h2 style={{fontSize:17,fontWeight:900,color:'white'}}>{sec.title}</h2>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:4}}>{renderMd(sec.content)}</div>
      </div>

      {VizComponent&&(
        <button onClick={()=>setShowViz(true)} style={{
          width:'100%',padding:'13px',borderRadius:14,marginBottom:12,
          border:`2px solid ${chapter.color}50`,
          background:`linear-gradient(135deg,${chapter.color}15,${chapter.color}05)`,
          color:chapter.color,fontWeight:800,fontSize:14,cursor:'pointer',
          display:'flex',alignItems:'center',justifyContent:'center',gap:8,
          transition:'all .25s'
        }}
        onMouseEnter={e=>{e.currentTarget.style.background=`linear-gradient(135deg,${chapter.color}25,${chapter.color}12)`;e.currentTarget.style.transform='scale(1.02)';}}
        onMouseLeave={e=>{e.currentTarget.style.background=`linear-gradient(135deg,${chapter.color}15,${chapter.color}05)`;e.currentTarget.style.transform='scale(1)';}}>
          🎬 Interaktive Demo ansehen
        </button>
      )}

      <div style={{display:'flex',gap:10}}>
        {si>0&&<button onClick={()=>setSi(si-1)} style={{flex:1,padding:'13px',borderRadius:14,border:'2px solid rgba(255,255,255,.15)',background:'rgba(255,255,255,.06)',color:'white',fontWeight:800,fontSize:14,cursor:'pointer'}}>← Zurück</button>}
        {si<chapter.sections.length-1
          ?<button onClick={()=>setSi(si+1)} style={{flex:2,padding:'13px',borderRadius:14,border:'none',background:`linear-gradient(135deg,${chapter.color},${chapter.dark})`,color:'white',fontWeight:800,fontSize:14,cursor:'pointer'}}>Weiter →</button>
          :<button onClick={onQuiz} style={{flex:2,padding:'13px',borderRadius:14,border:'none',background:`linear-gradient(135deg,${chapter.color},${chapter.dark})`,color:'white',fontWeight:800,fontSize:15,cursor:'pointer'}}>📝 Quiz starten!</button>
        }
      </div>
      {completed&&<p style={{textAlign:'center',marginTop:12,fontSize:12,color:'#10b981',fontWeight:700}}>✅ Kapitel abgeschlossen!</p>}
    </div>
  );
}

// ---- WORD GAME ----
function WordGame({onBack}) {
  const [qi,setQi]=useState(0);
  const [sel,setSel]=useState(null);
  const [score,setScore]=useState(0);
  const [done,setDone]=useState(false);
  const q=WORD_QS[qi];

  const pick=(i)=>{if(sel!==null)return;setSel(i);if(i===q.a)setScore(s=>s+1);};
  const next=()=>{if(qi+1<WORD_QS.length){setQi(qi+1);setSel(null);}else setDone(true);};

  if(done) return(
    <div style={{padding:'20px 16px',paddingBottom:100,textAlign:'center'}}>
      <div style={{fontSize:64,marginBottom:16}}>🎯</div>
      <h2 style={{fontFamily:"'Fredoka One',sans-serif",fontSize:28,color:'white',marginBottom:8}}>{score>=6?'🏆 Meister-LLM!':score>=4?'🌟 Super!':'👍 Gut!'}</h2>
      <p style={{color:'#64748b',marginBottom:24}}>Du dachtest wie ein KI-Sprachmodell!</p>
      <div style={{background:'rgba(255,255,255,.055)',borderRadius:18,border:'1px solid rgba(255,255,255,.1)',padding:28,marginBottom:20}}>
        <div style={{fontFamily:"'Fredoka One',sans-serif",fontSize:52,color:'white'}}>{score}/{WORD_QS.length}</div>
        <p style={{color:'#94a3b8'}}>Richtige Vorhersagen</p>
      </div>
      <button onClick={()=>{setQi(0);setSel(null);setScore(0);setDone(false);}} style={{width:'100%',marginBottom:10,padding:'14px',borderRadius:14,border:'none',background:'linear-gradient(135deg,#10b981,#059669)',color:'white',fontWeight:800,fontSize:15,cursor:'pointer'}}>🔄 Nochmal spielen</button>
      <button onClick={onBack} style={{width:'100%',padding:'14px',borderRadius:14,border:'2px solid rgba(255,255,255,.15)',background:'rgba(255,255,255,.06)',color:'white',fontWeight:800,fontSize:15,cursor:'pointer'}}>← Zurück</button>
    </div>
  );

  const parts=q.s.split('___');
  return(
    <div style={{padding:'20px 16px',paddingBottom:100}}>
      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:20}}>
        <button onClick={onBack} style={{background:'rgba(255,255,255,.08)',border:'none',color:'#94a3b8',padding:'8px 14px',borderRadius:10,cursor:'pointer',fontSize:18,fontWeight:800}}>←</button>
        <div style={{flex:1}}>
          <p style={{fontSize:11,color:'#475569',fontWeight:800,letterSpacing:.5,textTransform:'uppercase',marginBottom:4}}>Wort-Vorhersager</p>
          <ProgBar val={qi} max={WORD_QS.length} color="linear-gradient(90deg,#10b981,#059669)"/>
        </div>
        <span style={{fontSize:12,color:'#475569',fontWeight:800}}>{qi+1}/{WORD_QS.length}</span>
      </div>
      <div style={{background:'rgba(16,185,129,.08)',borderRadius:16,border:'1px solid rgba(16,185,129,.2)',padding:18,marginBottom:18}}>
        <p style={{fontSize:12,color:'#10b981',fontWeight:800,textTransform:'uppercase',letterSpacing:.5,marginBottom:6}}>🧠 Denk wie ein LLM!</p>
        <p style={{fontSize:13,color:'#94a3b8',lineHeight:1.5}}>LLMs sagen immer das wahrscheinlichste nächste Wort voraus. Kannst du auch so denken?</p>
      </div>
      <div key={qi} style={{background:'rgba(255,255,255,.055)',borderRadius:18,border:'1px solid rgba(255,255,255,.1)',padding:24,marginBottom:20,textAlign:'center',animation:'fadeUp .3s ease'}}>
        <p style={{fontSize:19,fontWeight:800,color:'white',lineHeight:1.8}}>
          {parts[0]}
          <span style={{background:'rgba(16,185,129,.25)',border:'2px solid #10b981',borderRadius:8,padding:'2px 18px',color:'#6ee7b7',fontFamily:"'Fredoka One',sans-serif",fontSize:22,margin:'0 4px'}}>???</span>
          {parts[1]}
        </p>
      </div>
      {q.o.map((opt,i)=>{
        let bg='rgba(255,255,255,.04)';let bc='rgba(255,255,255,.13)';let col='#e2e8f0';
        if(sel!==null){if(i===q.a){bg='rgba(16,185,129,.18)';bc='#10b981';col='#6ee7b7';}else if(i===sel){bg='rgba(244,63,94,.18)';bc='#f43f5e';col='#fca5a5';}}
        return(
          <button key={i} onClick={()=>pick(i)} disabled={sel!==null} style={{width:'100%',textAlign:'left',padding:'13px 16px',borderRadius:12,border:`2px solid ${bc}`,background:bg,color:col,fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:700,cursor:sel!==null?'default':'pointer',transition:'all .2s',marginBottom:9,display:'flex',alignItems:'center',gap:10}}>
            <span style={{minWidth:28,height:28,borderRadius:'50%',background:'rgba(255,255,255,.1)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:900,flexShrink:0}}>{['A','B','C','D'][i]}</span>
            {opt}
          </button>
        );
      })}
      {sel!==null&&(
        <>
          <div style={{padding:14,borderRadius:12,marginBottom:14,background:sel===q.a?'rgba(16,185,129,.15)':'rgba(244,63,94,.15)',border:`1px solid ${sel===q.a?'#10b981':'#f43f5e'}`}}>
            <p style={{fontSize:16,marginBottom:4}}>{sel===q.a?'🎉 Genau!':'🤔 Nicht ganz...'}</p>
            <p style={{fontSize:13,color:'#cbd5e1'}}>Das wahrscheinlichste Wort ist: <strong style={{color:sel===q.a?'#6ee7b7':'#fca5a5'}}>{q.o[q.a]}</strong></p>
          </div>
          <button onClick={next} style={{width:'100%',padding:'14px',borderRadius:14,border:'none',background:'linear-gradient(135deg,#10b981,#059669)',color:'white',fontWeight:800,fontSize:16,cursor:'pointer'}}>
            {qi+1<WORD_QS.length?'Nächster Satz →':'Ergebnis sehen 🏆'}
          </button>
        </>
      )}
    </div>
  );
}

// ---- AI OR HUMAN GAME ----
function AIHumanGame({onBack}) {
  const [qi,setQi]=useState(0);
  const [sel,setSel]=useState(null);
  const [score,setScore]=useState(0);
  const [done,setDone]=useState(false);
  const q=AIH_QS[qi];

  const pick=(a)=>{if(sel)return;setSel(a);if(a===q.a)setScore(s=>s+1);};
  const next=()=>{if(qi+1<AIH_QS.length){setQi(qi+1);setSel(null);}else setDone(true);};

  if(done) return(
    <div style={{padding:'20px 16px',paddingBottom:100,textAlign:'center'}}>
      <div style={{fontSize:64,marginBottom:16}}>🕵️</div>
      <h2 style={{fontFamily:"'Fredoka One',sans-serif",fontSize:28,color:'white',marginBottom:8}}>{score>=5?'🏆 Super-Detektiv!':score>=3?'🌟 Guter Detektiv!':'🔍 Weiter üben!'}</h2>
      <p style={{color:'#64748b',marginBottom:24}}>Du hast KI-Texte erkannt!</p>
      <div style={{background:'rgba(255,255,255,.055)',borderRadius:18,border:'1px solid rgba(255,255,255,.1)',padding:28,marginBottom:20}}>
        <div style={{fontFamily:"'Fredoka One',sans-serif",fontSize:52,color:'white'}}>{score}/{AIH_QS.length}</div>
        <p style={{color:'#94a3b8'}}>Richtig erkannt</p>
      </div>
      <button onClick={()=>{setQi(0);setSel(null);setScore(0);setDone(false);}} style={{width:'100%',marginBottom:10,padding:'14px',borderRadius:14,border:'none',background:'linear-gradient(135deg,#f59e0b,#d97706)',color:'white',fontWeight:800,fontSize:15,cursor:'pointer'}}>🔄 Nochmal spielen</button>
      <button onClick={onBack} style={{width:'100%',padding:'14px',borderRadius:14,border:'2px solid rgba(255,255,255,.15)',background:'rgba(255,255,255,.06)',color:'white',fontWeight:800,fontSize:15,cursor:'pointer'}}>← Zurück</button>
    </div>
  );

  return(
    <div style={{padding:'20px 16px',paddingBottom:100}}>
      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:20}}>
        <button onClick={onBack} style={{background:'rgba(255,255,255,.08)',border:'none',color:'#94a3b8',padding:'8px 14px',borderRadius:10,cursor:'pointer',fontSize:18,fontWeight:800}}>←</button>
        <div style={{flex:1}}>
          <p style={{fontSize:11,color:'#475569',fontWeight:800,letterSpacing:.5,textTransform:'uppercase',marginBottom:4}}>KI oder Mensch?</p>
          <ProgBar val={qi} max={AIH_QS.length} color="linear-gradient(90deg,#f59e0b,#d97706)"/>
        </div>
        <span style={{fontSize:12,color:'#475569',fontWeight:800}}>{qi+1}/{AIH_QS.length}</span>
      </div>
      <div style={{background:'rgba(245,158,11,.08)',borderRadius:16,border:'1px solid rgba(245,158,11,.2)',padding:18,marginBottom:18}}>
        <p style={{fontSize:12,color:'#f59e0b',fontWeight:800,textTransform:'uppercase',letterSpacing:.5,marginBottom:6}}>🕵️ Deine Mission:</p>
        <p style={{fontSize:13,color:'#94a3b8',lineHeight:1.5}}>Wurde dieser Text von einem <strong style={{color:'white'}}>Menschen</strong> oder einer <strong style={{color:'white'}}>KI</strong> geschrieben?</p>
      </div>
      <div key={qi} style={{background:'rgba(255,255,255,.055)',borderRadius:18,border:'1px solid rgba(255,255,255,.1)',padding:22,marginBottom:20,animation:'fadeUp .3s ease'}}>
        <p style={{fontSize:15,color:'#e2e8f0',lineHeight:1.75,fontStyle:'italic'}}>„{q.t}"</p>
      </div>
      {sel===null?(
        <div style={{display:'flex',gap:12}}>
          <button onClick={()=>pick('m')} style={{flex:1,padding:'16px',borderRadius:14,border:'none',background:'linear-gradient(135deg,#3b82f6,#1d4ed8)',color:'white',fontWeight:800,fontSize:16,cursor:'pointer'}}>👤 Mensch</button>
          <button onClick={()=>pick('k')} style={{flex:1,padding:'16px',borderRadius:14,border:'none',background:'linear-gradient(135deg,#8b5cf6,#6d28d9)',color:'white',fontWeight:800,fontSize:16,cursor:'pointer'}}>🤖 KI</button>
        </div>
      ):(
        <>
          <div style={{padding:14,borderRadius:12,marginBottom:14,background:sel===q.a?'rgba(16,185,129,.15)':'rgba(244,63,94,.15)',border:`1px solid ${sel===q.a?'#10b981':'#f43f5e'}`}}>
            <p style={{fontSize:16,marginBottom:5}}>{sel===q.a?'🎉 Richtig erkannt!':'😅 Daneben...'}</p>
            <p style={{fontSize:13,color:'#cbd5e1',lineHeight:1.5}}>
              Es war: <strong style={{color:q.a==='m'?'#60a5fa':'#c084fc'}}>{q.a==='m'?'👤 Ein Mensch':'🤖 Eine KI'}</strong><br/>{q.e}
            </p>
          </div>
          <button onClick={next} style={{width:'100%',padding:'14px',borderRadius:14,border:'none',background:'linear-gradient(135deg,#f59e0b,#d97706)',color:'white',fontWeight:800,fontSize:16,cursor:'pointer'}}>
            {qi+1<AIH_QS.length?'Nächster Text →':'Ergebnis sehen 🏆'}
          </button>
        </>
      )}
    </div>
  );
}

// ---- SORT GAME ----
function SortGame({onBack}) {
  const [round,setRound]=useState(0);
  const [idx,setIdx]=useState(0);
  const [score,setScore]=useState(0);
  const [flash,setFlash]=useState(null);
  const [done,setDone]=useState(false);
  const r=SORT_ROUNDS[round];
  const totalItems=SORT_ROUNDS.reduce((s,r)=>s+r.items.length,0);
  const globalIdx=SORT_ROUNDS.slice(0,round).reduce((s,r)=>s+r.items.length,0)+idx;
  const item=r.items[idx];

  const pick=(cat)=>{
    if(flash!==null)return;
    const ok=cat===item.c;
    if(ok)setScore(s=>s+1);
    setFlash(ok);
    setTimeout(()=>{
      setFlash(null);
      if(idx+1<r.items.length){setIdx(idx+1);}
      else if(round+1<SORT_ROUNDS.length){setRound(round+1);setIdx(0);}
      else setDone(true);
    },800);
  };

  if(done) return(
    <div style={{padding:'20px 16px',paddingBottom:100,textAlign:'center'}}>
      <div style={{fontSize:64,marginBottom:16}}>🏋️</div>
      <h2 style={{fontFamily:"'Fredoka One',sans-serif",fontSize:28,color:'white',marginBottom:8}}>{score>=14?'🏆 KI-Trainer!':score>=10?'🌟 Super sortiert!':'👍 Gut trainiert!'}</h2>
      <p style={{color:'#64748b',marginBottom:24}}>Du hast eine KI trainiert!</p>
      <div style={{background:'rgba(255,255,255,.055)',borderRadius:18,border:'1px solid rgba(255,255,255,.1)',padding:28,marginBottom:20}}>
        <div style={{fontFamily:"'Fredoka One',sans-serif",fontSize:52,color:'white'}}>{score}/{totalItems}</div>
        <p style={{color:'#94a3b8'}}>Richtig sortiert</p>
      </div>
      <button onClick={()=>{setRound(0);setIdx(0);setScore(0);setDone(false);setFlash(null);}} style={{width:'100%',marginBottom:10,padding:'14px',borderRadius:14,border:'none',background:'linear-gradient(135deg,#ec4899,#db2777)',color:'white',fontWeight:800,fontSize:15,cursor:'pointer'}}>🔄 Nochmal trainieren</button>
      <button onClick={onBack} style={{width:'100%',padding:'14px',borderRadius:14,border:'2px solid rgba(255,255,255,.15)',background:'rgba(255,255,255,.06)',color:'white',fontWeight:800,fontSize:15,cursor:'pointer'}}>← Zurück</button>
    </div>
  );

  return(
    <div style={{padding:'20px 16px',paddingBottom:100}}>
      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:20}}>
        <button onClick={onBack} style={{background:'rgba(255,255,255,.08)',border:'none',color:'#94a3b8',padding:'8px 14px',borderRadius:10,cursor:'pointer',fontSize:18,fontWeight:800}}>←</button>
        <div style={{flex:1}}>
          <p style={{fontSize:11,color:'#475569',fontWeight:800,letterSpacing:.5,textTransform:'uppercase',marginBottom:4}}>KI-Trainer · {r.title}</p>
          <ProgBar val={globalIdx} max={totalItems} color="linear-gradient(90deg,#ec4899,#db2777)"/>
        </div>
        <span style={{fontSize:12,color:'#475569',fontWeight:800}}>{globalIdx+1}/{totalItems}</span>
      </div>
      <div style={{background:'rgba(236,72,153,.08)',borderRadius:16,border:'1px solid rgba(236,72,153,.2)',padding:18,marginBottom:18}}>
        <p style={{fontSize:12,color:'#ec4899',fontWeight:800,textTransform:'uppercase',letterSpacing:.5,marginBottom:6}}>🏋️ Du bist der KI-Trainer!</p>
        <p style={{fontSize:13,color:'#94a3b8',lineHeight:1.5}}>Sortiere jedes Element richtig – genau so trainiert man echte KI-Modelle!</p>
      </div>
      <div key={`${round}-${idx}`} style={{
        background:flash===true?'rgba(16,185,129,.2)':flash===false?'rgba(244,63,94,.2)':'rgba(255,255,255,.055)',
        borderRadius:18,border:`1px solid ${flash===true?'#10b981':flash===false?'#f43f5e':'rgba(255,255,255,.1)'}`,
        padding:32,marginBottom:24,textAlign:'center',transition:'all .25s',animation:'fadeUp .3s ease'
      }}>
        <div style={{fontSize:22,marginBottom:8}}>{flash===true?'✅':flash===false?'❌':'🤔'}</div>
        <p style={{fontFamily:"'Fredoka One',sans-serif",fontSize:26,color:'white'}}>{item.l}</p>
        <p style={{fontSize:13,color:'#64748b',marginTop:8}}>Wo gehört das hin?</p>
      </div>
      <div style={{display:'flex',gap:12}}>
        {r.cats.map((cat,i)=>(
          <button key={i} onClick={()=>pick(i)} style={{
            flex:1,padding:'16px',borderRadius:14,border:'none',
            background:i===0?'linear-gradient(135deg,#3b82f6,#1d4ed8)':'linear-gradient(135deg,#10b981,#059669)',
            color:'white',fontWeight:800,fontSize:15,cursor:'pointer',opacity:flash!==null?.6:1,transition:'opacity .2s'
          }}>{cat}</button>
        ))}
      </div>
      <div style={{display:'flex',justifyContent:'space-between',marginTop:16,padding:'10px 14px',background:'rgba(255,255,255,.04)',borderRadius:10}}>
        <span style={{fontSize:13,color:'#64748b'}}>Punkte:</span>
        <span style={{fontSize:13,color:'#ec4899',fontWeight:800}}>{score} / {globalIdx+(flash!==null?1:0)}</span>
      </div>
    </div>
  );
}

// ---- GAMES MENU ----
function GamesView({onGame}) {
  const games=[
    {id:'word',emoji:'🎯',title:'Wort-Vorhersager',desc:'Denk wie ein LLM! Sage das nächste Wort voraus.',color:'#10b981',dark:'#059669',tag:'LLMs & Sprache'},
    {id:'aih',emoji:'🕵️',title:'KI oder Mensch?',desc:'Erkenne ob ein Text von einer KI oder einem Menschen stammt!',color:'#f59e0b',dark:'#d97706',tag:'KI erkennen'},
    {id:'sort',emoji:'🏋️',title:'KI-Trainer',desc:'Trainiere eine KI! Sortiere Daten in die richtigen Kategorien.',color:'#ec4899',dark:'#db2777',tag:'KI trainieren'},
  ];
  return(
    <div style={{padding:'20px 16px',paddingBottom:100}}>
      <div style={{
        borderRadius:22,
        background:'linear-gradient(135deg,rgba(168,85,247,.12),rgba(236,72,153,.08))',
        border:'1px solid rgba(168,85,247,.2)',
        padding:'22px 20px',marginBottom:24,textAlign:'center',
      }}>
        <div style={{fontSize:48,marginBottom:8,animation:'float 3s ease-in-out infinite',filter:'drop-shadow(0 0 16px #a855f780)'}}>🎮</div>
        <h2 style={{fontFamily:"'Fredoka One',sans-serif",fontSize:28,color:'white',marginBottom:6}}>Lernspiele</h2>
        <p style={{color:'#64748b',fontSize:14}}>Lerne spielend – 3 interaktive KI-Spiele!</p>
      </div>
      {games.map((g,i)=>(
        <button key={g.id} onClick={()=>onGame(g.id)} style={{
          width:'100%',textAlign:'left',padding:20,borderRadius:18,
          background:`linear-gradient(135deg,${g.color}12,${g.dark}12)`,
          border:`1px solid ${g.color}35`,cursor:'pointer',marginBottom:14,
          animation:`fadeUp .4s ease ${i*.1}s both`,transition:'all .25s'
        }}
        onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.02) translateY(-2px)';}}
        onMouseLeave={e=>{e.currentTarget.style.transform='scale(1)';}}>
          <div style={{display:'flex',alignItems:'center',gap:14}}>
            <div style={{fontSize:36,width:56,height:56,borderRadius:16,background:`${g.color}18`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>{g.emoji}</div>
            <div style={{flex:1}}>
              <span style={{fontSize:10,color:g.color,fontWeight:800,textTransform:'uppercase',letterSpacing:.5}}>{g.tag}</span>
              <p style={{fontSize:16,fontWeight:900,color:'white',marginBottom:4}}>{g.title}</p>
              <p style={{fontSize:13,color:'#64748b',lineHeight:1.4}}>{g.desc}</p>
            </div>
            <span style={{color:g.color,fontSize:20,flexShrink:0}}>›</span>
          </div>
        </button>
      ))}
    </div>
  );
}

// ---- HOME ----
function HomeView({onChapter,completed,scores,user}) {
  const done=Object.keys(completed).length;
  const pct=Math.round((done/CHAPTERS.length)*100);
  return(
    <div style={{padding:'20px 16px',paddingBottom:100}}>
      <div style={{
        borderRadius:22,
        background:'linear-gradient(135deg,rgba(0,212,255,.12),rgba(168,85,247,.12))',
        border:'1px solid rgba(0,212,255,.18)',
        padding:'22px 20px',marginBottom:24,
        textAlign:'center',
        boxShadow:'0 8px 32px rgba(0,212,255,.08)',
        position:'relative',overflow:'hidden',
      }}>
        <div style={{position:'absolute',top:'50%',left:'50%',marginTop:-8,marginLeft:-8,width:16,height:16}}>
          <div style={{position:'absolute',width:8,height:8,borderRadius:'50%',background:'#00d4ff',opacity:.6,animation:'orbitDot 4s linear infinite'}}/>
        </div>
        <div style={{fontSize:54,marginBottom:8,display:'inline-block',animation:'float 3s ease-in-out infinite',filter:'drop-shadow(0 0 20px #00d4ff80)'}}>🤖</div>
        <h1 style={{fontFamily:"'Fredoka One',sans-serif",fontSize:30,background:'linear-gradient(135deg,#00d4ff,#a855f7)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',marginBottom:4}}>KI Lernwelt</h1>
        {user&&<p style={{color:'#475569',fontSize:13,marginBottom:14}}>Hallo, <strong style={{color:'white'}}>{user.avatar} {user.name}</strong>!</p>}
        <div style={{display:'flex',justifyContent:'center',gap:20,marginBottom:16}}>
          {[{v:done,l:'Fertig',c:'#00d4ff'},{v:CHAPTERS.length,l:'Kapitel',c:'#a855f7'},{v:pct+'%',l:'Fortschritt',c:'#10b981'}].map((s,i)=>(
            <div key={i} style={{textAlign:'center'}}>
              <div style={{fontFamily:"'Fredoka One',sans-serif",fontSize:26,color:s.c,animation:`pulse 2s ease-in-out ${i*.3}s infinite`}}>{s.v}</div>
              <div style={{fontSize:11,color:'#475569',textTransform:'uppercase',letterSpacing:.5}}>{s.l}</div>
            </div>
          ))}
        </div>
        <ProgBar val={done} max={CHAPTERS.length} color="linear-gradient(90deg,#00d4ff,#a855f7)" h={8}/>
        {done===CHAPTERS.length&&<p style={{fontSize:13,color:'#10b981',fontWeight:800,marginTop:10,animation:'pulse 2s infinite'}}>🏆 Alle Kapitel abgeschlossen!</p>}
      </div>
      <p style={{fontSize:11,color:'#475569',fontWeight:800,letterSpacing:.5,textTransform:'uppercase',marginBottom:14}}>📚 Kapitel</p>
      {CHAPTERS.map((ch,i)=>{
        const isDone=!!completed[ch.id];
        const s=scores[ch.id];
        return(
          <button key={ch.id} onClick={()=>onChapter(ch)} style={{
            width:'100%',textAlign:'left',padding:18,borderRadius:18,
            background:isDone?`linear-gradient(135deg,${ch.color}15,${ch.dark}15)`:'rgba(255,255,255,.04)',
            border:`1px solid ${isDone?ch.color+'45':'rgba(255,255,255,.08)'}`,
            cursor:'pointer',marginBottom:12,transition:'all .25s',
            animation:`fadeUp .4s ease ${i*.06}s both`
          }}
          onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.02)';e.currentTarget.style.borderColor=ch.color+'60';}}
          onMouseLeave={e=>{e.currentTarget.style.transform='scale(1)';e.currentTarget.style.borderColor=isDone?ch.color+'45':'rgba(255,255,255,.08)';}}>
            <div style={{display:'flex',alignItems:'center',gap:14}}>
              <div style={{fontSize:32,width:50,height:50,borderRadius:14,background:`${ch.color}18`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>{ch.emoji}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:3}}>
                  <span style={{fontSize:11,color:ch.color,fontWeight:800,textTransform:'uppercase',letterSpacing:.5}}>Kapitel {ch.id}</span>
                  {isDone&&<span style={{fontSize:10,background:'rgba(16,185,129,.2)',color:'#10b981',padding:'2px 8px',borderRadius:10,fontWeight:800}}>✓ Fertig</span>}
                </div>
                <p style={{fontSize:15,fontWeight:900,color:'white',marginBottom:2,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{ch.title}</p>
                <p style={{fontSize:12,color:'#64748b',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{ch.subtitle}</p>
                {s&&<p style={{fontSize:11,color:ch.color,marginTop:4,fontWeight:700}}>📊 Quiz: {s.score}/{s.total}</p>}
              </div>
              <span style={{color:ch.color,fontSize:20,flexShrink:0}}>›</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ---- PROFILE ----
function ProfileView({completed,scores,onReset,user,onLogout,projects,projectProgress}) {
  const done=Object.keys(completed).length;
  const totalQ=Object.values(scores).reduce((s,v)=>s+v.total,0);
  const correctQ=Object.values(scores).reduce((s,v)=>s+v.score,0);
  return(
    <div style={{padding:'20px 16px',paddingBottom:100}}>
      <div style={{textAlign:'center',marginBottom:24}}>
        {user&&(
          <div style={{
            display:'inline-flex',alignItems:'center',gap:12,
            background:'rgba(255,255,255,.055)',borderRadius:20,
            border:'1px solid rgba(255,255,255,.12)',padding:'14px 22px',
            marginBottom:18,animation:'fadeUp .4s ease'
          }}>
            <div style={{fontSize:40,animation:'float 3s ease-in-out infinite'}}>{user.avatar}</div>
            <div style={{textAlign:'left'}}>
              <p style={{fontSize:17,fontWeight:900,color:'white'}}>{user.name}</p>
              <p style={{fontSize:12,color:'#475569'}}>
                {user.email ? `📧 ${user.email}` : '👤 Gast-Modus'}
                {user.role === 'admin' && <span style={{color:'#f43f5e',marginLeft:6}}>· ⚙️ Admin</span>}
              </p>
            </div>
          </div>
        )}
        <h2 style={{fontFamily:"'Fredoka One',sans-serif",fontSize:26,color:'white',marginBottom:4}}>Mein Profil</h2>
        <p style={{color:'#64748b',fontSize:14}}>Dein KI-Lernfortschritt</p>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:20}}>
        {[
          {icon:'📚',v:done,l:'Kapitel fertig',c:'#00d4ff'},
          {icon:'✅',v:correctQ,l:'Richtige Antworten',c:'#10b981'},
          {icon:'🧠',v:totalQ,l:'Fragen gesamt',c:'#a855f7'},
          {icon:'🏆',v:totalQ>0?Math.round((correctQ/totalQ)*100)+'%':'–',l:'Trefferquote',c:'#f59e0b'},
        ].map((s,i)=>(
          <div key={i} style={{background:'rgba(255,255,255,.055)',borderRadius:16,border:'1px solid rgba(255,255,255,.1)',padding:18,textAlign:'center'}}>
            <div style={{fontSize:28,marginBottom:6}}>{s.icon}</div>
            <div style={{fontFamily:"'Fredoka One',sans-serif",fontSize:26,color:s.c}}>{s.v}</div>
            <div style={{fontSize:11,color:'#64748b',marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>
      <p style={{fontSize:11,color:'#475569',fontWeight:800,letterSpacing:.5,textTransform:'uppercase',marginBottom:14}}>🏅 Meine Abzeichen</p>
      {(() => {
        const badges = projects.filter(p => projectProgress[p.id]?.done);
        if (badges.length === 0) {
          return <p style={{color:'#475569',fontSize:13,textAlign:'center',padding:'10px 0 24px'}}>Noch keine Abzeichen – starte eine Mission! 🛠️</p>;
        }
        return (
          <div style={{display:'flex',flexWrap:'wrap',gap:16,marginBottom:24}}>
            {badges.map(p=>(
              <div key={p.id} style={{textAlign:'center',width:64}}>
                <div style={{fontSize:32,marginBottom:4}}>{p.badge.emoji}</div>
                <p style={{fontSize:10,color:'#64748b',lineHeight:1.3}}>{p.badge.name}</p>
              </div>
            ))}
          </div>
        );
      })()}
      <p style={{fontSize:11,color:'#475569',fontWeight:800,letterSpacing:.5,textTransform:'uppercase',marginBottom:14}}>📊 Kapitel-Übersicht</p>
      {CHAPTERS.map(ch=>{
        const isDone=!!completed[ch.id];
        const s=scores[ch.id];
        return(
          <div key={ch.id} style={{background:'rgba(255,255,255,.04)',borderRadius:14,border:`1px solid ${isDone?ch.color+'35':'rgba(255,255,255,.07)'}`,padding:'14px 16px',marginBottom:10,display:'flex',alignItems:'center',gap:12}}>
            <span style={{fontSize:24}}>{ch.emoji}</span>
            <div style={{flex:1}}>
              <p style={{fontSize:14,fontWeight:800,color:'white',marginBottom:4}}>{ch.title}</p>
              {s?<ProgBar val={s.score} max={s.total} color={`linear-gradient(90deg,${ch.color},${ch.dark})`} h={5}/>:<div style={{height:5,background:'rgba(255,255,255,.07)',borderRadius:3}}/>}
            </div>
            <span style={{fontSize:13,color:isDone?'#10b981':'#475569',fontWeight:800,flexShrink:0}}>
              {isDone?(s?`${s.score}/${s.total}`:'✓'):'–'}
            </span>
          </div>
        );
      })}
      <button onClick={()=>{if(window.confirm('Wirklich alles zurücksetzen?'))onReset();}} style={{marginTop:20,width:'100%',padding:'14px',borderRadius:14,border:'2px solid rgba(244,63,94,.4)',background:'rgba(244,63,94,.08)',color:'#f87171',fontWeight:800,fontSize:14,cursor:'pointer',fontFamily:"'Nunito',sans-serif"}}>
        🗑️ Fortschritt zurücksetzen
      </button>
      <button onClick={()=>{if(window.confirm('Wirklich abmelden?'))onLogout();}} style={{marginTop:10,width:'100%',padding:'14px',borderRadius:14,border:'2px solid rgba(255,255,255,.1)',background:'rgba(255,255,255,.04)',color:'#64748b',fontWeight:800,fontSize:14,cursor:'pointer',fontFamily:"'Nunito',sans-serif"}}>
        🚪 Abmelden
      </button>
    </div>
  );
}

// ---- ROOT ----
const STORE_KEY = 'ki_lernwelt_v2';

export default function App() {
  const [tab, setTab] = useState('home');
  const [chapter, setChapter] = useState(null);
  const [view, setView] = useState('learn');
  const [game, setGame] = useState(null);
  const [completed, setCompleted] = useState({});
  const [scores, setScores] = useState({});
  const [project, setProject] = useState(null);
  const [projectProgress, setProjectProgress] = useState({});
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  const loadUserProfile = async (authUser) => {
    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (profile?.disabled) {
        await supabase.auth.signOut();
        return;
      }

      setUser({
        id: authUser.id,
        email: authUser.email,
        name: profile?.name || authUser.email.split('@')[0],
        role: profile?.role || 'user',
        avatar: profile?.avatar || '🚀',
        class: profile?.class || null,
        type: 'supabase',
      });
    } catch {
      setUser({
        id: authUser.id,
        email: authUser.email,
        name: authUser.email.split('@')[0],
        role: 'user',
        avatar: '🚀',
        type: 'supabase',
      });
    }
  };

  useEffect(() => {
    try {
      const d = localStorage.getItem(STORE_KEY);
      if (d) { const p = JSON.parse(d); setCompleted(p.completed || {}); setScores(p.scores || {}); setProjectProgress(p.projects || {}); }
    } catch {}

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session) await loadUserProfile(session.user);
      setAuthReady(true);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) setUser(null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const save = (c, s, pr = projectProgress) => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ completed: c, scores: s, projects: pr })); } catch {}
  };

  const openChapter = (ch) => { setChapter(ch); setView('learn'); setTab('chapter'); };
  const quizDone = (score, total) => {
    const nc = { ...completed, [chapter.id]: true };
    const ns = { ...scores, [chapter.id]: { score, total } };
    setCompleted(nc); setScores(ns); save(nc, ns); setTab('home'); setChapter(null);
  };
  const reset = () => { setCompleted({}); setScores({}); setProjectProgress({}); save({}, {}, {}); };
  const logout = async () => { await supabase.auth.signOut(); setUser(null); };

  const toggleProjectStep = (projectId, stepIndex) => {
    const cur = projectProgress[projectId] || { steps: {}, bonus: false, done: false };
    const np = { ...projectProgress, [projectId]: { ...cur, steps: { ...cur.steps, [stepIndex]: !cur.steps[stepIndex] } } };
    setProjectProgress(np); save(completed, scores, np);
  };
  const toggleProjectBonus = (projectId) => {
    const cur = projectProgress[projectId] || { steps: {}, bonus: false, done: false };
    const np = { ...projectProgress, [projectId]: { ...cur, bonus: !cur.bonus } };
    setProjectProgress(np); save(completed, scores, np);
  };
  const completeProject = (projectId) => {
    const cur = projectProgress[projectId] || { steps: {}, bonus: false, done: false };
    const np = { ...projectProgress, [projectId]: { ...cur, done: true } };
    setProjectProgress(np); save(completed, scores, np);
  };

  const isAdmin = user?.role === 'admin';
  const navItems = [
    { id: 'home', emoji: '🏠', label: 'Start', color: '#00d4ff' },
    { id: 'games', emoji: '🎮', label: 'Spiele', color: '#a855f7' },
    { id: 'projects', emoji: '🛠️', label: 'Projekte', color: '#f59e0b' },
    { id: 'profile', emoji: '👤', label: 'Profil', color: '#10b981' },
    ...(isAdmin ? [{ id: 'admin', emoji: '⚙️', label: 'Admin', color: '#f43f5e' }] : []),
  ];

  const isInChapter = tab === 'chapter';
  const isInGame = !!game;
  const isInProject = tab === 'projects' && !!project;

  const globalStyle = `
    @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800;900&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    body{font-family:'Nunito',sans-serif;background:#060d24;color:#e2e8f0;min-height:100vh;}
    @keyframes twinkle{0%,100%{opacity:.15;transform:scale(1)}50%{opacity:.85;transform:scale(1.5)}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
    @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
    @keyframes slideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
    @keyframes shimmer{0%{background-position:200% 50%}100%{background-position:-200% 50%}}
    @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
    @keyframes glowPulse{0%,100%{box-shadow:0 0 0 0 rgba(0,212,255,0)}50%{box-shadow:0 0 24px 4px rgba(0,212,255,.25)}}
    @keyframes slideUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
    @keyframes orbitDot{0%{transform:rotate(0deg) translateX(28px) rotate(0deg)}100%{transform:rotate(360deg) translateX(28px) rotate(-360deg)}}
    ::-webkit-scrollbar{width:4px}
    ::-webkit-scrollbar-thumb{background:rgba(255,255,255,.12);border-radius:4px}
  `;

  return (
    <>
      <style>{globalStyle}</style>
      <div style={{ maxWidth: 500, margin: '0 auto', minHeight: '100vh', position: 'relative', background: '#060d24' }}>
        <Stars />
        {!authReady ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', position: 'relative', zIndex: 1 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 56, animation: 'float 2s ease-in-out infinite' }}>🚀</div>
              <p style={{ color: '#475569', marginTop: 16, fontFamily: "'Fredoka One',sans-serif", fontSize: 18 }}>Starte Lernwelt...</p>
            </div>
          </div>
        ) : !user ? (
          <div style={{ position: 'relative', zIndex: 1 }}>
            <LandingPage />
          </div>
        ) : (
          <>
            <div style={{ position: 'relative', zIndex: 1, paddingTop: 8, minHeight: '100vh', overflowY: 'auto' }}>
              {isInGame ? (
                game === 'word' ? <WordGame onBack={() => setGame(null)} /> :
                game === 'aih' ? <AIHumanGame onBack={() => setGame(null)} /> :
                <SortGame onBack={() => setGame(null)} />
              ) : isInChapter ? (
                view === 'learn'
                  ? <ChapterView chapter={chapter} onBack={() => { setTab('home'); setChapter(null); }} onQuiz={() => setView('quiz')} completed={!!completed[chapter.id]} />
                  : <QuizView chapter={chapter} onDone={quizDone} onBack={() => setView('learn')} />
              ) : tab === 'home' ? <HomeView onChapter={openChapter} completed={completed} scores={scores} user={user} />
                : tab === 'games' ? <GamesView onGame={id => setGame(id)} />
                : tab === 'admin' ? <AdminPanel currentUser={user} />
                : tab === 'projects' ? (
                  project
                    ? <ProjectView
                        project={project}
                        progress={projectProgress[project.id]}
                        onToggleStep={i => toggleProjectStep(project.id, i)}
                        onToggleBonus={() => toggleProjectBonus(project.id)}
                        onComplete={() => completeProject(project.id)}
                        onBack={() => setProject(null)}
                      />
                    : <ProjectsView projects={PROJECTS} levels={LEVELS} progress={projectProgress} onOpen={setProject} />
                )
                : <ProfileView completed={completed} scores={scores} onReset={reset} user={user} onLogout={logout} projects={PROJECTS} projectProgress={projectProgress} />
              }
            </div>
            {!isInChapter && !isInGame && !isInProject && (
              <nav style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 500, background: 'rgba(6,13,36,.97)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,.08)', padding: '8px 0 20px', display: 'flex', justifyContent: 'space-around', zIndex: 200 }}>
                {navItems.map(n => (
                  <button key={n.id} onClick={() => setTab(n.id)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: 'pointer', padding: '8px 20px', borderRadius: 12, transition: 'all .2s', fontSize: 10, fontWeight: 800, color: tab === n.id ? n.color : '#475569', background: tab === n.id ? `${n.color}18` : 'none', border: 'none', fontFamily: "'Nunito',sans-serif", textTransform: 'uppercase', letterSpacing: .5 }}>
                    <span style={{ fontSize: 22, filter: tab === n.id ? `drop-shadow(0 0 8px ${n.color})` : 'none' }}>{n.emoji}</span>
                    {n.label}
                  </button>
                ))}
              </nav>
            )}
          </>
        )}
      </div>
    </>
  );
}

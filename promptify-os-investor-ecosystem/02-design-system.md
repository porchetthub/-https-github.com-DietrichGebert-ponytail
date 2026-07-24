# Promptify OS — Design System Aziendale
### L'unico linguaggio visivo dietro ogni presentazione, documento e asset
*"Struttura Apple Keynote · sobrietà Stripe · precisione Linear." Versione 1.0*

> Estratto e codificato dal prodotto Promptify OS live, così che ogni deck sia inequivocabilmente la stessa azienda. I design token qui sotto sono i valori reali del prodotto. Usa questi esatti codici esadecimali, font e spaziature ovunque. La coerenza è il brand.

---

## 0. Principi di design (le cinque leggi)

1. **Inchiostro sopra la decorazione.** Lo sfondo di default è quasi nero. Il contenuto brilla sull'oscurità. Non riempire mai una slide con un gradiente; usa il gradiente come *evidenziazione*, mai come *sfondo*.
2. **Un'idea per slide.** Se una slide ha due messaggi, sono due slide. Disciplina Keynote.
3. **Il numero è il protagonista.** Le metriche sono enormi, nel carattere mono, in gradiente. Tutto il resto è didascalia.
4. **Lo spazio bianco è una feature.** Margini generosi segnalano fiducia. L'affollamento segnala seed-stage.
5. **Il movimento chiarisce, non intrattiene mai.** Ogni animazione deve spiegare sequenza o gerarchia. Se sembra solo bella, tagliala.

---

## 1. Colore

### 1.1 Palette brand core (dal prodotto)
| Token | Hex | Ruolo |
|---|---|---|
| `pf-ink` | `#05070D` | Sfondo primario (scuro). Quasi nero, leggermente blu. La tela. |
| `pf-mint` | `#00F5B0` | Accento primario (inizio gradiente). "Valore / positivo / ROI." |
| `pf-cyan` | `#00D9FF` | Accento secondario (fine gradiente). "Flusso / intelligenza / dati." |
| `pf-gradient` | `linear-gradient(90deg, #00F5B0 0%, #00D9FF 100%)` | La firma. Parole accento dei titoli, numeri chiave, bottoni primari, stati attivi. |

### 1.2 Palette estesa (derivata, per grafici, stati, profondità)
| Token | Hex | Ruolo |
|---|---|---|
| `pf-ink-2` | `#0A0E18` | Superficie scura elevata (card su ink) |
| `pf-ink-3` | `#111726` | Elevazione superiore / hover |
| `pf-line` | `#1E2637` | Bordi hairline su scuro |
| `pf-mist` | `#8A94A6` | Testo secondario su scuro (60% foreground) |
| `pf-fog` | `#C9D1DE` | Testo corpo su scuro |
| `pf-white` | `#F4F7FB` | Testo primario su scuro / quasi bianco |
| `pf-violet` | `#7C5CFF` | Accento grafici 3 (agenti / orchestrazione) |
| `pf-amber` | `#FFB020` | Warning / cautela / costo |
| `pf-rose` | `#FF5C7A` | Negativo / rischio / churn |
| `pf-teal-deep` | `#0B7C6B` | Mint profondo per aree ombreggiate / riempimenti |

### 1.3 Palette light-mode (il prodotto ha anche un tema chiaro)
| Token | Hex | Ruolo |
|---|---|---|
| `pf-paper` | `#F7F9FC` | Sfondo chiaro |
| `pf-paper-2` | `#FFFFFF` | Superficie card chiara |
| `pf-ink-text` | `#05070D` | Testo su chiaro |
| `pf-line-light` | `#E2E8F1` | Hairline su chiaro |
| Accenti | stessi mint/cyan/violet | Su chiaro, approfondisci gli accenti ~8% per contrasto AA su bianco |

### 1.4 Regole d'uso
- **60 / 30 / 10:** 60% ink (o paper), 30% superfici/testo neutri, 10% accento gradiente. Il gradiente è il condimento, non il piatto.
- **Testo in gradiente** solo su: le parole accento di un titolo, i numeri hero, i divisori di sezione. Mai sul corpo (fallisce il contrasto, lo svilisce).
- **Mai** mettere testo mint su cyan o viceversa. Gli accenti vivono solo su ink o paper.
- Grafici: la sequenza è `pf-mint → pf-cyan → pf-violet → pf-amber → pf-rose`. Le serie positive sempre mint; le serie costo/rischio sempre amber/rose.

---

## 2. Tipografia

Il prodotto usa **Geist** (sans) e **Geist Mono** — il typeface di Vercel. Questo è il sistema tipografico aziendale. (Fallback per PowerPoint dove Geist non è installato: **Inter** / **SF Pro** per il sans, **JetBrains Mono** / **IBM Plex Mono** per il mono. Nel `.pptx` renderizzato usiamo Arial + Courier New per garanzia di compatibilità.)

### 2.1 Ruoli tipografici
| Ruolo | Famiglia | Peso | Caso | Uso |
|---|---|---|---|---|
| Display | Geist | Extrabold (800) | Frase | Titoli hero, cover di sezione |
| Headline | Geist | Semibold (600) | Frase | Titoli slide |
| Corpo | Geist | Regular (400) | Frase | Copy di supporto, bullet |
| Etichetta / Eyebrow | Geist Mono | Medium (500) | MAIUSCOLO, +tracking | Occhielli, tag, "SEZIONE 01", didascalie metriche |
| Metrica | Geist Mono | Extrabold (800) | — | I grandi numeri (con gradiente) |
| Codice / Dati | Geist Mono | Regular (400) | — | Tabelle, righe di mastro, codice, API |

### 2.2 Scala tipografica (slide 16:9, riferimento 1920×1080)
| Livello | Dimensione (pt, slide) | Interlinea | Tracking |
|---|---|---|---|
| Metrica hero | 160–220 | 0,95 | −2% |
| Display / cover | 96–120 | 1,0 | −1,5% |
| Titolo slide | 44–56 | 1,1 | −1% |
| Sottotitolo | 26–30 | 1,3 | 0 |
| Corpo | 20–22 | 1,45 | 0 |
| Didascalia / eyebrow | 13–15 | 1,3 | **+8% (mono, maiuscolo)** |
| Nota / fonte | 11–12 | 1,3 | +2% |

### 2.3 Regole
- Massimo **~40 caratteri per riga** per i titoli, ~65 per il corpo. Righe lunghe si leggono come report, non come Keynote.
- Un solo peso display per slide. L'enfasi viene dal gradiente, non da un secondo font.
- Numeri in tabelle e metriche sempre mono (cifre tabulari allineate).
- Le etichette eyebrow sono il tessuto connettivo: ogni slide di contenuto apre con un occhiello mono maiuscolo (es. `MERCATO · 02`).

---

## 3. Spaziatura & griglia

### 3.1 Scala di spaziatura (base 8-pt — coincide col ritmo Tailwind del prodotto)
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128` (px a 1×). Tutto si aggancia a questa. Niente 13-px, niente 27-px.

### 3.2 Griglia slide
- **Griglia a 12 colonne**, margine esterno 96 px, gutter 24 px (16:9, 1920 largo).
- **Area sicura:** tieni tutto il contenuto entro il box interno 1728×948; nulla di critico nei 96 px esterni.
- **Griglia di base:** ritmo verticale 8 px.
- **Layout comuni:** cover a tutto sfondo · single-focus (un numero/statement centrato) · 2-col (statement + visual) · 3-up (card modulo/passo) · left-rail (occhiello + titolo a sinistra, grafico a destra, split 5/7) · tabella dati (larghezza piena).

### 3.3 Struttura verticale di una slide di contenuto standard
```
┌───────────────────────────────────────────────┐  margine 96px
│  OCCHIELLO · 02                          logo   │  ← eyebrow (mono, mist)
│                                                 │
│  Titolo slide in Geist Semibold, ≤2 righe       │  ← 44–56pt
│  Sottotitolo opzionale su una riga in mist      │
│                                                 │
│   [ zona contenuto: grafico / 3 card / statement]│
│                                                 │
│  Fonte / nota · mono 11pt                       │  ← in basso a sinistra
└───────────────────────────────────────────────┘
```

---

## 4. Iconografia

- **Stile:** linea sottile (stroke 1,5–2 px), giunzioni arrotondate, griglia 24×24, monocromatico (`pf-fog`) con stroke gradiente opzionale sull'unica icona "attiva". Le famiglie Feather / Lucide / Phosphor-line coincidono. Mai piene, mai multicolore, mai emoji nei deck formali.
- **I sei glifi dei moduli** (coerenti in tutti i deck):
  | Modulo | Concetto glifo |
  |---|---|
  | Agent Orchestrator | nodi su un grafo ramificato / linee da direttore d'orchestra |
  | Token Ledger | righe partita doppia / bilancia di monete in equilibrio |
  | ROI Dashboard | linea ascendente in un misuratore / freccia attraverso un anello |
  | Prompt Registry | ramo git / pila di documenti versionati |
  | Skill Marketplace | frecce di scambio intrecciate / cartellino vetrina |
  | Governance Layer | scudo con spunta / lucchetto su un mastro |
- Le icone stanno in un **chip quadrato arrotondato 44×44** (`pf-ink-2`, bordo `pf-line` 1 px, raggio 12) su scuro; bordo gradiente per quella evidenziata.

---

## 5. Illustrazione & immagini

- **Stile illustrativo:** immagini astratte, tecniche, di *sistema* — grafi di nodi, mastri, diagrammi di flusso, piani di dati isometrici renderizzati in ink + linework gradiente su trasparente. Niente mascotte cartoon, niente clip-art di persone, niente stock "stretta di mano d'affari".
- **Fotografia (solo Media Kit):** alto contrasto, desaturata con una gradazione mint/cyan, spazi di lavoro e schermi reali. Evita lo stock generico.
- **Sfondi:** base ink + uno tra: (a) una tenue griglia di punti da 32 px al 4% di opacità, (b) un singolo bagliore radiale mint→cyan che sanguina da un angolo al ≤15% di opacità, (c) un sottile gradiente mesh nel range deep-teal. **Mai** uno sfondo affollato dietro il testo.
- **Glassmorphism:** il `pf-glass` del prodotto — card smerigliata, riempimento `rgba(255,255,255,0.04)`, bordo `rgba(255,255,255,0.08)` 1 px, blur 24 px, raggio 16. Usalo per stat card fluttuanti e citazioni.

---

## 6. Stile grafici & data-viz

- **Grammatica:** assi minimali, niente chart-junk, niente 3-D, niente ombre sui dati. Le gridline sono `pf-line` al 40% di opacità, solo orizzontali. Etichette in mono.
- **Mappatura colore (fissa):** valore/ricavo = `pf-mint`; secondario/flusso = `pf-cyan`; agenti = `pf-violet`; costo = `pf-amber`; churn/rischio = `pf-rose`. Un colore = un significato in tutto il pacchetto.
- **Forme preferite:** linea (trend), area con riempimento gradiente (crescita), barra orizzontale (confronto/ranking), barra impilata (mix di ricavi), waterfall (bridge / P&L / break-even), heatmap di coorte (retention), bump/rank (competitivo), grandi card KPI a singolo numero.
- **Ogni grafico ha:** un titolo di takeaway su una riga *scritto come una frase* ("L'NRR si compone al 140% entro l'anno 3"), non un'etichetta ("grafico NRR"). Il titolo dichiara la conclusione; il grafico la dimostra.
- **Etichette dati** direttamente sul segno (fine-linea, punta della barra) battono le legende. Legende solo con >3 serie.
- I riempimenti usano il gradiente firma a bassa opacità per la serie hero; le serie di confronto sono piatte.

---

## 7. Componenti

### 7.1 Bottoni
| Tipo | Stile |
|---|---|
| Primario | riempimento `pf-gradient`, testo `#05070D`, semibold, raggio 12 (`rounded-xl`), alto 44 px, sottile `hover:scale-1.02` |
| Secondario | trasparente, bordo `pf-line` 1 px, testo `pf-white` |
| Ghost | solo testo, sottolineatura gradiente su hover |

### 7.2 Card
- Raggio 16, superficie `pf-ink-2`, bordo `pf-line` 1 px, padding 24–32 px. Elevazione tramite schiarimento del bordo, non ombre pesanti. La card evidenziata ha un bordo gradiente 1 px e un tenue bagliore interno.

### 7.3 Tabelle
- Mono per tutte le celle numeriche (tabulari). Riga di intestazione: occhiello mono maiuscolo, `pf-mist`. Separatori di riga: solo hairline `pf-line` (niente righe verticali). Zebra opzionale al 2% bianco. Numeri allineati a destra, etichette a sinistra. Delta positivi mint, negativi rose.

### 7.4 Callout / citazioni / stat chip
- **Stat chip:** glass card, metrica mono in gradiente (enorme), didascalia mono sotto in mist. (Esattamente il trattamento stat hero del sito.)
- **Pull quote:** Geist sovradimensionato, virgolette gradiente, attribuzione in mono mist.
- **Callout:** barra gradiente a sinistra (4 px), riempimento `pf-ink-2`, una riga in grassetto + una riga di supporto.

### 7.5 Badge / tag
- Mono maiuscolo, +tracking, 11 pt, in una pillola: riempimento `pf-ink-3`, bordo `pf-line`. "LIVE" e i tag di stato usano un punto mint. (Rispecchia l'occhiello `AI ECONOMY OS · v3.0 LIVE` del sito.)

---

## 8. Convenzioni diagrammi & infografiche

- **Nodi:** rettangoli arrotondati, `pf-ink-2`, `pf-line` 1 px; il nodo attivo/hero ha il bordo gradiente. **Archi:** 1,5 px, `pf-mist`; l'arco del "flusso di valore" è una linea gradiente con freccia. Direzione sempre sinistra→destra o alto→basso.
- **Diagrammi di architettura:** bande orizzontali (Modelli → Orchestrazione → Ledger/ROI → Governance → Marketplace/App). Bande di livello in `pf-ink-2`, etichette in mono.
- **Volani:** circolari, 4–5 nodi, frecce gradiente, etichette di una parola.
- **Timeline/roadmap:** spina orizzontale, marcatore "ora" gradiente, trimestri come tacche mono; passato = pieno, futuro = tratteggiato.
- **Confronto/2×2:** quadrante ink, assi `pf-line`, concorrenti come punti mist, Promptify come punto gradiente nell'angolo vincente.

---

## 9. Modalità chiara & scura

- **Lo scuro è primario** (il default del prodotto) — usalo per deck investitori, prodotto, visione, competizione, media (drama, gusto, screen-native).
- **Il chiaro è secondario** — offri una variante chiara per audience finance/banking/PE ed enterprise procurement che stampano e leggono in boardroom. Stessi token, tela `pf-paper`, accenti approfonditi per contrasto AA.
- Entrambe le modalità: griglia, tipografia, spaziatura, iconografia identiche. Solo le superfici/testo si invertono. Ogni grafico deve essere leggibile in entrambe (testa il gradiente su bianco — approfondiscilo se sbiadisce).

---

## 10. Principi di motion (suggerimenti di animazione per i deck live)

- **Timing:** 200–400 ms, ease `cubic-bezier(0.22, 1, 0.36, 1)` (la sensazione spring-out del prodotto). Nulla oltre 500 ms sul palco.
- **Ingresso:** il contenuto sale di 12–16 px + fade in (translateY + opacity). Prima i titoli, poi il supporto, poi il grafico, sfalsati di ~80 ms.
- **Il reveal del numero:** le metriche hero *contano dallo 0* al valore in ~600 ms — il momento firma di Promptify. Usalo con parsimonia (uno per slide al massimo).
- **Build in sequenza:** diagrammi di architettura/volano si assemblano nodo per nodo mentre si narra (è motion *esplicativo* — incoraggiato).
- **Shimmer gradiente:** un lento drift della posizione del gradiente da 8 s su testo/bagliore hero — ambientale, mai distraente.
- **Transizioni tra slide:** un unico push/fade coerente (300 ms). Non mescolare mai i tipi di transizione. Niente rotazioni, cubi o scacchiere — mai.
- **Regola:** se non puoi dire in una frase cosa *spiega* un'animazione, cancellala.

---

## 11. Riferimento rapido identità aziendale (incolla nel footer/master di ogni deck)

```
Colori      ink #05070D · mint #00F5B0 · cyan #00D9FF · gradiente 90° mint→cyan
Tipo        Geist (fallback Inter/Arial) · Geist Mono (fallback JetBrains/Courier New)
Griglia     12-col · margine 96px · gutter 24px · base 8px
Raggio      12 (bottoni) · 16 (card)
Voce        precisa, sicura, tecnica, silenziosamente ambiziosa
Firma       numero gradiente su ink · occhiello mono maiuscolo · un'idea per slide
Logo        "Promptify OS" — "Promptify" in bianco, "OS" in gradiente, mono
Tagline     L'OS per l'AI economy.
```

---
*Fine del design system. Ogni deck successivo è costruito su questi token. Prosegui con `03-storytelling-and-brand.md`.*

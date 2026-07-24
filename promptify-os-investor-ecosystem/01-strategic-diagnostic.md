# Diagnosti Strategica — Promptify OS
### Modalità consulenza: assunzioni messe in discussione, debolezze nominate, opportunità dimensionate
*Working paper confidenziale · Team di engagement · Da leggere prima dei deck*

> Questo è il documento che un Managing Partner mette davanti al founder **prima** di costruire la narrativa di raccolta fondi. Non lusinga il prodotto. Mette sotto stress la tesi, trova le crepe e trasforma ogni crepa in una decisione. Tutto ciò che segue — ogni deck — è costruito sulle conclusioni qui.

---

## 1. La tesi, detta chiaramente

Promptify OS scommette che la **prompt economy sta diventando un'economia reale**, e che le economie reali hanno bisogno di tre cose di cui le software company hanno sempre avuto bisogno: **contabilità, gestione e governance**. Oggi le aziende riversano denaro nelle chiamate LLM senza mastro, senza manager, senza revisore. Promptify è l'OS che fornisce tutti e tre — Token Ledger (contabilità), Agent Orchestrator + ROI Dashboard (gestione), Governance Layer (audit), con un Prompt Registry (controllo di versione) e uno Skill Marketplace (un'economia) in cima.

**Questa tesi è genuinamente buona.** Riformula la spesa AI da *costo* da minimizzare a *economia* da governare e far crescere. Quella riformulazione è tutta l'azienda. Proteggila.

**Ma una buona tesi non è un'azienda finanziabile.** Di seguito ci sono i sette punti in cui un partner di A16Z o Sequoia spingerà, e cosa facciamo per ciascuno.

---

## 2. Sette domande difficili (e le nostre risposte)

### D1 — "Non è solo LLMOps / un AI gateway? Portkey, Helicone, LangSmith, TrueFoundry, Vercel AI Gateway fanno già osservabilità e tracciamento dei costi."
**Il rischio:** Promptify viene archiviato sotto "AI observability", una categoria affollata che corre verso margini nulli.
**La verità:** L'osservabilità ti dice *quanto hai speso*. Il claim differenziante di Promptify è che ti dice *quanto hai guadagnato* — ROI per agente, attribuzione del valore, contabilità in partita doppia dei token legata agli esiti di business. Nessuno possiede il **lato "guadagnato" del mastro.**
**La decisione:** **Non** aprire con l'osservabilità. Apri con **AI P&L / FinOps per l'enterprise agentica**. La categoria che possediamo è *"il sistema di registrazione di ciò che la tua AI vale"*, non *"la dashboard di ciò che la tua AI costa"*. Ogni deck apre con ROI e Ledger, non con il gateway.

### D2 — "Come misurate davvero il 'valore generato' da un agente? Quel numero è debole."
**Il rischio:** Il 12,4× di ROI è il claim più potente e più attaccabile del deck. Se la metodologia è vaga, l'intera tesi vacilla.
**La decisione:** Rendiamo la misurazione del ROI una **metodologia difendibile, non un'atmosfera.** Le appendici Prodotto e Tecnica definiscono il valore su tre assi attribuibili: (a) *output accettati* (risultati accettati da persone o sistemi), (b) *task completati* (SLA del workflow rispettati), (c) *ricavo collegato / costo evitato* (esiti taggati a un oggetto di ricavo o a un costo manuale sostituito). ROI = valore attribuito ÷ costo token+compute attribuito, calcolato live per agente e per workflow. È esattamente come la piattaforma già lo descrive ("output accettati, task completati, revenue collegata"). Trasformiamo quella frase in un framework rigoroso e verificabile e lo mettiamo davanti a ogni scettico tecnico.

### D3 — "Il vostro fossato è una dashboard. Cosa impedisce a OpenAI, Anthropic o agli hyperscaler di offrirla gratis?"
**Il rischio:** Rischio di piattaforma. I lab dei modelli e i cloud potrebbero rilasciare dashboard native di costo/ROI.
**La verità & decisione:** I lab sono *in conflitto* — guadagnano sui token, quindi non costruiranno mai lo strumento il cui compito esplicito è *ridurre e riallocare* la spesa di token tra provider *concorrenti*. La neutralità di Promptify (multi-LLM, instrada per costo/performance) è precisamente ciò che un lab non può offrire. Il nostro fossato non è la dashboard; è **(1) il mastro cross-provider come sistema di registrazione, (2) il costo di switch una volta che agenti/budget/governance vivono in Promptify, (3) il network effect dello Skill Marketplace e (4) i dati di benchmark ROI accumulati** — l'unica azienda che può dirti "il tuo agente di triage frodi è nel 60° percentile di efficienza di costo rispetto alla rete". Quei dati di benchmark si compongono e sono inclonabili. Vedi §5.

### D4 — "Dov'è la trazione? 47M prompt/giorno e 2.400 team — è trazione reale o un picco di lancio?"
**La decisione:** I deck separano il **throughput di rete** (47M prompt/giorno — segnale di scala/credibilità) dalla **trazione commerciale** (team paganti, ricavi, retention, espansione). Non lasciamo mai che un grande numero vanity sostituisca un numero di ricavo. La slide di trazione è costruita per mostrare *la forma che gli investitori sottoscrivono*: crescita dei loghi, net revenue retention, payback e conversione design-partner → pagante. Dove l'azienda deve fornire dati reali, la cella è marcata `[DATI AZIENDA]`.

### D5 — "Da €49 Pro a 'Custom' Enterprise c'è un dirupo. Da dove arrivano davvero i soldi?"
**Il rischio:** Il pricing pubblicato ha un **gap di valore 10× senza ponte**: un tier self-serve da €49 e un tier Enterprise opaco, nulla in mezzo. Le aziende PLG muoiono in quel gap.
**La decisione:** Raccomandiamo un modello di pricing ri-architettato (vedi §6) e una logica di monetizzazione **usage-plus-platform**. È il singolo cambiamento di modello di business con la leva più alta dell'engagement.

### D6 — "'Made with Z.ai' / glm-4.6 nel footer — siete un wrapper sul modello di qualcun altro?"
**Il rischio:** Il sito segnala che il livello insights gira su glm-4.6 (Z.ai). Per un VC occidentale questo suona come *dipendenza da un singolo provider di modelli cinese* e *"è un thin wrapper?"*
**La decisione:** Riformula esplicitamente e trasformalo in un punto di forza: Promptify è **infrastruttura model-agnostic** — l'intero senso è che orchestra *qualsiasi* LLM (OpenAI, Anthropic, locale, glm) e instrada per costo/performance. Il prodotto *dimostra la sua stessa tesi* facendo girare il suo analyst su un modello aperto ed efficiente con un fallback locale. È dogfooding, non dipendenza. Guardrail di messaggistica aggiunto al Manuale del Brand: non lasciare mai che un singolo provider sembri la fondazione; presenta sempre Promptify come lo strato neutrale *sopra* i modelli.

### D7 — "È un sito europeo seed-stage o un'azienda globale Serie A?"
**La verità:** Il prodotto è italiano-first (IT/EN), prezzato in EUR e si legge come una build eccezionale di un solista/piccolo team. Non è una debolezza — è una *scelta di posizionamento da fare deliberatamente*.
**La decisione:** Posizionati come **"infrastruttura AI-FinOps che definisce la categoria, nata in Europa, che va globale."** L'Europa è un *vantaggio* su questa specifica tesi: EU AI Act + requisiti di governance enterprise rendono "economia AI governabile e verificabile" un vento a favore normativo, non un nice-to-have. I deck fanno leva su governance/compliance come cuneo che i concorrenti US-first sotto-servono.

---

## 3. SWOT (la versione onesta)

| | Utile | Dannoso |
|---|---|---|
| **Interno** | **Punti di forza** — Categoria affilata e possedibile ("AI Economy OS"); angolo ROI/mastro genuinamente differenziato; sei moduli che compongono una vera piattaforma, non una feature; neutralità model-agnostic; design/gusto eccezionali; governance/compliance nativa (SOC2/ISO27001, audit log) | **Debolezze** — Dirupo di pricing (€49→Custom); metodologia ROI da irrobustire; rischio key-person del founder solo/piccolo team; trazione commerciale non provata vs. throughput; ottica di dipendenza dal brand (Z.ai); nessun motion di servizi/partner pubblicato |
| **Esterno** | **Opportunità** — Spesa AI agentica in esplosione con zero livello di governance; vento a favore EU AI Act; FinOps-per-AI è una categoria vergine; network effect del marketplace; fossato dei dati di benchmark; land-and-expand in ogni enterprise che usa AI | **Minacce** — Bundling di hyperscaler/lab; incumbent dell'osservabilità che salgono lo stack; commoditizzazione se posizionato come dashboard; cicli di vendita enterprise lunghi; deflazione dei prezzi dei modelli che riduce la storia del "costo" (mitigata: la storia del ROI sopravvive a token più economici) |

**La conclusione in una riga per il board:** *Il prodotto è giusto e il gusto è d'élite; i rischi finanziabili sono tutti nel go-to-market e nel pricing, che sono le cose più economiche da correggere.*

---

## 4. Posizionamento — lo spostamento che raccomandiamo

| Da (sito attuale) | A (raccomandato per raccolta fondi & enterprise) |
|---|---|
| "L'OS che trasforma la prompt economy in un'economia reale" (poetico, astratto) | Mantienilo come **linea di visione**, ma abbina ogni uso alla **linea operativa**: *"Il piano di controllo finanziario per l'enterprise agentica."* |
| Sei moduli co-uguali | Una **spina + satelliti**: il **Token Ledger + ROI Dashboard** sono il cuneo (ciò che nessun altro ha); Orchestrator, Registry, Marketplace, Governance sono la piattaforma che blocca il cuneo. |
| "Misura il ROI dell'AI" | "**Metti la tua AI a bilancio.**" Fa' rispondere la spesa AI al CFO, non solo al CTO. Questo raddoppia il buying center. |

**Perché conta:** l'inquadramento attuale vende a un *team AI di piattaforma*. L'inquadramento raccomandato vende anche al *CFO e al Responsabile della Governance AI* — le due persone che effettivamente controllano budget e rischio nel 2026. Buying center più grande, contratti più grandi, percorso più breve verso l'Enterprise.

---

## 5. Il fossato, reso concreto (narrativa di difendibilità per il deck)

Cinque strati che si compongono, dal più debole al più forte:

1. **Ampiezza di prodotto** (debole da solo) — sei moduli integrati alzano il costo di switch rispetto ai point tool.
2. **Gravità dei dati** — una volta che budget, agenti, prompt e audit log vivono in Promptify, rimuoverlo significa re-strumentare l'intero stack AI dell'azienda.
3. **Lock-in di governance** — una volta che Promptify è il sistema di registrazione audit SOC2/ISO27001 per l'AI, compliance/security pongono il veto su qualsiasi migrazione.
4. **Network effect del marketplace** — Skill Marketplace: più team → più skill → prezzi dinamici migliori → più acquirenti. A due lati e cross-company.
5. **Il fossato dei benchmark (quello vero)** — Promptify sta attraverso 47M prompt/giorno. Può calcolare **benchmark ROI cross-rete per archetipo di agente** che nessuna singola azienda e nessun model lab possono. "Il tuo agente di triage support gira a 3,1× di ROI; la mediana di rete è 5,4× — ecco il gap." Quel dataset è un **asset proprietario, componibile e non acquistabile.** È il punchline della slide sul fossato in ogni deck.

---

## 6. Ridisegno di modello di business & pricing (raccomandazione con la leva più alta)

**Problema:** €0 → €49 → Custom è un funnel PLG con un buco in mezzo e nessun upside basato sul consumo.

**Modello raccomandato — "Fee di piattaforma + valore a consumo":**

| Tier | Chi | Prezzo (illustrativo) | Logica |
|---|---|---|---|
| **Starter** | Individui, studenti, prototipazione | **€0** | Mantieni. Cima del funnel. 1 agente, 1.000 prompt. |
| **Pro** | Piccoli team, singola squad | **€49/posto/mese** *(rendilo per-posto, non flat)* | Correggi la perdita del flat-rate; espande con la dimensione del team. |
| **Team** *(NUOVO — colma il dirupo)* | Team AI in crescita | **€499/mese** base + prompt a consumo oltre quota | Riempie il gap €49→Custom. Agenti quasi illimitati, Registry + Marketplace completi, add-on SSO. |
| **Enterprise** | Economia AI governata | **Custom:** floor di piattaforma (€40–120k/anno) + consumo | SSO/RBAC, Governance Layer, self-host, CSM dedicato, dati di benchmark. |

**Aggiungi un secondo asse di monetizzazione** oltre agli abbonamenti:
- **Take-rate del marketplace** (10–20%) sulle transazioni di Skill — il ricavo del volano.
- **Consumo/overage sui prompt orchestrati** — allinea il prezzo al valore, cresce col cliente.
- **Premium Benchmark/Insights** — vendi i dati di benchmark ROI cross-rete come prodotto analytics premium (questo è il fossato, monetizzato).

**Perché:** sposta la storia da "SaaS a licenza per posto" a "**take-rate sull'economia AI**" — una logica di TAM molto più grande e su scala venture. Gli investitori pagano per il secondo, non per il primo.

---

## 7. Nuovi flussi di ricavo da mettere in roadmap (così la crescita non è solo posti)

1. **Take-rate del marketplace** — % di ogni Skill comprata/venduta tra team. (Volano.)
2. **Prodotto di dati di benchmark AI-FinOps** — percentili ROI cross-rete anonimizzati. (Fossato, monetizzato.)
3. **Promptify Certified** — certificazione + revenue share per agenzie/consulenze che implementano Promptify (leva di canale + servizi senza costruire un braccio di servizi).
4. **Modulo Governance/compliance come add-on a pagamento** — automazione delle prove EU AI Act / SOC2; i team di sicurezza pagano specificamente per questo.
5. **Quota sui risparmi di routing** — opzionalmente prezza una fetta dei *risparmi documentati di token* dal routing costo/performance (pricing basato sulle performance a cui un CFO non può dire di no).
6. **Tier embedded/API** — il mastro + orchestrazione di Promptify come API che altri prodotti AI integrano (infrastruttura-come-servizio, a consumo).

---

## 8. Partnership strategiche da perseguire (e da mettere nel deck Partnership)

- **Cloud marketplace (AWS/Azure/GCP)** — co-sell + drawdown di spesa impegnata; credibilità enterprise immediata e percorso di procurement.
- **Provider di modelli (OpenAI, Anthropic, Mistral e sì glm/Z.ai)** — come *target di routing*, non dipendenze; rinforza la neutralità.
- **System integrator & consulenze Big-4** — Promptify come livello di tooling sotto i loro engagement di trasformazione AI (questo pacchetto stesso modella quella relazione).
- **Università & laboratori di ricerca** — tier gratuito/education → pipeline di talenti + credibilità accademica per la metodologia ROI.
- **Vendor Governance/GRC & revisori** — integra l'audit log di Promptify come evidenza AI per i framework di compliance.
- **Acceleratori (YC/Techstars/Plug and Play)** — distribuzione all'ICP esatto: startup AI-native che hanno bisogno di un mastro AI dal giorno uno.

---

## 9. Miglioramenti UX / onboarding / fiducia degli investitori (quick win)

- **Onboarding:** i "tre passi" del sito (Connetti → Orchestra → Misura) sono eccellenti; prodottizza un'attivazione guidata **"primo ROI in 30 minuti"** che termina su un report ROI condivisibile — il momento aha *è* il numero ROI, quindi porta l'utente lì in fretta.
- **Metrica di attivazione:** definisci la North-Star come *"agenti governati attivi settimanalmente"* (agenti sotto budget + misurati), non come sign-up. Mettilo in ogni deck interno.
- **Fiducia degli investitori:** sostituisci il throughput vanity con una **curva di retention per coorte** e l'**NRR** come metrica di trazione principale; gli investitori sottoscrivono la retention, non le registrazioni.
- **Trust:** il muro dei loghi (NEUROBANK, AXIS.AI, ecc.) si legge come illustrativo; in contesti da investitore, usa loghi di design-partner reali con permesso o etichettali "design partner" — non lasciare mai che un investitore colga un claim non verificabile, tassa ogni altro numero.
- **Disciplina di messaggio:** apri col cuneo ROI/mastro, non con la griglia dei sei moduli — una griglia di piattaforma dice "facciamo tutto", un cuneo dice "possediamo questa unica cosa senza cui non puoi vivere".

---

## 10. Cosa deve quindi fare ogni deck (il brief per il resto del pacchetto)

1. **Apri col cuneo** (AI P&L / Token Ledger / ROI), non con la griglia di piattaforma.
2. **Irrobustisci il claim 12,4×** con la metodologia a tre assi ogni volta che compare.
3. **Vendi a due acquirenti**: il Responsabile AI/Piattaforma *e* il CFO/proprietario della Governance.
4. **Racconta il fossato come la storia dei dati di benchmark**, non come lista di feature.
5. **Mostra l'upside a consumo, take-rate**, non solo posti.
6. **Trasforma Europa/governance in un vento a favore**, non in una scusa.
7. **Separa throughput da ricavo** e marca ogni cella non certificata `[DATI AZIENDA]`.

Tutto ciò che segue esegue questo brief.

---
*Fine della diagnosi. Prosegui con `02-design-system.md`.*

# Appendici — Promptify OS
### Tecnica · Finanziaria · Mercato · Competitiva

*Il supporto di livello diligence per i deck. Tutto qui è o un fatto di prodotto live, o una metodologia definita, o un *Illustrativo — modello aziendale* con marcatori `[DATI AZIENDA]` dove vanno inseriti i dati reali certificati. Le convenzioni di sourcing sono esplicite così che un team di diligence possa tracciare ogni claim.*

---

## APPENDICE 1 — TECNICA

### 1.1 Architettura di sistema (a strati)
```
┌───────────────────────────────────────────────────────────┐
│  App / Skill Marketplace          (economia skill a due lati)│
├───────────────────────────────────────────────────────────┤
│  Governance Layer   (policy engine · RBAC · audit immutabile)│
├───────────────────────────────────────────────────────────┤
│  Prompt Registry    (versionamento · branching · A/B testing)│
├───────────────────────────────────────────────────────────┤
│  Token Ledger + ROI (partita doppia · attribuzione valore RT)│  ◄ il cuneo
├───────────────────────────────────────────────────────────┤
│  Agent Orchestrator (DAG · budget · priorità · dipendenze)  │
├───────────────────────────────────────────────────────────┤
│  Router Model-Neutral  (assegnazione task per costo/perf)   │
├───────────────────────────────────────────────────────────┤
│  Modelli: OpenAI · Anthropic · locale · glm · qualsiasi endpoint │
└───────────────────────────────────────────────────────────┘
```

### 1.2 La metodologia di misurazione del ROI (il core difendibile)
**Definizione.** Per ogni agente *a* e workflow *w* nel periodo *t*:
- **Costo attribuito** `C(a,w,t)` = Σ(token × prezzo modello) + compute + overhead di piattaforma allocato. Fonte: il Token Ledger (partita doppia; ogni chiamata addebitata a esattamente un agente+workflow).
- **Valore attribuito** `V(a,w,t)` = Σ su tre assi:
  1. **Output accettati** — output accettati da una persona o da un sistema a valle × valore unitario.
  2. **Task completati** — task del workflow che rispettano il loro SLA × valore del task.
  3. **Ricavo collegato / costo evitato** — esiti taggati a un oggetto di ricavo o a un costo manuale sostituito.
- **ROI Agente** = `V(a,w,t) / C(a,w,t)`, calcolato live.

**Perché è verificabile:** ogni termine risale a una voce di mastro o a un oggetto di business taggato; nulla è stimato in aggregato. Le definizioni di unità-valore sono impostate per cliente durante l'onboarding e congelate per comparabilità. I benchmark cross-cliente usano ROI anonimizzato e normalizzato per archetipo di agente.

**Guardrail contro il gaming:** le unità di valore richiedono un segnale di accettazione (umano/sistema), non un auto-report; l'audit log rende tracciabili i cambiamenti di attribuzione; i percentili di benchmark usano normalizzazione per archetipo per prevenire l'inflazione delle unità.

### 1.3 Router model-neutral
Task → modelli candidati valutati su (a) qualità attesa per tipo di task, (b) prezzo/token, (c) latenza, (d) vincoli di policy (residenza dati, allow-list provider). Sceglie il modello più economico che supera la soglia di qualità. È *il motivo* per cui un model lab non può replicare il prodotto — ottimizza *contro* il ricavo di qualsiasi singolo provider.

### 1.4 Modello dati & mastro
- Mastro event-sourced, append-only; ogni evento di token è una voce immutabile con agente, workflow, modello, costo e (al completamento) credito di valore. Riconciliazione in tempo reale di dare (costo) e avere (valore).
- Il Prompt Registry conserva i prompt come oggetti versionati (hash, ramo, genitore), abilitando diff, rollback e ROI per versione.

### 1.5 Postura di sicurezza & compliance
- SOC 2, ISO 27001 (out of the box per prodotto). Audit log immutabile; RBAC; SSO su Enterprise.
- Garanzia di perimetro dati: nessun egress di prompt senza una regola di policy esplicita. Self-host (cloud cliente o on-prem) su Enterprise.
- Roadmap: SOC 2 Type II, modulo di automazione delle prove EU AI Act.

### 1.6 Performance & scala
- <200 ms latenza orchestrazione; 99,97% uptime SLA; 47M prompt/giorno di throughput di rete (prodotto). Il costo marginale per agente governato aggiuntivo tende a zero (leva software sopra l'inferenza pass-through).

### 1.7 Rischi tecnici chiave & mitigazioni
| Rischio | Mitigazione |
|---|---|
| Attribuzione del valore contestata | requisito di segnale di accettazione; definizioni di unità congelate; audit trail |
| Regressioni di qualità del router | soglie di qualità + valutazione shadow prima della promozione |
| Integrità del mastro | event sourcing append-only; controlli di riconciliazione |
| Isolamento dati multi-tenant | RBAC + opzione self-host + policy engine |

---

## APPENDICE 2 — FINANZIARIA

**Tutte le cifre *Illustrativo — modello aziendale*. `[DATI AZIENDA]` = inserisci dato reale certificato. Questa è la *struttura* corretta; gli input sono dell'azienda da validare.**

### 2.1 Registro delle assunzioni (le celle di input)
| Assunzione | Base | Fonte / benchmark |
|---|---|---|
| Nuovi signup self-serve / mese | `[__]` | funnel di prodotto `[DATI AZIENDA]` |
| Conversione Free→paid | `[__]%` | benchmark PLG 2–5% |
| ACV Pro | €588/posto/anno | pricing live (€49×12) |
| ACV Team | €[__]/anno | ridisegno (€499+ base + consumo) |
| ACV Enterprise | €40–120k/anno | ridisegno floor + consumo |
| NRR | `[__]%` (target >130%) | espansione consumo+marketplace |
| Margine lordo | `[__]%` → 80%+ | spostamento mix a marketplace/dati |
| CAC blended | €`[__]` | PLG-led `[DATI AZIENDA]` |
| Churn loghi | `[__]%` | stickiness enterprise/self-host |
| Pass-through costo modelli | `[__]%` dei ricavi consumo | COGS inferenza |
| Take-rate marketplace | 10–20% | comparabili mercati a due lati |

### 2.2 Build del ricavo (a livello di motore)
`Ricavo = Σ(posti × prezzo) + overage consumo + (GMV marketplace × take-rate) + abbonamenti dati benchmark.`
- Motore 1 Abbonamento — maggioranza A1, quota decrescente.
- Motore 2 Consumo/overage — cresce con la spesa AI del cliente.
- Motore 3 Marketplace + dati — da piccolo a grande; la quota che si compone, ad alto margine.

### 2.3 Proiezione 3–5 anni (template da popolare)
| € (illustrativo) | A1 | A2 | A3 | A4 | A5 |
|---|---|---|---|---|---|
| Ricavo | `[__]` | `[__]` | `[__]` | `[__]` | `[__]` |
| — Abbonamento | | | | | |
| — Consumo | | | | | |
| — Marketplace + dati | | | | | |
| Margine lordo | | | | | |
| Margine lordo % | | | | | 80%+ |
| S&M | | | | | |
| R&D | | | | | |
| G&A | | | | | |
| EBITDA | | | | | |
| FCF | | | | | |
| Saldo di cassa | | | | | |

### 2.4 Unit economics (target)
LTV:CAC ≥ 3:1 · Payback CAC < 12 mesi · NRR > 130% · Margine lordo → 80%+. LTV costruito dall'espansione (consumo + posti + tier + marketplace), non dalla spesa per nuovi loghi.

### 2.5 Analisi di scenario
| | Bear | Base | Bull |
|---|---|---|---|
| Conversione | bassa | media | alta |
| NRR | ~100% | >130% | >150% |
| Marketplace | piatto | in crescita | volano si accende |
| Esito | solvibile fino alla prossima milestone su base enterprise + burn basso | piano | leader di categoria, B a multiplo forte |

### 2.6 Sensitività (variabili con la leva più alta)
L'output (ARR/EBITDA) è più sensibile a **NRR** e **conversione free→paid**, poi ACV, poi CAC. La spesa del round è deliberatamente concentrata su NRR (retention/espansione) e attivazione (conversione). Tornado + heatmap ARR (NRR × conversione) da popolare col modello.

### 2.7 Break-even & funding
Break-even a `[__]` ARR / mese `[__]`; margine di contribuzione per account alto (costo fisso per lo più persone). Round: `$[__]`M per `[__]` mesi; uso dei fondi GTM / prodotto / governance / buffer. Opzionalità venture-debt accanto all'equity.

### 2.8 ROI per l'investitore (matrice di ritorno)
MOIC / IRR per valutazione ingresso × multiplo uscita, base/bull/bear, benchmarkato su M&A recenti AI-infra e comparabili pubblici `[DATI AZIENDA: cita]`.

---

## APPENDICE 3 — MERCATO

### 3.1 Metodologia di sizing (come difendere il TAM)
- **Top-down:** spesa totale enterprise AI/LLM platform + governance → la quota indirizzabile da uno strato di piano di controllo FinOps/governance. `[DATI AZIENDA: cita fonti di analisti]`.
- **Bottom-up:** (# enterprise che fanno girare agenti in produzione) × (agenti medi) × (ACV Promptify per agente governato) × tasso di attach. È il numero credibile — costruiscilo dal funnel.
- **TAM/SAM/SOM:** TAM = strato governance/FinOps su tutta la spesa AI entro il 2030; SAM = enterprise con agenti in produzione; SOM = raggiungibile a 3 anni data la capacità GTM.

### 3.2 Driver di mercato (perché lo strato deve esistere)
1. **Adozione agentica** — da singoli prompt a flotte di agenti (evidenza di throughput: 47M/giorno su una rete).
2. **Proliferazione modelli/provider** — OpenAI, Anthropic, Mistral, locale, glm… la neutralità diventa essenziale.
3. **Obblighi di governance** — EU AI Act, SOC2-per-AI, supervisione del rischio AI a livello di board.
4. **Scrutinio del CFO** — l'AI passa da budget sperimentale a voce di costo scrutinata.
5. **Deflazione dei prezzi** — token più economici espandono l'uso (la domanda di contabilità cresce, non si riduce).

### 3.3 Mappa degli acquirenti (il buying center a due lati)
| Acquirente | Cosa gli interessa | Enfasi del deck |
|---|---|---|
| Responsabile AI / Piattaforma | orchestrazione, routing, velocità dev | Prodotto, Orchestrator |
| CFO / Finance | ROI, attribuzione costi, P&L | Ledger, ROI Dashboard |
| CISO / Governance | audit, policy, compliance | Governance Layer |
| Sviluppatori | time-to-value, neutralità | tier gratuito, "3 passi" |

### 3.4 Segmentazione & sequenza
Startup AI-native (veloci, basso attrito) → enterprise digital-first → industrie regolamentate (finanza, salute, settore pubblico — massima disponibilità a pagare per la governance). Geografico: EU (testa di ponte governance) → US → globale.

### 3.5 Timing ("perché ora")
Le tre curve — adozione agentica, proliferazione modelli, regolazione — si incrociano nel 2026, convertendo "dashboard carina" in "piano di controllo obbligatorio". Prima era troppo presto (pochi agenti); dopo invita gli incumbent.

---

## APPENDICE 4 — COMPETITIVA

### 4.1 La mappa (posizionamento)
Assi: **tracciamento costi → attribuzione valore/ROI** (x) e **point tool → piattaforma governata** (y). Gli incumbent si raggruppano in basso-sinistra (costo/osservabilità). Promptify occupa alto-destra (attribuzione valore + piattaforma governata) — deliberatamente l'angolo vuoto e difendibile.

### 4.2 Categorie di concorrenti
| Categoria | Esempi (archetipi) | Cosa possiedono | Dove si fermano | Vantaggio Promptify |
|---|---|---|---|---|
| Gateway LLM / LLMOps | strumenti di routing & proxy | routing, logging costi | nessuna attribuzione valore, poca governance | mastro del valore + governance + marketplace |
| Osservabilità / eval | strumenti di tracing & eval LLM | tracce, eval, costo | solo lato dare, no ROI/P&L | lato avere, ROI live, benchmark |
| Dashboard AI cloud-native | console hyperscaler | uso sul loro cloud | single-provider, in conflitto, no neutralità | neutralità multi-modello, mastro cross-provider |
| FinOps (cloud, non AI) | strumenti di costo cloud | spesa cloud | non AI/agent-native, no lato valore | AI-native, valore + governance |
| Gestione prompt | IDE/registry di prompt | versionamento prompt | no economia/governance/orchestrazione | piano di controllo completo, prompt→ROI |

### 4.3 Perché i lab non lo costruiranno (il fossato strutturale)
I provider di modelli monetizzano i token; uno strumento che rialloca e riduce la spesa tra provider *concorrenti* è anti-ricavo per loro e impossibile da offrire in modo neutrale. La neutralità di Promptify è una posizione che nessun incumbent single-provider può occupare.

### 4.4 Riepilogo di difendibilità (debole→forte)
Ampiezza prodotto → gravità dati → lock-in governance → network effect marketplace → **dataset di benchmark ROI cross-rete** (inclonabile, che si compone). I dati di benchmark sono il fossato che si allarga con ogni prompt sulla rete.

### 4.5 Piano di risposta competitiva
- Se l'osservabilità sale lo stack → siamo già il sistema di registrazione con governance + marketplace + dati che non possono eguagliare in fretta.
- Se un lab incorpora una dashboard dei costi → facciamo leva sulla neutralità e la storia del valore/benchmark che non possono offrire.
- Se un nuovo entrante copia il mastro → il dataset di benchmark (costruito da 47M prompt/giorno) è un vantaggio di anni.

---
*Ogni claim quantitativo sopra è o una metrica di prodotto live (usabile) o una cella di modello illustrativo (`[DATI AZIENDA]` — valida prima dell'uso esterno). Aggiorna l'unica fonte di verità in `00-README.md` e propagala.*

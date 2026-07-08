# Chapter 23: Revenue Intelligence

---

**Key Outcomes:**
- Enable predictive deal intervention where ML opportunity-scoring flags at-risk deals for coaching before they stall or slip out of the forecast period
- Accelerate rep effectiveness through conversation intelligence (talk ratio, objection detection, competitor mention analysis) producing data-backed coaching recommendations
- Reduce CRM administrative burden through AI-assisted auto-capture of call activities, next-best-action recommendations, and forecast category suggestions
- Proactively allocate retention resources via churn-prediction models that score accounts on usage decline, sentiment erosion, and support escalation patterns

## 23.1 Concepts

### 23.1.1 Defining Revenue Intelligence

Revenue Intelligence (RI) represents the application of data science, natural language processing (NLP), and machine learning (ML) to revenue data for the purpose of generating actionable insights. RI differs from traditional business intelligence in three critical ways:

| Dimension | Business Intelligence | Revenue Intelligence |
|---|---|---|
| **Temporality** | Retrospective (what happened) | Predictive and prescriptive (what will happen, what to do) |
| **Data sources** | Structured (CRM, ERP, billing) | Structured + unstructured (calls, emails, chat, product events) |
| **Output** | Dashboards and reports | Alerts, recommendations, automated actions |

RI sits at the intersection of three capability domains:

1. **Conversation Intelligence** — extracting signal from customer conversations
2. **Predictive Analytics** — forecasting customer behavior using statistical models
3. **AI-Assisted Selling** — embedding intelligence into rep workflows

### 23.1.2 The RI Maturity Model

| Stage | Characterization | Capabilities |
|---|---|---|
| **Stage 1: Reactive** | Reports answer "what happened." No ML in use. | Manual pipeline reviews, basic dashboards |
| **Stage 2: Descriptive** | Alerts surface "what's changed." Rule-based automation. | Lead scoring (heuristic), deal registration alerts |
| **Stage 3: Diagnostic** | Models answer "why it happened." NLP in use. | Sentiment scoring, topic extraction, churn flagging |
| **Stage 4: Predictive** | Models forecast "what will happen." ML-driven scoring. | Propensity-to-buy, revenue prediction, churn prediction |
| **Stage 5: Prescriptive** | Insights drive "what to do." Automated actions. | Next-best-action, auto-capture, deal guidance |

### 23.1.3 Conversation Intelligence

Conversation intelligence platforms capture, transcribe, and analyze customer-facing conversations across channels:

**Audio channels:** Sales calls (discovery, demo, negotiation), CS calls (onboarding, QBR, renewal)
**Text channels:** Email, chat (website, in-app), support tickets, social messaging

Core NLP capabilities:

| Capability | Description | Business Application |
|---|---|---|
| **Speech-to-text** | Transcribe audio with speaker diarization | Searchable call archive |
| **Topic extraction** | Identify discussed subjects (pricing, competitors, timeline) | Deal risk flags |
| **Sentiment scoring** | Per-segment sentiment (positive, neutral, negative) | Customer health signal |
| **Objection detection** | Identify resistance patterns ("too expensive," "not now") | Coaching moments |
| **Competitor mention** | Detect competitor names and context | Win/loss analysis |
| **Talk ratio** | Speaker-to-listener time ratio per segment | Rep effectiveness metric |
| **Action item extraction** | Identify commitments and next steps | Follow-up compliance |
| **Keyword spotting** | Custom phrase detection (budget, authority, timeline) | BANT/BANT 2.0 tracking |

### 23.1.4 Predictive Analytics in Revenue

Predictive models transform historical data into probability scores. The key model types in RevOps:

**Lead Scoring Models** (see Chapter 7.1.4)
- Predict probability of lead-to-opportunity conversion
- Features: firmographics, behavior (web visits, content downloads), engagement (email opens, call duration), source
- Typically binary classification (convert vs. not convert within time window)

**Opportunity Scoring Models**
- Predict probability of opportunity-to-won conversion
- Features: deal size, stage duration, stakeholder engagement, competitive landscape, rep activity
- Often multi-class (won, lost, stalled)

**Churn Prediction** (see Chapter 10.1.5)
- Predict probability of customer cancellation
- Features: product usage (logins, feature adoption), support tickets (volume, severity), NPS, payment history, account changes
- Binary classification with time-based windows (next 30/60/90 days)

**Expansion Prediction**
- Predict probability of upsell or cross-sell
- Features: usage growth, feature breadth, stakeholder sentiment, contract lifecycle stage, team structure
- Often integrated with renewal forecasting

**Revenue Forecasting** (see Chapter 18.1.3)
- ML-based forecast models predict weighted revenue by period
- Features: pipeline stage distribution, historical conversion rates, seasonality, rep ramp status, economic indicators
- Regression model (dollar value prediction) or ensemble methods

### 23.1.5 AI-Assisted Selling

AI-assisted selling embeds intelligence into revenue workflows, reducing manual effort and guiding behavior:

| Capability | Function | Example |
|---|---|---|
| **Next-best-action** | Recommend optimal next step per deal | "Schedule technical deep-dive — deals with demo-to-tech ratio < 3:1 close at 38% higher rate" |
| **Deal guidance** | Identify gaps and risks per opportunity | "Missing decision criteria — add competitive evaluation section" |
| **Auto-capture** | Automatically log call activities, update fields | "Logged discovery call with AcmeCorp, created task for follow-up on pricing concerns" |
| **Forecast assist** | Suggest forecast category changes based on activity | "12 deals last touched 14+ days ago — move to pipeline, not commit" |
| **Coaching recommendations** | Identify skill gaps from conversation analysis | "Your talk ratio averaged 68% this quarter. Top performers average 42%." |
| **Content recommendations** | Surface relevant collateral based on deal stage | "Contracting stage — suggested: renewal proposal template v3.2" |

### 23.1.6 Model Governance

Every predictive model requires ongoing governance:

| Governance Dimension | Description |
|---|---|
| **Data freshness** | How recently must training data be updated? |
| **Feature drift monitoring** | Track feature distribution changes over time |
| **Prediction drift monitoring** | Track score distribution shifts |
| **Ground truth collection** | Capture actual outcomes for retraining |
| **Bias auditing** | Test for disparate impact across segments |
| **Explainability** | Can predictions be explained to stakeholders? |
| **Feedback loops** | Do model actions affect future training data? |

---

## 23.2 Process Maps

### 23.2.1 Revenue Intelligence Data Pipeline

```mermaid
flowchart LR
    subgraph Sources
        CRM[CRM Data]
        Call[Call Recordings]
        Email[Email/Calendar]
        Chat[Web Chat]
        Product[Product Telemetry]
        Support[Support Tickets]
    end

    subgraph Ingestion
        STT[Speech-to-Text]
        ETL[ETL Pipelines]
        API[API Connectors]
    end

    subgraph Processing
        NLP[NLP Engine]
        ML[ML Models]
        Rules[Rule Engine]
    end

    subgraph Storage
        DW[Data Warehouse]
        FS[Feature Store]
        VS[Vector Store]
    end

    subgraph Outputs
        Score[Prediction Scores]
        Alert[Alerts/Notifications]
        Action[Automated Actions]
        Dash[Dashboards]
    end

    CRM --> ETL
    Call --> STT
    Email --> ETL
    Chat --> ETL
    Support --> ETL
    Product --> ETL

    STT --> NLP
    ETL --> NLP
    ETL --> ML
    ETL --> Rules
    NLP --> ML

    ML --> FS
    ML --> DW
    NLP --> VS
    Rules --> DW

    FS --> ML
    DW --> Dash
    DW --> Score
    Score --> Alert
    Alert --> Action
```

### 23.2.2 Conversation Intelligence Pipeline

```mermaid
flowchart TD
    Record[Call Recording Captured] --> Transcribe[Speech-to-Text Transcription]
    Transcribe --> Diarize[Speaker Diarization]
    Diarize --> Segment[Segment by Topic/Time]
    
    Segment --> Sentiment[Sentiment Analysis per Segment]
    Segment --> Topics[Topic Extraction]
    Segment --> Objects[Objection Detection]
    Segment --> Competitor[Competitor Mention Detection]
    Segment --> Actions[Action Item Extraction]
    Segment --> Talk[Talk Ratio Calculation]
    
    Sentiment --> Score[Call Scorecard]
    Topics --> Score
    Objects --> Score
    Competitor --> Score
    Actions --> Score
    Talk --> Score
    
    Score --> Alert{Threshold Met?}
    Alert -->|Yes| Notify[Trigger Alert/Coach Notification]
    Alert -->|No| Store[Store to Data Warehouse]
    
    Store --> Trend[Trend Analysis]
    Store --> Coach[Coaching Recommendations]
    Store --> Deal[Deal Risk Flagging]
```

### 23.2.3 Predictive Model Lifecycle

```mermaid
flowchart LR
    Define[Define Business Problem] --> Collect[Collect Labeled Data]
    Collect --> Feature[Feature Engineering]
    Feature --> Split[Train/Test Split]
    Split --> Train[Model Training]
    Train --> Validate[Cross-Validation]
    Validate --> Select[Select Best Model]
    Select --> Deploy[Deploy to Production]
    Deploy --> Monitor[Monitor Performance]
    
    Monitor --> Drift{Drift Detected?}
    Drift -->|Yes| Retrain[Retrain Pipeline]
    Drift -->|No| Continue[Continue Monitoring]
    
    Retrain --> Feature
    
    Monitor --> Feedback[Collect Ground Truth]
    Feedback --> Retrain
```

### 23.2.4 Next-Best-Action Decision Flow

```mermaid
flowchart TD
    Input[Deal Context] --> Check{Stage Analysis}
    
    Check -->|Discovery| Stage1[Discovery Stage]
    Check -->|Evaluation| Stage2[Evaluation Stage]
    Check -->|Negotiation| Stage3[Negotiation Stage]
    
    subgraph Discovery
        D1{Decision Criteria Known?}
        D1 -->|No| NBA1[Action: Schedule discovery workshop to identify decision criteria]
        D1 -->|Yes| D2{Budget Discussed?}
        D2 -->|No| NBA2[Action: Send budget qualification questions]
        D2 -->|Yes| D3{Champion Identified?}
        D3 -->|No| NBA3[Action: Ask for executive introduction]
        D3 -->|Yes| NBA4[Action: Proceed to demo — no immediate action needed]
    end
    
    subgraph Evaluation
        E1{Technical Fit Validated?}
        E1 -->|No| NBA5[Action: Schedule technical deep-dive with SE]
        E1 -->|Yes| E2{Competitive Evaluation?}
        E2 -->|Yes| NBA6[Action: Send competitive comparison and customer references]
        E2 -->|No| NBA7[Action: Request proposal timeline]
    end
    
    subgraph Negotiation
        N1{Proposal Sent?}
        N1 -->|No| NBA8[Action: Generate proposal with approved discount]
        N1 -->|Yes| N2{Objections Raised?}
        N2 -->|Yes| NBA9[Action: Schedule objection-handling call with manager]
        N2 -->|No| NBA10[Action: Send close-plan with mutual deadlines]
    end
    
    NBA1 --> Log[Log Recommended Action to CRM]
    NBA2 --> Log
    NBA3 --> Log
    NBA4 --> Log
    NBA5 --> Log
    NBA6 --> Log
    NBA7 --> Log
    NBA8 --> Log
    NBA9 --> Log
    NBA10 --> Log
    
    Log --> Track[Track Action Taken vs. Recommended]
    Track --> Feedback[Feedback Loop for Model Improvement]
```

---

## 23.3 Data Models

### 23.3.1 Call Recording Object Model

```mermaid
erDiagram
    CALL_RECORD ||--o{ CALL_SEGMENT : contains
    CALL_RECORD ||--|| OPPORTUNITY : belongs_to
    CALL_RECORD ||--|| USER : recorded_by
    CALL_SEGMENT ||--o{ TOPIC_MENTION : has
    CALL_SEGMENT ||--o{ SENTIMENT_SCORE : has
    CALL_SEGMENT ||--o{ ACTION_ITEM : generates

    CALL_RECORD {
        string id PK
        string opportunity_id FK
        string user_id FK
        datetime start_time
        datetime end_time
        int duration_seconds
        string channel "call|email_thread|chat"
        string recording_url
        string transcript_text
        bool processed
        float overall_sentiment
        float talk_ratio_seller
        float talk_ratio_buyer
        int word_count
        datetime created_at
    }

    CALL_SEGMENT {
        string id PK
        string call_record_id FK
        int sequence_number
        string speaker_type "seller|buyer|multiple"
        string topic_label
        float start_second
        float end_second
        string text_excerpt
        float segment_sentiment
        string keywords
    }

    TOPIC_MENTION {
        string id PK
        string segment_id FK
        string topic_name
        string mention_type "competitor|feature|price|timeline|objection"
        string mention_value
        string context_snippet
        int mention_count
    }

    SENTIMENT_SCORE {
        string id PK
        string segment_id FK
        datetime timestamp
        float score_positive
        float score_neutral
        float score_negative
        string model_version
    }

    ACTION_ITEM {
        string id PK
        string segment_id FK
        string action_text
        string owner_type "seller|buyer"
        bool completed
        datetime due_date
        datetime completed_at
    }
```

### 23.3.2 Predictive Model Feature Store Schema

```mermaid
erDiagram
    FEATURE_DEFINITION ||--o{ FEATURE_VALUE : defines
    FEATURE_VALUE ||--|| PREDICTION_ENTITY : belongs_to
    PREDICTION ||--|| PREDICTION_ENTITY : predicts
    PREDICTION ||--|| MODEL_VERSION : uses
    MODEL_VERSION ||--o{ FEATURE_DEFINITION : requires

    FEATURE_DEFINITION {
        string id PK
        string name
        string data_type "numeric|categorical|boolean|text|datetime"
        string entity_type "lead|opportunity|account|contact"
        string source_object
        string source_field
        string transformation
        string description
        int version
        datetime created_at
    }

    FEATURE_VALUE {
        string id PK
        string feature_id FK
        string entity_id FK
        string entity_type
        datetime as_of_date
        string value
        datetime computed_at
    }

    PREDICTION_ENTITY {
        string id PK
        string entity_type "lead|opportunity|account"
        string entity_id
        string entity_name
        string owner_id
        float target_value
    }

    PREDICTION {
        string id PK
        string prediction_entity_id FK
        string model_version_id FK
        float score
        float score_threshold
        string prediction_class "high|medium|low"
        string prediction_type "lead_score|close_prob|churn_prob|expansion_prob"
        float model_confidence
        string features_used
        float shap_value
        datetime prediction_date
        datetime ground_truth_collected
        bool ground_truth_positive
    }

    MODEL_VERSION {
        string id PK
        string model_name
        int version
        string algorithm
        string hyperparameters
        float accuracy
        float precision
        float recall
        float f1_score
        float auc_roc
        datetime trained_at
        string training_data_range
        int training_record_count
        bool is_active
    }
```

### 23.3.3 Next-Best-Action Decision Table

The `nba_rules` table stores next-best-action rules with these fields:

- **Identifiers:** rule_id, stage (discovery / evaluation / negotiation / implementation)
- **Trigger:** trigger_condition (business rule logic), priority, is_active
- **Action:** action_type (send_email / schedule_call / create_task / generate_proposal), action_description
- **Modeling:** model_version, effect_size (historical lift), confidence
- **Audit:** created_at, updated_at

| Rule ID | Stage | Trigger Condition | Action |
|---|---|---|---|
| NBA-001 | discovery | decision criteria not identified AND opportunity age > 14 days | Schedule discovery workshop to identify decision criteria |
| NBA-042 | negotiation | Proposal sent AND more than 7 days since proposal AND more than 5 days since last contact | Send close-plan with mutual deadlines and escalation contacts |

---

## 23.4 Metrics

### 23.4.1 Conversation Intelligence Metrics

| Metric | Formula | Target/Benchmark |
|---|---|---|
| **Conversation coverage** | `(calls captured / total calls) * 100` | > 90% |
| **Transcript accuracy** | `(correct words / total words) * 100` | > 85% WER (word error rate < 15%) |
| **Objection detection rate** | `correctly detected objections / total objection events` | > 80% recall |
| **Action item capture rate** | `auto-captured actions / total committed actions` | > 70% |
| **Talk ratio** | `seller talk seconds / total talk seconds` | < 50% for discovery, < 60% for demo |
| **Sentiment correlation** | correlation(call sentiment, deal outcome) | > 0.3 |
| **Time to insight** | avg time from call end to insight available | < 5 minutes |
| **Coachable moment density** | `coaching moments / total call minutes` | > 1 per 15 minutes |

### 23.4.2 Predictive Model Performance Metrics

| Metric | Formula | Interpretation |
|---|---|---|
| **Precision** | `TP / (TP + FP)` | Of positive predictions, how many are correct? |
| **Recall (Sensitivity)** | `TP / (TP + FN)` | Of actual positives, how many did we catch? |
| **F1 Score** | `2 * (precision * recall) / (precision + recall)` | Harmonic mean of precision and recall |
| **AUC-ROC** | Area under ROC curve | 0.5 = random, 0.8+ = good, 0.9+ = excellent |
| **Lift** | `(% positive in top decile) / (baseline positive rate)` | How much better than random at top scores |
| **Calibration** | `avg(predicted_prob) / actual_event_rate` | 1.0 = perfectly calibrated |
| **Feature importance stability** | rank correlation(feature importance, t, t-1) | > 0.8 = stable |
| **Prediction drift** | PSI (population stability index) of score distribution | < 0.1 = no drift |
| **Time to prediction** | avg time from data availability to score generation | < 1 hour for real-time, < 24 hours for batch |

### 23.4.3 Model Business Impact Metrics

| Metric | Formula | Description |
|---|---|---|
| **Score adoption rate** | `(actions taken based on score / total recommendations) * 100` | Are reps using the model? |
| **Prediction ROI** | `(revenue from high-score conversions - model cost) / model cost` | Dollar return on model investment |
| **False positive cost** | `avg cost of pursuing a false positive lead` | Wasted SDR time |
| **False negative cost** | `avg revenue lost from false negative lead` | Missed opportunity |
| **Auto-capture time savings** | `hours saved / week per rep from auto-logging` | Productivity gain |

### 23.4.4 AI-Assisted Selling Metrics

| Metric | Formula | Target |
|---|---|---|
| **NBA acceptance rate** | `accepted actions / recommended actions` | > 40% |
| **NBA completion rate** | `completed actions / accepted actions` | > 70% |
| **NBA revenue lift** | `(NBA-followed deals avg - control deals avg) / control avg` | +5-15% |
| **Deal guidance flag rate** | `deals with flags / total active deals` | 20-40% healthy |
| **Time saved per rep/week** | hours saved through automation | 2-5 hours |
| **Data quality improvement** | `(% field completion before auto-capture) → after` | +20-40 pp |
| **Forecast accuracy lift** | `(forecast accuracy with RI - baseline) / baseline` | +3-8 pp |

### 23.4.5 Model Metric Evaluation Framework

The right metric to optimize depends on the model's use case:

| Use Case | Primary Metric | Why |
|----------|---------------|-----|
| Lead scoring for prioritization | Calibration | Reps need accurate probability estimates to rank leads. A model scoring "70%" on leads that convert 50% of the time wastes SDR time, even with high AUC-ROC. |
| Fraud / anomaly detection | Precision | False positives erode trust. Better to have fewer, higher-confidence alerts. |
| High-stakes detection (e.g., compliance) | Recall | Missing a positive case is more costly than a false alarm. Catch everything, accept lower precision. |
| Model comparison and general ranking | AUC-ROC | Trade-off between true positive and false positive rates. Standard benchmark for comparing models. |
| Top-decile campaign targeting | Lift | Measures improvement versus random at the highest score tier. Directly translates to campaign ROI. |

**Diagnostic sequence.** When a model underperforms in practice: check calibration first (is the score meaningful?), then AUC-ROC (does the model discriminate?), then feature stability (are signals consistent?), then lift at the deployment threshold (is the model useful at the actual cutoff score?).

---

## 23.5 Case Studies

### Case Study 23-A: Velocity SaaS Implements Conversation Intelligence

**Background:** Velocity SaaS (500 employees, $120M ARR) deployed a conversation intelligence platform. The VP of Sales suspected that reps were missing competitive threats during discovery calls, leading to lost deals late in the sales cycle.

**Problem:** Win rate for deals where a competitor was involved dropped to 22% vs. 48% for non-competitive deals. The team had no systematic way to detect competitive mentions or coach reps on competitive response.

**Implementation:**
1. Deployed call recording + transcription for all outbound sales calls (80% coverage achieved in 6 weeks)
2. Configured keyword spotting for top 5 competitors (names, product terms, known partners)
3. Set up real-time alerts: when competitor mention detected, cue competitive battle card to rep
4. Weekly coaching reports: reps with their competitor mention frequency, response patterns, and outcome correlation

**Results:**

| Metric | Before | After (6 months) |
|---|---|---|
| Competitive detection rate | < 5% (manual) | 87% |
| Win rate (competitive deals) | 22% | 34% |
| Time-to-battle-card | N/A (manual) | < 30 seconds |
| Rep talk ratio (discovery) | 64% | 51% |
| Coaching sessions per month | 1.2 per rep | 3.8 per rep |

**Key Insight:** The largest impact came not from the alerts themselves but from the coaching loop. Managers used conversation playback to show reps exactly where they lost control of discovery calls, and talk ratio was the single highest-correlated behavior with win rate.

### Case Study 23-B: EnterpriseCo Predictive Lead Scoring

**Background:** EnterpriseCo ($200M ARR, B2B enterprise software) used a basic heuristic lead scoring model (BANT-based points system). The model flagged leads as "hot" based on job title and company size, but conversion rates in the top score tier were only 7%.

**Problem:** SDRs wasted 60% of their time on leads that never converted. Marketing claimed 5,000 "marketing qualified leads" per quarter, but only 300 turned into pipeline.

**Solution:** Built a two-stage ML model:

1. **Lead-to-MQL Model** (predict probability of lead meeting MQL criteria within 30 days)
   - Features: firmographic fit, engagement score (web behavior), content consumption depth, source, persona match
   - Outcome: 80% recall at 40% precision

2. **MQL-to-Opportunity Model** (predict probability of creating an opportunity within 60 days)
   - Features: target account status, buyer intent signals (third-party), engagement frequency, stakeholder depth, timing signals
   - Outcome: 0.82 AUC-ROC

**Results:**

| Metric | Before (Heuristic) | After (ML) |
|---|---|---|
| Top-tier conversion rate | 7% | 23% |
| SDR time on unqualified leads | 60% | 22% |
| MQL-to-opportunity rate | 6% | 14% |
| Opportunities created per SDR/month | 4.2 | 8.9 |
| False positive rate (top score tier) | 41% | 12% |

**Key Insight:** The two-stage model was critical. The first stage (lead-to-MQL) reduced noise by 65%. The second stage (MQL-to-opportunity) focused SDRs on leads that had both intent AND fit, which were the combination that predicted outcomes. A single-stage model had 20% lower AUC-ROC.

---

## 23.6 Executive View

**How a CEO/CRO thinks about Revenue Intelligence:**

"Revenue intelligence is the difference between knowing and guessing."

The executive value proposition of RI rests on three numbers:

1. **Efficiency:** How much selling time is wasted on dead-end deals or lost in administrative work? RI reduces that waste by 20-30%, effectively giving you 20-30% more selling capacity without headcount growth.

2. **Predictability:** Most forecasts are guesswork dressed up in spreadsheets. RI produces calibrated probability scores, reducing forecast error by 30-50% within 12 months.

3. **Coaching leverage:** A VP of Sales with 8 direct reports can personally observe maybe 2% of their team's calls. RI instruments the other 98%, creating coaching moments at scale. This is how you improve your entire revenue team, not just the top performers you're already watching.

The key question executives must answer: **What decision will this intelligence change?** If the insight doesn't change a decision or behavior, it's noise. Data-rich models that don't drive action are a cost center, not a strategic asset.

**Watch for:** The "black box" trap. If your models make recommendations that your sales leaders can't explain or defend to the board, you'll lose adoption. Invest in explainability before you invest in model complexity.

---

## 23.7 RevOps View

**How an operator implements Revenue Intelligence:**

Revenue intelligence is a spiral, not a straight line. The implementation path is:

**Phase 1: Instrument (Month 1-3)**
- Deploy call recording and transcription for at least one team
- Connect primary data sources (CRM, billing, product telemetry)
- Establish the data pipeline: source → warehouse → model → action
- Get one model live: lead scoring is usually the highest-ROI starting point

**Phase 2: Validate (Month 4-6)**
- Collect ground truth data for 90 days before expecting model accuracy
- Run champion/challenger tests: model-assisted group vs. control
- Build the feedback loop: every prediction should have a mechanism to capture the actual outcome
- Measure adoption before measuring accuracy — a perfect model nobody uses generates zero value

**Phase 3: Expand (Month 7-12)**
- Add conversation intelligence across all revenue-facing teams
- Implement NBA for the highest-volume rep action (lead outreach, follow-up timing, deal stage progression)
- Automate data capture to reduce manual CRM entry
- Deploy model monitoring dashboard for data science team

**Phase 4: Institutionalize (Month 13+)**
- Full model lifecycle governance
- Cross-functional RI council (Sales Ops, Marketing Ops, CS Ops, Data Science, IT)
- Continuous experimentation framework for model improvements
- RI competency center: train power users who champion intelligence adoption in each team

**Critical success factor:** Do not build models in isolation. Every model needs a "human in the loop" who understands its strengths, weaknesses, and blind spots. The best revenue intelligence system is one where the human asks "what does the model say?" and the model asks "what does the human see?" — and the conversation between them produces the best decision.

---

## 23.8 Assessment

### 23.8.1 Knowledge Check

1. A company's conversation intelligence platform flags that reps talk 65% of the time during 
   discovery calls (benchmark: <50%), and competitors are mentioned in 40% of deals that later 
   become lost. What action should RevOps take?
   - a) Tell reps to talk less
   - b) Use the data to build objection-handling playbooks and coach reps on discovery questioning 
        technique
   - c) Block competitor mentions from the report
   - d) Reduce the number of discovery calls

2. A predictive lead scoring model achieves AUC-ROC of 0.82, lift of 2.1x at 20% threshold, and 
   calibration of 0.72. The business wants to use it to prioritize outbound prospecting. 
   Which metric is most concerning?
   - a) AUC-ROC 0.82 — this is too low
   - b) Calibration 0.72 — the model's probability estimates do not match actual outcomes, meaning 
        a "70% score" actually converts at ~50%
   - c) Lift 2.1x — not enough improvement over random
   - d) None — all metrics are acceptable

3. A company deploys a next-best-action (NBA) engine. The NBA-001 rule fires when `decision_criteria 
   IS NULL AND opp_age_days > 14`. Acceptance rate is 38% and completion rate is 72%. 
   What do these rates indicate?
   - a) The rule is not useful — 38% acceptance is too low
   - b) The rule is reasonably effective — nearly 4 in 10 reps take the recommendation and 3 in 4 
        of those complete it
   - c) The model version needs to be updated
   - d) The confidence threshold is too high

4. An AI-assisted selling tool costs $50/rep/month and saves each rep 1 hour per week on data entry. 
   20 reps use the tool. The average hourly cost per rep (fully loaded) is $25. 
   What is the monthly ROI?
   - a) 10%
   - b) 25%
   - c) 40%
   - d) 100%

5. A company builds a churn prediction model using usage, support, and financial data. 
   The model's feature importance shifts significantly from month to month: login frequency goes 
   from rank 1 to rank 8 in one quarter. What does this suggest?
   - a) The model is learning fast
   - b) Feature instability — the model may lack robust signal or the data pipeline has quality 
        issues
   - c) Login frequency was incorrectly selected as a feature
   - d) The business is changing too quickly for any model

### 23.8.2 Hands-On Exercises

### Exercise 23.1: Build a Feature Matrix

Given the following business problem — *predict which existing customers are likely to expand 
  their contract value in the next 90 days* — design a feature matrix.

**Requirements:**
- Identify 10-15 features across 4 categories: usage, engagement, firmographic, relationship
- For each feature: name, data source, entity, transformation, and rationale
- Specify the prediction target and time window

### Exercise 23.2: Conversation Scorecard Design

A RevOps team wants to create a call scorecard that predicts deal outcome. 
  Based on Chapter 23.1.3, design:

1. 5 conversation metrics that correlate with win rate
2. A weighted scoring formula (weights sum to 100)
3. The threshold for "green," "yellow," and "red" calls
4. How the scorecard would trigger coaching interventions

### Exercise 23.3: Model Governance Playbook

Your company has 4 predictive models in production (lead scoring, opportunity scoring, churn 
  prediction, expansion prediction). Write a governance playbook covering:

1. Monitoring cadence (what is checked daily, weekly, monthly)
2. Retraining triggers and frequency
3. Documentation standards per model
4. Stakeholder communication templates for model changes
5. Bias testing protocol

### Exercise 23.4: RI Stack Assessment

Assess your organization's current revenue intelligence maturity against the Stage 1-5 model. 
  Identify:

1. Current stage
2. Three capability gaps to reach the next stage
3. Estimated investment (people, technology, time) to close each gap
4. Prioritization: which gap delivers the highest ROI?

---

# Chapter 24: Experimentation

---

**Key Outcomes:**
- Enable evidence-based process improvement where every material revenue change (lead routing, SLA tuning, sequence design) is validated via controlled experiment before deployment
- De-risk innovation through statistically rigorous hypothesis testing, power analysis, and minimum-detectable-effect sizing
- Build a continuous optimization culture where experimentation maturity evolves from retrospective measurement to always-on multi-armed bandit testing
- Accumulate institutional knowledge from null and negative results, not just wins, creating a shared understanding of what does and does not move revenue metrics

## 24.1 Concepts

### 24.1.1 Experimentation in Revenue Operations

Experimentation is the systematic application of the scientific method to revenue processes. Rather than changing processes based on intuition, anecdote, or vendor recommendation, experimentation validates that a change produces a statistically significant improvement before rolling it out.

Three types of experiments dominate RevOps:

| Type | What Changes | Typical Duration | Risk Level |
|---|---|---|---|
| **A/B Test** | Customer-facing element (email, landing page, pricing) | 2-8 weeks | Low — reversible, limited exposure |
| **Process Experiment** | Internal workflow (routing rule, SLA, stage criteria) | 4-12 weeks | Medium — affects operations, harder to isolate |
| **Funnel Optimization** | Multi-variable funnel changes (sequence, channel, content) | 8-24 weeks | High — natural experiments, quasi-experimental designs |

### 24.1.2 The Experimentation Maturity Model

| Stage | Characterization | Approach |
|---|---|---|
| **Stage 1: Intuitive** | Changes based on gut feel or executive preference | No measurement; "it worked at my last company" |
| **Stage 2: Retrospective** | Changes measured after rollout | Before/after comparisons with no control group |
| **Stage 3: Controlled** | A/B tests on front-end elements | Simple 50/50 splits; p-value < 0.05 |
| **Stage 4: Systematic** | Experiments embedded in process design cycle | Power analysis; sequential testing; guardrail metrics |
| **Stage 5: Continuous** | Always-on experimentation culture | Multi-armed bandits; automated experiment lifecycle; org-wide experimentation platform |

### 24.1.3 Statistical Foundations

**Hypothesis Testing Framework**

Every experiment starts with two hypotheses:

- **Null hypothesis (H₀):** The change has no effect (status quo is correct)
- **Alternative hypothesis (H₁):** The change has a significant effect

The experiment seeks to reject H₀ with sufficient confidence.

| Term | Definition | Typical Benchmark |
|---|---|---|
| **Alpha (α)** | Probability of false positive (Type I error) — detecting an effect that doesn't exist | 0.05 |
| **Beta (β)** | Probability of false negative (Type II error) — missing a real effect | 0.20 |
| **Statistical power** | 1 - β, probability of detecting a real effect | 0.80 |
| **p-value** | Probability of observing the result (or more extreme) if H₀ is true | < 0.05 to reject H₀ |
| **Effect size** | Magnitude of the difference (absolute or relative lift) | Varies by context |
| **Minimum detectable effect (MDE)** | Smallest effect the experiment is designed to detect | 5-20% relative lift |
| **Confidence interval** | Range containing the true effect with (1-α) confidence | 95% CI |

### 24.1.4 Sample Size Calculation

The required sample size depends on four parameters:

```
Required sample size per variant = f(α, β, baseline rate, MDE)
```

For a two-sided test comparing two proportions (e.g., conversion rate A vs. B):

```
n = (Z_α/2 + Z_β)² * [p₁(1-p₁) + p₂(1-p₂)] / (p₂ - p₁)²
```

Where:
- Z_α/2 = 1.96 for α = 0.05
- Z_β = 0.84 for power = 0.80
- p₁ = baseline rate
- p₂ = baseline rate + MDE

**Example:** If baseline conversion rate is 10% and MDE is 2 percentage points (20% relative lift):

```
n = (1.96 + 0.84)² * [0.10(0.90) + 0.12(0.88)] / (0.12 - 0.10)²
n = (7.84) * [0.09 + 0.1056] / 0.0004
n = 7.84 * 0.1956 / 0.0004
n = 7.84 * 489
n ≈ 3,833 per variant
```

### 24.1.5 Experiment Types in Detail

**A. A/B Tests (Front-End)**

Used for testing customer-facing changes:
- Email subject lines, CTAs, send times
- Landing page copy, layouts, forms
- Pricing page structure, feature positioning (see Ch 20.1)
- In-app messaging, onboarding sequences

**Design considerations:**
- Randomization unit: individual visitor, account, or opportunity
- Exposure: typically 50/50 split, but can use 90/10 for high-risk changes
- Duration: at least 1 full business cycle (e.g., 2 weeks if buying cycle is week-based)
- Novelty effect: early results may reflect curiosity, not sustained behavior

**B. Process Experiments (Back-End)**

Used for testing operational changes:
- Lead routing rules (round-robin vs. skill-based — see Ch 7.3)
- Lead response time SLAs (5 min vs. 60 min — see Ch 7.2)
- Stage exit criteria stringency (see Ch 8.2)
- Handoff protocols between teams (see Ch 4.2)
- Approval threshold for discounts (see Ch 9.2)

**Design considerations:**
- Randomization unit: typically team or region (cluster randomized)
- Sample size constraint: fewer units available → need larger MDE
- Contamination risk: treated and control teams may share processes
- Washout period: allow time for new process to stabilize before measuring

**Process Experiment Validity Checklist.** Experiments with region- or team-level randomization face distinct validity threats:

| Threat | Description | Mitigation |
|--------|-------------|------------|
| Selection bias | Treatment and control regions differ in ways that affect the outcome independent of the treatment | Verify pre-treatment balance on all observable covariates; use stratified randomization |
| Contamination | Control group adopts treatment behaviors through team interaction | Physically separate teams when possible; monitor for spillover; limit cross-team communication |
| Maturation | Regions change over time for reasons unrelated to the treatment | Include a time-matched control group; use difference-in-differences analysis |
| Novelty effect | Early positive results driven by change itself, not the specific change | Run for at least one full business cycle beyond the initial adoption period |
| History effect | External events (market shift, competitor action) coincide with the treatment period | Document all external events; use time-series control methods; run staggered rollouts |

Applying this checklist during experiment design reduces the risk of false conclusions when testing process changes.

**C. Funnel Experiments**

Used for testing multi-variable changes across the customer journey (see Ch 3.2):
- Multi-touch attribution model impact on campaign investment
- Channel mix changes (increase LinkedIn, decrease paid search)
- Content sequence optimization
- Qualification criteria changes

**Design considerations:**
- Often use quasi-experimental designs (no true randomization)
- Difference-in-differences (DiD): compare treatment vs. control over time
- Interrupted time series (ITS): measure pre/post with trend controls
- Matching: propensity score matching to construct synthetic control group

### 24.1.6 Common Experiment Pitfalls

| Pitfall | Description | How to Avoid |
|---|---|---|
| **Peeking** | Checking results early and stopping when significant | Pre-register sample size and duration; use sequential testing |
| **Multiple comparisons** | Testing many variants without correction | Bonferroni correction; false discovery rate control |
| **Novelty effect** | Early positive result driven by curiosity | Run for full duration; measure sustained effect |
| **Selection bias** | Non-random assignment creates imbalanced groups | Verify covariate balance; use stratified randomization |
| **Survivorship bias** | Only measuring those who remained in experiment | Intent-to-treat analysis |
| **Omitted variable bias** | Unmeasured factor confounds results | Include guardrail metrics; run segmentation analysis |
| **Low power** | Sample size too small to detect real effect | Power analysis before starting; accept larger MDE if needed |

The most common pitfall — peeking — deserves special attention. Checking results early and stopping when p < 0.05 is equivalent to running multiple hypothesis tests on accumulating data. Each peek increases the chance of catching a random fluctuation that looks significant. With 10 peeks, the effective false positive rate can exceed 20%, making the reported result unreliable. The fix is to pre-register a fixed sample size and duration before the experiment starts, and resist the temptation to check results before the planned end date.

### 24.1.7 Guardrail Metrics

Guardrail metrics detect unintended negative consequences. Every experiment should track:

| Guardrail | Why | Measurement |
|---|---|---|
| **Revenue per visitor** | Price experiment may increase conversions but decrease revenue | Total revenue / total visitors |
| **Customer satisfaction** | Process change may improve speed but harm experience | NPS, CSAT, support ticket volume |
| **Rep productivity** | SLA change may increase speed but decrease quality | Deals per rep, avg deal size, time per activity |
| **Data quality** | Automation change may create data integrity issues | Field completion rates, validation errors |
| **Team morale** | Process changes may burden the team | Survey scores, attrition risk |

---

## 24.2 Process Maps

### 24.2.1 Experiment Lifecycle

```mermaid
flowchart TD
    A[Identify Opportunity] --> B[Formulate Hypothesis]
    B --> C[Design Experiment]
    
    C --> D[Power Analysis]
    D --> E{Feasible?}
    E -->|No| F[Revise MDE or Scope]
    F --> D
    E -->|Yes| G[Define Metrics]
    
    G --> H[Guardrail Metrics]
    G --> I[Primary Metric]
    G --> J[Secondary Metrics]
    
    H --> K[Randomize & Launch]
    I --> K
    J --> K
    
    K --> L{Monitor Execution}
    L --> M{Data Quality OK?}
    M -->|No| N[Fix & Restart]
    N --> K
    M -->|Yes| O[Run to Full Duration]
    
    O --> P[Analyze Results]
    P --> Q{Significant?}
    
    Q -->|Yes| R{Effect Size > MDE?}
    R -->|Yes| S[Roll Out Change]
    R -->|No| T[Consider Marginal Benefit]
    
    Q -->|No| U{Sufficient Power?}
    U -->|Yes| V[Accept Null Hypothesis]
    U -->|No| W[Consider Extended Run or Revised Design]
    
    S --> X[Document Results]
    V --> X
    T --> X
    W --> X
    
    X --> Y[Archive to Experiment Registry]
    Y --> A
```

### 24.2.2 Lead Response Time Experiment (Process Experiment Design)

```mermaid
flowchart LR
    subgraph Design
        H[Question: Does faster lead response increase conversion?]
        H1[H1: 5-min response produces higher MQL→Opp rate than 60-min]
        MDE[Minimum detectable effect: 15% relative lift]
        Power[Power: 80%, Alpha: 0.05]
    end
    
    subgraph Randomization
        Region[Randomize by region]
        T[Treatment Regions: 5-min SLA]
        C[Control Regions: 60-min SLA]
    end
    
    subgraph Metrics
        P[Primary: MQL→Opp conversion rate]
        S[Secondary: Time-to-connect, avg deal size]
        G[Guardrail: CSAT, rep workload score]
    end
    
    subgraph Execution
        DUR[Duration: 8 weeks]
        Sample[Expected: 400 leads per arm]
        Check[Weekly balance check]
    end
    
    Design --> Randomization
    Randomization --> Metrics
    Metrics --> Execution
```

### 24.2.3 Funnel Experiment: Qualification Criteria Change

```mermaid
flowchart TD
    subgraph Current State
        C1[Current: Lead → MQL at B≥10 points]
        C2[Problem: 60% of MQLs never contacted]
    end
    
    subgraph Experiment Design
        E1[Treatment: Raise MQL threshold to B≥20]
        E2[Control: Keep B≥10]
        E3[Unit of randomization: SDR pod]
    end
    
    subgraph Hypotheses
        H1[Primary: MQL→Opp rate increases]
        H2[Secondary: Fewer MQLs generated, more opps per MQL]
        H3[Counter-risk: Total pipeline decreases]
    end
    
    subgraph Measurement
        M1[Primary: Opp creation rate from MQL]
        M2[Volume: Total MQLs, total opps]
        M3[Quality: Avg opp size, win rate]
        M4[Guardrail: Total pipeline $]
    end
    
    subgraph Decision Rules
        D1[If primary + significant + pipeline neutral → roll out]
        D2[If primary + significant + pipeline negative → stop, analyze]
        D3[If not significant → revert to control]
    end
    
    Current State --> Experiment Design
    Experiment Design --> Hypotheses
    Hypotheses --> Measurement
    Measurement --> Decision Rules
```

---

## 24.3 Data Models

### 24.3.1 Experiment Object Model

```mermaid
erDiagram
    EXPERIMENT ||--o{ EXPERIMENT_VARIANT : has
    EXPERIMENT ||--o{ EXPERIMENT_METRIC : tracks
    EXPERIMENT_VARIANT ||--o{ VARIANT_ASSIGNMENT : assigns
    EXPERIMENT_METRIC ||--o{ METRIC_RESULT : produces
    VARIANT_ASSIGNMENT ||--|| EXPERIMENT_UNIT : belongs_to
    METRIC_RESULT ||--|| EXPERIMENT_UNIT : measures

    EXPERIMENT {
        string id PK
        string name
        string hypothesis
        string experiment_type "a_b_test|process_experiment|funnel_opt"
        string status "design|running|analyzing|completed|rejected"
        string owner
        string random_unit "visitor|account|region|team"
        float alpha
        float power_target
        string baseline_rate
        string mde
        int sample_size_target
        int sample_size_actual
        datetime start_date
        datetime end_date_planned
        datetime end_date_actual
        string result_summary
        string decision "roll_out|revert|iterate"
    }

    EXPERIMENT_VARIANT {
        string id PK
        string experiment_id FK
        string variant_name "control|treatment_a|treatment_b"
        string description
        float traffic_allocation
        string config_json
    }

    EXPERIMENT_UNIT {
        string id PK
        string unit_type "visitor_id|account_id|region_code|team_id"
        string unit_value
    }

    VARIANT_ASSIGNMENT {
        string id PK
        string variant_id FK
        string unit_id FK
        datetime assigned_at
    }

    EXPERIMENT_METRIC {
        string id PK
        string experiment_id FK
        string metric_name
        string metric_type "primary|secondary|guardrail"
        string aggregation "mean|rate|sum|percentile"
        string direction "increasing|decreasing|neutral"
    }

    METRIC_RESULT {
        string id PK
        string metric_id FK
        string variant_id FK
        string unit_id FK
        float metric_value
        datetime recorded_at
    }
```

### 24.3.2 Experiment Results Table

The `experiment_results` table stores per-variant results for each experiment:

- **Identifiers:** result_id, experiment_id (FK), variant_name
- **Metric:** metric_name, sample_size, metric_value, metric_std_dev
- **Treatment effect:** lift_vs_control, lift_pct
- **Statistical significance:** p_value, ci_lower_95, ci_upper_95, significant, powered
- **Audit:** analyzed_at, analyzer

The example row for experiment EXP-2026-001 (lead response test) records: treatment variant on the `mql_to_opp_rate` metric with sample size 412, a lift of +34.4% over control (p = 0.008, 95% CI [0.021, 0.073]), flagged as both significant and adequately powered.

### 24.3.3 Experiment Registry Schema

The `experiment_registry` table serves as the central knowledge base for all experiments:

- **Identifiers:** experiment_id, name, hypothesis
- **Classification:** domain (lead_mgmt / opp_mgmt / pricing / cs / campaign), experiment_type
- **Timing:** start_date, end_date
- **Design:** treatment_description, control_description
- **Primary results:** primary_metric, primary_effect, p_value, significant
- **Business impact:** decision, revenue_impact_estimate, cost_of_change, net_impact
- **Knowledge:** key_learnings, link_to_docs, created_at
- **Indexed by:** domain and significant (for cross-experiment meta-analysis)

---

## 24.4 Metrics

### 24.4.1 Experiment Quality Metrics

| Metric | Formula | Target |
|---|---|---|
| **Statistical power** | 1 - β | ≥ 0.80 |
| **Alpha (significance level)** | α | ≤ 0.05 |
| **Sample size attainment** | `actual_sample / target_sample` | ≥ 1.0 |
| **Experiment duration ratio** | `actual_duration / planned_duration` | 0.8-1.2 |
| **Randomization balance** | `max(covariate_imbalance)` over covariates | all < 0.1 SD |
| **Attrition balance** | `dropout_rate_treatment - dropout_rate_control` | < 0.05 |
| **Novelty effect decay** | `effect_size_week1 - effect_size_final` | < 30% relative |

### 24.4.2 Experiment Velocity Metrics

| Metric | Formula | Description |
|---|---|---|
| **Experiments per quarter** | count of completed experiments | Experimentation activity level |
| **Experiment cycle time** | avg days from hypothesis to decision | Speed of learning |
| **Ship rate** | `(experiments leading to change) / (total experiments)` | Actionability of experiments |
| **Learning rate** | `(significant experiments) / (total experiments)` | Signal detection rate (expect 10-20%) |
| **Experiment ROI** | `sum(revenue_impact) - sum(experiment_cost)` | Dollar return from experimentation |
| **Org adoption** | `(teams running experiments) / (total teams)` | Cultural diffusion |

### 24.4.3 Revenue Impact from Experiments

The financial value of an experiment is:

```
Expected value = P(significant) * P(positive) * [P(rollout) * E(revenue impact per period * duration)]
               + P(negative) * [avoided loss of rolling out bad change]
               + P(null) * [avoided wasted change effort]
```

In practice, organizations achieve:

| Metric | Median | Top Quartile |
|---|---|---|
| Experiment ship rate | 25-35% | 40-50% |
| Average revenue lift per shipped experiment | 3-8% | 10-15% |
| Cost per experiment (people + tech) | $5K-20K | $2K-10K |
| Experiments per RevOps FTE per year | 4-8 | 12-20 |

---

## 24.5 Case Studies

### Case Study 24-A: MultiTouch Corp Lead Response Time Experiment

**Background:** MultiTouch Corp (marketing software, $80M ARR) had a standard SLA of 60 minutes for lead response. The VP of Sales wanted to reduce it to 5 minutes based on industry benchmarks showing a 100x advantage for fast response. The VP of Marketing was skeptical, arguing that faster routing would degrade lead quality scoring.

**Experiment Design:**
- **Randomization:** By SDR pod (4 pods in treatment, 4 in control)
- **Treatment:** 5-minute email + call attempt SLA
- **Control:** 60-minute email + call attempt SLA
- **Duration:** 8 weeks (plus 2-week washout)
- **Primary metric:** MQL→Opportunity conversion rate within 30 days
- **Secondary metrics:** Time-to-first-connect, first-connect rate, avg deal size
- **Guardrail:** Lead quality score distribution, SDR satisfaction

**Results:**

| Metric | Control (60-min) | Treatment (5-min) | Lift | Significant? |
|---|---|---|---|---|
| MQL→Opp rate | 11.2% | 14.8% | +32% | Yes (p=0.009) |
| Time-to-first-connect | 45 min | 8 min | -82% | Yes (p<0.001) |
| First-connect rate | 38% | 52% | +37% | Yes (p=0.003) |
| Avg deal size | $24,500 | $25,100 | +2% | No (p=0.62) |
| Lead quality distribution | B=15.2 avg | B=15.1 avg | -1% | No (p=0.81) |

**Decision:** Rolled out 5-minute SLA to all pods. The guardrail held — lead quality did not degrade. Additional finding: the effect was strongest for inbound leads (48% lift) vs. outbound-generated leads (12% lift), leading to a tiered SLA policy enacted in Chapter 7.

**Revenue Impact:** At 400 MQLs/month, 3.6 percentage point lift in conversion = 14.4 additional opportunities/month × $24,800 avg deal = $357K/month incremental pipeline.

### Case Study 24-B: Velocity SaaS Pricing Page Experiment

**Background:** Velocity SaaS ($120M ARR, B2B SaaS) was considering a major pricing page redesign. The two competing approaches were:
- **Current:** Feature-grid layout with three tiers (Starter, Pro, Enterprise)
- **Proposed:** Value-framework layout organized by use case with dynamic pricing calculator

**Experiment Design:**
- **Randomization:** 50/50 visitor-level split
- **Treatment:** New use-case-based pricing page with interactive calculator
- **Control:** Existing feature-grid pricing page
- **Duration:** 6 weeks (capture full monthly cycle at least once)
- **Primary metric:** Sign-up-to-paid conversion rate (within 7 days)
- **Secondary metrics:** Time on pricing page, pricing page bounce rate, plan selection distribution, support ticket volume on pricing
- **Guardrail:** Average revenue per sign-up, cancellation rate within 30 days

**Results (Week 6):**

| Metric | Control | Treatment | Lift | Significant? |
|---|---|---|---|---|
| Sign-up→Paid conversion | 4.8% | 5.3% | +10.4% | Yes (p=0.04) |
| Bounce rate | 62% | 55% | -11.3% | Yes (p=0.01) |
| Avg time on page | 3:12 | 4:45 | +48% | Yes (p=0.003) |
| Pro tier selection | 32% | 38% | +19% | Yes, but... |
| Support tickets (pricing) | +22% | | | Alarm |

**Key finding:** The pricing page experiment revealed a supporting ticketing increase. Analysis showed the calculator was confusing for non-technical buyers. A follow-up experiment tested the new layout with simplified calculator text, which maintained the conversion lift without the support ticket increase.

**Learning:** A significant result on the primary metric doesn't mean the experiment is done. Follow-up experiments to address guardrail violations often produce the combined winning approach.

---

## 24.6 Executive View

**How a CEO/CRO thinks about Experimentation:**

"The opposite of experimentation is opinion-based decision-making."

Experimentation is not about being "data-driven" in the abstract sense. It's about building a decision-making culture where the team argues about hypotheses instead of arguing about opinions. This has three concrete benefits:

1. **Speed of learning:** Every experiment produces knowledge, regardless of outcome. A null result ("the change didn't matter") is valuable — it prevents wasted rollout effort and focuses attention on higher-impact changes.

2. **De-risking change:** The most expensive decision in revenue operations is rolling out a bad process change at scale. Experimentation lets you fail cheap and fast instead of failing expensive and slow.

3. **Org alignment:** When Marketing argues for a new lead scoring model and Sales argues against it, the correct response is not to escalate to the CRO — it's to run a 4-week experiment.

**The investment case:** A single RevOps experiment specialist costs ~$150K/year. If they run 12 experiments per year and 3 produce significant revenue lifts averaging 8% on $10M in pipeline, that's $2.4M in incremental pipeline — a 16x return.

**Watch for:** Analysis paralysis. Experimentation is a tool for decision-making, not a replacement for it. If the cost of running the experiment exceeds the expected value of the decision improvement, just make the call.

---

## 24.7 RevOps View

**How an operator implements Experimentation:**

Building an experimentation culture is harder than building an experimentation platform. The playbook:

**Phase 1: Foundation (Month 1-3)**
- Set up an experiment registry (see 24.3.3) — this is the single source of truth
- Standardize one experiment template: hypothesis, design, metrics, results, decision
- Run 2-3 "easy wins": A/B tests on email send times, landing page CTAs, or call scripts
- Document and share every result, significant or not

**Phase 2: Process (Month 4-6)**
- Train managers on experiment design basics (power, randomization, guardrails)
- Establish experiment review board: 30-minute weekly meeting to approve/reject designs
- Add experiment results to the weekly revenue review
- Build a sample size calculator tool for the most common experiment types

**Phase 3: Scale (Month 7-12)**
- Embed experimentation into process change governance: "no process change without an experiment"
- Deploy feature flag system for easy A/B testing on CRM workflows
- Implement sequential testing to reduce time-to-decision for large-sample experiments
- Create an experiment library: searchable repository organized by domain

**Phase 4: Culture (Month 13+)**
- Celebrate null results as much as significant ones
- Quarterly "experiment lessons learned" presentation to exec team
- Tie a portion of variable comp to experiment velocity (experiments run, not experiments that succeed)
- Foster cross-functional experiments: Marketing-Sales, Sales-CS, CS-Product

**Critical success factor:** Protect the integrity of the experiment. The biggest threat to experimental validity is premature stopping because someone "feels" the result. Pre-register your decisions: if the p-value crosses 0.05 at week 2 but you planned for week 6, you do not stop at week 2 unless you've pre-registered a sequential testing plan.

---

## 24.8 Assessment

### 24.8.1 Knowledge Check

1. An A/B test has a baseline conversion rate of 5%, MDE of 15% relative lift, α=0.05, and β=0.20 
   (80% power). The calculated sample size is 25,000 per variant. 
   The test runs for 4 weeks and reaches 20,000 per variant before the marketing team asks for 
   results because the test variant appears to be winning. What is the primary risk?
   - a) The test is too expensive
   - b) Peeking — stopping before the required sample size inflates the false positive rate
   - c) The MDE was too large
   - d) The baseline rate is too low

2. An experiment tests a new sales process: the treatment group (3 regions) uses a new discovery 
   framework, and the control group (3 regions) uses the current process. 
   Six months of data show a 12% lift in win rate. What is the most important threat to validity?
   - a) Selection bias — regions may differ in ways that affect the outcome independent of the 
        treatment
   - b) Low sample size
   - c) The test duration is too long
   - d) The lift is too small to matter

3. An experiment registry shows 48 experiments completed over 18 months. 
   The ship rate (implemented as winner) is 27%. The average revenue lift per shipped experiment is 
   4.5%. Total experiment cost is $480K. Baseline revenue for the tested metrics is $40M. 
   What is the experiment ROI?
   - a) 50%
   - b) 112%
   - c) 200%
   - d) 500%

4. A product team runs a funnel experiment to test a redesigned pricing page. 
   The treatment page shows 18% higher click-through to sign-up but 5% lower revenue per sign-up. 
   The experiment is significant at p=0.03 for click-through but p=0.15 for revenue per sign-up. 
   What should the decision be?
   - a) Ship it — the primary metric (click-through) is significant
   - b) Do not ship — the revenue per sign-up decline, while not significant, is concerning and 
        needs further investigation as a guardrail metric
   - c) Run the experiment longer for both metrics
   - d) Ship the treatment for 50% of traffic and monitor

5. A company tests a new onboarding sequence. The treatment group ships with p=0.04, but it is the 
   6th metric tested on the same experiment. What correction should be applied?
   - a) No correction needed — p < 0.05 is sufficient
   - b) Bonferroni correction — significance threshold should be 0.05 / 6 ≈ 0.008
   - c) Only test one metric per experiment
   - d) Ignore multiple comparisons — they are not relevant for business experiments

### 24.8.2 Hands-On Exercises

### Exercise 24.1: Design a Funnel Experiment

Velocity SaaS wants to test whether adding a "talk to sales" option on the self-serve pricing page 
  increases conversion to paid. Currently, all sign-ups go through self-serve.

**Requirements:**
1. State the null and alternative hypotheses
2. Identify the randomization unit and sample size requirement (baseline 5%, MDE 15% relative lift, 
   80% power, α=0.05)
3. List the primary, secondary, and guardrail metrics
4. Determine the minimum experiment duration
5. Describe what would constitute a "stop early" risk and how to prevent it

### Exercise 24.2: Analysis of a Failed Experiment

An experiment at EnterpriseCo tested a change to opportunity stage exit criteria (see Ch 8). 
  Results showed:
- Control group win rate: 22%
- Treatment group win rate: 21%
- p-value: 0.35
- Sample size per arm: 150 opportunities
- Baseline win rate: 22%
- MDE planned: 25% relative lift

Answer:
1. Did the experiment have sufficient power? Why or why not?
2. What is the correct interpretation of the p-value?
3. What sample size would have been needed?
4. Should EnterpriseCo revert to control, iterate on the treatment, or try a different approach?

### Exercise 24.3: Build an Experiment Registry

Using the schema in 24.3.3, build a registry for your own organization. Populate it with:
1. 3 completed experiments (real or hypothetical) with outcomes
2. 3 experiments in the pipeline with planned designs
3. A quarterly review query that shows: experiments per domain, ship rate by domain, and cumulative 
   revenue impact

### Exercise 24.4: Novelty Effect Detection

You're 3 weeks into a 6-week experiment and the treatment group shows a 28% lift with p=0.01. 
  Your power analysis said 4,000 per arm; you have 1,800 so far.

1. What would you do? Stop or continue?
2. How would you detect a novelty effect?
3. Design a sequential testing approach that allows early stopping only if the effect exceeds a more 
   stringent threshold

---

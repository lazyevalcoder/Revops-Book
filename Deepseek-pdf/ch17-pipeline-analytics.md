# Part V: Revenue Analytics

## Chapter 17: Pipeline Analytics

---

**Key Outcomes:**
- Maintain reliable future revenue visibility through dynamic coverage ratio management against committed targets by territory, rep, and product line
- Ensure pipeline quality via stage-gate enforcement, stale-deal hygiene monitoring, and probability-calibrated weighted pipeline that prevents false confidence
- Optimize source mix by revealing which channels, campaigns, and partners produce the highest-value pipeline at the lowest cost
- Enable early gap detection on creation rate vs. target, allowing proactive capacity adjustments before coverage deficits reach the forecast

### 1. Concepts

#### Pipeline vs. Funnel

The terms are often used interchangeably, but they serve different analytical purposes. The funnel (Chapter 16) tracks entities from first awareness through the full lifecycle — it includes unqualified leads, marketing touches, and post-sale stages. The pipeline tracks only qualified opportunities that have entered a defined sales process and have a potential revenue value.

The funnel answers: "How many prospects are in each stage of the customer journey?" The pipeline answers: "What future revenue can we reasonably expect to close?" The funnel is a volume and conversion framework; the pipeline is a value and probability framework.

Pipeline analytics specifically focuses on:

- **Creation.** Where does pipeline come from, at what rate, and at what value?
- **Progression.** How does pipeline move through sales stages, and at what velocity?
- **Coverage.** Is there enough pipeline to meet targets?
- **Quality.** What is the likely conversion rate for pipeline at each stage?
- **Hygiene.** Is the pipeline clean, or is it contaminated with stale, inaccurate, or duplicate records?

#### Pipeline Types

**New Business Pipeline.** Opportunities from prospects not yet customers. This is the primary pipeline for most sales organizations. It is sourced through outbound prospecting, inbound marketing, partner referrals, and events.

**Expansion Pipeline.** Opportunities from existing customers for upsells, cross-sells, and multi-year contract renewals. These are managed by CS teams or account executives and follow a different sales motion with higher expected close rates.

**Channel Pipeline.** Opportunities sourced and managed through partners, resellers, or distributors. Chapter 4's GTM architecture may include channel partner models. These opportunities have different economics, different tracking requirements, and typically lower visibility than direct pipeline.

**Renewal Pipeline.** Opportunities representing contract renewals. These are not always treated as pipeline in the traditional sense because renewal rates are high (80-95% for healthy SaaS) and the sales motion is different. However, treating renewals as pipeline ensures they receive the same analytical rigor as new business.

---

### 2. Process Maps

#### Pipeline Lifecycle

```mermaid
flowchart LR
    A[Pipeline Creation] --> B[Stage Assignment]
    B --> C[Progression Activities]
    C --> D{Stage Advancement?}
    D -->|Yes| E[Update Stage & Probability]
    D -->|No| F[Stale Check]
    F --> G{Stale > Threshold?}
    G -->|Yes| H[Pipeline Hygiene: Clean or Close]
    G -->|No| I[Continue Progression]
    H --> J[Update Forecast]
    E --> J
    J --> K{Closed?}
    K -->|Won| L[Revenue Recognition]
    K -->|Lost| M[Loss Analysis & Feedback]
    K -->|"Slipped (Moved)"| N[Re-stage & Re-date]
    N --> C
```

#### Pipeline Review Cadence

Pipeline reviews happen at multiple frequencies, each serving a different purpose:

```mermaid
flowchart TD
    A[Daily: Rep Self-Review] --> B[Update Activities & Stage]
    B --> C[Weekly: Team Review]
    C --> D[Pipeline Coverage Check]
    C --> E[Deal-by-Deal Progression]
    C --> F[Stale Deal Identification]
    F --> G[Monthly: Forecast Review]
    G --> H[Weighted Pipeline vs Target]
    G --> I[Commit Call Preparation]
    G --> J[Identify Risks & Upside]
    J --> K[Quarterly: Pipeline Generation Review]
    K --> L[Source Mix Analysis]
    K --> M[Creation Rate vs Target]
    K --> N[Territory Coverage Gaps]
```

---

### 3. Data Models

#### Pipeline Fact Table

The `fact_pipeline` table captures every qualified opportunity:

- **Identifiers:** pipeline_id, opportunity_id, account_id, owner_id
- **Classification:** pipeline_type (new_business / expansion / channel / renewal), source_category (inbound / outbound / partner / event / reactivation), source_detail, product_line, territory_id
- **Stage:** current_stage, previous_stage
- **Value:** deal_value, probability_pct, weighted_value (= deal_value × probability_pct / 100)
- **Dates:** created_date, entered_stage_date, expected_close_date, actual_close_date
- **Outcome:** closed_won_flag, closed_lost_flag, closed_lost_reason
- **Derived:** days_in_stage, total_age_days, last_activity_date
- **Forecast:** forecast_category (commit / upside / pipeline / omitted), cohort_month
- **Audit:** insert_ts, update_ts

#### Pipeline Coverage View

The `v_pipeline_coverage` view aggregates pipeline metrics per rep and territory (excluding closed-won and closed-lost):

- **total_pipeline_value** — sum of all deal values
- **late_stage_value** — sum of deal values in Negotiation / Proposal stages
- **commit_value** — sum of deal values marked as forecast category 'commit'
- **weighted_pipeline** — sum of probability-weighted values
- **deal_count** — distinct opportunity count
- **avg_stage_dwell** — average days since stage entry

#### Pipeline Dimension Model

```mermaid
erDiagram
    FACT_PIPELINE {
        int pipeline_id PK
        string opportunity_id FK
        string account_id FK
        string owner_id FK
        string current_stage
        decimal deal_value
        decimal probability_pct
        decimal weighted_value
        date expected_close_date
        string forecast_category
    }
    DIM_STAGE {
        string stage_name PK
        int stage_order
        decimal default_probability
        string stage_category
    }
    DIM_TERRITORY {
        string territory_id PK
        string region
        string segment
        string industry_focus
    }
    DIM_REP {
        string rep_id PK
        string rep_name
        string team
        date ramp_complete_date
        decimal quota
    }
    FACT_PIPELINE ||--o| DIM_STAGE : "at_stage"
    FACT_PIPELINE ||--o| DIM_TERRITORY : "in_territory"
    FACT_PIPELINE ||--o| DIM_REP : "owned_by"
```

---

### 4. Metrics

#### Pipeline Creation Metrics

**Pipeline Created (Gross).** Total value of new opportunities created in a period. This is the top-of-pipeline volume metric. It should be tracked against a target derived from the coverage ratio needed to support the revenue target.

**Pipeline Creation Rate.** Pipeline created per rep per month, or per marketing channel. A rep creating $200K in pipeline per month with a $1M quota needs 5 months of pipeline creation to build sufficient coverage — assuming no deals close during that period.

**Source Mix.** The percentage of pipeline created by each source (inbound, outbound, partner, etc.). A healthy pipeline has diversified sources. Over-reliance on any single source creates risk — if that source dries up, the pipeline collapses. Chapter 4's GTM architecture determines the expected source mix.

**Cost of Pipeline Created.** Total spend per channel divided by pipeline value created. This is the pipeline-level efficiency metric, distinct from CAC (which measures cost per closed customer). It allows early intervention — a channel producing pipeline at high cost can be adjusted before the CAC impact is known.

**Time to First Pipeline Activity.** Days from lead creation (Chapter 7) to first opportunity creation. This measures how quickly leads convert into pipeline. Long times suggest leads are stale before they are worked, or qualification processes are slow.

#### Pipeline Progression Metrics

**Stage Conversion Rate.** The percentage of opportunities that advance from one stage to the next. This is the same concept as funnel conversion but applied specifically to the opportunity pipeline. Chapter 8's opportunity stages define the conversion points.

**Velocity by Stage.** Average days an opportunity spends in each stage before advancing or being lost. Enterprise sales cycles have characteristic stage durations — if the Evaluation stage typically takes 30 days and the current average is 60, something has changed.

**Deal Movement Ratio.** The percentage of opportunities that actually move to a later stage in a given period (week or month). A sales team may have 100 opportunities but only 15 show any stage movement. Low movement ratios indicate pipeline stagnation.

**Stuck Deal Rate.** The percentage of opportunities that have not had a stage change or meaningful activity (meeting, demo, proposal sent) in more than 30 days. These are pipeline zombies — they occupy space in reports but are unlikely to close.

**Aging Distribution.** The distribution of opportunities by age bucket (<30 days, 30-60, 60-90, >90). An unhealthy pipeline has a bulging tail of old opportunities. The ideal shape is a steep drop-off from young to old.

#### Pipeline Coverage Metrics

**Coverage Ratio (Unweighted).** Total pipeline value divided by remaining quota target. If a territory has $3M in pipeline and a $1M quarterly target, coverage is 3:1. The "right" coverage ratio depends on win rate. The formula that ties them:

```
Required Coverage = 1 / Expected Win Rate
```

A team with a 25% win rate needs 4:1 coverage. A team with a 50% win rate needs 2:1. Coverage ratio must be calibrated by team, not set as a universal number.

**Weighted Coverage Ratio.** Sum of (deal value × stage probability) divided by remaining quota. Weighted coverage provides a more realistic view because it discounts early-stage deals. However, probabilities are approximations — a team with consistently accurate stage probabilities will have a weighted coverage ratio near 1.0 when forecast attainment is on track.

**Late-Stage Coverage Ratio.** Pipeline value in the last two stages (Negotiation, Proposal) divided by remaining quota. Late-stage coverage is the most reliable leading indicator of short-term attainment. If late-stage coverage drops below 1.5:1, there is a high risk of missing target.

**Coverage by Territory.** Coverage ratio calculated for each territory individually. Overall company coverage may look healthy (3.5:1) while individual territories have gaps (one at 1.2:1, another at 6:1). This connects directly to Chapter 5's territory design and balance metrics.

**Coverage by Rep.** Coverage ratio per rep. This is the most granular level and the most actionable. A rep with 1.5:1 coverage needs immediate pipeline generation support; a rep with 8:1 may need help prioritizing or may be inflating pipeline values.

#### Pipeline Quality Metrics

**Win Rate by Source.** The percentage of pipeline that converts to closed-won, segmented by source. Inbound pipeline typically has a higher win rate than outbound cold pipeline. If outbound pipeline is 60% of total but converts at 10% while inbound converts at 30%, the effective value of outbound pipeline is lower than its face value suggests.

**Win Rate by Stage of Creation.** Opportunities created at earlier stages may have different win rates than those that enter the pipeline at a later stage (e.g., through partner referral or executive introduction). This insight informs where to focus pipeline generation efforts.

**Average Deal Size by Source.** Different sources produce different average deal sizes. Enterprise inbound may produce $100K ACV while outbound SDR campaigns produce $30K ACV. Pipeline coverage targets should be deal-size adjusted.

**Discount Depth.** Average discount percentage on closed-won pipeline by source and stage at entry. Excessively discounted pipeline may indicate poor qualification (Chapter 7) — leads were not properly scored for willingness to pay.

**Forecast Accuracy by Rep and Stage.** How often does a deal at a given stage close within the expected time frame? The data feeds back into probability estimates and forecast categories.

#### Pipeline Hygiene Metrics

**Stale Pipeline Percentage.** The percentage of pipeline opportunities with no activity in 30+ days. A stale pipeline percentage above 20% requires intervention — either clean the records or remove them.

**Duplicate Opportunity Rate.** The percentage of pipeline value represented by duplicate opportunities (same deal recorded in multiple opportunities). Duplicate pipeline inflates coverage ratios and produces false confidence.

**Pipeline Accuracy Score.** A composite measure based on fields that should be populated for each stage. An opportunity in the Negotiation stage with a blank expected close date, no proposal sent date, and no competitor field has low data quality. Chapter 13's data quality dimensions apply to pipeline records specifically.

**Expected Close Date Reliability.** The percentage of opportunities whose actual close date falls within a window around the expected close date. Low reliability means forecast calls will be inaccurate.

---

### 5. Case Studies

#### Case Study: Pipeline Coverage Gap Hidden in the Average at EnterpriseCo

**Scenario.** EnterpriseCo, a $100M enterprise SaaS company, reported 3.8:1 pipeline coverage at the start of Q3. The CRO was confident in hitting the $30M quarterly target. By mid-quarter, it was clear the target would be missed by 22%.

**Analysis.** RevOps built a coverage-by-territory view (using the territory model from Chapter 5). The 3.8:1 average was hiding extreme disparity: the enterprise segment had 5.2:1 coverage, the mid-market had 3.1:1, and the SMB segment had 1.4:1. Enterprise was carrying the average. The SMB segment, which represented 35% of the quarterly target, had insufficient pipeline to hit its number.

Further analysis revealed that the SMB sales team had been under-resourced (Chapter 6's headcount planning — the team was down two reps due to attrition) and had stopped prospecting because they were overwhelmed managing existing pipeline.

**Solution.** RevOps implemented three fixes:
1. Coverage targets were set at the territory level, not the company level. Each territory needed minimum 2.5:1 weighted coverage, and a dashboard flagged territories below threshold weekly.
2. The SMB team received interim coverage from an enterprise SDR overflow (Chapter 4's pod model adaptation).
3. A pipeline creation SLA was set for each rep: minimum $50K in new pipeline per week.

**Result.** Coverage disparity dropped from a 3.7:1 range to 1.5:1 between territories. The company still missed Q3 targets (the pipeline gap was too large to close mid-quarter), but Q4 hit 102% of target with the new coverage monitoring in place.

**Connection to Chapters 5 and 6.** The pipeline coverage gap was a direct consequence of territory design (some territories were too large to cover effectively) and headcount planning (attrition created a capacity hole that pipeline generation could not fill).

#### Case Study: Pipeline Hygiene Cleanup at GlobalTech

**Scenario.** GlobalTech had a reported pipeline of $48M against a $12M quarterly target — a seemingly comfortable 4:1. Yet the company had not hit plan in three quarters. The CEO demanded answers.

**Analysis.** RevOps ran a pipeline hygiene audit and found:

- 15% of pipeline was duplicate opportunities (same deal entered twice in different systems)
- 22% of pipeline had no activity in 60+ days
- 8% of pipeline had already been lost (stage had been reverted from Closed Lost back to active without explanation)
- 12% of pipeline amounts had been inflated — deals originally worth $50K were showing as $80K with no supporting documentation

The effective clean pipeline was $48M × (1 - 0.15 - 0.22 - 0.08 - 0.12) = $20.6M, or 1.7:1 coverage. The pipeline looked healthy only because nobody had inspected its quality.

**Solution.** RevOps built automated pipeline hygiene rules (connecting to Chapter 13's data quality framework):
1. Duplicate detection ran weekly; duplicates were merged or removed with an audit trail.
2. Stale pipeline (no activity >30 days) was flagged; >60 days was automatically moved to a "stale" stage with notification to the rep and manager.
3. Stage reversion required a reason code and approval.
4. Pipeline value changes over 20% without an attached quote (Chapter 9's CPQ) triggered a review.

**Result.** Reported pipeline dropped from $48M to $28M in the first month. Coverage appeared to drop from 4:1 to 2.3:1. However, forecast accuracy improved from 65% to 88% because the pipeline now reflected reality. The company closed Q4 at 97% of target — a miss, but a predictable one that allowed management to take corrective action early.

---

### 6. Executive View

#### The Pipeline Health Dashboard

An executive pipeline dashboard should fit on one page and answer four questions:

1. **Do we have enough pipeline?** Coverage ratio (weighted and late-stage) against target, with trend. Red if weighted coverage <2:1 or late-stage coverage <1.5:1.
2. **Is the pipeline real?** Quality indicators: stale percentage, duplicate rate, and forecast accuracy. Red if stale >20% or accuracy <75%.
3. **Where is the pipeline coming from?** Source mix with trend. A deteriorating source mix (over-reliance on one channel) is a strategic risk.
4. **What is the pipeline doing?** Movement ratio — the percentage of deals that advanced or closed in the last week. Low movement indicates a stalled sales process.

#### When to Intervene

The following table connects pipeline signals to recommended actions:

| Signal | Likely Cause | Recommended Action |
|---|---|---|
| Coverage <2:1 in a territory | Under-sourced territory | Shift SDR capacity; increase marketing spend in that geo |
| High stale % (>25%) | Poor pipeline hygiene or rep overload | Clean pipeline; redistribute accounts |
| Low movement ratio (<15%) | Stage definitions wrong or no buyer engagement | Audit stages; check deal quality |
| Dropping win rate by source | Source quality degradation | Adjust lead scoring; change messaging |
| Coverage disparity >3:1 between teams | Territory design imbalance | Rebalance territories next planning cycle |

---

### 7. RevOps View

#### Pipeline Operations

Pipeline analytics cannot happen without pipeline operations. The RevOps team must ensure that every opportunity in the CRM has the correct stage, probability, expected close date, and value. This requires:

**Data Quality Rules at Point of Entry.** Mandatory fields on opportunity creation and stage advancement. An opportunity cannot move to Negotiation without a proposal sent date and a competitor field. Chapter 11's CRM configuration enforces these rules.

**Stage Advancement Criteria.** Clear criteria for each stage transition (Chapter 8). Without objective criteria, reps keep deals in earlier stages to pad coverage ratios or advance deals prematurely to inflate forecasts.

**Automated Probability Assignment.** Stage-based default probabilities prevent the common problem of reps setting a "gut feel" probability of 90% on a deal that is still in early evaluation. The RevOps team defines the default probability for each stage, and any override requires a reason.

**Regular Pipeline Scrubs.** A scheduled process (monthly) where the RevOps team reviews pipeline quality, identifies stale or duplicate records, and works with sales management to clean the pipeline. This is the operational implementation of the pipeline hygiene framework.

#### Pipeline Analytics Tooling

Basic pipeline analytics can be done in the CRM (Salesforce reports, HubSpot dashboards). Advanced pipeline analytics requires a data warehouse and a BI tool. The setup is:

1. **Extract** pipeline data from the CRM daily via API or replication.
2. **Transform** into the pipeline fact table (Section 3), adding derived fields (aging, stage duration, weighted value).
3. **Load** into a BI layer (Looker, Tableau, Power BI) for dashboarding and ad-hoc analysis.
4. **Model** using the coverage, velocity, and quality frameworks described above.

The metric registry from Chapter 15 should include every pipeline metric with its definition, calculation, and data source.

#### Common Pipeline Analytics Mistakes

**Treating All Pipeline Equally.** Pipeline created through different sources has different conversion rates, velocities, and deal sizes. Aggregate analysis hides these differences. Always segment by source.

**Using Average Age as a Quality Metric.** Average opportunity age is easily skewed by a few very old deals. Use the age distribution (median and percentiles) instead of the mean.

**Ignoring Rep Ramp.** New reps (Chapter 6 ramp curves) produce lower pipeline initially. Their coverage ratios should be compared against ramped-expected coverage, not against tenured rep benchmarks.

**Over-Counting Channel Pipeline.** Pipeline managed by partners is less visible and typically has lower conversion rates. Apply a channel-specific discount factor to partner pipeline in coverage calculations.

**Confusing Pipeline with Forecast.** Pipeline coverage indicates future potential; the forecast is a specific prediction of what will close. They are related but different — the pipeline provides the raw material for the forecast, but the forecast requires judgment about which deals will actually close and when.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A team has a $5M quarterly target and $20M in total pipeline. The expected win rate is 25%. 
   What is the weighted pipeline coverage?
   - a) 1.0x
   - b) 2.0x
   - c) 3.0x
   - d) 4.0x

2. A rep's pipeline shows $3.2M in value, but 35% of deals are stale (no activity in 30+ days) and 
   18% appear to be duplicates. The rep's forecast accuracy is 55%. 
   What is the effective pipeline value after removing stale and duplicate deals?
   - a) $1.50M
   - b) $1.66M
   - c) $2.08M
   - d) $2.62M

3. A company has 3:1 unweighted pipeline coverage but only 1.2x late-stage coverage (Negotiation and 
   Proposal stages). The CRO is concerned about future quarter commitments. 
   What does this gap indicate?
   - a) Pipeline is healthy overall
   - b) The team is generating enough early-stage pipeline but may not have enough deals ready to 
        close in the current quarter
   - c) Coverage ratios are not useful
   - d) Late-stage coverage should not be measured separately

4. A manager looks at a deal with a $100K value, 30% stage probability, and $30K weighted amount. 
   The close date is 8 months out. How should this deal be categorized for forecasting?
   - a) Commit — the weighted amount is positive
   - b) Upside — it is too far out and low-probability for commit
   - c) Pipeline — early-stage deal with a distant close date
   - d) Omitted — deals beyond 6 months should be excluded

5. A pipeline review reveals that Rep A has 2.1x coverage but 92% forecast accuracy, while Rep B has 
   5.0x coverage but 55% accuracy. Which rep is the bigger forecast risk?
   - a) Rep A — low coverage is always a risk
   - b) Rep B — low accuracy despite high coverage suggests pipeline quality issues
   - c) Equal risk
   - d) Neither — both are within acceptable ranges

#### 8.2 Hands-On Exercises

#### Exercise 17.1: Coverage Calculation and Diagnosis

A SaaS company has the following pipeline and targets for Q4:

| Segment | Quota Target | Total Pipeline | Late-Stage Pipeline | Expected Win Rate |
|---|---|---|---|---|
| Enterprise | $5M | $25M | $8M | 30% |
| Mid-Market | $3M | $9M | $2M | 35% |
| SMB | $2M | $4M | $0.8M | 40% |

1. Calculate unweighted, weighted (using expected win rate as probability), and late-stage coverage 
   for each segment.
2. Which segment is most at risk? Justify your answer.
3. If the company has 60 days left in the quarter and the average sales cycle is 45 days, what 
   additional data do you need to assess whether the pipeline can convert in time?
4. Recommend pipeline generation targets by segment for the next quarter to ensure all segments 
   start with 3:1 coverage.

#### Exercise 17.2: Pipeline Quality Audit

Given the following pipeline data for a sales team of 10 reps:

| Rep | Pipeline Value | Stale % (>30d) | Duplicate % | Avg Value Change | Forecast Accuracy |
|---|---|---|---|---|---|
| A | $2.1M | 8% | 2% | +3% | 92% |
| B | $1.8M | 12% | 5% | +15% | 78% |
| C | $3.2M | 35% | 18% | +25% | 55% |
| D | $1.5M | 5% | 1% | +2% | 95% |
| E | $2.5M | 22% | 8% | +20% | 62% |

1. Calculate a "clean pipeline value" for each rep using appropriate discount factors.
2. Which rep(s) need coaching on pipeline hygiene?
3. Which rep has the most reliable pipeline?
4. If you had to pick one rep to investigate further based on the combination of high pipeline and 
   low accuracy, who would it be and what would you look for?

#### Exercise 17.3: Pipeline Performance Dashboard Design

Design a single-page pipeline dashboard for the VP of Sales that covers:

1. Pipeline coverage (overall and by territory) — target vs. actual with trend
2. Pipeline creation rate (weekly) — actual vs. target by source
3. Stage conversion rates (trailing 4 weeks) — with expected ranges
4. Stale pipeline % — warning threshold at 15%, critical at 25%
5. Forecast accuracy by rep — top and bottom 3

For each component, specify: data source, update frequency, visualization type, and the decision the 
  VP should make based on the data.

---

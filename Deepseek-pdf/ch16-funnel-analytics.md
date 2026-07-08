# Part V: Revenue Analytics

## Chapter 16: Funnel Analytics

---

**Key Outcomes:**
- Identify bottlenecks across the full customer journey through stage-by-stage volume, velocity, and conversion rate measurement
- Enable cohort-driven root-cause analysis to distinguish process changes from performance changes when conversion shifts occur
- Optimize handoffs between marketing, sales, and CS through explicit stage-transition business logic and duration tracking
- Drive data-driven resource allocation where funnel leakage at specific stages triggers targeted investment

### 1. Concepts

#### What a Funnel Represents

A revenue funnel is a visual and analytical model of how prospects and customers move through stages from first awareness to recurring revenue and advocacy. Each stage represents a narrowing of the population — not every lead becomes an opportunity, not every opportunity becomes a customer, not every customer renews.

The funnel concept is deceptively simple, but its analytical power comes from measuring three things at each stage: volume (how many entities), velocity (how fast they move), and conversion (what fraction advance). A funnel analysis that tracks only volume will miss critical information about process friction.

#### Funnel vs. Flywheel

The traditional funnel is linear: leads enter at the top and customers exit at the bottom. The flywheel model (popularized by HubSpot) argues that customer advocacy creates new leads, making the system circular rather than linear. Both are useful.

For analytics purposes, the funnel remains the better measurement framework because it provides discrete stages with measurable conversion rates. The flywheel is a useful strategic model, but the funnel is the operational tool. A mature RevOps team uses the funnel for measurement while designing processes that create flywheel dynamics.

#### The Eight-Stage Revenue Funnel

The revenue funnel maps to the eight-stage customer journey from Chapter 3:

| Stage | Description | Owner | Chapter Reference |
|---|---|---|---|
| 1. Awareness | First touch: prospect becomes aware of company | Marketing | Ch3 |
| 2. Engagement | Prospect interacts: website visits, content consumption, event attendance | Marketing | Ch3 |
| 3. Interest | Prospect takes active interest: form fill, demo request, trial signup | Marketing | Ch7 |
| 4. Qualification | Lead is scored and routed; BANT or similar criteria assessed | Marketing / Sales | Ch7, Ch8 |
| 5. Evaluation | Prospect evaluates solution through discovery, demo, proposal | Sales | Ch8 |
| 6. Commitment | Negotiation, contracting, closed-won | Sales | Ch8, Ch9 |
| 7. Onboarding | Customer is activated and realizes first value | CS | Ch10 |
| 8. Expansion / Renewal | Customer grows, renews, or churns | CS | Ch10 |

Each stage transition has a conversion rate, a velocity metric, and a set of factors that influence both.

---

### 2. Process Maps

#### Funnel Analytics Pipeline

```mermaid
flowchart LR
    A[Raw Event Data] --> B[ETL: Stage Assignment Logic]
    B --> C[Funnel Data Mart]
    C --> D[Conversion Calculations]
    C --> E[Velocity Calculations]
    C --> F[Cohort Assignments]
    D --> G[Funnel Dashboard]
    E --> G
    F --> G
    G --> H[Funnel Review: Weekly]
    H --> I[Identify Bottlenecks]
    I --> J[Root Cause Analysis]
    J --> K[Process Change]
    K --> A
```

#### Stage Transition Mapping

Each entity moving through the funnel must have a clear stage transition with a timestamp and a reason. The mapping from raw events to stages requires business rules:

```mermaid
flowchart TD
    A[Raw Event Stream] --> B{Event Type}
    B -->|"Page Visit"| C[Assign to Awareness]
    B -->|"Form Submit"| D{Form Type}
    D -->|"Demo Request"| E[Assign to Interest]
    D -->|"Newsletter"| F[Assign to Engagement]
    B -->|"Score > Threshold"| G[Assign to Qualification]
    B -->|"Demo Completed"| H[Assign to Evaluation]
    B -->|"Contract Signed"| I[Assign to Commitment]
    B -->|"Login > 3x"| J[Assign to Onboarding]
    
    C --> K[Stage Assignment Table]
    D --> K
    E --> K
    F --> K
    G --> K
    H --> K
    I --> K
    J --> K
    
    K --> L[Deduplicate: Latest Stage per Entity]
    L --> M[Calculate Stage Duration]
```

The business logic for stage assignment must be explicit and version-controlled. A change to the MQL threshold (Chapter 7) changes which entities qualify for the Interest stage, which changes conversion rates. Without versioning, analysts cannot distinguish a process change from a performance change.

---

### 3. Data Models

#### Funnel Fact Table

The `fact_funnel_stage` table tracks every entity's position in the funnel:

- **Identifiers:** stage_id, entity_id, entity_type (lead / contact / account), account_id, opportunity_id
- **Stage tracking:** current_stage, previous_stage, stage_entered_at, stage_exited_at, stage_duration_days
- **Conversion:** converted_flag (whether entity advanced to the next stage)
- **Cohort attribution:** cohort_month (first-touch), cohort_source
- **Value:** amount (deal value at this stage)
- **Audit:** insert_ts, update_ts

#### Funnel Conversion Summary View

A summary view aggregates conversion behavior across cohorts and dimensions:

The `v_funnel_conversion` summary aggregates key metrics per cohort and stage:

- **entity_count** — distinct entities in each cohort/stage group
- **converted_count** — entities that advanced to the next stage
- **conversion_rate_pct** = converted_count / entity_count × 100
- **avg_days_in_stage** — average duration across all entities in this stage
- **avg_days_converted** — average duration for entities that advanced
- **avg_days_not_converted** — average duration for entities that dropped out

#### Funnel Dimension Model

```mermaid
erDiagram
    FACT_FUNNEL_STAGE {
        int stage_id PK
        string entity_id
        string entity_type
        string current_stage
        timestamp stage_entered_at
        timestamp stage_exited_at
        decimal stage_duration_days
        boolean converted_flag
    }
    DIM_COHORT {
        int cohort_id PK
        date cohort_month
        string cohort_source
        string cohort_segment
    }
    DIM_STAGE {
        string stage_name PK
        int stage_order
        string stage_owner
        string stage_category
    }
    FACT_FUNNEL_STAGE ||--o| DIM_COHORT : "belongs_to"
    FACT_FUNNEL_STAGE ||--o| DIM_STAGE : "maps_to"
```

---

### 4. Metrics

#### Conversion Metrics

**Stage Conversion Rate.** The percentage of entities that advance from stage N to stage N+1. This is the foundational funnel metric. A conversion rate below the expected range signals a bottleneck.

**Overall Conversion Rate (Top-to-Bottom).** The cumulative conversion rate from the first funnel stage to the final stage. For a full-funnel SaaS company, this might be: leads to closed-won, typically 2-5%. This number is dangerously misleading if used without stage-level breakdown — a 3% overall conversion could hide 80% conversion through the top stages and 4% through the middle.

**Drop-Off Rate.** 100% minus stage conversion rate. The share of entities that exit the funnel at each stage. High drop-off at a specific stage signals a problem unique to that stage.

**Leakage Rate.** The percentage of total potential revenue lost at each stage. Calculated as: (entity count dropped × average value at entry) / total potential value. Leakage is more informative than drop-off because it weights by value — losing 100 small deals may be less damaging than losing 5 large ones.

**Stage-to-Stage Acceleration.** The ratio of conversion rates between two comparable periods. A stage-to-stage acceleration of 0.8 means conversion dropped 20% period-over-period, requiring investigation.

#### Velocity Metrics

**Time in Stage.** Average days an entity spends in each stage before advancing or dropping out. Different stages have different expected durations. A prospect spending 60 days in Evaluation but only 5 in Commitment is typical for enterprise SaaS; the reverse pattern would suggest a problem.

**Total Funnel Cycle Time.** The sum of time across all stages from first touch to closed-won (or to renewed). This metric, also introduced in Chapter 15 as Sales Cycle Length, is the aggregate velocity measure.

**Stage Duration by Outcome.** Entities that convert at a given stage should have a different duration distribution than entities that drop. A very short time in stage followed by drop-out suggests the entity was never truly qualified. A very long time in stage followed by conversion may indicate a stalled evaluation.

**Bottleneck Index.** The ratio of average time in stage for the current period versus a baseline period. A bottleneck index of 2.5 for the Evaluation stage means prospects are spending 2.5× longer in Evaluation than the baseline, indicating friction.

#### Volume Metrics

**Stage Volume.** The count of entities at each stage at a point in time. This is the simplest funnel metric and the starting point for all deeper analysis.

**Inflow Rate.** The number of new entities entering the first funnel stage per week or month. This is the primary top-of-funnel metric, directly tied to marketing spend and campaign performance (Chapter 4).

**Throughput.** The number of entities exiting each stage per time period (entering the next stage or dropping out). Throughput is a flow metric — it measures the funnel's processing capacity.

**Filling Rate.** The ratio of entities entering stage N+1 from stage N versus from alternative paths (e.g., direct inbound, partner referrals, reactivations). A filling rate below 25% from the prior stage suggests that entities are skipping stages or entering mid-funnel, which complicates funnel measurement.

#### Cohort-Based Funnel Metrics

Cohort analysis (Chapter 3) is essential for funnel analytics because it normalizes for time. A monthly cohort of leads generated in January can be followed through the entire funnel and compared against a February cohort.

**Cohort Conversion Curve.** The cumulative conversion rate of a cohort over time, plotted as a curve. The curve should asymptote at the final conversion rate. Cohorts with steeper curves at the beginning have faster velocity.

**Cohort-to-Cohort Comparison.** Side-by-side comparison of conversion curves for sequential cohorts. A declining curve indicates deteriorating funnel performance that may not be visible in point-in-time metrics.

**Cohort Age Analysis.** For each cohort, the distribution of time-to-conversion. This reveals whether later-stage conversion is still possible for older cohorts or whether they should be treated as fully processed.

---

### 5. Case Studies

#### Case Study: Bottleneck at the Demo Stage at Velocity SaaS

**Scenario.** Velocity SaaS (introduced in Chapter 14's integration migration case study) noticed that pipeline volume was growing 40% year over year, but closed-won revenue was flat. The sales team was working harder but not closing more.

**Analysis.** RevOps built a cohort-based funnel analysis segmented by lead source. The data revealed a clear bottleneck at the Demo stage: prospects were entering the funnel at high volume from a new digital campaign (Chapter 7 lead sources), but only 12% advanced from Demo to Proposal, compared to 38% for the prior year. Digging deeper, the RevOps team found that the digital campaign was attracting small businesses with low budget authority — prospects who were not qualified for Velocity's enterprise product.

**Solution.** The funnel analysis triggered two changes (connecting to Chapter 7 and 5):
1. The lead scoring model was updated to reduce scores for small-business signals and increase scores for enterprise signals.
2. A new lead source category was added to separate "digital self-serve" from "enterprise inbound" with different routing paths.

**Result.** Top-of-funnel volume dropped 25%, but demo-to-proposal conversion rose to 42% and closed-won revenue increased 18%. The funnel was narrower but healthier.

**Connection to Chapters 4 and 7.** The handoff SLAs from Chapter 4 were also adjusted — the SDR team received a new SLA to disqualify small-business leads within 4 hours instead of routing them to demos. The lead scoring model changes from Chapter 7 directly addressed the root cause.

#### Case Study: Funnel Disconnect at MultiTouch Corp

**Scenario.** MultiTouch Corp, a B2B company with complex enterprise sales cycles, had separate funnels for marketing (leads), sales (opportunities), and CS (onboarding). Each team reported healthy metrics, but executive reviews showed declining net new ARR.

**Analysis.** RevOps built a joined funnel that tracked entities across all three systems. The analysis revealed a massive leak at the handoff from Closed-Won to Onboarding. The sales team was closing deals and logging them as won, but the onboarding team was not receiving handoff notifications for 40% of new customers. Those customers waited an average of 18 days before onboarding began, and the ones with delayed onboarding had a 2.3× higher churn rate in the first 90 days.

**Solution.** RevOps implemented an automated handoff trigger (Chapter 4 handoff protocols): when an opportunity stage changed to Closed-Won, a webhook created an onboarding record in the CS system and sent a Slack notification to the onboarding team. A daily reconciliation report flagged any Closed-Won opportunities without a corresponding onboarding record within 24 hours.

**Result.** The handoff delay dropped from 18 days to less than 1 day. The 90-day churn rate for new customers dropped from 14% to 6%.

**Funnel Lesson.** The funnel is only as strong as its handoffs. Each stage transition must have a defined trigger, a responsible party, and a monitoring metric.

---

### 6. Executive View

#### Funnel Health Summary

An executive needs a single-page funnel health summary with three sections:

**Top-Line Funnel.** A stacked bar showing volume at each stage this month versus last month versus last year, with conversion rates annotated. The executive should immediately see whether the funnel is growing, shrinking, or changing shape.

**Bottleneck Warning.** A traffic-light indicator for each stage showing whether the bottleneck index is green (≤1.2), yellow (1.2-2.0), or red (>2.0). Any red stage should have a one-line explanation and a link to the detailed analysis.

**Cohort Trend.** A sparkline for the trailing 12 cohorts showing the cumulative conversion rate at 30, 60, and 90 days. A downward-trending sparkline is the earliest warning that funnel performance is deteriorating.

#### Funnel as a Strategic Lever

The funnel reveals where to invest. If top-of-funnel volume is strong but middle-stage conversion is weak, the solution is not more marketing spend — it is better qualification, better demos, or better product positioning. If top-of-funnel is weak, no amount of sales optimization will fill the pipeline.

Executives often default to "generate more leads" as the answer to revenue shortfalls. Funnel analytics provides the data to choose the right intervention: fix the bottleneck, accelerate the velocity, or increase the volume. The right answer depends on where the funnel is constrained.

---

### 7. RevOps View

#### Funnel Infrastructure Requirements

Funnel analytics is data-intensive. It requires:
- **Timestamped stage transitions** for every entity. Without exit timestamps, velocity calculations are impossible.
- **Unique entity identifiers** that persist across systems. A lead becomes a contact becomes an account — all must be traceable through a single ID. Chapter 11's CRM fundamentals and Chapter 13's data management processes directly enable this.
- **Attribution mapping** to connect each entity to its original source. Without source attribution, funnel analysis by channel is impossible.
- **Historical snapshots** of stage definitions. When the company redefines MQL, the funnel analytics system must apply the correct definition to each cohort.

#### Common Funnel Analytics Pitfalls

**Inconsistent Stage Definitions.** Each department defines stages differently. Marketing's "qualified lead" is not sales's "qualified lead." Without cross-functional stage definitions (Chapter 7 lead scoring, Chapter 8 opportunity stages), funnel analytics produces misleading results.

**Lookback Window Bias.** Shorter lookback windows show higher conversion rates because slower-converting entities are excluded. Always specify the lookback window when reporting funnel conversion rates. A "90-day conversion rate" is different from a "180-day conversion rate."

**Entity Merging Without History.** When two leads merge (Chapter 13 dedup), the merged entity's stage history should preserve both paths. A common mistake is keeping only one path, which erases conversion data.

**Ignoring Time-Based Seasonality.** Funnel metrics vary by month, quarter, and year-end. December may have lower top-of-funnel volume (holidays) but higher conversion rates (year-end budget flush). Compare periods not just month-over-month but month-over-same-month-last-year.

**Survivorship Bias in Velocity.** When calculating average time-in-stage, entities still in the stage are excluded, making the average appear shorter than reality. Use median time-in-stage instead of mean, and always note the censoring (entities still in the stage who have not yet converted or dropped).

#### Automated Funnel Monitoring

A mature RevOps team builds automated funnel monitoring. Key alerts:
- Stage conversion rate drops more than 20% week-over-week
- Stage volume drops below a threshold (indicates data pipeline failure, not a real funnel change)
- Handoff delay exceeds SLA (Chapter 4)
- Cohort conversion curve flattens below the expected asymptote after the typical conversion window
- Anomalous surge in a single stage (indicates misclassification or bot traffic)

These alerts should route to the responsible team's communication channel with a link to the relevant dashboard and a suggested initial investigation step.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A funnel has 10,000 visitors entering at the top, 3,000 becoming MQLs, 1,200 becoming SQLs, and 
   300 closing as won. What is the overall conversion rate from visitor to closed-won?
   - a) 1.5%
   - b) 3.0%
   - c) 10.0%
   - d) 30.0%

2. A company's Qualification stage has a 40% conversion rate and 25 days average duration. 
   The benchmark is 55% and 10 days. Which metric is the stronger indicator of a bottleneck?
   - a) Conversion rate alone — it is further from benchmark
   - b) Stage duration — 25 days vs. 10 days benchmark suggests deals are stuck
   - c) Both — low conversion and long duration together confirm a bottleneck
   - d) Neither — only overall funnel conversion matters

3. A cohort of leads from January converts at 4.5% to won by March, while a February cohort converts 
   at 5.2% by April. What conclusion can be drawn?
   - a) The February cohort is higher quality
   - b) A definitive comparison requires equal observation windows for both cohorts
   - c) January is a slower month
   - d) Conversion rates should not be compared across cohorts

4. A company introduces a new lead qualification step and sees the MQL-to-SQL conversion rate drop 
   from 35% to 22%. The SDR team claims the new step is hurting conversion. What should RevOps do?
   - a) Remove the new step immediately
   - b) Check whether the new step is filtering out genuinely unqualified leads (improving 
        downstream conversion) or blocking good leads
   - c) Blame the SDR team for poor execution
   - d) Increase the MQL threshold to compensate

5. A funnel analysis shows that 60% of drop-off happens between Evaluation and Commitment, and the 
   average time in Evaluation is 45 days vs. 20 days benchmark. What is the likely root cause?
   - a) Pricing is too high
   - b) The product is too complex
   - c) The evaluation process lacks clear exit criteria or a forcing mechanism
   - d) Marketing is generating the wrong type of leads

#### 8.2 Hands-On Exercises

#### Exercise 16.1: Funnel Bottleneck Identification

You have the following monthly funnel data for a B2B SaaS company:

| Stage | Inflow | Conversion Rate | Avg Days in Stage | Expected Conversion |
|---|---|---|---|---|
| Awareness → Engagement | 10,000 | 65% | 2 | 70% |
| Engagement → Interest | 6,500 | 40% | 5 | 45% |
| Interest → Qualification | 2,600 | 55% | 3 | 60% |
| Qualification → Evaluation | 1,430 | 35% | 12 | 50% |
| Evaluation → Commitment | 500 | 40% | 45 | 45% |
| Commitment → Closed-Won | 200 | 75% | 14 | 80% |

1. Identify the bottleneck stage(s). Justify your answer with both conversion rate and time data.
2. Calculate the overall conversion rate from Awareness to Closed-Won.
3. If the company wants to increase closed-won volume by 30%, which stage improvement would have the 
   greatest impact? Show the math.
4. What additional data would you want about the bottleneck stage to diagnose root cause?

#### Exercise 16.2: Cohort Funnel Analysis

Using the following cohort data:

| Cohort Month | Leads Generated | Leads to MQL (30d) | MQL to SQL (60d) | SQL to Won (90d) |
|---|---|---|---|---|
| Jan | 1,000 | 450 | 180 | 45 |
| Feb | 1,100 | 480 | 200 | 48 |
| Mar | 1,200 | 500 | 210 | 42 |
| Apr | 1,300 | 520 | 200 | 35 |
| May | 1,400 | 540 | 190 | 30 |

1. Calculate the cumulative conversion rate for each cohort.
2. What trend do you see in the SQL-to-Won conversion rate? What might explain it?
3. What leading indicator would have alerted you to this problem two months earlier?

#### Exercise 16.3: Funnel Design for a Multi-Product Company

A company sells two products: a low-cost self-serve product ($100/month, no sales involvement) and 
  an enterprise product ($50K ACV, full sales cycle). They share the same marketing funnel but split 
  at the point of interest.

Design a funnel model that:
1. Tracks both products through shared and separate stages.
2. Allows comparison of conversion rates between product segments.
3. Accounts for prospects who start in self-serve and upgrade to enterprise.
4. Prevents double-counting of entities that interact with both products.

---

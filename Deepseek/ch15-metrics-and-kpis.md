# Part V: Revenue Analytics

## Chapter 15: Metrics and KPIs

---

**Key Outcomes:**
- Provide executive-level visibility into revenue health through a cascading metric hierarchy connecting daily operational drivers to board-room outcomes like ARR and NRR
- Enable early-warning intervention via leading-indicator chains that surface metric movement before it materializes as revenue impact
- Enforce cross-functional accountability through owned, attributable KPIs per function with clear ownership boundaries
- Preserve metric integrity through a centralized definition registry that prevents drift and apples-to-oranges trend comparisons

### 1. Concepts

#### The Metric Hierarchy

Revenue metrics do not exist in isolation. They form a hierarchy from executive-level aggregate indicators down to team-level operational drivers. A CEO sets an ARR target; that target decomposes into pipeline coverage ratios for sales, CAC targets for marketing, and NRR targets for customer success. Each level translates the level above into actionable measures.

The metric hierarchy has three tiers:

**Tier 1 — Executive Metrics.** These are the board-room metrics: ARR, net new ARR, total revenue, gross margin, CAC payback period, and the magic number. They measure the health of the entire revenue engine. They lag — by the time an executive sees a Tier 1 metric, the operational decisions that drove it are weeks or months old.

**Tier 2 — Functional Metrics.** These are departmental KPIs: MQL-to-SQL conversion rate for marketing, win rate and pipeline coverage for sales, GRR and NRR for CS. They measure how well each function converts its primary input into its primary output. They are closer to real-time than Tier 1 but still aggregate.

**Tier 3 — Operational Metrics.** These are the daily or weekly measures that frontline teams act on: leads created per day, calls per rep, cases closed, renewal opportunities created. They lead — a change in a Tier 3 metric today will manifest as a change in a Tier 2 metric next week and potentially a Tier 1 metric next quarter.

A well-designed metrics system surfaces the Tier 3 metric that predicts a Tier 1 outcome. When a RevOps team identifies that "days to first call" (Tier 3) strongly correlates with "pipeline created" (Tier 2) and ultimately "net new ARR" (Tier 1), they have built a leading-indicator chain that enables real-time intervention.

#### Metric Selection Criteria

Not every measurable thing should be a metric. A common mistake in RevOps is metric sprawl — dashboards with 50+ KPIs that nobody reads. The selection criteria for a good revenue metric are:

- **Actionable.** A change in the metric should point to a specific action. "Logo churn is 5%" does not tell a CS manager what to do. "Days since last login for 20 accounts exceeds 30" does.
- **Attributable.** The metric should be clearly owned by a specific team or role. Shared metrics without clear ownership are nobody's priority.
- **Timely.** The measurement cadence should match the decision cadence. Quarterly metrics are useless for weekly pipeline reviews.
- **Leading (or known to be lagging).** Every metric should be classified as leading or lagging, and the relationship between them should be documented. If pipeline coverage is a leading indicator for future booked revenue, that relationship should be quantified.
- **Benchmarked.** A number without context is noise. Every metric should have a target, a historical trend, and (where available) an industry benchmark.

#### Business Model Context for Metrics

The same metric can mean different things in different business models, as introduced in Chapter 2. A high win rate in enterprise B2B SaaS (30%) would be concerning in transactional B2B (60% is typical). A high NRR of 120% is expected in a land-and-expand SaaS model but would be extraordinary in e-commerce. Every metric discussion must begin with: what is normal for this business model?

**SaaS metrics** center on recurring revenue: ARR, NRR, GRR, churn, LTV:CAC, payback period. The unit economics of a subscription business make retention metrics as important as acquisition metrics.

**Transactional B2B metrics** center on volume and velocity: deals per rep per month, average deal size, sales cycle length, win rate. Speed through the funnel matters more than individual deal value.

**E-commerce metrics** center on customer value per transaction: AOV, conversion rate, cart abandonment rate, repeat purchase rate. The large volume makes statistical methods more relevant.

**Marketplace metrics** center on liquidity: take rate, gross merchandise value (GMV), buyer-to-seller ratio, time to first transaction. The two-sided nature creates unique measurement challenges.

---

### 2. Process Maps

#### The Annual Metric Definition Process

```mermaid
flowchart TD
    A[Start: Strategic Planning Cycle] --> B[Executive Team: Set Top-Down Targets]
    B --> C{Targets cascade to functions}
    C --> D[Marketing: CAC, Pipeline Contribution Targets]
    C --> E[Sales: Quota, Win Rate, Coverage Targets]
    C --> F[CS: Retention, NRR, Health Score Targets]
    D --> G[RevOps: Validate Metric Tree]
    E --> G
    F --> G
    G --> H{Are metrics aligned?}
    H -->|No| I[Identify Disconnects & Negotiate]
    I --> B
    H -->|Yes| J[Define Operational Tier 3 Metrics per Team]
    J --> K[Set Cadences: Daily, Weekly, Monthly, Quarterly]
    K --> L[Implement Dashboards & Alerts]
    L --> M[Monitor and Review]
    M --> N{Quarterly Business Review}
    N --> O[Assess Metric Relevance & Adjust Targets]
    O --> P{Annual cycle ends?}
    P -->|No| M
    P -->|Yes| B
```

#### Metric Tree Construction

A metric tree connects a Tier 1 metric to its Tier 2 and Tier 3 drivers. For net new ARR, the tree would be:

```mermaid
flowchart LR
    A["Net New ARR"] --> B["New Business ARR"]
    A --> C["Expansion ARR"]
    A --> D["Contraction / Churn"]
    B --> E["Closed Won Deals × ACV"]
    E --> F["Deals Created × Win Rate"]
    F --> G["Qualified Leads × Conversion %"]
    G --> H["Total Leads × MQL Rate"]
    C --> I["Existing Customers × Upsell Rate"]
    D --> J["At-Risk Accounts × Churn Probability"]
    style A fill:#4a90d9,color:#fff
    style B fill:#6db3f2,color:#fff
    style C fill:#6db3f2,color:#fff
    style D fill:#6db3f2,color:#fff
```

Each node in the tree becomes a monitored metric with an owner. When net new ARR misses target, the tree shows exactly which branch contributed the variance.

---

### 3. Data Models

#### Metric Definition Registry

Every metric should be defined in a centralized registry. This is the single source of truth for what each metric means, how it is calculated, and who owns it.

| Field | Description | Example |
|---|---|---|
| Metric ID | Unique identifier | REV-M-0015 |
| Metric Name | Display name | Net Revenue Retention |
| Tier | 1 / 2 / 3 | 1 |
| Owner | Responsible team | Customer Success |
| Formula | Calculation logic | (Starting ARR + Expansion - Churn - Contraction) / Starting ARR |
| Data Source | System of record | Zuora + CRM (Subscription objects) |
| Cadence | Measurement frequency | Monthly |
| Target | Current period target | 115% |
| Threshold | Alert trigger | < 105% |
| Leading Indicator | What this predicts | Future ARR growth |
| Lagging Indicator | What predicts this | Quarterly renewal rate, expansion rate |
| Dimension(s) | Breakdown axes | Customer segment, geography, product line |
| SQL / Logic | Queryable definition | See metric view: v_metric_nrr |
| Version | Last updated | 2026-01-15 v2.1 |

#### Metric Dimension Model

Metrics gain meaning through dimensions. A single NRR number for the company is less useful than NRR broken down by segment, region, and product.

```mermaid
erDiagram
    METRIC {
        string metric_id PK
        string metric_name
        string formula
        float target
        string owner
        string data_source
    }
    METRIC_INSTANCE {
        int instance_id PK
        string metric_id FK
        date measurement_date
        float actual_value
        float forecast_value
        string period_type
    }
    DIMENSION {
        int dimension_id PK
        string dimension_name
        string dimension_value
    }
    METRIC_INSTANCE ||--o{ DIMENSION : "broken_down_by"
```

The dimension model allows any metric to be sliced by customer segment, product line, region, sales team, customer age cohort, or any other attribute captured in the data warehouse.

#### Metric Versioning

Metric definitions change. A company may redefine "MQL" three times in two years. Without versioning, trend analysis breaks. The metric registry should support effective-dated definitions so that a metric value displayed for Q4 2025 uses the definition that was active in Q4 2025, not today's definition.

---

### 4. Metrics

#### Marketing Metrics

**Cost per Lead (CPL).** Total marketing spend divided by total leads generated. Simple but dangerous — not all leads are equal. A better version segments CPL by lead source and lead quality tier.

**Cost per Acquisition (CAC).** Total sales and marketing cost divided by new customers acquired. This is the foundational efficiency metric. Chapter 6's budget planning discussion directly feeds CAC — if headcount spend is misallocated, CAC will reflect it.

**Marketing Qualified Lead (MQL)-to-SQL Conversion Rate.** The percentage of marketing qualified leads that sales accepts as sales qualified leads. This is the primary handoff metric between marketing and sales (see Chapter 4 handoff protocols). A low rate suggests misaligned lead scoring or targeting.

**Pipeline Contribution.** The percentage of total pipeline value that originated from marketing-sourced leads. This measures marketing's impact on revenue beyond simple lead volume.

**Marketing % of Customer Acquisitions.** The share of new customers whose first touch was a marketing interaction. Attributes revenue to marketing's top-of-funnel role.

**Lead Response Time.** Average time from lead submission to first sales contact. Chapter 7's lead routing processes directly determine this metric. Best-in-class is under 5 minutes; every additional minute reduces conversion probability.

**Cost per SQL.** Marketing spend divided by number of SQLs. More expensive than CPL but more actionable — it measures the cost of producing a prospect that sales is willing to work.

#### Sales Metrics

**Win Rate.** Deals closed won divided by total closed deals (won + lost). Two variations matter: opportunity win rate (per opportunity) and dollar-weighted win rate (total won value / total closed value). The latter is more informative because losing large deals hurts more than losing small ones.

**Average Contract Value (ACV).** Average annualized value of closed-won deals. ACV drives territory design (Chapter 5), headcount planning (Chapter 6), and commission structure.

**Pipeline Coverage Ratio.** Total pipeline value divided by quota target. A 3x coverage ratio means the pipeline is worth three times the target. The appropriate ratio depends on win rate — a team with a 30% win rate needs higher coverage than a team with a 60% win rate. Chapter 17 covers pipeline coverage in depth.

**Sales Cycle Length.** Average days from opportunity creation to close. Longer cycles reduce forecast accuracy and increase the risk of deal slippage. Cycle length should be measured by deal size band, not as a single average.

**Average Deal Size.** Total closed-won revenue divided by number of closed-won deals. This is a fundamental territory balance metric from Chapter 5 — territories with substantially different average deal sizes may be unequally structured.

**Quota Attainment.** Percentage of reps achieving quota in a given period. Chapter 6's quota planning directly determines this. Typical attainment distributions follow a power law: 60% of reps at or above 100%, 20% between 80-100%, 20% below 80%.

**Activities per Rep.** Calls, emails, meetings logged per rep per day. This is the quintessential Tier 3 metric — it leads pipeline creation but is meaningless without quality weighting.

**Sales Velocity.** (Number of opportunities × win rate × ACV) / sales cycle length. This compound metric measures how quickly the sales engine converts pipeline into revenue. It is useful for comparing teams, forecasting changes, and modeling the impact of process improvements.

#### Customer Success Metrics

**Net Revenue Retention (NRR).** (Starting ARR + Expansion - Churn - Contraction) / Starting ARR. NRR above 100% means existing customers are growing faster than churn and contraction are shrinking them. This is the single most important CS metric for SaaS businesses. Chapter 10's renewal and expansion processes directly drive NRR.

**Gross Revenue Retention (GRR).** (Starting ARR - Churn - Contraction) / Starting ARR. GRR excludes expansion to measure the pure retention rate. A company with 90% GRR and 120% NRR is losing some customers but growing the rest significantly.

**Logo Churn Rate.** Number of churned customers divided by total customers. Unlike revenue churn, logo churn measures the customer base count. High logo churn with low revenue churn means the company is losing small customers (which may be acceptable depending on model).

**Customer Health Score.** A composite score (typically 0-100) based on product usage, support tickets, NPS, payment history, and engagement. Chapter 10's health scoring methodology produces this metric. A declining health score is the earliest warning of at-risk accounts.

**Time to First Value (TTFV).** Days from signup to the customer's first realized value milestone (e.g., first report run, first workflow completed, first integration live). This is the primary onboarding success metric from Chapter 10.

**Expansion Revenue Rate.** Total expansion revenue (upsells + cross-sells) divided by starting ARR. Measures the success of the expansion engine.

**Days to Onboard.** Average days from contract signature to completed onboarding. Directly impacts TTFV and early-stage churn.

**Case Resolution Time.** Average time to close a support case. Faster resolution correlates with higher satisfaction and lower churn.

#### Executive / Combined Metrics

**Annual Recurring Revenue (ARR).** The annualized value of recurring subscriptions. This is the north star metric for SaaS businesses. Chapter 2's SaaS model discussion explains why ARR became the standard.

**Net New ARR.** New business ARR + Expansion ARR - Churned ARR - Contraction ARR. This metric captures the net change in recurring revenue in a period.

**Magic Number.** (Current quarter net new ARR × 4) / Previous quarter sales and marketing spend. A magic number above 1.0 means the company generates more than $1 of new ARR for every $1 spent on sales and marketing. Below 0.5 suggests poor unit economics.

**CAC Payback Period.** CAC / (ACV × Gross Margin %). The number of months required to recover the cost of acquiring a customer. For SaaS, a payback period under 12 months is considered healthy; above 24 months is concerning.

**LTV:CAC Ratio.** (Average customer lifetime × gross margin per customer per year) / CAC. A ratio above 3:1 is generally healthy. Below 1:1 means the company loses money on every customer.

**Burn Multiple.** Net cash burned / net new ARR. Measures capital efficiency. A burn multiple of 1.0 means the company spends $1 to generate $1 of new ARR. Lower is better.

**Rule of 40.** Revenue growth rate % + EBITDA margin %. A combined metric used by investors to assess balance between growth and profitability. Above 40 is considered strong.

#### Metric Selection by Business Model

The curriculum's seven business models (Chapter 2) require different metric emphases:

| Business Model | Primary Metrics | Secondary Metrics |
|---|---|---|
| B2B SaaS | ARR, NRR, GRR, CAC Payback, Magic Number | Win rate, ACV, churn by cohort |
| Transactional B2B | Win rate, deal velocity, pipeline coverage | CAC, average deal size, sales cycle |
| B2C / E-commerce | AOV, conversion rate, cart abandonment | Repeat purchase rate, CLV |
| Marketplace | GMV, take rate, liquidity ratios | Buyer/seller acquisition cost |
| Services | Utilization rate, billable hours, ASP | Client retention, project margin |
| Enterprise B2B | ACV, sales cycle, win rate by segment | Multi-threaded metrics, champion presence |
| Hybrid | Weighted by revenue mix; segment reporting | Channel contribution, partner-influenced |

#### Leading Indicator Selection Framework

A leading indicator must satisfy three criteria: it changes before the outcome, it has a causal (not merely correlational) link, and it is measurable at the right frequency. For common RevOps outcomes:

| Outcome | Best Leading Indicator | Why It Works |
|---------|----------------------|-------------|
| Customer churn | Product logins per week (30-day trailing avg) | Declining engagement precedes churn by 4-8 weeks; more direct than NPS or support ticket volume |
| Pipeline shortfall | SDR activity (calls + emails per day) | Activity today generates pipeline in 2-4 weeks; a sustained dip predicts future coverage gaps |
| Forecast miss | Stage-to-stage velocity (late stage) | Deals slowing in negotiation or proposal are statistically likely to slip the quarter |
| Revenue growth | New business pipeline creation rate | Pipeline created this month closes in 2-4 months; current creation predicts future revenue |
| Customer expansion | Feature adoption rate (post-onboarding) | Accounts adopting 3+ features in the first 90 days expand at 4x the rate of single-feature accounts |

**How to use.** For each outcome, identify the leading indicator with the strongest empirical link in your data. Set a threshold that triggers a review 2-4 weeks before the outcome would materialize. The earlier the warning, the more intervention options available.

---

### 5. Case Studies

#### Case Study: Metrics Without Context at OmniGrowth

**Scenario.** OmniGrowth, a B2B SaaS company with $20M ARR, had a dashboard with 47 metrics. The executive team reviewed it monthly and discussed trends, but no action was ever taken. The RevOps director noticed that nobody could answer "what do we do if this number goes red?"

**Analysis.** The problem was metric selection without decision framing. Every metric measured something, but none was paired with a decision threshold or a prescribed action. When the marketing team saw CPL rise 15%, nobody knew whether that was acceptable (because SQL quality had improved) or alarming (because spend was wasted).

**Solution.** RevOps implemented three changes:
1. Every metric was classified as leading, lagging, or contextual. Leading metrics had alert thresholds with automated notifications.
2. A metric tree was built connecting each Tier 1 metric to its Tier 2 and Tier 3 drivers.
3. A decision framework was added: for each metric, the dashboard showed the current value against target, the trend (4 weeks), and a "what to do if red" link to a runbook.

**Result.** Within two quarters, the number of monitored metrics dropped from 47 to 18. The executive team moved from reviewing metrics to acting on them. Net new ARR improved 22% as leading-indicator alerts triggered earlier interventions.

**Connection to Chapter 6.** OmniGrowth's quota-setting process (Chapter 6) had previously been blamed for low attainment. The metric tree revealed that the real issue was low pipeline coverage — territories were under-sourced — not aggressive quotas.

#### Case Study: Metric Manipulation at DataFirst

**Scenario.** DataFirst, a $50M data analytics company, saw marketing consistently hitting its MQL targets and sales consistently missing its pipeline targets. Tension between the two departments was high.

**Analysis.** RevOps discovered that marketing had defined MQL as any lead that completed a form — including PDF downloads, blog subscriptions, and webinar registrations without demographic qualification. The MQL volume was high, but the quality was low. Sales was receiving thousands of unqualified leads and ignoring them.

**Solution.** RevOps implemented a joint MQL definition (Chapter 7 lead scoring) with explicit criteria: BANT (Budget, Authority, Need, Timeline) must be partially confirmed, and a minimum behavioral score threshold must be met. A new shared metric, "Accepted Lead Rate" (SQLs / MQLs), was introduced as the handoff metric between marketing and sales (Chapter 4 handoff protocols).

**Result.** MQL volume dropped 60% in the first month. Accepted Lead Rate rose from 15% to 72%. Pipeline contribution from marketing-sourced leads actually increased because sales was working the leads instead of ignoring them.

**Metrics Lesson.** The definition of a metric is as important as the metric itself. When teams define their own metrics without cross-functional agreement, optimization against the metric can destroy value for the broader system.

---

### 6. Executive View

#### The Board-Ready Metrics Package

A board presentation should contain no more than 10 revenue metrics, and the CEO should be able to explain each one in 30 seconds. The standard board metrics package covers:

1. **ARR / Total Revenue** — The absolute measure of business scale
2. **Net New ARR Growth Rate** — Year-over-year growth, plotted as a trend
3. **Net Revenue Retention** — The expansion vs. churn story
4. **Gross Margin** — Unit economics health
5. **CAC Payback Period** — Capital efficiency
6. **Magic Number** — Sales and marketing efficiency
7. **Rule of 40** — Growth-profitability balance
8. **Pipeline Coverage Ratio** — Future revenue visibility
9. **Quota Attainment Distribution** — Sales organization health
10. **Logo Churn** — Customer base stability

Each metric should be shown with: current value vs. target vs. prior period vs. prior year, a 12-month trend, and a brief commentary on what drove the change and what action is being taken.

#### Metric Governance

At the executive level, the most important governance principle is **definition stability**. Frequently redefining metrics destroys trust in the data. Executives should approve metric changes, and any change should be communicated with a "before and after" comparison showing what the metric would have been under the old definition for the prior four quarters.

A Metric Council — typically the CEO, CFO, CRO, and RevOps leader — should meet quarterly to review the metric set. The agenda:
- Are we tracking the right things?
- Have any metrics become irrelevant?
- Are targets still appropriate?
- Are leading indicators still predicting outcomes accurately?

---

### 7. RevOps View

#### The Metrics Operations Function

Metrics do not maintain themselves. Someone must ensure that definitions are current, data pipelines are running, dashboards are accurate, and stakeholders understand what they are seeing. This is a core RevOps responsibility.

The RevOps team's metrics ops function includes:

**Definition Management.** Maintaining the metric registry, versioning definitions, communicating changes, and providing a single source of truth. This is analogous to the data governance function in Chapter 13, applied specifically to business metrics.

**Data Quality.** Ensuring the source data feeding each metric is accurate and complete. Chapter 13's data quality dimensions apply here — a metric is only as trustworthy as the data that feeds it.

**Dashboard Development.** Building and maintaining dashboards for each stakeholder group. The exec dashboard is different from the marketing dashboard, which is different from the CS dashboard. Each should show the metric tree for that function's Tier 2 metric.

**Training and Enablement.** Teaching stakeholders what each metric means, how it is calculated, and what actions they should take when it moves. A common failure mode is building excellent dashboards that nobody uses because nobody understands them.

**Alert Configuration.** Setting thresholds and building notification workflows so that metric anomalies are surfaced proactively. A drop in pipeline coverage should trigger a notification to the sales leader before that leader would have noticed it in a weekly review.

#### The Single Source of Truth (SSOT)

Every metric should have a single authoritative calculation. If the pipeline coverage ratio shown in the exec dashboard differs from what the sales VP sees in their CRM report, trust is broken. RevOps must enforce that all metric calculations pull from a centralized data model (the metric registry views in the data warehouse) rather than allowing each department to calculate metrics independently.

This often requires decommissioning departmental metric reports — a politically difficult but technically necessary step. The SSOT principle from Chapter 13 applies directly to metrics: one definition, one calculation, one source, accessed by all.

#### Common Metric Pitfalls

**Vanity Metrics.** Metrics that make the team feel good but do not drive decisions. Total website traffic is a vanity metric; traffic to the pricing page is actionable.

**Proxy Metrics.** Using an easy-to-measure proxy when the real metric is hard. Measuring call volume instead of call quality. Always question whether the proxy actually correlates with the desired outcome.

**Ratio Manipulation.** Ratios can be improved by changing either the numerator or the denominator. A team reducing marketing spend to improve CAC ratio without considering the pipeline impact is optimizing the wrong thing.

**Survivorship Bias.** Measuring only current customers when calculating retention. Churned customers must be included in the denominator for accurate rates.

**Averaging.** Averages hide distributions. Average deal size may be $50K while 70% of deals are $10K and 10% are $250K. Always look at distributions before averages.

**Metric Sprawl.** Adding metrics without removing metrics. The dashboard grows until nobody uses it. Every new metric should require retiring an old one.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A company's Tier 1 metric (ARR Growth) drops from 30% to 22%. 
   The RevOps team traces it to a decline in New Business ARR while Expansion and Churn remain 
   stable. This analysis uses which property of the metric hierarchy?
   - a) Tier 1 metrics are independent of Tier 2
   - b) Tier 3 metrics are lagging indicators
   - c) Tier 1 metrics decompose into Tier 2 drivers, enabling root cause analysis
   - d) All Tier 3 metrics roll up equally

2. A metric is defined as "Net New ARR = New + Expansion - Churn - Contraction." The definition is 
   stored in a version-controlled registry with owner, data source, and computation logic. 
   Two analysts independently calculate it and get the same result. 
   Which metric characteristic does this confirm?
   - a) Actionability
   - b) Timeliness
   - c) Attribution
   - d) Verifiability (reproducibility)

3. A SaaS company with $50M ARR has 95% NRR, $15M in sales and marketing spend, and generated $20M 
   in net new ARR. What is the Magic Number?
   - a) 0.75
   - b) 1.00
   - c) 1.33
   - d) 3.00

4. A company reports a 60-day sales cycle length as an average. 
   The RevOps team segments by deal size and finds that enterprise deals average 120 days while 
   mid-market deals average 45 days. What does this illustrate about aggregated metrics?
   - a) The average is wrong
   - b) Averages can mask meaningful variation across segments — dimension analysis is necessary
   - c) Enterprise deals should be excluded
   - d) The metric should be calculated weekly instead

5. A company wants a leading indicator for future churn. Which operational metric is likely the 
   strongest predictor?
   - a) Average deal size
   - b) Number of employees
   - c) Product logins per week over trailing 30 days
   - d) Website traffic

#### 8.2 Hands-On Exercises

#### Exercise 15.1: Build a Metric Tree

Take a Tier 1 metric for a specific business model. If you are in SaaS, use Net New ARR. 
  If you are in services, use Gross Profit. If you are in e-commerce, use Revenue per Visitor.

1. Decompose the Tier 1 metric into three Tier 2 drivers.
2. For each Tier 2 driver, identify two Tier 3 operational metrics.
3. For each Tier 3 metric, specify: owner, data source, cadence, and target.
4. Identify which Tier 3 metric is the strongest leading indicator of the Tier 1 metric.
5. Document what action should be taken if that Tier 3 metric drops 20% below target.

#### Exercise 15.2: Metric Definition Audit

Select three metrics your organization currently tracks. For each, answer:

1. Is the definition documented and version-controlled?
2. Can two people independently calculate the same value and get the same result?
3. Is the data source clearly specified?
4. Is the metric actionable (does it point to a specific decision)?
5. Is the lag-lead relationship documented?
6. Does the metric have a target, a threshold, and an owner?

Rate each metric on a scale of 1-5. Identify the single metric that needs the most work and write a 
  proper definition for it using the registry template in Section 3.

#### Exercise 15.3: Metric Selection

You have been asked to design a metrics dashboard for a Series B B2B SaaS company with $10M ARR, 85% 
  gross margin, and 12-month average contract length. The CEO wants five metrics and no more.

1. Select the five metrics. Justify each selection.
2. For each metric, specify: (a) target range, (b) review cadence, (c) owner.
3. Draw the metric tree showing how the five metrics relate.
4. Add one leading indicator that is not among the five but should be monitored weekly.

---

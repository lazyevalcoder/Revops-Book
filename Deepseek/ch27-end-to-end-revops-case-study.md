# Part VIII: Capstone

## Chapter 27: End-to-End RevOps Case Study

---

**Key Outcomes:**
- Produce predictable, efficient, scalable revenue growth through an integrated system where lead routing, clean CRM, accurate pipeline, reliable forecast, and aligned compensation all reinforce each other
- Enable systematic rather than heroic execution — the revenue engine performs to the level of its weakest subsystem
- Drive RevOps-led business transformation from ad-hoc to board-ready through interdependent deliverables that each de-risk the next in sequence
- Build a scalable operating model that is documented, measured, and governance-ready with executive KPIs providing real-time visibility into engine health

### 1. Concepts

#### Why an End-to-End RevOps Model Matters

The preceding twenty-six chapters have covered the components of Revenue Operations in depth: organizational design, processes, data systems, analytics, strategy, and team building. Each component is meaningful on its own, but the value of RevOps emerges only when those components work together as an integrated system.

A lead routing rule is a technical configuration. A compensation plan is a financial instrument. A forecast model is a statistical tool. But when lead routing feeds a clean CRM that feeds accurate pipeline data that feeds a reliable forecast that aligns with compensation incentives — the system produces something that none of those parts can produce alone: **predictable, efficient, scalable revenue growth.**

This is the fundamental insight of the Revenue Engine introduced in Chapter 1. The engine performs only as well as its weakest subsystem. An excellent forecast model cannot compensate for pipeline data corrupted by poor CRM architecture. A generous compensation plan cannot fix revenue leakage caused by an unmanaged quote-to-cash process. Every component must connect, and every connection must be designed.

#### The Four Pillars as an Integration Framework

Throughout this book, four pillars have run through every topic: **People, Process, Data, and Technology.** These pillars are not independent — they are the design dimensions of every revenue system. The capstone case study demonstrates how to apply all four simultaneously.

| Deliverable | People | Process | Data | Technology |
|---|---|---|---|---|
| ICP Definition | GTM leaders define criteria | Customer analysis cycle | Firmographic + behavioral attributes | CRM segmentation, enrichment tools |
| Territory Plan | Sales leadership allocates coverage | Territory design cycle | Account data, TAM estimates | Territory planning tools, CRM |
| Lead Routing | SDR/AE follow-up protocol | Scoring → routing → SLA | Lead source, score, territory | Marketing automation, CRM, dialer |
| CRM Architecture | All GTM functions own data entry | Data governance workflows | Object model, field definitions | CRM platform |
| Funnel Dashboard | RevOps maintains metrics | Data collection → reporting cycle | CRM activity data, conversion events | BI tool, CRM reporting |
| Forecast Model | Sales team provides judgment | Commit call cycle | Pipeline stages, values, close dates | CRM forecasting, BI, ML models |
| Compensation Plan | Finance + RevOps design | Goal setting → payout cycle | Quota attainment, commission data | Comp administration platform |
| Renewal Strategy | CS team executes motions | Renewal cadence | Health scores, usage, contract dates | CS platform, CRM |
| Executive Dashboard | Leadership reviews | Cadence of business | All of the above | BI tool |

#### The Capstone Narrative

This chapter follows Sarah Chen as she joins **Nexus Analytics**, a B2B SaaS company at a critical inflection point. Nexus has achieved product-market fit, raised a Series B, and grown to $8M ARR. But the processes that worked at $3M are breaking at $8M. There is no formal RevOps function. The CEO has just hired Sarah — the company's first revenue operations leader — to build an operating model that can take Nexus from $8M to $30M ARR.

Sarah does not rebuild everything at once. She works through nine interdependent deliverables, each building on the previous one. By the end of the case study, she has produced a complete RevOps operating model that is documented, measurable, and board-ready.

---

### 2. Process Maps

#### End-to-End RevOps Operating Model

The following diagram shows how all nine deliverables connect into a single revenue system. Each deliverable is a node; the arrows show data and process dependencies.

```mermaid
flowchart TB
    subgraph Foundation
        D1[1. ICP Definition]
        D2[2. Territory Plan]
    end

    subgraph Front-End
        D3[3. Lead Routing Design]
        D4[4. CRM Architecture]
    end

    subgraph Analytics
        D5[5. Funnel Dashboard]
        D6[6. Forecast Model]
    end

    subgraph Back-End
        D7[7. Compensation Plan]
        D8[8. Renewal Strategy]
    end

    subgraph Governance
        D9[9. Executive KPI Dashboard]
    end

    D1 --> D2
    D1 --> D3
    D1 --> D4
    D2 --> D3
    D2 --> D7
    D2 --> D6
    D3 --> D5
    D4 --> D5
    D4 --> D6
    D5 --> D6
    D6 --> D7
    D6 --> D9
    D8 --> D9
    D7 --> D9
    D8 -.-> D5
```

#### Implementation Sequence

```mermaid
flowchart LR
    A[Month 1: ICP + CRM] --> B[Month 2: Territory + Routing]
    B --> C[Month 3: Funnel + Forecast]
    C --> D[Month 4: Comp + Renewal]
    D --> E[Month 5: Dashboard + Integration]
    E --> F[Month 6: Board Review & Iteration]
```

---

### 3. Data Models

#### Unified Data Architecture

The nine deliverables share a common data foundation. The following entity-relationship diagram shows the core objects and their relationships. Every deliverable draws from and contributes to this model.

```mermaid
erDiagram
    Account ||--o{ Contact : has
    Account ||--o{ Opportunity : has
    Account ||--o{ Lead : associated_with
    Account ||--o{ Renewal : has
    Account ||--o{ Health_Score : tracked_by
    Lead ||--o{ Activity : generates
    Contact ||--o{ Activity : generates
    Opportunity ||--o{ Quote : has
    Quote ||--o{ Contract : generates
    Contract ||--o{ Renewal : triggers
    Account ||--o{ Product : purchased
    Product ||--o{ Quote : line_item_in
    Opportunity ||--o{ Forecast_Category : classified_as

    Account {
        string id PK
        string name
        string icp_segment
        string territory_id
        string account_tier
        decimal arr
        date first_purchase_date
        string industry
        int employee_count
        string account_status
    }

    Lead {
        string id PK
        string account_id FK
        string source
        int lead_score
        string lead_status
        string routing_rule
        string assigned_to
        datetime created_date
        datetime converted_date
    }

    Opportunity {
        string id PK
        string account_id FK
        decimal amount
        string stage
        string forecast_category
        date close_date
        decimal win_probability
        string deal_type
        string lost_reason
    }

    Quote {
        string id PK
        string opportunity_id FK
        decimal total_amount
        decimal discount_amount
        decimal discount_percent
        string approval_status
        string pricing_tier
    }

    Contract {
        string id PK
        string quote_id FK
        date start_date
        date end_date
        decimal contract_value
        string renewal_terms
        string auto_renewal
    }

    Renewal {
        string id PK
        string contract_id FK
        date renewal_date
        decimal renewal_amount
        string renewal_status
        string risk_tier
    }

    Health_Score {
        string id PK
        string account_id FK
        int product_usage_score
        int support_ticket_score
        int nps_score
        int overall_health
        date score_date
    }

    Forecast_Category {
        string id PK
        string name
        string description
        decimal weight_min
        decimal weight_max
        string approval_required
    }
```

#### Key Data Definitions

The following fields appear across multiple deliverables and must have organization-wide agreement on their definitions:

| Field | Definition | Used In |
|-------|-----------|---------|
| `icp_segment` | Account classification based on ICP criteria from Ch5 framework | ICP, Territory, Routing, Dashboard |
| `lead_score` | 0-100 composite from Ch7 scoring model | Routing, Funnel, Forecast |
| `forecast_category` | Commit/Upside/Pipeline/Omitted per Ch18 | Forecast, Dashboard |
| `win_probability` | Stage-based probability from Ch8 | Forecast, Pipeline |
| `overall_health` | Composite score from Ch10 methodology | Renewal, Dashboard |
| `territory_id` | Territory assignment from Ch5 | Territory, Routing, Comp |
| `renewal_status` | Current renewal stage | Renewal, Dashboard, Forecast |

---

### 4. Metrics

#### KPI Tree

The nine deliverables produce metrics at three tiers, following the hierarchy from Chapter 15. Each deliverable contributes to at least one Tier-1 metric.

```mermaid
flowchart TB
    subgraph T1["Tier 1: Executive"]
        A1["ARR Growth"]
        A2["Net Revenue Retention"]
        A3["CAC Payback Ratio"]
        A4["Pipeline Coverage"]
    end

    subgraph T2["Tier 2: Functional"]
        B1["Lead Conversion Rate"]
        B2["Sales Cycle Length"]
        B3["Win Rate"]
        B4["Forecast Accuracy"]
        B5["Monthly Churn Rate"]
        B6["Expansion Revenue"]
        B7["Quota Attainment"]
    end

    subgraph T3["Tier 3: Operational"]
        C1["Cost per Lead"]
        C2["SDR→AE Acceptance Rate"]
        C3["Demo Completion Rate"]
        C4["Proposal Sent Rate"]
        C5["Avg Deal Size"]
        C6["Ramp Time"]
        C7["Time to First Value"]
        C8["Health Score Coverage"]
        C9["Discount % by Segment"]
        C10["Auto-Renewal Rate"]
    end

    A1 --> B1
    A1 --> B2
    A1 --> B3
    A1 --> B7
    A2 --> B5
    A2 --> B6
    A3 --> B1
    A3 --> B4
    A4 --> B1
    A4 --> B3
    B1 --> C1
    B1 --> C2
    B2 --> C4
    B2 --> C6
    B3 --> C3
    B3 --> C5
    B5 --> C7
    B5 --> C8
    B6 --> C9
    B6 --> C10
```

#### Target Metrics for Nexus Analytics

Sarah sets Year-1 targets based on current baseline and industry benchmarks for B2B SaaS at $8-30M ARR:

| Metric | Current Baseline | Year-1 Target | Industry Benchmark |
|--------|-----------------|---------------|-------------------|
| ARR | $8.0M | $12.5M | — |
| Net Revenue Retention | 94% | 110% | 100-120% |
| Gross Revenue Retention | 82% | 90% | 85-95% |
| CAC Payback Ratio | 1.8x | 3.0x | 3-5x |
| Pipeline Coverage (3x) | 1.2x | 3.0x | 3-5x |
| Lead-to-Opportunity Conversion | 8% | 15% | 10-20% |
| Win Rate (Proposal → Closed) | 28% | 35% | 30-40% |
| Sales Cycle (days) | 105 | 75 | 60-90 |
| Forecast Accuracy (MAPE) | 38% | <15% | <15% |
| Monthly Churn | 1.8% | 1.2% | <1.5% |
| Quota Attainment (80th percentile) | 55% | 75% | 70-80% |

---

### 5. Case Study: The Nine Deliverables

#### Deliverable 1: ICP Definition

**Context.** When Sarah arrives at Nexus Analytics, "our ICP is B2B SaaS companies" is the extent of the company's segmentation. There are 240 customers ranging from a 10-person startup paying $5K/year to a Fortune 500 division paying $250K/year. The AEs chase any deal they can find. Churn is concentrated in the bottom quartile by ACV — customers paying less than $15K/year churn at 34%, compared to 8% for customers above $50K.

**Approach.** Sarah follows the ICP definition framework from Chapter 5. She begins with a retrospective analysis of the 240 existing accounts, segmenting by four dimensions:

1. **Firmographic.** Revenue range, employee count, industry, geography
2. **Behavioral.** Product usage intensity, feature adoption, support ticket volume
3. **Economic.** ACV, lifetime value, churn rate, expansion rate
4. **Buyer.** Decision-maker title, buying process, evaluation criteria

She runs a cohort analysis comparing the top quartile (highest NRR + lowest churn) to the bottom quartile:

```mermaid
flowchart TB
    A[240 Existing Accounts] --> B[Segment by ACV]
    B --> C[Top Quartile >$50K ACV]
    B --> D[Bottom Quartile <$15K ACV]
    C --> E[Avg NRR: 118%]
    C --> F[Churn: 8%]
    C --> G[Avg Contract: 2.1 yrs]
    D --> H[Avg NRR: 72%]
    D --> I[Churn: 34%]
    D --> J[Avg Contract: 11 months]
    C --> K[Common Attributes]
    D --> L[Common Attributes]
    K --> M["B2B SaaS, $50-500M rev, Head of RevOps buyer, 50-500 employees, PLG adopter"]
    L --> N["SMB, any industry, founder buyer, <10 employees, no dedicated RevOps"]
```

**Output.** Sarah produces a formal ICP definition:

- **Primary ICP:** B2B SaaS companies, $100-500M revenue, Head of Revenue Operations or VP Sales as primary buyer, 50-500 employees, product-led GTM motion, using Salesforce or HubSpot.
- **Secondary ICP:** B2B SaaS companies, $50-100M revenue, founder/CEO buyer, adopting their first RevOps function.
- **Out of scope:** Companies under $10M revenue, non-SaaS industries, companies without a CRM.

She sizes the TAM: 4,200 accounts in the primary ICP in North America. At a $50K average ACV, the addressable opportunity is $210M. The company needs to capture just 6% of TAM to reach $30M ARR — a realistic target that validates the growth plan.

**Cross-reference.** Chapter 5 (Territory and Segmentation Design) — ICP framework, TAM sizing methodology, firmographic segmentation. Chapter 4 (GTM Architecture) — role of ICP in defining GTM motion.

---

#### Deliverable 2: Territory Plan

**Context.** With ICP defined, Sarah turns to territory design. Currently, the two AEs have no formal territories — they take whatever deals appear. This creates three problems: accounts are being double-contacted, coverage gaps exist for high-potential accounts, and there is no clear accountability for named relationships.

**Approach.** Sarah applies the territory design process from Chapter 5 and Chapter 6:

1. **Inventory accounts.** The 240 existing accounts plus 1,200 prospect accounts from the TAM.
2. **Segment by tier.** She classifies every account using the ICP criteria:
   - **Enterprise** ($50K+ ACV, primary ICP) — 180 accounts
   - **Mid-Market** ($25-50K ACV, primary or secondary ICP) — 520 accounts
   - **Core** (<$25K, secondary ICP or out-of-scope) — 740 accounts
3. **Design coverage model.** AE1 owns Enterprise, AE2 owns Mid-Market. Core is handled via PLG + SDR. This aligns with the pod model from Chapter 4.
4. **Balance territories.** Sarah checks total TAM per territory, account count, and expected revenue. Both AEs have roughly equal potential ($3.5M in pipeline coverage required per AE).

```mermaid
flowchart LR
    subgraph AE1["AE1: Enterprise"]
        A1["150 Named Accounts"]
        A2["Avg ACV: $80K"]
        A3["TAM: $12M"]
    end
    subgraph AE2["AE2: Mid-Market"]
        B1["350 Named Accounts"]
        B2["Avg ACV: $35K"]
        B3["TAM: $12.25M"]
    end
    subgraph SDR["SDR: Inbound + Top-of-Funnel"]
        C1["All New Inbound Leads"]
        C2["Outbound on Core Accounts"]
        C3["Qualify & Route to AE1/AE2"]
    end
    C1 --> A1
    C1 --> B1
    C2 --> A1
    C2 --> B1
```

**Output.** A territory matrix with named accounts per AE, coverage targets, and a territory fairness analysis (Gini coefficient of 0.12 — well within the 0.15 threshold from Chapter 5). The plan also includes a quarterly territory review process to adjust for rep movement, market changes, and account reclassification.

**Cross-reference.** Chapter 5 — territory design process, Gini coefficient, fairness metrics. Chapter 6 — capacity planning, headcount modeling. Chapter 4 — pod structure, coverage model.

---

#### Deliverable 3: Lead Routing Design

**Context.** Nexus Analytics generates leads from 5 sources: website free trial signups, content downloads (whitepapers, webinars), industry events, AE outbound, and partner referrals. Currently, all leads go to a shared inbox. The AEs cherry-pick the easy ones. Response time averages 48 hours. Conversion from lead to opportunity is 8% — below the industry benchmark of 10-20%.

**Approach.** Sarah builds the lead management system from Chapter 7:

**Lead source taxonomy.** She defines standardized source categories with sub-source tracking:

| Source Category | Sub-Sources | Volume (monthly) | Current Conversion |
|----------------|-------------|------------------|-------------------|
| Website Trial | Signup (free), Signup (demo request) | 120 | 5% |
| Content | Whitepaper download, webinar attendee, blog subscriber | 80 | 3% |
| Event | Conference booth scan, sponsored webinar, user group | 40 | 12% |
| Outbound | AE prospecting, SDR cold call, LinkedIn outreach | 30 | 15% |
| Partner | Referral, co-sell, reseller | 10 | 25% |

**Scoring model.** Sarah implements a 100-point scoring system:

1. **Firmographic fit (30 points).** Industry match = 10, revenue range match = 10, employee count match = 10
2. **Behavioral signals (50 points).** Trial started = 20, product usage >3 sessions = 15, attended demo = 10, downloaded pricing page = 5
3. **Engagement (20 points).** Email open rate >30% = 5, replied to outreach = 5, meeting booked = 5, multi-touch engagement = 5

**Routing logic.** The routing decision tree determines who handles each lead:

```mermaid
flowchart TD
    A[New Lead Arrives] --> B{Score >= 60?}
    B -->|Yes| C{ICP Segment?}
    B -->|No| D{Score >= 40?}
    C -->|Enterprise| E[Route to AE1]
    C -->|Mid-Market| F[Route to AE2]
    C -->|Core| G[SDR: nurture within 24h]
    D -->|Yes| H[SDR: contact within 4h]
    D -->|No| I[Auto-nurture: drip campaign]
    H --> J{SDR qualifies?}
    J -->|Yes| C
    J -->|No| K[Return to nurture]
    E --> L[SLA: 2h response]
    F --> L
    G --> M[SLA: 24h response]
```

**SLAs and escalation.** Sarah defines response-time SLAs tied to lead score:

| Lead Score | Required Response | Escalation | SLA Breach Consequence |
|------------|------------------|------------|----------------------|
| 80+ (Hot) | Within 1 hour | SDR manager calls AE | Escalate to CRO |
| 60-79 (Warm) | Within 4 hours | SDR checks assignment | SDR manager follows up |
| 40-59 (Nurture) | Within 24 hours | No escalation | Rep adds to sequence |
| <40 | Drip campaign | N/A | Auto-nurture |

**Output.** A documented lead management playbook with scoring model, routing rules, SLAs, and escalation procedures. Expected impact: 15-25% improvement in lead-to-opportunity conversion based on benchmark improvements from structured routing (consistent with Chapter 7 case studies).

**Cross-reference.** Chapter 7 — source taxonomy, scoring models, routing rules, SLAs. Chapter 14 — automation of routing via CRM workflows.

---

#### Deliverable 4: CRM Architecture

**Context.** Nexus Analytics uses a basic CRM (Salesforce) that was set up by a former intern. There are 5 standard objects with 34 custom fields, no validation rules, no record types, and no data quality enforcement. Account and Contact records are 23% duplicate. Lead conversion has no required fields. Pipeline stages are generic (Prospecting, Qualification, Proposal, Closed Won, Closed Lost) with no exit criteria.

**Approach.** Sarah redesigns the CRM from the ground up, following the principles from Chapter 11, Chapter 13, and Chapter 14.

**Object model.** She adds objects to support the end-to-end revenue process:

```mermaid
erDiagram
    Account ||--o{ Contact : has
    Account ||--o{ Opportunity : has
    Account ||--o{ Lead : associated_with
    Account ||--o{ Health_Score : tracked_by
    Lead ||--o{ Activity : generates
    Opportunity ||--o{ Quote : has
    Quote ||--o{ Contract : generates
    Contract ||--o{ Order : generates
    Order ||--o{ Invoice : generates
    Invoice ||--o{ Payment : generates
```

**Record types.** She creates record types for object-level segmentation:

- **Lead.** Inbound, Outbound, Partner — each with different required fields and page layouts
- **Opportunity.** New Business, Expansion, Renewal — each with different stage mappings
- **Account.** Enterprise, Mid-Market, Core — each with different field visibility

**Custom fields.** Sarah adds 47 custom fields across objects, prioritized by data quality impact:

| Object | Key Custom Fields | Data Source |
|--------|------------------|-------------|
| Account | `icp_segment`, `territory_id`, `account_tier`, `tier_effective_date` | Enrichment, manual |
| Lead | `lead_score`, `source_category`, `scoring_timestamp`, `routing_rule_applied` | Scoring engine |
| Opportunity | `forecast_category`, `deal_type`, `competitor`, `primary_champion` | Rep entry |
| Contact | `role_in_buying_committee`, `influence_level`, `crm_platform` | Enrichment |

**Validation rules.** She creates validation rules to enforce data quality at point of entry:

- Lead must have scoring before conversion
- Opportunity can only advance to Proposal if a quote exists
- Close date must be within the current or next quarter for Commit category
- Discount over 25% requires VP approval field populated

**Data quality automation.** Using the framework from Chapter 14, Sarah automates:

- **Dedup.** Weekly matching rules on Account name + domain, Contact email, Lead email (fuzzy matching for common variations)
- **Enrichment.** Weekly Clearbit enrichment for Account firmographics, Contact role/company info
- **Standardization.** Phone and website format rules, industry taxonomy mapping

**Output.** A documented CRM architecture with object model, 47 custom fields, 12 validation rules, 5 record types, and automated data quality workflows. Data quality score (from Chapter 13 methodology) improves from an estimated 47/100 to 78/100 within 60 days.

**Cross-reference.** Chapter 11 — object design, field types, relationship models. Chapter 13 — data quality dimensions, dedup logic, enrichment maturity. Chapter 14 — automation patterns, API integration.

---

#### Deliverable 5: Funnel Dashboard

**Context.** The Nexus Analytics pipeline is a black box. The CEO knows how many deals closed last month but cannot see conversion rates between stages, average time in stage, or where the funnel is leaking. The Q4 forecast was missed by 40% largely because nobody noticed that trial-to-MQL conversion had dropped from 15% to 8% over three months.

**Approach.** Sarah builds a funnel analytics system following the 8-stage framework from Chapter 16 and mapping it to the customer journey from Chapter 3.

**Stage definitions.** She maps the Nexus customer journey to the standard funnel:

```mermaid
flowchart LR
    A[Visit] --> B[Trial Start]
    B --> C[Active Trial]
    C --> D[MQL]
    D --> E[SAL]
    E --> F[SQL / Demo]
    F --> G[Proposal]
    G --> H[Closed Won]
```

Each stage has clear entry and exit criteria:

| Stage | Entry Criteria | Exit Criteria | Time Bound |
|-------|---------------|---------------|------------|
| Visit | Website session | Trial start or 7-day inactivity | — |
| Trial Start | Free trial registered | First product action | Within 24h |
| Active Trial | 3+ product sessions | MQL or 30-day inactivity | 30 days |
| MQL | Score >= 40 | SDR accepted or 14-day no-contact | 14 days |
| SAL | SDR qualified | Demo booked or 7-day no-show | 7 days |
| SQL/Demo | Demo completed | Proposal sent or 14-day no-follow-up | 14 days |
| Proposal | Quote sent | Closed or 90-day stale | 90 days |
| Closed Won | Signed contract | Payment received | Per contract terms |

**Metric categories.** Sarah implements the four funnel metric families from Chapter 16:

1. **Conversion.** Percentage moving from each stage to the next
2. **Velocity.** Average days between stage transitions
3. **Volume.** Count of records at each stage
4. **Leakage.** Percentage lost or stalled at each stage

**Dashboard structure.** The funnel dashboard has three views:

**View 1: Snapshot (current period)**

| Stage | Count | Conversion to Next | Avg Days in Stage | Leakage |
|-------|-------|-------------------|-------------------|---------|
| Visit | 4,200 | — | — | — |
| Trial Start | 380 | 9.0% | — | — |
| Active Trial | 215 | 56.6% | 6.3 | — |
| MQL | 45 | 20.9% | 18.7 | — |
| SAL | 32 | 71.1% | 3.2 | — |
| SQL/Demo | 24 | 75.0% | 8.1 | — |
| Proposal | 14 | 58.3% | 14.5 | — |
| Closed Won | 8 | 57.1% | 21.3 | — |

**View 2: Trend (12-month).** Monthly conversion rates at each stage showing direction of change, with alerts for any stage that has declined more than 20% versus the trailing 3-month average.

**View 3: Bottleneck identification.** Sarah calculates the bottleneck index (from Chapter 16) for each stage:

| Stage | Conversion | Benchmark | Gap | Bottleneck Index |
|-------|-----------|-----------|-----|-----------------|
| Visit → Trial | 9.0% | 12-15% | -3.0% | 0.21 |
| Trial → MQL | 20.9% | 30-40% | -14.1% | **0.68** |
| MQL → SAL | 71.1% | 60-80% | +1.1% | 0 |
| SAL → Demo | 75.0% | 60-75% | +5.0% | 0 |
| Demo → Proposal | 58.3% | 50-60% | +0.3% | 0 |
| Proposal → Won | 57.1% | 30-40% | +19.1% | 0 |

The bottleneck index clearly identifies the **Trial → MQL** stage as the primary constraint. This is consistent with the trial experience not leading users to request a conversation — a product-led growth problem rather than a sales problem.

**Output.** A live funnel dashboard in the BI tool (updated daily from CRM data), with three views, automated alerts for stage-level regressions, and a monthly funnel review cadence. Sarah presents the bottleneck analysis to the CEO and recommends a trial redesign with prompted demo requests at key product milestones.

**Cross-reference.** Chapter 16 — funnel stages, conversion metrics, bottleneck index, leakage analysis. Chapter 3 — customer journey mapping, stage transitions. Chapter 15 — metric hierarchy, data collection.

---

#### Deliverable 6: Forecast Model

**Context.** The Q4 forecast miss was the primary trigger for hiring Sarah. The previous "forecast" was a spreadsheet where each AE entered a number once per month. There were no categories (Commit vs Upside), no stage weighting, no consistency checks. The AE1 predicted $1.2M; actual was $680K. The CEO learned about the miss on the last day of the quarter.

**Approach.** Sarah implements a multi-method forecast following the framework from Chapter 18.

**Method 1: Stage-weighted forecast.** She calculates historical conversion rates by stage using 18 months of CRM data:

| Stage | Historical Win Rate | Avg Deal Size | Weighted Value Factor |
|-------|-------------------|---------------|----------------------|
| Demo Completed | 22% | $38,000 | 0.22 × deal value |
| Proposal Sent | 36% | $42,000 | 0.36 × deal value |
| Negotiation | 55% | $45,000 | 0.55 × deal value |
| Verbal Commit | 78% | $44,000 | 0.78 × deal value |

The stage-weighted forecast is the sum of (deal value × stage win rate) across all open opportunities.

**Method 2: Forecast categories.** She implements the four-category system from Chapter 18:

| Category | Criteria | Rep Commits? | Included in Commit Forecast? |
|----------|---------|-------------|------------------------------|
| Commit | Stage = Negotiation or beyond, close date in current period, active in 7 days | Yes | Yes |
| Upside | Stage = Proposal+, close date in current period, active in 14 days | No | No (tracked separately) |
| Pipeline | All other open opps | No | No |
| Omitted | Rep explicitly excludes | Rep signs off | No |

**Method 3: Hybrid with ML.** Sarah adds a simple ML layer using the framework from Chapter 23. She builds a logistic regression model using features from the feature store (deal amount, stage duration, contact count, product usage from trial) to generate an independent probability estimate. The final forecast is:

> `Final Forecast = 0.60 × (Stage-Weighted Commit) + 0.25 × (ML Prediction) + 0.15 × (Rep Judgment)`

The weights are calibrated based on 12 months of backtesting.

**Forecast cycle cadence:**

```mermaid
flowchart TD
    A[Week 1: Statistical Baseline] --> B[Rep: Enter Forecast Categories]
    B --> C[Thurs: Manager Review]
    C --> D{Confidence OK?}
    D -->|Yes| E[Forecast Call: CRO Approval]
    D -->|No| F[Rep: Add Deal-Level Detail]
    F --> C
    E --> G[Published Commit Number]
    G --> H[Weekly Update: Changes Flagged]
    H --> I[Month-End: Actual vs Forecast]
    I --> J[Accuracy Analysis: MAPE, Bias]
    J --> K[Model Calibration]
    K --> A
```

**Accuracy measurement.** Sarah tracks the five accuracy metrics from Chapter 18:

| Metric | Current | Target | Formula |
|--------|---------|--------|---------|
| MAPE | 38% | <15% | \|Actual - Forecast\| / Actual |
| Forecast Bias | +22% | ±5% | (Forecast - Actual) / Actual |
| Commit Hit Rate | 54% | >80% | % of periods where commit was within ±10% of actual |
| Upside Conversion Rate | 12% | 20-30% | % of upside deals that closed |
| Coverage Ratio | 1.2x | 3.0x+ | Pipeline / Quota remaining |

**Output.** A documented forecast methodology with three methods, category definitions, cadence schedule, and accuracy measurement framework. Sarah presents the first forecast using the new model to the CEO in Week 5 — a commit of $920K with a 95% confidence interval of ±12%.

**Cross-reference.** Chapter 18 — forecast categories, stage-weighted model, hybrid methodology, accuracy metrics, commit call process. Chapter 17 — pipeline analytics, coverage ratios. Chapter 23 — ML model features, prediction pipeline.

---

#### Deliverable 7: Compensation Plan

**Context.** The existing compensation plan is simple but dysfunctional. AEs earn $120K base + $80K variable, paid 1:1 commission on all closed revenue. There is no quota differentiation by territory, no accelerator, no clawback. Both AEs hit 100% of their (self-set) targets in Q3, but the company only grew 15% year-over-year. The SDR has no variable comp tied to accepted leads — she is evaluated on "activity metrics" that nobody tracks.

**Approach.** Sarah redesigns the compensation plan using the framework from Chapter 21.

**Quota design.** She establishes territory-specific quotas backed by the capacity planning from Chapter 6:

| Role | Base | Variable | Target OTE | Quota | Variable/Base Split |
|------|------|---------|-----------|-------|-------------------|
| AE1 (Enterprise) | $100K | $100K | $200K | $750K | 50/50 |
| AE2 (Mid-Market) | $90K | $90K | $180K | $550K | 50/50 |
| SDR | $50K | $30K | $80K | 40 SQLs/quarter | 62/38 |

The quota amounts are set at 1.3x the expected attainment (overassignment per Chapter 21) to create "breakage" — the gap between total quota and the plan number.

**Commission structure.** Sarah introduces accelerators and thresholds:

```mermaid
flowchart LR
    A[Revenue Closed] --> B{Attainment < 80%?}
    B -->|Yes| C[No Commission]
    B -->|No| D{Attainment 80-100%?}
    D -->|Yes| E[1.0x Commission Rate: 12%]
    D -->|No| F{Attainment 100-120%?}
    F -->|Yes| G[1.5x Accelerator: 18%]
    F -->|No| H{Attainment >120%?}
    H -->|Yes| I[2.0x Accelerator: 24%]
    H -->|No| J[Cap at 200% of Target]
```

- Commission rate: 12% of revenue closed (AE1), 14% (AE2 — smaller deals require higher rate)
- Threshold: 80% attainment unlocks commission
- Accelerators: 1.5x at 100%, 2.0x at 120%
- Cap: 200% of target OTE to limit windfall risk
- Clawback: Full commission clawed if deal is canceled within 90 days (prorated after)

**SDR compensation.** Sarah ties SDR variable to quality, not volume:

| Metric | Weight | Target | Payout per Target |
|--------|--------|--------|------------------|
| Accepted SQLs | 50% | 10/quarter | $375 per SQL |
| SQL-to-Opportunity Conversion | 30% | 60%+ | Bonus pool |
| Meeting Show Rate | 20% | 85%+ | Bonus pool |

**SPIFF rules.** Sarah adds three SPIFF programs (per Chapter 21 best practices):

1. **First deal of quarter.** $1,000 bonus to first AE who closes a deal each month
2. **Expansion SPIFF.** 2x commission rate on expansion revenue (upsell to existing accounts)
3. **Partner referral bonus.** $500 per partner-sourced deal accepted

**Governance.** Sarah documents the compensation plan with a clear authority matrix:

| Decision | Approver | Review Cycle |
|----------|---------|-------------|
| Plan structure changes | CEO + Board | Annual |
| Individual quota adjustments | CRO + RevOps | Quarterly |
| SPIFF design | RevOps + Sales leadership | Per quarter |
| Dispute resolution | VP Sales + RevOps + People | Per event |

**Output.** A complete compensation plan document with quota setting methodology, commission tables, threshold/accelerator/clawback rules, SPIFF programs, and governance. Projected impact: 75th percentile quota attainment within two quarters (up from 55th percentile).

**Cross-reference.** Chapter 21 — quota design, overassignment, accelerators, SPIFFs, territory fairness, clawback policy. Chapter 6 — capacity planning, headcount budgeting. Chapter 5 — territory fairness adjustment.

---

#### Deliverable 8: Renewal Strategy

**Context.** Nexus Analytics has no renewal process. Contracts renew automatically unless the customer cancels, and cancellations are discovered when they stop paying. Annual churn is 18% (1.8% monthly). Expansion revenue is 8% of existing base, coming reactively when customers ask to add seats. The CSM (the only one) spends 80% of her time firefighting support tickets rather than managing renewals.

**Approach.** Sarah builds a customer success operations framework following Chapter 10.

**Health scoring.** She implements a three-dimensional health score:

| Dimension | Weight | Components | Data Source |
|-----------|--------|-----------|-------------|
| Product Usage | 50% | Login frequency, feature adoption rate, API calls, active users | Product analytics |
| Support | 30% | Ticket volume trend, severity distribution, time to resolution | Support system |
| Sentiment | 20% | NPS survey score, customer feedback sentiment, reference willingness | Survey + account notes |

The composite score classifies accounts:

| Score Range | Tier | Risk Level | Required Action |
|-------------|------|-----------|-----------------|
| 80-100 | Green | Low | Standard renewal cadence |
| 60-79 | Yellow | Medium | Proactive outreach + executive summary |
| 40-59 | Orange | High | Executive intervention + discount offer |
| <40 | Red | Critical | Immediate escalation + termination risk assessment |

**Renewal cadence.** Sarah defines a structured renewal timeline for each account:

```mermaid
flowchart LR
    A["T-90 Days: Health Review"] --> B["T-60 Days: Value Summary Sent"]
    B --> C["T-45 Days: Renewal Meeting Booked"]
    C --> D["T-30 Days: Proposal Sent"]
    D --> E["T-15 Days: Follow-Up"]
    E --> F["T-7 Days: Contract Finalized"]
    F --> G["T-0: Renewal Effective"]
    G --> H["T+30 Days: Post-Renewal Check"]
```

**Risk-tier-specific treatments:**

| Risk Tier | Cadence | Treatment |
|-----------|---------|-----------|
| Green | Standard (T-90) | Email sequence + CSM check-in |
| Yellow | Accelerated (T-120) | CSM + AE meeting, value assessment, usage optimization |
| Orange | Intensive (T-180) | Executive sponsor engagement, product roadmap alignment, discount authority up to 25% |
| Red | Crisis (ongoing) | CEO involvement, root cause analysis, contract modification or managed exit |

**Expansion triggers.** Sarah formalizes an expansion motion based on usage data:

| Trigger | Condition | Action |
|---------|-----------|--------|
| Seat utilization >90% | 2+ consecutive months | Upsell to next tier |
| Feature adoption >80% on 3+ premium features | 1 month | Cross-sell advanced module |
| Health score >85 for 6+ months | Quarterly review | Multi-year renewal with 10% discount |
| New department adoption detected | Per event | AE reaches out for multi-department deal |

**Expansion pricing guardrails.** Per Chapter 20, Sarah defines pricing rules for expansion motions:

- Tier upgrade: Standard published pricing, up to 15% discount for multi-year commitment
- Cross-sell: Introductory pricing (20% off first year), full price at renewal
- Multi-year: 10% discount for 2-year, 15% for 3-year, prepayment incentive of additional 5%

**Output.** A complete renewal management system with health scoring model, risk-tier protocols, renewal cadence timeline, expansion triggers, and pricing guardrails. Projected impact: reduce annual churn from 18% to 12% within 12 months, increase NRR from 94% to 110%.

**Cross-reference.** Chapter 10 — health scoring, renewal management, expansion motions, GRR/NRR methodology. Chapter 20 — pricing tiers, discount governance.

---

#### Deliverable 9: Executive KPI Dashboard

**Context.** The CEO receives data from five sources: a QuickBooks report for cash, a CRM report for pipeline, a spreadsheet for headcount, a product analytics dashboard for usage, and an investor update template for board reporting. None of these sources agree on the same metric definitions. The board has asked for a "single source of truth" that shows the health of the business in one place.

**Approach.** Sarah builds an executive KPI dashboard following the Tier-1/Tier-2/Tier-3 hierarchy from Chapter 15, with a design that serves three audiences: board (monthly), executive team (weekly), and functional leaders (daily).

**Metric definitions (SSOT).** Before building the dashboard, Sarah establishes a source-of-truth document (per Chapter 15) that defines every metric unambiguously:

| Metric | Definition | Formula | Data Source | Owner |
|--------|-----------|---------|------------|-------|
| ARR | Annualized recurring revenue from subscription contracts | Sum of active subscription values × 12 / billing frequency | CRM + Billing | RevOps |
| NRR | Net Revenue Retention (logo-based) | (Beginning ARR + Expansion - Churn) / Beginning ARR | Billing system | Finance |
| GRR | Gross Revenue Retention | (Beginning ARR - Churn) / Beginning ARR | Billing system | Finance |
| CAC Payback | Months to recover customer acquisition cost | (Avg Sales & Marketing Cost per Customer) / (Avg Monthly Revenue per Customer) | CRM + Finance | RevOps |
| Pipeline Coverage | Ratio of pipeline to remaining quota | Total Open Pipeline / (Quota - Booked Revenue) | CRM | RevOps |
| Forecast Accuracy | Mean Absolute Percentage Error | Avg of \|(Forecast - Actual) / Actual\| × 100 | CRM | RevOps |
| Magic Number | Sales efficiency measure | (New ARR in Quarter) / (S&M Expense in Previous Quarter) | Finance + Billing | Finance |

**Dashboard layout.** Sarah organizes the dashboard into four panels:

**Panel 1: Revenue Health (Tier 1)**

| Metric | Current | Target | Trend | Status |
|--------|---------|--------|-------|--------|
| ARR | $8.0M | $12.5M (EoY) | +18% YoY | 🔶 |
| Net New ARR | $510K (Q1) | $600K (Q1 plan) | +12% QoQ | 🟢 |
| NRR | 94% | 110% | +3pts QoQ | 🟢 |
| GRR | 82% | 90% | +1pt QoQ | 🔶 |
| CAC Payback | 1.8x | 3.0x | +0.2x QoQ | 🔶 |

**Panel 2: Sales Performance (Tier 2)**

| Metric | Current | Target | Trend |
|--------|---------|--------|-------|
| Pipeline Coverage | 1.2x | 3.0x | ↑ from 0.9x |
| Win Rate | 28% | 35% | ↑ from 24% |
| Avg Sales Cycle | 105 days | 75 days | ↓ from 120d |
| Quota Attainment (avg) | 72% | 85% | ↑ from 55% |
| Forecast Accuracy (MAPE) | 38% | <15% | ↓ from 42% |

**Panel 3: Funnel Health (Tier 3)**

| Stage | Volume | Conversion | Velocity | vs Prior Period |
|-------|--------|-----------|----------|----------------|
| Visit → Trial | 380 | 9.0% | 1.2d | -0.5% |
| Trial → MQL | 45 | 20.9% | 18.7d | -3.2% ⚠️ |
| MQL → SAL | 32 | 71.1% | 3.2d | +2.1% |
| SAL → Demo | 24 | 75.0% | 8.1d | +1.5% |
| Demo → Proposal | 14 | 58.3% | 14.5d | -0.8% |
| Proposal → Won | 8 | 57.1% | 21.3d | +4.2% |

**Panel 4: Customer Base (Tier 2/3)**

| Metric | Value | Trend |
|--------|-------|-------|
| Total Customers | 240 | +8 net new |
| Logo Churn (monthly) | 1.5% | ↓ from 1.8% |
| Expansion Revenue | $42K (Q1) | ↑ 15% QoQ |
| Health Score Distribution | 63% Green, 22% Yellow, 12% Orange, 3% Red | Stable |
| Renewals This Quarter | 58 | 82% booked |

**Board narrative.** Sarah prepares a one-page board summary that tells the story in 60 seconds:

> *"Nexus Analytics is tracking to $10.5M ARR by year-end, within range of our $12.5M stretch target. The engine is improving: NRR is trending toward 110%, churn is declining, and pipeline coverage doubled in Q1. The primary bottleneck is Trial-to-MQL conversion at 20.9% — well below the 30% benchmark — which we are addressing through a trial redesign in Q2. Forecast accuracy improved from 38% MAPE to 22% in the first two months of the new model. The RevOps operating model — nine documented deliverables across ICP, territory, routing, CRM, funnel, forecast, comp, renewal, and this dashboard — is fully implemented and being refined on a monthly cadence."*

**Output.** A live executive dashboard with 15 core metrics, three audience-specific views (board/exec/ops), automated weekly updates from CRM + billing + product data, and a monthly board summary template. This is the single source of truth for the business.

**Cross-reference.** Chapter 15 — metric hierarchy, SSOT governance. Chapter 19 — strategy alignment, growth levers. Chapter 16 — funnel metrics. Chapter 18 — forecast accuracy.

---


### 6. Executive View

#### The CEO's Perspective: From Chaos to Operating System

The CEO of Nexus Analytics, Raj Patel, invested in Sarah's RevOps hire because he recognized a pattern he had seen before: the startup that grows through raw energy until it hits a ceiling, then stalls. His perspective on the nine deliverables reveals how an executive evaluates the completeness of a revenue operating model.

**On the ICP and territory work.** "Before Sarah, I couldn't tell you who our best customer was with any precision. I knew we had good accounts and bad accounts, but I couldn't articulate the difference. The ICP definition gave our GTM team a target that everyone agrees on. When two AEs argue over a deal, we now have an objective framework to decide who should handle it. This is the foundation everything else builds on."

**On the funnel dashboard.** "The biggest surprise was the Trial→MQL bottleneck. Nobody had measured it before because we had no stage definitions. I had been telling the board our funnel was healthy because demo-to-close looked good. But we were starving the top of the funnel. Having a dashboard that shows conversion rates at every stage — not just revenue — changed how I think about the business."

**On forecasting.** "The Q4 miss was the reason I hired Sarah. The board lost confidence in our ability to predict our own business. After two months with the new forecast model, I presented Q1 results to the board with a MAPE of 16%. They went from skeptical to supportive in one meeting. A reliable forecast is not a finance tool — it is a trust tool."

**On compensation.** "The old comp plan was easy to administer but wrong. It rewarded activity, not outcomes. The new plan with thresholds and accelerators is more complex, but it sends the right signals. AEs know they need to close 80% of quota before they earn commission. That 80% threshold eliminated the 'any deal is a good deal' mentality and focused the team on quality pipeline."

**On what's next.** "We have a functioning operating system now. The next 12 months are about refining it — improving forecast accuracy to <10% MAPE, getting NRR to 120%, automating more of the data pipelines. I will know we have graduated when the RevOps function operates without me thinking about it. Until then, Sarah and I review the dashboard every Monday at 9 AM."

#### What "Complete" Looks Like

For an executive evaluating whether their RevOps operating model is complete, the test is simple: **Can the company produce a reliable 90-day revenue forecast, identify the primary growth bottleneck, and explain the root cause?** If yes, the foundation is in place. If no, keep building.

The nine deliverables are not a checklist — they are an integrated system. A complete operating model exhibits:

1. **Single source of truth.** One dashboard, one set of metric definitions, one data model
2. **Closed feedback loops.** Data flows from execution → measurement → analysis → action → execution
3. **Predictable revenue.** Forecast accuracy consistently under 15% MAPE
4. **Clear accountability.** Every metric has an owner, every process has a RACI
5. **Continuous improvement.** Monthly review cadence with documented actions and follow-up

---

### 7. RevOps View

#### Building the Operating Model: Lessons from the Field

Sarah's experience building the nine deliverables at Nexus Analytics mirrors what RevOps leaders encounter in the real world. Here are the patterns, pitfalls, and principles that emerge from the case study.

**Start with foundation, not flash.** The temptation is to build the flashiest deliverable first — the executive dashboard, the ML forecast model, the compensation plan. Sarah started with ICP and CRM architecture because everything else depends on them. A forecast model built on bad data is worse than no forecast. A compensation plan tied to undefined territories creates disputes. Sequence matters.

**Data quality is not a project; it is a practice.** Sarah did not "fix data quality" as a discrete initiative. She embedded data quality into every deliverable: validation rules in the CRM, enrichment in the lead flow, dedup in the account management process, SSOT definitions in the dashboard. Data quality improves by design, not by cleanup campaign.

**Process before automation.** The lead routing system was designed as a workflow first, implemented in the CRM second. The renewal cadence was defined as a timeline of human touchpoints before any automation was added. Automating a broken process accelerates failure. Automation should only come after the process is documented, tested, and adopted.

**Forecast discipline is cultural, not technical.** The most sophisticated ML model cannot overcome a culture where reps inflate their pipeline or managers avoid hard conversations. Sarah invested as much in the commit call process — the discipline of defending deals — as she did in the statistical methodology. Culture eats models for breakfast.

**The RevOps role is builder, then operator, then strategist.** In Month 1, Sarah was building CRM fields and writing validation rules. By Month 6, she was running the forecast call and presenting to the board. The RevOps role evolves with the operating model. Leaders should expect to spend the first 90 days building, the next 90 days operating, and the remainder improving and strategizing.

**Handoffs are the highest-risk points.** Every connection between deliverables is a potential failure point. The lead-to-opportunity handoff (routing), the opportunity-to-quote handoff (CPQ), the closed-won-to-onboarding handoff (renewal), the data-to-dashboard handoff (pipeline) — each of these junctions must be explicitly designed, documented, and measured.

**Templates accelerate, but context governs.** The frameworks in Chapters 1-26 provide templates for each deliverable. But every company adapts them. Nexus's ICP looked different from EnterpriseCo's. Their forecast model weighted rep judgment higher because the team was experienced. A RevOps leader who copies templates without adapting to context will build a model that looks good on paper and fails in practice.

**Measuring progress.** How does a RevOps leader know the operating model is working? Sarah tracked four leading indicators:

| Indicator | Signal | Measurement |
|-----------|--------|-------------|
| Forecast Accuracy | Improving MAPE month over month | Monthly accuracy report |
| Data Quality Score | Increasing DQS (from Chapter 13) | Quarterly quality audit |
| Time to Insight | Decreasing time from question to answer | Per-request tracking |
| Process Compliance | Increasing adherence to defined workflows | CRM audit logs |

#### Implementation Sequence for a Greenfield RevOps Build

For a RevOps leader starting from scratch at a company similar to Nexus Analytics, the recommended 6-month implementation sequence is:

**Month 1: Foundation**
- ICP definition and TAM sizing
- CRM audit and architecture redesign
- Metric definitions and SSOT governance

**Month 2: Infrastructure**
- Territory design and account assignment
- Lead scoring model and routing rules
- CRM data quality automation

**Month 3: Measurement**
- Funnel dashboard construction
- Pipeline analytics setup
- Forecast model calibration

**Month 4: Incentives**
- Compensation plan redesign
- Renewal strategy deployment
- Health scoring implementation

**Month 5: Integration**
- Executive dashboard build
- Cross-system data validation
- Board presentation preparation

**Month 6: Iteration**
- First full-quarter review
- Model recalibration
- Process refinement

This sequence prioritizes foundation before measurement, infrastructure before incentives, and integration before iteration. It is not the only sequence, but it is a proven one that minimizes rework and maximizes early credibility.

---

### 8. Exercises

#### Exercise 1: ICP Profile Card

Given the following customer segments for a fictional B2B SaaS company (not Nexus), create an ICP 
  profile card:

- Segment A: 120 customers, $15K avg ACV, 55% GRR, mostly funded startups
- Segment B: 45 customers, $85K avg ACV, 92% GRR, mostly public companies
- Segment C: 80 customers, $30K avg ACV, 78% GRR, growth-stage private companies

Which segment is the ICP? What additional data would you need to confirm?

#### Exercise 2: Territory Fairness Calculation

Two territories have the following account distribution. Calculate the Gini coefficient and 
  determine whether the territories need rebalancing.

| Territory | Account 1 ACV | Account 2 ACV | Account 3 ACV | Account 4 ACV | Account 5 ACV |
|-----------|--------------|--------------|--------------|--------------|--------------|
| West | $120K | $200K | $90K | $150K | $40K |
| East | $180K | $110K | $85K | $95K | $230K |

#### Exercise 3: Lead Scoring Model Design

Design a 100-point lead scoring model for a B2B professional services company. 
  Define three scoring dimensions, assign point values, and set thresholds for MQL, SAL, and SQL. 
  Consider that the company sells to HR departments and the buying cycle involves 3-5 stakeholders.

#### Exercise 4: CRM Object Model

Draw an entity-relationship diagram for a B2B marketplace that connects buyers and sellers. 
  The marketplace charges a commission on each transaction. Include objects for: Account (both buyer 
  and seller types), Listing, Order, Commission, Payout, and Dispute.

#### Exercise 5: Funnel Bottleneck Diagnosis

The following funnel data shows a 3-month trend. Identify the primary bottleneck, calculate the 
  bottleneck index, and recommend three possible root causes.

| Month | Jan | Feb | Mar |
|-------|-----|-----|-----|
| Visit | 5,000 | 5,200 | 4,800 |
| Trial | 450 | 420 | 380 |
| MQL | 90 | 72 | 58 |
| SAL | 65 | 50 | 40 |
| Demo | 48 | 36 | 28 |
| Proposal | 22 | 16 | 12 |
| Won | 10 | 7 | 5 |

#### Exercise 6: Forecast Accuracy Analysis

A sales team forecast $1.2M in Q1. Actual was $780K. Using the four forecast methods from Chapter 
  18, calculate MAPE and forecast bias. If the stage-weighted model predicted $850K and the ML model 
  predicted $810K, which single method would have been most accurate? 
  What hybrid weighting would you recommend for Q2?

#### Exercise 7: Compensation Plan Calculation

An AE has a $500K annual quota, $120K OTE (50/50 split), and a threshold of 80%. 
  She closes $420K in the first half and $280K in the second half. Calculate:
a) Is she above the 80% threshold for the full year?
b) What is her total commission at 1.0x rate (12%)?
c) If the first half closes at 25% above plan rate and second half at 15% below plan rate, what are 
  the implications?

#### Exercise 8: Health Score Composition

A customer has the following data:
- Product usage: Logs in 2x/week (benchmark for their tier is 5x/week), uses 3 of 8 core features
- Support: 4 tickets in the last month (2 medium, 2 low severity), average resolution time 48 hours
- NPS: 42 (industry average: 35)

Calculate the composite health score using the framework from Deliverable 8. 
  Is this account Green, Yellow, Orange, or Red? What action would you recommend?

#### Exercise 9: Executive Dashboard Design

You are the RevOps lead for a $25M ARR B2B SaaS company. Your CEO asks for a one-page dashboard that 
  tells the board whether the company is healthy. Select 8-12 metrics from the Tier-1, Tier-2, and 
  Tier-3 hierarchy. For each metric, define the target, the data source, and the owner. 
  Draw the dashboard layout showing how you would visually arrange the metrics.

---

### Conclusion

The RevOps operating model is not a project with a finish date. 
  It is a system that must be designed, built, operated, and continuously improved. 
  The nine deliverables in this case study represent the minimum viable operating model for a 
  growth-stage B2B SaaS company — but every company will adapt them to its specific context, 
  stage, and challenges.

What the operating model enables is the transition from reactive to proactive revenue management. 
  A company without RevOps reacts to missed forecasts, customer churn, and pipeline shortfalls. 
  A company with a complete operating model anticipates them, diagnoses root causes before symptoms 
  become crises, and improves systematically rather than frantically.

The Principles That Endure:

1. **Revenue is a system.** It must be designed, measured, and improved holistically. 
   No single department owns revenue.
2. **Data is the foundation.** Every decision in the operating model depends on data quality. 
   Invest in data as if the entire business depends on it — because it does.
3. **Process connects everything.** The nine deliverables are not independent workstreams. 
   They are connected by processes — handoffs, data flows, decision points — that must be 
   explicitly designed.
4. **People come first.** The best CRM architecture, forecast model, and compensation plan fail if 
   the team is misaligned, untrained, or unmotivated. The operating model exists to enable people, 
   not replace them.
5. **Start where you are.** The capstone sequence is an ideal. 
   In practice, every company starts from a different place. Begin with the deliverable that will 
   have the greatest impact on your most pressing problem, and build from there.

Sarah Chen's operating model is now documented, measurable, and board-ready. 
  The next chapter of Nexus Analytics's story belongs to the CEO, the CRO, and the team — 
  operating the system, refining it, and proving that a well-designed Revenue Engine produces 
  predictable, efficient, and scalable growth.

That is what Revenue Operations is designed to do. And that is what this book has prepared you to 
  build.

---

*This concludes Chapter 27 and the complete Revenue Operations textbook. 
  The twenty-seven chapters across eight parts have covered the full breadth of RevOps: from the 
  foundations of the Revenue Engine concept to the detail of a CRM field definition, from the 
  strategy of pricing to the mechanics of a commit call, from the analytics of a funnel dashboard to 
  the team dynamics of a career ladder. The operating model is the integration of all of it — and 
  now it is yours to build.*

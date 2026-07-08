# Part III: Revenue Processes

## Chapter 10: Customer Success Operations

---

**Key Outcomes:**
- Increase net revenue retention by driving adoption, health scoring, and proactive intervention before churn risk materializes
- Shorten time-to-first-value through structured onboarding milestones and success plans that accelerate customer activation
- Maximize expansion revenue from existing customers by systematizing upsell, cross-sell, and advocacy triggers
- Make renewals automatic for healthy customers while flagging at-risk accounts early enough to intervene
- Transform post-sale revenue into the company's most predictable and leverageable growth stream

### 1. Concepts

#### What Is Customer Success Operations?

Customer Success Operations (CS Ops) is the system of processes, data models, and technology that enables a customer success organization to drive adoption, retention, and expansion at scale. It is the operational backbone of the post-sale revenue engine.

CS Ops sits at the intersection of three post-sale objectives:
- **Retention** — Keeping customers who have already purchased
- **Adoption** — Ensuring customers realize value from the product
- **Expansion** — Growing customer investment over time

While sales operations manages pre-sale motion and marketing operations manages demand generation, CS Ops manages the revenue that has already been won — the most predictable revenue stream in the business. For mature SaaS companies with high NRR, post-sale revenue is the largest growth lever.

#### The CS Ops Scope

CS Ops covers five functional areas:

**1. Onboarding** — The structured process that takes a customer from signed contract to first value milestone. Onboarding is the highest-leverage CS activity because it determines whether the customer starts the relationship with momentum or friction.

**2. Adoption Monitoring** — Tracking how customers use the product, identifying power users and dormant accounts, and measuring feature adoption depth. Adoption is the leading indicator of retention.

**3. Health Scoring** — A composite measurement of customer health combining product usage, support interactions, relationship signals, and financial data. Health scoring enables proactive intervention before a customer is at risk.

**4. Renewal Management** — The process of driving contract renewals, including renewal forecasting, contract negotiation, and escalation for at-risk accounts. Renewals are the most direct CS revenue activity.

**5. Expansion Motions** — Identifying and executing upsell, cross-sell, and advocacy opportunities within the existing customer base. Expansion is where CS drives growth.

#### Onboarding

Onboarding is the first experience a customer has with the product after purchasing. It is the most critical determinant of long-term retention.

Key onboarding concepts:

**Time-to-First-Value (TTFV)** — The time from contract signature until the customer experiences the first meaningful outcome from the product. Every day of delay increases churn risk.

**Onboarding Milestones** — Specific, measurable achievements that indicate progress through onboarding:
- Account configured
- User accounts created
- Data imported / integration completed
- First workflow run / first report generated
- Key user trained
- Go-live date achieved

**Success Plan** — A documented plan that defines what the customer wants to achieve, the timeline, the resources required, and how success will be measured. The success plan is the operational translation of the customer's desired outcomes.

#### Health Scoring

Health scoring aggregates multiple signals into a single metric that predicts retention risk. The most effective health scores combine four signal categories:

| Category | Signals | Weight (Example) |
|----------|---------|-----------------|
| Product Usage | Login frequency, feature adoption, active users, data volume | 40% |
| Support | Ticket volume, severity, response time, satisfaction | 25% |
| Relationship | Executive engagement, NPS, referrals, QBR attendance | 20% |
| Financial | Payment timeliness, contract changes, expansion history | 15% |

A health score should be:
- **Predictive** — Correlated with future retention (validate against historical data)
- **Actionable** — Tied to specific interventions (low usage → training offer)
- **Timely** — Updated in real time or daily, not batch weekly
- **Transparent** — The components and their weights should be explainable

#### Renewal Management

Renewal management is the process of securing contract continuation. The key distinction is between passive renewals (auto-renewal, no action needed) and active renewals (manual intervention required).

The renewal process follows a predictable timeline:

| Time Before Expiry | Activity |
|--------------------|----------|
| 90 days | Renewal opportunity created in CRM, health score review |
| 60 days | Renewal forecast updated (commit/upside/loss), executive sponsor engaged |
| 45 days | Renewal proposal prepared if pricing changes |
| 30 days | Formal renewal outreach, contract sent |
| 15 days | Follow-up, escalation if no response |
| Expiry | Auto-renew or contract expires |

The goal is to make renewals automatic for healthy customers and to identify at-risk accounts early enough to intervene.

#### Expansion Motions

Expansion is revenue growth from existing customers. There are three primary expansion motions:

**Upsell** — The customer buys more of the same product. Typical triggers:
- Approaching usage limits
- Adding more users / seats
- Upgrading to a higher tier

**Cross-sell** — The customer buys a different product from the same company. Typical triggers:
- Related product need identified during CS engagement
- Product bundling in new contract
- Feature request that exists in another product

**Advocacy** — The customer refers new business. Typical triggers:
- High NPS score
- Participation in customer advisory board
- Referral program enrollment

The expansion trigger is a handoff point from CS to Sales. The CS team identifies the opportunity and either handles it (if it is within their scope) or hands it to an Account Executive. The handoff protocol (data transfer, timeline, feedback loop) is critical because expansion revenue is the fastest-growing and highest-margin revenue stream.

---

### 2. Process Maps

#### Customer Lifecycle Post-Sale

```mermaid
flowchart LR
    CLOSE[Closed Won] --> ONBOARD[Onboarding]
    ONBOARD --> ADOPT[Adoption]
    ADOPT --> EXPAND[Expansion]
    EXPAND --> RENEW[Renewal]
    RENEW --> ADOPT
    
    ONBOARD -.->|Failed| CHURN_RISK[At Risk]
    ADOPT -.->|Low Adoption| AT_RISK[At Risk]
    AT_RISK --> SAVE[Save Intervention]
    SAVE -->|Successful| ADOPT
    SAVE -->|Failed| CHURN[Churned]
    
    ADOPT -.->|Expansion Signal| EXPAND
    EXPAND -.->|CS Handoff| AE[AE Handled]
```

#### Onboarding Workflow

```mermaid
flowchart TD
    SIGN[Contract Signed] --> KICKOFF[Kickoff Call Scheduled]
    KICKOFF --> SUCCESS_PLAN[Success Plan Created]
    
    SUCCESS_PLAN --> MILESTONES{Define Milestones}
    MILESTONES --> M1[Account Config]
    MILESTONES --> M2[Data Import]
    MILESTONES --> M3[User Training]
    MILESTONES --> M4[First Value]
    MILESTONES --> M5[Go-Live]
    
    M1 --> D1{Due Date Met}
    M2 --> D2{Due Date Met}
    M3 --> D3{Due Date Met}
    M4 --> D4{Due Date Met}
    M5 --> D5{Due Date Met}
    
    D1 -->|Yes| TRACK[Track On Track]
    D1 -->|No| INTERVENE[CS Intervention]
    
    D2 -->|Yes| TRACK
    D2 -->|No| INTERVENE
    
    D3 -->|Yes| TRACK
    D3 -->|No| INTERVENE
    
    D4 -->|Yes| TRACK
    D4 -->|No| INTERVENE
    
    D5 -->|Yes| ACTIVE[Customer Active]
    D5 -->|No| INTERVENE
    
    INTERVENE --> REPLAN[Re-plan Milestones]
    REPLAN --> M1
    
    ACTIVE --> HEALTH[Health Score Tracking Begins]
```

#### Health Score Calculation

```mermaid
flowchart TD
    RAW[Raw Signals] --> CAT_SORT{Signal Category}
    
    CAT_SORT --> USAGE[Product Usage]
    CAT_SORT --> SUPPORT[Support]
    CAT_SORT --> RELATIONSHIP[Relationship]
    CAT_SORT --> FINANCIAL[Financial]
    
    subgraph Usage Signals
        U1[DAU / MAU Ratio]
        U2[Feature Adoption %]
        U3[Active Users / Licensed Users]
        U4[Session Frequency]
    end
    
    subgraph Support Signals
        S1[Ticket Volume]
        S2[Avg Response Time]
        S3[CSAT Score]
        S4[Escalation Count]
    end
    
    subgraph Relationship Signals
        R1[Executive Sponsor Engaged]
        R2[NPS Score]
        R3[QBR Participation]
        R4[Referral Activity]
    end
    
    subgraph Financial Signals
        F1[Payment Timeliness]
        F2[Contract Changes]
        F3[Expansion History]
        F4[Days to Renewal]
    end
    
    USAGE --- U1 & U2 & U3 & U4
    SUPPORT --- S1 & S2 & S3 & S4
    RELATIONSHIP --- R1 & R2 & R3 & R4
    FINANCIAL --- F1 & F2 & F3 & F4
    
    U1 & U2 & U3 & U4 --> SCORE_USG[Usage Score: 0-40]
    S1 & S2 & S3 & S4 --> SCORE_SUP[Support Score: 0-25]
    R1 & R2 & R3 & R4 --> SCORE_REL[Relationship Score: 0-20]
    F1 & F2 & F3 & F4 --> SCORE_FIN[Financial Score: 0-15]
    
    SCORE_USG --> TOTAL[Total Health Score: 0-100]
    SCORE_SUP --> TOTAL
    SCORE_REL --> TOTAL
    SCORE_FIN --> TOTAL
    
    TOTAL --> CLASSIFY{Classification}
    CLASSIFY -->|85-100| GREEN[Healthy]
    CLASSIFY -->|65-84| YELLOW[Watch]
    CLASSIFY -->|40-64| ORANGE[At Risk]
    CLASSIFY -->|0-39| RED[Critical]
    
    GREEN --> ACTION1[Standard Cadence]
    YELLOW --> ACTION2[Increased Engagement]
    ORANGE --> ACTION3[Executive Intervention]
    RED --> ACTION4[Save Team Deployed]
```

#### Renewal Cadence

```mermaid
flowchart TD
    T_MINUS_90[T-90 Days: Renewal Created] --> HEALTH_CHECK{Health Score Check}
    
    HEALTH_CHECK -->|Green| AUTO_PATH[Auto-Renew Path]
    HEALTH_CHECK -->|Yellow| MANAGED_PATH[Managed Renewal]
    HEALTH_CHECK -->|Red| SAVE_PATH[Save Intervention]
    
    subgraph Auto-Renew Path
        AUTO[Contract Auto-Renews] --> NOTIFY_CUST[Customer Notified]
        NOTIFY_CUST --> CONFIRM[Renewal Confirmed]
    end
    
    subgraph Managed Renewal
        REVIEW[CS Reviews Relationship] --> PROPOSAL[Prepare Renewal Proposal]
        PROPOSAL --> ENGAGE[Engage Customer]
        ENGAGE --> NEGOTIATE[Terms Discussed]
        NEGOTIATE --> SIGN[Renewal Signed]
    end
    
    subgraph Save Intervention
        TRIAGE[Rapid Health Assessment] --> PLAN[Save Plan Created]
        PLAN --> EXEC[Executive Sponsor Engaged]
        EXEC --> ESCALATE{Renewal Possible}
        ESCALATE -->|Yes| NEGOTIATE
        ESCALATE -->|No| CHURN[Churn]
    end
    
    T_MINUS_60[T-60 Days: Progress Check] --> MANAGED_PATH
    T_MINUS_60 --> SAVE_PATH
    
    T_MINUS_30[T-30 Days: Final Push] --> MANAGED_PATH
    T_MINUS_30 --> SAVE_PATH
```

#### Escalation Flow

```mermaid
flowchart TD
    TRIGGER[Escalation Triggered] --> ASSESS{Criticality}
    
    ASSESS -->|High - Revenue Impact > $100K| CRITICAL[Critical Escalation]
    ASSESS -->|Medium - Health Score Orange| ELEVATED[Elevated Escalation]
    ASSESS -->|Low - Health Score Yellow| STANDARD[Standard Escalation]
    
    CRITICAL --> C_ACTIONS[Exec Sponsor, VP CS, CRO Notified]
    C_ACTIONS --> C_PLAN[Save Plan within 48h]
    C_PLAN --> C_DAILY[Daily Progress Review]
    
    ELEVATED --> E_ACTIONS[CS Manager Assigned]
    E_ACTIONS --> E_PLAN[Intervention Plan within 1 Week]
    E_PLAN --> E_WEEKLY[Weekly Progress Review]
    
    STANDARD --> S_ACTIONS[CSM Escalates to Team Lead]
    S_ACTIONS --> S_PLAN[Action Items within 2 Weeks]
    S_PLAN --> S_REVIEW[Review at Next Team Meeting]
    
    C_DAILY --> RESOLVED{Resolved}
    E_WEEKLY --> RESOLVED
    S_REVIEW --> RESOLVED
    
    RESOLVED -->|Yes| CLOSE[Escalation Closed]
    RESOLVED -->|No| REASSESS[Re-assess Criticality]
    REASSESS --> ASSESS
```

---

### 3. Data Models

#### CS Data Object Model

```mermaid
erDiagram
    Account ||--o{ Subscription : has
    Subscription ||--o{ UsageRecord : generates
    Subscription ||--o{ RevenueSchedule : governed-by
    
    Account ||--o{ Contact : has
    Account ||--o{ Case : opens
    Contact ||--o{ Case : creates
    
    Account ||--|| HealthScore : has
    HealthScore ||--|{ HealthComponent : composed-of
    
    Account ||--o{ SuccessPlan : has
    SuccessPlan ||--o{ SuccessMilestone : contains
    
    Account ||--o{ Renewal : has
    Renewal ||--|| Opportunity : is
    
    Account ||--o{ NPSResponse : receives
    Account ||--o{ Escalation : has
```

#### Health Score Model

| Object | Key Fields | Purpose |
|--------|------------|---------|
| HealthScore | Account ID, Score, Category, Calculation Date, Model Version | Aggregate health metric |
| HealthComponent | Health Score ID, Component Name, Raw Value, Weighted Score, Trend | Individual signal contribution |
| UsageSummary | Account ID, Period, DAU, MAU, Active Users, Feature Usage %, Session Count | Product usage aggregate |
| SupportSummary | Account ID, Period, Ticket Count, Avg Response Time, CSAT, Escalation Count | Support interaction aggregate |
| RelationshipSummary | Account ID, Period, NPS, Executive Engaged, QBR Held, Referral Given | Relationship aggregate |
| FinancialSummary | Account ID, Period, Payment Status, Days Overdue, Contract Changes, Expansion Amount | Financial aggregate |

#### Health Component Weights Configuration

| Component | Weight | Data Source | Refresh Frequency |
|-----------|--------|-------------|-------------------|
| Login Frequency | 15% | Product analytics | Daily |
| Feature Adoption | 10% | Product analytics | Weekly |
| Active User Ratio | 15% | Product analytics | Weekly |
| Support Ticket Volume | 10% | CRM / Support system | Daily |
| Support CSAT | 10% | Support system | Per ticket |
| NPS Score | 10% | Survey platform | Quarterly |
| Executive Engagement | 5% | CRM | Per event |
| QBR Attendance | 5% | CRM | Quarterly |
| Payment Timeliness | 10% | Billing system | Monthly |
| Contract Stability | 5% | Billing / CRM | Monthly |
| Expansion History | 5% | CRM | Per event |

#### Success Plan and Milestone Objects

| Field | Type | Purpose |
|-------|------|---------|
| SuccessPlan ID | Auto-number | Unique identifier |
| Account ID | Lookup | Customer |
| Start Date | Date | Plan start |
| Target End Date | Date | Expected completion |
| Status | Picklist | Active / Completed / Overdue / Cancelled |
| Owner | Lookup | Responsible CSM |
| Objective | Long Text | What the customer wants to achieve |

| Milestone Field | Type | Purpose |
|-----------------|------|---------|
| Milestone ID | Auto-number | Unique identifier |
| Success Plan ID | Lookup | Parent plan |
| Name | Text | Milestone title |
| Due Date | Date | Target completion |
| Completion Date | Date | Actual completion |
| Status | Picklist | Not Started / In Progress / Completed / Overdue |
| Dependencies | Multi-select | Prerequisite milestone IDs |

#### Renewal Object

| Field | Type | Purpose |
|-------|------|---------|
| Renewal ID | Auto-number | Unique identifier |
| Contract ID | Lookup | Renewing contract |
| Account ID | Lookup | Customer |
| Renewal Date | Date | Contract expiry |
| Renewal Type | Picklist | Auto-Renew / Negotiated / At Risk |
| Forecast Category | Picklist | Commit / Upside / At Risk / Lost |
| Renewal Amount | Currency | Expected renewal value |
| Health Score at Review | Number | Health score snapshot |
| CSM Recommendation | Picklist | Renew / Modify / Non-Renew |
| Executive Sponsor | Lookup | Engaged executive |
| Notes | Long Text | Renewal strategy and risks |

---

### 4. Metrics

#### Retention Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Gross Revenue Retention (GRR) | (Beginning ARR - Churn - Contraction) / Beginning ARR | > 90% |
| Net Revenue Retention (NRR) | (Beginning ARR - Churn - Contraction + Expansion) / Beginning ARR | > 110% |
| Logo Retention Rate | Customers retained / Total customers at period start | > 85% |
| Dollar Churn Rate | Churned ARR / Beginning ARR | < 10% |
| Gross Churn Rate | Churned customers / Total customers at period start | < 15% |

#### GRR vs. NRR — Understanding the Difference

GRR and NRR are the two most important CS metrics. They are often confused but tell very different stories.

```
GRR = (Beginning ARR - Churn - Contraction) / Beginning ARR
NRR = (Beginning ARR - Churn - Contraction + Expansion) / Beginning ARR

Example:
Beginning ARR: $10M
Churned ARR:    $500K
Contraction:    $300K
Expansion:      $1.2M

GRR = ($10M - $500K - $300K) / $10M = 92%
NRR = ($10M - $500K - $300K + $1.2M) / $10M = 104%
```

A high GRR (low churn) with low NRR means retention is stable but expansion is missing. A low GRR with high NRR means the company is losing customers but expanding the ones that stay, which is unsustainable.

#### Adoption Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| DAU/MAU Ratio | Daily active users / Monthly active users | > 30% |
| Feature Adoption Rate | % of customers using each feature / % expected | > 80% per key feature |
| Time-to-First-Value | Days from sign to first value milestone | < 14 days |
| Onboarding Completion Rate | % of customers completing all milestones | > 80% |
| Active User Ratio | Active users / Licensed users | > 70% |
| Power User % | % of users with daily engagement | > 20% |

#### Health Score Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Health Score Coverage | % of accounts with current health score | > 95% |
| Green Account % | % of accounts scored as Healthy | > 60% |
| Red Account % | % of accounts scored as Critical | < 10% |
| Health Score Accuracy | Actual retention by health band vs. predicted | ±10% |
| Escalation Response Time | Hours from red score to escalation action | < 24 hours |

#### Effectiveness Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Renewal Rate | Renewed customers / Customers due for renewal | > 90% |
| Expansion Rate | Expansion revenue / Beginning ARR | > 15% |
| Average Expansion ACV | Average value of upsell/cross-sell per account | > 10% of existing ACV |
| CSM Cost per Account | Total CS team cost / Number of accounts | Depends on ACV |
| CSM-to-Account Ratio | Number of accounts per CSM | 50-200 (varies by ACV) |
| Save Rate | Customers saved from churn / At-risk accounts | > 40% |

#### Leading Indicator Metrics

| Metric | Definition | Leading Indicator For |
|--------|------------|----------------------|
| Weekly Login Rate | % of accounts with login in last 7 days | Usage decline → churn |
| Support Ticket Trend | Ticket volume change vs. prior period | Escalating issues → churn |
| Time Since Last QBR | Days since last business review | Relationship neglect → churn |
| NPS Trend | NPS change vs. prior period | Sentiment decline → churn |
| Contract Modifications | Mid-term change frequency | Customer uncertainty → churn |

---

### 5. Case Studies

#### Case Study: DataFlow's Retention Turnaround

*This case continues from Chapter 3, where DataFlow fixed its onboarding bottleneck.*

**Background**

After DataFlow reduced time-to-first-value from 23 days to 6 days, 30-day retention improved from 72% to 91%. But 90-day retention remained below target at 78%. Customers who passed onboarding were still churning within the first three months.

**The Problem**

RevOps analyzed the post-onboarding data:

- 60% of customers who churned in months 2-3 had healthy login metrics but limited feature adoption
- Specifically, customers were logging in but only using the basic data sync feature
- Advanced features (automated workflows, custom reporting, API integrations) had < 30% adoption
- Customers who adopted 3+ features had 96% 90-day retention vs. 65% for single-feature users
- There was no structured adoption program after onboarding — customers were left to discover features on their own

**Intervention**

1. **60-day adoption program** — A structured program with weekly milestones:
   - Week 1: Complete onboarding (existing)
   - Week 2: First automated workflow configured
   - Week 3: Custom report created
   - Week 4: API integration tested (for technical users)
   - Weeks 5-8: Feature depth — advanced usage of adopted features

2. **Feature adoption tracking** — Product analytics were instrumented to track feature usage per account. CSMs received weekly reports showing which features each account had and had not adopted.

3. **Trigger-based training** — When a customer had not used a key feature within 14 days of onboarding, an automated email with a training video was sent. No action after 21 days triggered a CSM outreach.

4. **Feature adoption scoring** — Added to the health score model. Accounts below 50% feature adoption after 60 days were automatically flagged as At Risk.

5. **Customer community** — Launched a customer community where power users shared workflows and templates. Feature adoption correlated with community participation.

**Result**

- 90-day retention improved from 78% to 92%
- Feature adoption (3+ features) increased from 30% to 65%
- NRR increased from 98% to 108% as expanded accounts began adopting more features
- The 60-day adoption program became the standard post-sale motion for all new customers

#### Case Study: GrowthPath's Health Score Transformation

*This case continues from Chapter 4, where GrowthPath implemented a pod-based GTM architecture.*

**Background**

GrowthPath's pod structure (SMB, Mid-Market, Enterprise) improved sales efficiency, but post-sale operations remained a single CS team serving all segments. The CS team was overwhelmed — SMB customers needed minimal support, while enterprise customers required deep engagement. Without segmentation, the CS team could not prioritize effectively.

**The Problem**

The CS team had 1,200 accounts and 8 CSMs. Every CSM managed 150 accounts spanning all segments. The team used a simple green/yellow/red scoring system based on login frequency, but the scoring was not predictive:

- 70% of accounts were green — the system did not differentiate between healthy and merely active
- Accounts that churned were categorized as green 40% of the time in the quarter before churn
- CSMs had no objective basis for prioritizing their daily work

**Intervention**

RevOps built a multi-dimensional health score model:

1. **Signals identified** — Four categories with 12 signals (product usage, support, relationship, financial)

2. **Segmented thresholds** — Different thresholds by segment:
   - SMB: Usage weighted 50%, support 15%, relationship 20%, financial 15%
   - Mid-Market: Usage 40%, support 20%, relationship 25%, financial 15%
   - Enterprise: Usage 30%, support 25%, relationship 30%, financial 15%

3. **Validation** — The model was back-tested against 18 months of historical data. It predicted churn with 82% accuracy vs. 55% for the previous login-only model.

4. **Automated workflows** — Health score thresholds triggered specific actions:
   - Yellow: Automated check-in email from CSM
   - Orange: CSM must schedule a call within 5 days
   - Red: Executive intervention, VP CS assigned

5. **CSM dashboard** — Each CSM received a daily prioritized list of accounts by health score, with recommended next actions for each at-risk account.

**Result**

- Churn rate decreased from 8% to 4.5% within two quarters
- Red accounts reduced from 15% to 6% of the book of business
- CSMs reported saving 2+ hours per day on prioritization decisions
- The health score model became the foundation for renewal forecasting — accounts with descending scores were flagged for executive attention before churn was imminent

---

### 6. Executive View

Customer Success Operations is the system that ensures the revenue the company worked so hard to acquire is not quietly leaking out the back door.

For the CEO, CRO, and CFO, the critical questions are:

**What is our NRR and GRR, and are they improving?** These are the two most important CS metrics. GRR tells you whether your product is sticky. NRR tells you whether your business model is growing. A company with GRR of 95% and NRR of 115% has a fundamentally different growth trajectory than one with GRR of 85% and NRR of 95%. The executive should track these monthly and understand the drivers of each.

**Do we know who is at risk before they leave?** If the first sign of churn is the customer saying "we are not renewing," the CS system has failed. Leading indicators — declining usage, decreased engagement, support escalation trends — should predict churn 30-90 days in advance. The executive should ask: what percentage of churned customers were flagged as at risk in the previous quarter? If the answer is under 80%, invest in health scoring.

**Is onboarding a competitive advantage?** Time-to-first-value is the strongest leading indicator of long-term retention. If customers are not reaching value quickly, they will not stay. The executive should know TTFV by segment and track its trend monthly. Every day of reduction in TTFV has a measurable impact on retention and LTV.

**Are we expanding accounts or just replacing them?** A company that acquires $10M in new business but churns $8M is not growing sustainably. The executive should track the ratio of expansion revenue to churned revenue. A ratio above 1:1 means the existing customer base is a growth engine. Below 1:1 means growth depends entirely on new business, which is the most expensive path to growth.

**Is CS a cost center or a profit center?** In most companies, CS is funded as a cost center — a necessary expense to keep customers happy. In the best companies, CS is a profit center because expansion revenue exceeds the cost of the CS team. The executive should track the CS return on investment: (Expansion Revenue - CS Cost) / CS Cost.

For the customer success organization, the ultimate metric is not customer satisfaction. It is customer outcome achievement — the percentage of customers who achieve their desired outcome from the product. Everything else — usage, engagement, NPS — is a proxy for this.

---

### 7. RevOps View

For the RevOps operator, CS Ops is the newest and least standardized operations discipline. It requires building systems and processes that most organizations have not yet formalized.

**Onboarding as a Product**

Onboarding should be treated as a product, not a process. It has a user experience, a flow, milestones, and conversion metrics. The RevOps approach:

- Define the onboarding funnel with stages (Signed → Kickoff → Config → Training → First Value → Go-Live)
- Track conversion rates between each stage
- Measure time between stages
- Identify drop-off points (where do customers fail to progress)
- A/B test onboarding interventions

**Health Score as a Predictor**

The health score model requires ongoing scientific discipline:
- Start with hypotheses about what signals predict retention
- Build a simple weighted model
- Validate against historical data — does the score actually predict churn?
- Refine based on prediction accuracy
- Recalibrate quarterly as product and market evolve

A health score that never changes is not a health score. It should be dynamic, with components that update daily or weekly.

**Implementation Checklist**

| Component | RevOps Deliverable |
|-----------|--------------------|
| Onboarding flow | Milestone definitions, automated task generation, progress dashboards |
| Success plan template | Standardized plan per segment with configurable milestones |
| Health score model | Signal selection, weight configuration, calculation engine, band thresholds |
| Health score dashboard | Account-level score, component breakdown, trend, comparison to segment |
| Renewal tracking | Renewal opportunity automation, forecast categories, health score snapshot |
| Expansion trigger framework | Trigger definitions, automated notification, handoff protocol |
| Escalation workflows | Escalation criteria, routing rules, SLA framework, progress tracking |
| CS performance dashboard | Book of business health, CSM activity, renewal pipeline, expansion metrics |

**Common Pitfalls**

- **Health score as a vanity metric** — A model that produces 90% green accounts is not useful. The score should create honest differentiation. Calibrate so that distribution is roughly 60% green, 20% yellow, 15% orange, 5% red.
- **Over-complex onboarding** — Too many milestones, too much data entry, too many required steps. The onboarding process should accelerate value delivery, not add overhead.
- **CSM as universal owner** — CSMs cannot be responsible for everything post-sale. Define clear boundaries between CS, Support, and Sales. CSMs should focus on proactive engagement, not reactive ticket handling.
- **Renewals as an afterthought** — If renewal management starts 30 days before expiry, the company is hoping, not managing. The renewal process should begin 90 days out with health review and risk assessment.
- **No handoff back to Sales** — Expansion opportunities identified by CS must have a clear handoff process. Without it, expansion revenue will be ad-hoc and inconsistent.

**CS Ops Maturity Model**

| Level | Characteristics |
|-------|----------------|
| Level 1: Reactive | No health score, manual onboarding, reactive support, spreadsheets for renewals |
| Level 2: Defined | Standard onboarding process, basic health score (1-2 signals), renewal calendar |
| Level 3: Measured | Multi-signal health score, onboarding conversion tracking, renewal forecasting |
| Level 4: Proactive | Predictive health score, automated triggers for adoption/expansion, segmented renewal cadence |
| Level 5: Optimized | AI-driven health prediction, automated intervention sequencing, expansion as a predictable revenue stream |

The operator's goal is to advance the organization through this maturity model, building the systems and data foundations at each level that enable the next level.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A company has $10M starting ARR, lost $800K to churn, saw $200K in contraction, gained $1.5M from 
   new customers, and $600K from expansion. What is the NRR?
   - a) 96%
   - b) 98%
   - c) 106%
   - d) 108%

2. A customer with an annual contract at $50K logs in daily, has opened 0 support tickets this 
   quarter, and responded to an NPS survey with a 9. Their CSM is concerned about renewal risk. 
   What does this suggest about the health score model?
   - a) The model is accurate — the customer is clearly healthy
   - b) The model may overweight product usage and underweight relationship signals
   - c) The customer needs a higher-tier plan
   - d) The NPS score should be removed from the model

3. A company runs a 90-day renewal motion starting at T-90. At T-60, the customer has not engaged 
   with the renewal manager, has not logged in for 30 days, and has an open support escalation. 
   What should the renewal status be?
   - a) On track — still 60 days left
   - b) At risk — requires immediate executive intervention
   - c) Auto-renew — the contract has an auto-renewal clause
   - d) Won — ignore the signals

4. A CS team measures time-to-first-value (TTFV) at 45 days. Industry benchmark is 14 days. 
   Which of the following would likely have the greatest impact on TTFV?
   - a) Reducing the product price
   - b) Redesigning the onboarding sequence to deliver a quick win in the first week
   - c) Hiring more CSMs
   - d) Sending weekly newsletters

5. A company with 88% GRR and 112% NRR sees GRR drop to 84% while NRR stays at 112%. 
   What does this divergence indicate?
   - a) Customers are expanding faster than ever
   - b) Logo churn is increasing but expansion revenue from remaining customers is masking the loss
   - c) The calculation is wrong
   - d) Pricing is too low

#### 8.2 Hands-On Exercises

#### Exercise 10.1: Design a Health Score Model

A B2B SaaS company sells a collaboration platform to mid-market companies ($50-200M revenue). 
  The platform has 8 core features. Average ACV is $40K. Average contract term is 12 months. 
  Current NRR is 98%. GRR is 88%.

Design a health score model with:
1. Four signal categories with specific signals in each
2. Weight allocation per category (justify the weights)
3. The formula for calculating each component score
4. Health band thresholds (what scores map to Green/Yellow/Orange/Red)
5. The specific action triggered at each health band
6. A plan for validating the model against historical data

#### Exercise 10.2: Calculate GRR and NRR

A company has the following annual data:

| Category | Amount |
|----------|--------|
| Beginning ARR | $25,000,000 |
| Churned ARR (customers who cancelled) | $1,750,000 |
| Contraction ARR (existing customers who downgraded) | $625,000 |
| Expansion ARR (upsells + cross-sells) | $3,200,000 |
| New ARR (new customers) | $5,500,000 |

Calculate:
1. GRR
2. NRR (excluding new business)
3. Net New ARR
4. Logo retention rate if the company had 400 customers at the start of the year and lost 45
5. The impact on NRR of a 10% improvement in contraction (reduce contraction by 10% of its current 
   value)
6. The impact on NRR of a 10% improvement in expansion

#### Exercise 10.3: Design a Renewal Cadence

A company has 5,000 customers across three segments:
- SMB: 3,500 customers, $5K ACV, 82% GRR, annual contracts
- Mid-Market: 1,200 customers, $25K ACV, 90% GRR, annual contracts
- Enterprise: 300 customers, $150K ACV, 95% GRR, multi-year contracts

The CS team has 25 CSMs. Currently, all renewals are handled manually starting 30 days before expiry. 
  The company wants to move to a segmented renewal cadence.

Design a renewal management process including:
1. The timeline for each segment (when does the renewal process start)
2. The automated vs. manual activities at each timeline point
3. The renewal forecasting process (frequency, categories, accuracy targets)
4. The escalation matrix for at-risk renewals
5. The CSM capacity implications of the new cadence

#### Exercise 10.4: Build an Expansion Trigger Framework

A company wants to increase NRR from 105% to 120% by improving expansion motions. 
  The head of CS believes the biggest opportunity is identifying upsell triggers earlier.

Identify 10 specific triggers (signals) that indicate a customer is ready for an expansion 
  conversation. For each trigger, specify:
1. The signal (what data point)
2. The data source
3. The CSM action when the trigger fires
4. Whether the expansion should be handled by CS or handed off to Sales
5. The expected win rate for that trigger type

---

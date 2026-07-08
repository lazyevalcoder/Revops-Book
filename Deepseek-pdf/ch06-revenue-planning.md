# Part II: Revenue Organization Design

## Chapter 6: Revenue Planning

---

**Key Outcomes:**
- Achieve revenue targets predictably through data-driven capacity, quota, headcount, and budget planning
- Eliminate the "reacting to outcomes" cycle by designing explicit investment choices before the fiscal year begins
- Optimize CAC ratios by aligning headcount ramp curves, hiring timing, and budget allocation to the revenue plan
- Ensure quota fairness and attainability across territories, reducing turnover from unachievable targets
- Maintain plan relevance through rolling forecasts and quarterly updates that respond to market changes

---

### 1. Concepts

#### Why Revenue Planning Matters

Revenue planning is the process of determining how much revenue the company will generate, how it will be generated, and what resources are required to generate it. It is distinct from financial planning (which focuses on expense management and cash flow) because it is forward-looking and growth-oriented.

Without revenue planning, a company reacts to outcomes rather than designing them. The planning process forces leadership to make explicit choices about where to invest, who to hire, and what to prioritize.

#### The Annual Planning Cycle

Revenue planning follows a predictable annual cycle that aligns with the fiscal year:

1. **Strategic context** (Q3) — Board and executive team establish strategic priorities, growth targets, and market assumptions.
2. **Capacity planning** (Q3-Q4) — Determine the headcount, tools, and budget required to achieve targets.
3. **Quota planning** (Q4) — Set individual and team revenue targets informed by capacity and market opportunity.
4. **Headcount planning** (Q4) — Define hiring plans, start dates, and ramp times.
5. **Budget planning** (Q4) — Allocate spending across functions, tools, and programs.
6. **Operational readiness** (Late Q4/Early Q1) — Configure systems, build reports, load quotas, train teams.

The planning window is typically 4-6 months for companies on a calendar fiscal year, though rolling forecasts and quarterly updates keep the plan current throughout the year.

#### Capacity Planning

Capacity planning answers the question: how many people do we need to achieve the revenue target?

The core formula is:

```
Required Headcount = (Revenue Target / Average Rep Productivity) × Attrition Buffer
```

Average rep productivity considers:
- **Ramp time** — New hires take 3-9 months to reach full productivity
- **Attainment rate** — Average percentage of quota achieved (typically 60-70% for a well-designed plan)
- **Attrition** — Annual sales rep turnover (typically 15-25%)

Example: A company targeting $50M in new ARR with an average rep productivity of $1M per fully-ramped rep, 80% attainment, and 20% attrition:

```
Fully-ramped reps needed: $50M / ($1M × 80%) = 62.5 → 63 reps
Total headcount needed (attrition-adjusted): 63 / (1 - 20%) = 78.75 → 79 reps
```

#### Ramp-Adjusted Hiring Calculation

When the team includes new hires still ramping, the total hires required exceeds the steady-state headcount. A rep with 6-month ramp (linear 0 to full productivity) contributes approximately 0.75 FTE in year 1: months 1-3 at ~50% + months 4-6 at ~75% + months 7-12 at 100% = 9 months of productive output.

```
Step 1 — Attrition-adjusted need: Target FTE / (1 - Attrition Rate)
Step 2 — Ramp-adjusted hires: Step 1 result / Average Year-1 FTE per new hire
```

**Example.** Need 40 fully-ramped reps, 18% attrition, 6-month ramp (0.75 FTE per new hire):
```
Step 1: 40 / (1 - 0.18) = 48.8 → 49 reps needed after attrition
Step 2: 49 / 0.75 = 65.3 → approximately 64 hires needed in year 1
```

The gap between 40 and 64 — a 60% margin — is the combined cost of attrition and ramp time. Organizations that ignore this margin consistently under-hire and miss revenue targets.

Capacity planning must be done at the segment level because productivity varies significantly by segment. An enterprise rep at $500K ACV per deal has a different capacity profile than an SMB rep at $15K ACV.

#### Quota Planning

Quota planning distributes the revenue target across the sales organization. The key principles:

- **Fairness** — Reps in similar territories with similar account potential should have similar quotas
- **Achievability** — If no rep attains quota, the plan is broken. Industry benchmarks suggest 60-70% of reps should achieve quota
- **Stretch** — Quotas should require effort but be achievable. A quota that 100% of reps exceed is too low
- **Transparency** — The methodology for setting quotas should be explainable

Quota allocation methods:

| Method | Approach | Best For |
|--------|----------|----------|
| Top-down | Total target divided by number of reps | Simple organizations, uniform territories |
| Bottom-up | Sum of individual territory potential | Complex organizations, varied territories |
| Hybrid | Top-down target informed by bottom-up analysis | Most companies |
| Market-based | Quota = territory TAM × target market share | Land-grab scenarios |
| Historical + Growth | Previous year attainment × growth factor | Mature, stable markets |

#### Headcount Planning

Headcount planning determines not just how many people to hire, but when.

Start dates are critical because of ramp time. A rep hired in Q1 will contribute to Q3 and Q4 pipeline. A rep hired in Q3 may not contribute meaningfully until the following year.

The hiring plan must account for:
- **Ramp curve** — Percentage of full productivity by month after start
- **Seasonality** — When does the company typically see peak hiring availability
- **Training capacity** — How many new hires can be onboarded simultaneously
- **Budget timing** — When headcount costs hit the P&L

#### Budget Planning

Revenue budget planning covers:
- **Sales cost** — Salaries, commissions, bonuses, stock-based compensation
- **Marketing cost** — Campaign spend, content creation, events, tools
- **CS cost** — Salaries and tools for customer-facing post-sale teams
- **RevOps cost** — Salaries, tools, data subscriptions, consulting
- **Tech stack** — CRM, marketing automation, sales engagement, CS platform, analytics

The key relationship is the CAC ratio — for every dollar of new ARR, how much is spent on acquisition?

---

### 2. Process Maps

#### Annual Revenue Planning Flow

```mermaid
flowchart TD
    A[Strategic Context - Q3] --> B[Market Analysis]
    B --> C[Revenue Target Setting]
    C --> D[Capacity Planning]
    D --> E[Quota Planning]
    E --> F[Headcount Planning]
    F --> G[Budget Planning]
    G --> H[Operating Model Design]
    H --> I[System Configuration]
    I --> J[Plan Launch - Q1]
    
    K[Quarterly Review - Q1] --> L[Adjust Forecast]
    L --> M[Update Capacity]
    M --> N[Recalibrate Quota]
    N --> K
```

#### Capacity Planning Model

```mermaid
flowchart LR
    A[Revenue Target] --> B{Segment Split}
    B --> C[Enterprise: $30M]
    B --> D[Mid-Market: $15M]
    B --> E[SMB: $5M]
    
    C --> C1[Enterprise ACV: $150K]
    C --> C2[Enterprise Win Rate: 25%]
    C --> C3[Enterprise Cycle: 9 months]
    
    C1 --> C4[Deals needed: 200]
    C2 --> C4
    C3 --> C5[Pipeline needed: $120M]
    C4 --> C5
    
    C5 --> C6[Enterprise Reps: 20]
```

#### Quota Setting Process

```mermaid
flowchart TD
    INPUT[Revenue Target by Segment] --> ANALYSIS{Territory Analysis}
    ANALYSIS --> HIST[Historical Attainment]
    ANALYSIS --> TAM[Territory TAM]
    ANALYSIS --> PIPELINE[Existing Pipeline]
    ANALYSIS --> TENURE[Rep Tenure and Ramp]
    
    HIST --> QUOTA[Initial Quota Assignment]
    TAM --> QUOTA
    PIPELINE --> QUOTA
    TENURE --> QUOTA
    
    QUOTA --> REVIEW{Leadership Review}
    REVIEW -->|Approve| LOAD[Load in CRM]
    REVIEW -->|Adjust| QUOTA
    LOAD --> COMM[Communicate to Team]
```

#### Ramp Curve Model

```mermaid
flowchart LR
    M1[Month 1: 0%] --> M2[Month 2: 10%]
    M2 --> M3[Month 3: 25%]
    M3 --> M4[Month 4: 40%]
    M4 --> M5[Month 5: 55%]
    M5 --> M6[Month 6: 70%]
    M6 --> M7[Month 7: 85%]
    M7 --> M8[Month 8+: 100%]
```

---

### 3. Data Models

#### Revenue Planning Data Model

```mermaid
erDiagram
    RevenuePlan ||--|{ PlanLineItem : contains
    PlanLineItem ||--|| Segment : for
    PlanLineItem ||--|| Territory : allocated-to
    Territory ||--|| Quota : has
    Quota ||--|| User : assigned-to
    User ||--|{ AttainmentRecord : generates
    AttainmentRecord ||--|| PlanLineItem : tracks
    
    RevenuePlan ||--|{ HeadcountPlan : includes
    HeadcountPlan ||--|| Role : defines
    HeadcountPlan ||--|| Month : scheduled
    
    RevenuePlan ||--|{ BudgetLine : includes
    BudgetLine ||--|| Department : for
    BudgetLine ||--|| Category : classified-by
```

#### Core Planning Objects

| Object | Key Fields | Purpose |
|--------|------------|---------|
| RevenuePlan | Fiscal Year, Status (Draft/Approved), Total Target | Top-level plan container |
| PlanLineItem | Segment, Product Line, Quarter, Amount | Granular revenue breakdown |
| Quota | User, Period, Amount, Type (New/Expansion/Renewal) | Individual targets |
| HeadcountPlan | Role, Department, Month, Headcount, Cost per Hire | Staffing plan |
| BudgetLine | Department, Category, Quarter, Amount | Spending allocation |
| CapacityModel | Segment, ACV, Win Rate, Cycle Length, Rep Count | Capacity calculation inputs |

#### Quota Attainment Tracking

| Field | Source | Frequency |
|-------|--------|-----------|
| Quota Amount | CRM Quota object | Annual |
| Closed Revenue | CRM Opportunity + Billing | Real-time |
| Weighted Pipeline | CRM Opportunity × Stage Probability | Weekly |
| Attainment % | Closed Revenue / Quota | Real-time |
| Days in Quarter Elapsed | System date | Daily |
| Pace Required | (Quota - Closed) / Days Remaining × Days in Period | Daily |

---

### 4. Metrics

#### Planning Quality Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Attainment Distribution | % of reps at each attainment bracket | 60-70% at or above 80% of quota |
| Forecast Accuracy | (Actual Revenue / Forecasted Revenue) | >85% at quarter end |
| Quota Achievability | % of reps who achieve quota | 50-70% |
| Ramp Time Accuracy | Planned vs. actual time to full productivity | ±1 month |

#### Efficiency Metrics

| Metric | Formula |
|--------|---------|
| Revenue per Fully-Loaded Rep | Total Revenue / Total Sales Cost |
| CAC Ratio | (Sales + Marketing Cost) / New ARR |
| Plan-to-Actual Variance | (Actual Revenue - Plan) / Plan |
| Hire-to-Productivity Time | Days from start date to first closed deal |

#### Predictive Planning Metrics

| Metric | Definition |
|--------|------------|
| Coverage Ratio | Weighted Pipeline / Remaining Quota |
| Capacity Utilization | Actual Headcount / Budgeted Headcount |
| Ramp Impact | % of team that is ramping (target <20%) |
| Attrition Rate | Voluntary departures / Total headcount |

---

### 5. Case Studies

#### Case Study: FinServe's Broken Quota System

**Background**

FinServe, a $150M ARR financial technology company, had a long-standing practice of setting quotas based on negotiation. Each year, the VP of Sales met individually with each rep and negotiated a number. Senior reps negotiated lower quotas. Newer reps lacked the leverage to negotiate.

**The Problem**

After years of this system, the data revealed:
- Top 20% of reps (by tenure) held 45% of the total quota but produced 35% of the revenue
- Bottom 30% of reps (by tenure) held 20% of quota but produced 30% of revenue
- 40% of reps exceeded 100% attainment, but overall company attainment was only 78%
- The company was overpaying commission to tenured reps with easy quotas while underpaying newer reps with harder quotas

**Intervention**

RevOps implemented a data-driven quota system:
1. Every territory was scored on TAM, existing pipeline, installed base, and competitive density
2. Quotas were calculated using a weighted formula: 40% territory TAM + 30% historical attainment + 20% pipeline coverage + 10% strategic importance
3. Quota negotiation was replaced by a formal appeal process with objective criteria
4. A quarterly review cycle was established to adjust for market changes

**Result**

Within two quarters:
- Attainment distribution normalized — 65% of reps now between 80-110% attainment
- Total company revenue increased 12% without adding headcount
- Sales team satisfaction scores improved — even reps whose quotas increased felt the system was fairer

#### Case Study: CloudBase's Ramp Miscalculation

**Background**

CloudBase, a $80M ARR cloud infrastructure company, planned to hire 20 new AEs for the fiscal year. The plan assumed a 4-month ramp with reps reaching 50% productivity by month 4 and full productivity by month 8.

**Reality**

After 6 months:
- Average actual ramp time was 7.3 months to 50% productivity
- Only 3 of 20 new hires had closed their first deal within 4 months
- The company fell $4M short of the revenue target — entirely attributable to the ramp gap

**RevOps Analysis**

The RevOps team identified three causes:
1. The ramp model was based on a simpler product. CloudBase had added two new products that required additional training.
2. New hires were given the same quota as tenured reps despite having no pipeline.
3. The onboarding program was 2 weeks when competitors had 6-8 week programs.

**Remediation**

RevOps rebuilt the ramp model:
- Extended the ramp period to 8 months with graduated quotas (20% → 40% → 60% → 80% → 100%)
- Created a 6-week onboarding program with certification milestones
- Assigned a mentor to each new hire for the first 6 months
- Modified the commission plan to pay a base salary supplement during ramp

---

### 6. Executive View

Revenue planning is the mechanism through which strategy becomes operational reality. A strategic plan without a revenue plan is a wish.

For the CEO, the critical questions are:

**Does our plan reflect reality or hope?** The most common mistake in revenue planning is optimistic bias. Plans assume every rep will hit quota, every hire will ramp on time, and every deal will close. A good plan accounts for variance — it has buffers, contingency plans, and downside scenarios.

**Can we explain the math?** A revenue plan should be transparent. Anyone in the organization should be able to understand how the target breaks down into headcount, quota, and pipeline requirements. If the math does not work at a granular level, the plan is not a plan — it is a target with no path.

**Are we investing ahead of the curve or behind it?** The timing of investment is critical. If a company hires after the revenue is booked, growth stalls. If it hires too far ahead, margins suffer. The right approach is to invest in capacity based on leading indicators of demand — pipeline creation, demo requests, trial signups.

**What happens if we miss?** Every plan should have a contingency framework. If revenue is tracking 10% below plan by mid-Q2, what actions are triggered? Reduced hiring? Increased marketing spend? Price adjustments? A plan without downside scenarios is fragile.

For the executive team, the planning process is as valuable as the plan itself. The discussions about assumptions, trade-offs, and priorities build alignment that persists throughout the year.

---

### 7. RevOps View

For the RevOps operator, revenue planning is the most complex and time-sensitive operational cycle of the year.

**The Planning Calendar**

| Timeframe | Activity | RevOps Deliverable |
|-----------|----------|--------------------|
| August | Strategic context gathering | Market data pack, historical performance analysis |
| September | Target setting | Capacity models, scenario analysis |
| October | Quota development | Territory analysis, quota model, fairness analysis |
| November | Budget development | Tool renewal analysis, headcount cost modeling |
| December | System readiness | CRM quota loading, report creation, training materials |
| January | Launch | Plan documentation, team communications, enablement sessions |
| Ongoing | Monitoring | Attainment tracking, forecast updates, variance analysis |

**System Configuration**

Before the fiscal year starts, RevOps must configure:
- Quota objects in CRM (with start/end dates, amounts, and types)
- Territory and team structures
- Forecast categories and pipeline views
- Dashboard and report templates for attainment tracking
- Commission plan inputs (rates, accelerators, caps)
- Approval workflows for over-quota deals

**Common Planning Pitfalls**

- **Sandbagging** — Reps intentionally lowball forecasts to set easier targets. Mitigation: use historical data and territory analysis to independently validate quotas.
- **Hockey-stick hiring** — Assuming new hires will contribute in the quarter they are hired. Mitigation: apply realistic ramp curves.
- **One-number planning** — Setting a single revenue target without segmenting by source (new, expansion, renewals). Mitigation: build the plan as a sum of its parts.
- **Static planning** — Treating the plan as fixed once approved. Mitigation: implement quarterly re-forecasting with formal revision cycles.
- **Ignoring capacity constraints** — Setting targets that exceed the organization's ability to execute. Mitigation: validate targets against historical productivity benchmarks.

**Tools and Templates**

The RevOps team should maintain a planning workbook that includes:
- Capacity model with adjustable inputs
- Quota model with territory scoring
- Headcount model with ramp curves
- Budget model with cost assumptions
- Scenario comparison (best case, base case, worst case)

The workbook should be version-controlled and have a clear audit trail. When someone asks "why was the quota set at $1.2M?", the RevOps team should be able to trace the calculation back to its inputs.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A $100M ARR company targeting 25% growth calculates it needs 40 fully-ramped reps. 
   With 18% attrition and 6-month ramp time, approximately how many total hires are needed in year 
   1?
   - a) 40
   - b) 47
   - c) 55
   - d) 64

2. A company sets quotas at $1.2M per rep. Historical data shows 65% of reps hit at least 80% of 
   quota, 30% hit 100%, and 5% exceed 120%. What does this distribution suggest about quota 
   fairness?
   - a) Quotas are too low
   - b) Quotas are reasonable — 60-70% achieving near-target is healthy
   - c) Quotas are too high
   - d) The sales team is underperforming

3. A company overassigns quotas by 15% (total quotas = 115% of target). 
   If the target is $50M, what is the total quota pool?
   - a) $50.0M
   - b) $55.0M
   - c) $57.5M
   - d) $65.0M

4. A plan allocates $500K to hire 5 new AEs starting in Q1. Each AE is expected to ramp to full 
   productivity by Q3. The finance team questions the delay between hire and revenue. 
   Which planning concept explains this?
   - a) Attrition buffer
   - b) Ramp curve impact
   - c) Coverage ratio
   - d) Quota attainability

5. A company's planning process allocates budget in Q3 for the next fiscal year, finalizes quotas in 
   late Q4, and conducts quarterly reviews. When should headcount planning occur relative to quota 
   setting?
   - a) After quota setting
   - b) Before quota setting
   - c) Simultaneously — capacity drives quota
   - d) At the end of the fiscal year

#### 8.2 Hands-On Exercises

#### Exercise 6.1: Build a Capacity Plan

A $100M ARR SaaS company targets 30% growth next year ($130M ARR). Assume:
- Average ACV: $50K
- Win rate: 25%
- Sales cycle: 6 months
- Average rep quota: $1M per fully-ramped rep
- Ramp time: 6 months to full productivity
- Attrition: 18%
- Current sales headcount: 40 fully-ramped reps

Calculate:
1. Total new ARR needed
2. Total deals needed
3. Total fully-ramped reps required
4. Total headcount to hire (accounting for ramp and attrition)
5. Quarterly hiring plan

#### Exercise 6.2: Design a Quota System

A company has 25 sales reps with the following characteristics:
- 10 tenured reps (avg 4 years), average attainment 95%
- 8 mid-tenure reps (avg 2 years), average attainment 80%
- 7 new reps (<1 year), average attainment 55%

The company needs to generate $25M in new ARR next year. Design a quota system that:
1. Sets individual quotas using a defensible methodology
2. Accounts for the disparity in tenure
3. Incorporates a ramp adjustment for newer reps
4. Includes a plan for quarterly recalibration

#### Exercise 6.3: Budget Allocation

A $50M ARR company plans to spend $20M on revenue generation next year. Industry benchmarks suggest:
- 30% on marketing
- 50% on sales (including commissions)
- 10% on customer success
- 10% on RevOps and tools

Current spend is:
- 40% marketing, 45% sales, 8% CS, 7% RevOps

The company's primary challenge is retention (NRR is 92%). Recommend a budget reallocation with 
  justification.

---

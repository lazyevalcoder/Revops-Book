# Part VI: Strategic RevOps

## Chapter 21: Compensation Design

---

**Key Outcomes:**
- Shape sales behavior precisely to strategic priorities through commission rate structure, accelerator gates, and SPIFFs targeting specific outcomes
- Ensure quota fairness across heterogeneous territories via territory-scoring adjustments, ramp curves, and defensible overassignment buffers
- Generate revenue cost-efficiently where comp ROI is modeled ex-ante and audited ex-post against attainment distributions
- Maintain incentive trust through auditable commission calculations, formal dispute resolution, and plan-change governance prohibiting mid-year disruption

### 1. Concepts

#### Why Compensation Is a RevOps Function

Sales compensation is the single largest variable cost in most go-to-market organizations, typically 40-60% of sales gross margin. It is also the most powerful lever for shaping sales behavior. Every decision about compensation — quota levels, commission rates, accelerators, SPIFFs, clawbacks — sends a signal to the sales organization about what the company values.

RevOps owns the operational infrastructure of compensation:
1. **Plan design support.** Modeling the financial impact of comp plan changes before they are deployed.
2. **Quota administration.** Setting, communicating, and tracking quota attainment.
3. **Commission calculation.** Computing commissions accurately and on time.
4. **Plan governance.** Ensuring comp plans comply with legal, regulatory, and audit requirements.
5. **Performance analytics.** Analyzing whether comp plans are driving the intended behaviors and outcomes.

Compensation design sits at the intersection of finance (cost), sales (motivation), and HR (regulatory compliance). RevOps is the function that can bridge these three perspectives with data and process.

#### Quota Design

Quota is the revenue target assigned to a sales rep for a given period. Quota design is the process of determining how much each rep should sell.

**Quota setting approaches:**

| Approach | Description | Best For |
|---|---|---|
| Top-Down | Total company target divided by headcount | Simple, fast; works for homogeneous teams |
| Bottom-Up | Sum of individual territory potential estimates | More accurate; requires territory analysis (Ch5) |
| Hybrid | Top-down anchor adjusted with bottom-up data | Most common; balances ambition with realism |
| Market-Based | Quota based on territory market opportunity | Fair for heterogeneous territories |
| Historical | Prior year attainment + growth factor | Simple; can entrench past inequities |

**Quota allocation methodology:**

The fundamental challenge in quota design is creating quotas that are achievable (reps stay motivated) but not too easy (shareholders get fair return). The consensus approach:

1. **Determine total quota pool.** The sum of all individual quotas must exceed the company target by a buffer. The buffer (typically 10-20%) accounts for the unavoidable fact that some reps will miss quota even if the company hits its number. This is called "overassignment."

```
Overassignment = 1 / Expected Attainment Rate
Example: If historical attainment is 85%, overassignment = 1 / 0.85 = 1.18 (18% overassignment)
```

2. **Allocate to territories.** Each territory gets a quota proportional to its market opportunity, adjusted for territory maturity (new territories get lower quotas, Ch5).

3. **Layer on ramp adjustments.** New hires receive reduced quotas during ramp periods (see Ch6: Ramp Curves).

4. **Apply the stretch factor.** A modest stretch above the territory estimate to account for growth targets.

**Common quota types:**

- **Annual quota.** Single number for the year, tracked quarterly. Simple but can lead to end-of-year heroics and Q4 panic.
- **Quarterly quota.** Reset each quarter. More responsive but creates end-of-quarter behavior spikes.
- **Monthly quota.** Granular but administratively heavy.
- **Bookings vs. revenue.** Bookings credit when the deal is signed; revenue credit when cash is collected. Revenue-based quotas align with finance but create timing complexity (see Ch9: ASC 606).

#### Commission Structures

**The Three Elements:**

1. **Base salary.** Fixed compensation that covers cost of living. Typically 40-60% of total target compensation for field sales, higher for inside sales and SDRs.

2. **Variable compensation (commission).** Performance-based pay. The core design decisions are:

   - **Rate structure.** Flat rate (same commission % on all revenue), tiered rate (higher rate above quota), or split rate (different rates for different products).
   - **Accelerators.** Increasing commission rates as attainment exceeds quota. Example: 10% commission at 100% attainment, 15% on revenue above 100%, 20% above 120%.
   - **Decelerators.** Decreasing rates above very high attainment. Rare but used to cap windfalls.
   - **Clawbacks.** Recouping commission on deals that churn or fail to collect. Typically 100% clawback within 12 months, reducing over time.

3. **Target incentive.** The variable compensation at 100% attainment. This is the "on-target earnings" (OTE) figure.

**Commission models:**

| Model | Description | When to Use |
|---|---|---|
| 100% Commission | No base, high commission rate | Independent distributors, 1099 reps |
| Base + Commission | Fixed salary + variable | Standard B2B sales |
| Base + Bonus | Salary + bonus for hitting milestones | Enterprise sales with long cycles |
| Draw Against Commission | Forced advance against future commission | New reps building pipeline |

**Accelerator design:**

Accelerators are the most powerful element of comp design because they create exponential motivation above quota. Common accelerator structures:

- **Threshold gateway.** No commission below 80% attainment. At 80%, commission begins. At 100%, base rate applies. Above 100%, rates increase.
- **Multiplier gates.** 1x commission rate from 80-100%, 1.5x from 100-120%, 2x above 120%.
- **Single accelerator.** 1x below 100%, 1.5x above 100%.

The accelerator design should balance motivation against cost. Overly aggressive accelerators can create windfall payouts that shareholders question.

#### SPIFFs (Sales Performance Incentive Funds)

SPIFFs are short-term incentives for specific behaviors or outcomes. Unlike commissions, which are formulaic and predictable, SPIFFs are tactical and time-limited.

**Common SPIFF types:**
- **New product launch.** Bonus for first sale of a new product.
- **Pipeline generation.** Bonus for scheduling demos or generating qualified opportunities.
- **Deal acceleration.** Bonus for closing deals before quarter-end.
- **Competitive win.** Bonus for displacing a specific competitor.
- **Expansion.** Bonus for upsells or cross-sells into existing accounts.

**SPIFF design principles:**
- **Specific.** Target a single behavior or outcome.
- **Time-bound.** Clear start and end date.
- **Measurable.** Objective criteria for payout (not subjective judgment).
- **Material.** Minimum payout of $500 to create attention.
- **Communicated.** Multiple channels, repeated reminders.

**SPIFF risks:**
- Creep: SPIFFs become expected and lose their urgency.
- Distortion: SPIFFs shift focus from core responsibilities.
- Gaming: Reps find ways to qualify for SPIFFs without delivering the intended outcome.

#### Territory Fairness

Compensation cannot be fair if territories are not fair. A rep in a territory with 10x the market potential of another territory will always out-earn the other rep, regardless of skill or effort.

**Territory fairness mechanisms (see Ch5):**
- **Territory scoring.** Objective assessment of account potential, competitive position, and installed base.
- **Fairness adjustment.** Reps in lower-potential territories receive higher commission rates or lower quotas.
- **Balanced assignment.** Accounts distributed to equalize total potential across territories.

The rule: adjust territory quality through territory design, not comp design. Comp is for motivation and behavior. Territory design is for fairness.

#### Incentive Alignment Principles

Effective compensation requires aligning incentives across the organization:

**Individual vs. Team.** Individual incentives drive personal effort. Team incentives drive collaboration. Most organizations use a mix: 70-80% individual, 20-30% team.

**Short-term vs. Long-term.** Quarterly comp drives quarterly behavior. Annual bonuses and equity capture longer-term value creation. Pure quarterly comp can encourage behavior that harms long-term customer relationships.

**Quantity vs. Quality.** Commission on revenue drives volume. Commission on gross margin, NPS, or renewal rate drives quality. The right balance depends on company strategy.

**New Business vs. Expansion.** Different commission rates for new logos vs. expansion can bias behavior toward one or the other. The rates should reflect strategic priority, not administrative convenience.

#### Comp Plan Administration

**Plan documents.** Every rep signs a comp plan document that specifies:
- Quota and territory
- Commission rate structure
- Payment timing (monthly, quarterly)
- Clawback terms
- Plan change provisions

**Plan changes.** Comp plans should change at most once per year, at the beginning of the fiscal year. Mid-year changes destroy trust. The only exception is a material change in role or territory.

**Dispute resolution.** A formal process for reps to dispute commission calculations. Escalation: manager → comp admin → finance → CRO.

**Audit trail.** Every commission calculation must be traceable to a source transaction: the quote, the order, the invoice, and the cash receipt.

---

### 2. Process Maps

#### Annual Comp Planning Process

```mermaid
flowchart TB
    A[Revenue Target<br/>from Board/Exec Team] --> B[Quota Pool Calculation]
    B --> C[Territory Assessment<br/>Market Potential, Coverage]
    C --> D[Individual Quota Setting]
    D --> E[Comp Model Design<br/>Rate Structure, Accelerators]
    E --> F[Financial Modeling<br/>Cost, Attainment Scenarios]
    F --> G{Board Approve?}
    G -->|No| B
    G -->|Yes| H[Plan Document Creation]
    H --> I[Rep Review & Signing]
    I --> J[System Configuration<br/>CRM, Commission Engine]
    J --> K[Go-Live]
    K --> L[Monthly Attainment Tracking]
    L --> M[Quarterly Comp Review<br/>ROI, Behavior Analysis]
    M --> N[Annual Lessons Learned]
    N --> A
```

#### Monthly Commission Calculation Flow

```mermaid
flowchart LR
    A[Close Deals] --> B[Quote-to-Cash Process<br/>Ch9]
    B --> C[Deal Data in CRM<br/>Amount, Product, Rep]
    C --> D[Commission Engine<br/>Match Deals to Comp Plans]
    D --> E[Apply Rules<br/>Rate, Accelerator, Clawback]
    E --> F[Generate Statement<br/>Deal-by-Deal Detail]
    F --> G[Rep Review Period<br/>5 Business Days]
    G --> H{Disputes?}
    H -->|Yes| I[Dispute Resolution]
    I --> J[Adjusted Calculation]
    H -->|No| J
    J --> K[Approval by Finance]
    K --> L[Payroll Processing]
    L --> M[Payment]
```

#### SPIFF Launch and Management Process

```mermaid
flowchart TB
    A[Identify Objective<br/>e.g., New Product Launch] --> B[Design SPIFF<br/>Target, Reward, Duration]
    B --> C[Budget Approval<br/>Finance]
    C --> D[SPIFF Communication<br/>Email, Slack, All-Hands]
    D --> E[Tracking Setup<br/>CRM Reports, Dashboard]
    E --> F[SPIFF Period]
    F --> G[Progress Updates<br/>Weekly Leaderboard]
    G --> H[SPIFF Closes]
    H --> I[Calculate Results]
    I --> J[Process Payouts]
    J --> K[SPIFF ROI Analysis<br/>Revenue Attributed / Cost]
```

---

### 3. Data Models

#### Compensation Plan Structure

```mermaid
erDiagram
    DIM_COMP_PLAN {
        string plan_id PK
        string plan_name
        string plan_type
        string role_type
        date effective_date
        date end_date
        decimal base_salary
        decimal target_incentive
        decimal target_ote
        string commission_model
    }
    DIM_QUOTA {
        string quota_id PK
        string rep_id FK
        string plan_id FK
        string period_id FK
        decimal quota_amount
        string quota_type
        date assigned_date
    }
    DIM_COMMISSION_RATE {
        string rate_id PK
        string plan_id FK
        decimal min_attainment
        decimal max_attainment
        decimal rate_percent
        string rate_type
    }
    FACT_COMMISSION {
        string commission_id PK
        string deal_id FK
        string rep_id FK
        string quota_id FK
        decimal deal_amount
        decimal commissionable_amount
        decimal rate_applied
        decimal commission_amount
        date calculation_date
        string calculation_status
    }
    DIM_COMP_PLAN ||--o{ DIM_QUOTA : "assigned to"
    DIM_COMP_PLAN ||--o{ DIM_COMMISSION_RATE : "uses"
    DIM_QUOTA ||--o{ FACT_COMMISSION : "calculated against"
```

#### Attainment Tracking Table

The `fact_attainment` table tracks each rep's quota attainment and commission:

- **Identifiers:** attainment_id, rep_id, period_id, plan_id
- **Revenue:** quota_amount, booked_revenue, recognized_revenue, commissionable_revenue
- **Calculated:** attainment_pct, commission_earned
- **Clawback and payment:** clawback_amount, commission_paid, payment_date
- **Notes:** notes

#### Territory Fairness Scoring Table

The `dim_territory_quality` table scores each territory for fairness adjustments:

- **Identifiers:** territory_id, territory_name
- **Market characteristics:** total_accounts, total_potential_annual, installed_base_revenue
- **Environment:** competitive_intensity (1.0 = average), market_growth_rate, territory_maturity (new / developing / mature)
- **Score and adjustment:** quality_score (composite), quota_adjustment_factor (multiplier on base quota)

---

### 4. Metrics

#### Compensation Efficiency Metrics

| Metric | Definition | Target |
|---|---|---|
| Cost of Sales (% of Revenue) | Total sales compensation / Revenue | 15-25% |
| Commission as % of Revenue | Variable compensation / Revenue | 5-12% |
| Quota Attainment Rate | % of reps hitting 100% quota | 50-70% |
| Average OTE | On-target earnings per rep type | Market-competitive |
| Comp-to-Quota Ratio | Total comp cost / Total quota pool | 60-80% |
| SPIFF ROI | Incremental revenue / SPIFF cost | >5x |

#### Quota Effectiveness Metrics

| Metric | Definition | Target |
|---|---|---|
| Quota Attainment Distribution | % of reps at each attainment level | Normal distribution around 85-100% |
| Quota Overassignment | Total quotas / Company target | 110-120% |
| Ramp Time | Months to 100% quota | 3-6 months |
| Quota Accuracy | Variance between quota and actual by territory | <20% |
| Promotion Rate | % of reps promoted from quota-carrying roles | 5-10% annually |

#### Behavioral Metrics

| Metric | Definition | What It Reveals |
|---|---|---|
| End-of-Quarter Spike | % of deals closed in last 2 weeks of quarter | Quarter-end heroics, potential pipeline quality issues |
| Discount-Comp Correlation | Correlation between discount depth and commission rate | Design flaw if high discounter = high earner |
| Early Attainment | % of reps at 50%+ attainment by mid-quarter | Indicator of quota difficulty |
| Churn-Comp Correlation | Correlation between comp structure and account churn | Short-term incentives may drive bad behavior |
| Product Mix | % of commission from different product lines | Indicates whether comp drives strategic product adoption |

---

### 5. Case Studies

#### Case Study A: EnterpriseCo's Territory Fairness Crisis (Connects to Ch5, Ch6)

**Background.** EnterpriseCo had 45 enterprise sales reps across three regions. Reps in the Northeast consistently outperformed reps in the Midwest by 2:1. The CRO attributed this to "talent density" in the Northeast office and threatened to replace Midwest reps.

**The Discovery.** RevOps analyzed territory quality using a composite index: total TAM, number of enterprise accounts, account penetration rate, competitive intensity, and installed base. The analysis revealed:

- Northeast territories had 3x the TAM of Midwest territories
- Midwest territories had higher competitive intensity (more entrenched competitors)
- Northeast had more existing account relationships (installed base)
- The territory scoring showed a 4:1 quality ratio between the best and worst territories

**The Solution.** RevOps rebuilt the territory design (Ch5) to equalize opportunity:

1. **Re-balanced territories** to reduce the quality range from 4:1 to 1.5:1
2. **Introduced territory quality scores** that were transparent to all reps
3. **Adjusted quotas** — lower-potential territories received proportionally lower quotas
4. **Implemented a "territory fairness adjustment"** — reps in lower-scored territories received a 10% commission rate uplift

**Outcome.** Within two quarters:
- Attainment distribution flattened: the gap between highest and lowest attainment dropped from 45 percentage points to 18 points
- Midwest rep turnover dropped from 35% to 12%
- Total revenue increased 8% (retained institutional knowledge, improved motivation)
- The CRO stopped blaming Midwest reps

**Key Lesson.** Territory quality is the primary driver of attainment variance. Before designing compensation, measure and equalize territory quality. Comp cannot fix a territory design problem.

#### Case Study B: Velocity SaaS Compares SPIFF vs. Permanent Rate (Connects to Ch8, Ch19)

**Background.** Velocity SaaS wanted to increase the attach rate of a new premium feature. The product team proposed a SPIFF: $500 bonus for every deal that included the feature. RevOps was asked to design and administer it.

**The SPIFF.** Velocity ran a 60-day SPIFF offering $500 to the rep for any deal over $5K that included the premium feature. The SPIFF was communicated via email, Slack, and a leaderboard.

**Results.** During the SPIFF period, premium feature attach rate increased from 22% to 41%. The SPIFF cost $18,500 in bonuses. After the SPIFF ended, the attach rate dropped to 26% — slightly above the baseline but far below the peak. The SPIFF had created temporary behavior change but limited lasting adoption.

**The Alternative.** RevOps modeled what would happen if the commission rate for premium feature revenue was permanently increased from 10% to 12%. The analysis showed:

- Permanent rate change would cost more at scale ($42K/year based on projected volume)
- But it would create lasting behavior change
- The cost was offset by higher feature adoption driving better retention

**Decision.** Velocity implemented the permanent rate increase plus a one-time SPIFF for the transition quarter. Eighteen months later, premium feature attach rate stabilized at 38%.

**Key Lesson.** SPIFFs create spikes; permanent comp changes create shifts. Use SPIFFs for short-term objectives (clearing inventory, launching a product) and permanent rate changes for strategic priorities. Always measure the post-SPIFF retention to know whether the behavior stuck.

---

### 6. Executive View

**For CROs and CFOs: Sales compensation is the most expensive communication tool you have. Use it wisely.**

Every dollar of commission is a message to the sales organization about what you value. If you pay more for new logos than for expansions, reps will prioritize new logos. If you pay equally for all products, reps will sell the easiest product. If you cap commissions, reps will stop selling when they hit the cap. Your comp plan is your strategy made concrete.

The most common comp failure is complexity. A comp plan that takes more than one page to explain is too complex. If reps cannot calculate their own commission from their deal data, the plan is not driving behavior — it is driving confusion. Simple plans with clear line of sight between effort and reward outperform complex plans with perfect incentive alignment.

Quotas should be achievable but not automatic. The evidence is clear: attainment rates of 50-70% (at 100% quota) produce the best overall performance. If 90% of reps hit quota, your quotas are too low and you are overpaying for mediocrity. If 20% hit quota, your quotas are demotivating and you will lose talent.

Do not change comp plans mid-year unless there is a material change in role or market. Mid-year changes destroy trust and create the perception that the company moves goalposts. The cost of an imperfect plan through year-end is almost always lower than the cost of the disruption from changing it.

SPIFFs are tactical tools, not strategic solutions. If you need a SPIFF to sell a product, the product or the compensation design is wrong. SPIFFs should be reserved for short-term objectives, temporary situations, and behavioral nudges — not as a permanent crutch for a broken comp plan.

---

### 7. RevOps View

Compensation administration is the most visible, most stressful, and most thankless job in RevOps. When commissions are wrong, everyone knows. When they are right, no one notices.

**Accuracy beats speed.** A late-but-correct commission statement damages trust less than an on-time-but-wrong one. Build your commission calculation process with validation checkpoints at every stage. If you have to choose between paying on time and paying accurately, pay accurately and communicate the delay clearly.

**Build the commission audit trail.** Every commission dollar should be traceable to: (1) the source deal, (2) the comp plan, (3) the rate applied, (4) the person who calculated it, and (5) the person who approved it. This audit trail protects the company in disputes and protects you in audits.

**Automate everything except judgment.** Commission calculation is an ideal automation candidate: deterministic rules, high volume, recurring. Automate the matching of deals to comp plans, the computation of rates, and the generation of statements. Reserve human judgment for edge cases: split credits, manual adjustments, and disputed deals.

**Make comp data transparent.** Reps should be able to see their attainment, commissionable deals, and calculated commission in real time. Transparency reduces disputes, increases trust, and improves motivation. If your commission system produces a monthly PDF that reps cannot interrogate, you are creating unnecessary friction.

**Prepare for the end-of-year commission spike.** Year-end queries, disputes, and adjustments will consume 2-4 weeks of your team's time. Plan for it. Build buffers into the schedule. Have clear cutoff dates for year-end adjustments. The reps who wait until December 31 to submit their disputes will not be happy, but a clear policy is better than case-by-case negotiation.

**Comp is not HR's job.** HR handles base salary, benefits, and employment policy. Finance handles the budget and cost modeling. Sales leadership handles the plan design philosophy. RevOps is the function that connects all three: turning strategy into a calculable, payable, auditable system. Own that role, or someone else will — and they will do it without the operational rigor required.

The ultimate test of your compensation system is not whether commissions are calculated correctly — it is whether the comp plan drove the revenue outcomes the company needed. Build measurement systems that answer that question, and your seat at the strategy table is guaranteed.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A company has 20 enterprise AEs at $150K OTE (50/50 split) and a $60M revenue target. 
   Expected attainment is 85%. What is the overassignment ratio if total quotas equal $68M?
   - a) 85%
   - b) 100%
   - c) 113%
   - d) 125%

2. A rep has a $1.2M quota and a tiered commission: 10% up to 80% attainment, 15% from 80-100%, and 
   20% above 100%. The rep closes $1.1M. What is the total commission?
   - a) $82,000
   - b) $96,000
   - c) $110,000
   - d) $138,000

3. A company launches a SPIFF offering $500 for every new qualified meeting set by SDRs this month. 
   After 4 weeks, SDRs set 3x the normal meetings but only 10% meet the quality bar (vs. usual 60%). 
   What went wrong?
   - a) The SPIFF amount was too low
   - b) The SPIFF was not tied to quality — it rewarded volume without quality criteria
   - c) SDRs are not capable
   - d) The SPIFF period was too short

4. A company's commission cost as a percentage of revenue has risen from 7% to 12% over two years. 
   Revenue grew 40% but the number of reps grew 80%. What is the most likely explanation?
   - a) Reps are getting better at selling
   - b) The cost structure is shifting because headcount grew faster than revenue without 
        proportional quota increases
   - c) Commissions are too low
   - d) The product is too expensive

5. A territory fairness analysis shows the highest-potential territory has an attainment rate of 95% 
   (quota achieved) while the lowest has 42%. Adjusted for territory quality scores, the gap narrows 
   to 95% vs. 78%. What is the appropriate next step?
   - a) Fire the rep in the low-performing territory
   - b) Use the territory quality adjustment to set differentiated quotas and rebalance account 
        assignments
   - c) Ignore the gap — sales is inherently uneven
   - d) Give the low-territory rep more SPIFFs

#### 8.2 Hands-On Exercises

#### Exercise 1: Design a Comp Plan

You are the RevOps lead for a $50M ARR SaaS company with the following structure:
- 20 enterprise AEs ($150K OTE, 50/50 split)
- 15 mid-market AEs ($120K OTE, 50/50 split)
- 10 SDRs ($80K OTE, 70/30 split)
- 5 CSMs (bonus-only, target 15% of salary)
- Annual revenue target: $60M (20% growth)

**Tasks:**
1. Calculate the total quota pool and overassignment ratio (assume 85% expected attainment)
2. Design commission rate structures for each role type
3. Create an accelerator schedule for enterprise AEs (threshold gates at 80%, 100%, 120%)
4. Model the total comp cost at 85%, 100%, and 115% company attainment
5. Calculate the cost of sales percentage at each attainment level

#### Exercise 2: Diagnose a Territory Fairness Problem

The following data represents four territories in your Western region:

| Territory | TAM | Accounts | Installed Base | Win Rate | Avg Deal Size |
|---|---|---|---|---|---|
| West-1 | $20M | 50 | $2M | 35% | $50K |
| West-2 | $35M | 80 | $5M | 42% | $55K |
| West-3 | $15M | 40 | $1M | 28% | $45K |
| West-4 | $50M | 120 | $8M | 45% | $60K |

**Tasks:**
1. Calculate a territory quality score for each territory (weight TAM 40%, accounts 20%, installed 
   base 20%, win rate 20%)
2. Determine fair quota adjustments if total regional quota is $20M
3. Recommend whether commission rates should be adjusted for lower-quality territories
4. Propose a territory rebalancing plan

#### Exercise 3: SPIFF Design

Your company launches a new competitive displacement program targeting a specific competitor 
  ("MarketRival"). You want to win 20 deals away from MarketRival in Q3.

**Tasks:**
1. Design a SPIFF that targets competitive displacement (reward structure, duration, budget)
2. Define the qualification criteria (what evidence is needed to prove it was a competitive 
   displacement?)
3. Create a leaderboard template for tracking
4. Model the expected ROI at 10, 20, and 30 displaced deals
5. Design the post-SPIFF analysis to determine whether the behavior will persist

---

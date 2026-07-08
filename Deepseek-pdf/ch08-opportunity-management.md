# Part III: Revenue Processes

## Chapter 8: Opportunity Management

---

**Key Outcomes:**
- Improve forecast accuracy by enforcing objective exit criteria that prevent deals from advancing prematurely or stalling indefinitely
- Increase win rates through structured deal reviews that identify stuck deals and coachable moments
- Eliminate pipeline inflation from ghost deals, stage creep, and amount padding through automated hygiene enforcement
- Provide full pipeline visibility from rep to CEO with consistent stage definitions and health scoring tools
- Shorten sales cycles by removing subjectivity from stage progression and enabling data-driven coaching

### 1. Concepts

#### What Is Opportunity Management?

An opportunity is a sales-qualified deal with a identified customer need, timeline, and potential revenue amount. Opportunity management is the system of stages, criteria, data, and governance that guides an opportunity from creation through close.

Where lead management answers "is this prospect worth pursuing?", opportunity management answers "how do we pursue this prospect to maximize win probability while minimizing revenue risk?"

A well-designed opportunity management system provides:
- **Predictability** — Consistent deal progression that enables reliable forecasting
- **Discipline** — Exit criteria that prevent deals from stalling or advancing prematurely
- **Visibility** — Pipeline health visible at every level from rep to CEO
- **Coaching** — Data that enables managers to identify where deals get stuck and intervene

#### Opportunity Creation

Opportunities are created from qualified leads, but the triggers vary by sales motion:

| Motion | Creation Trigger | Typical Source |
|--------|-----------------|----------------|
| Inbound | Meeting held + qualification confirmed | SDR → AE handoff |
| Outbound | Prospect engages after outreach | SDR/AE prospecting |
| Self-Serve | Trial converts to paid | Product → CRM sync |
| Partner | Partner-sourced deal registered | Partner portal |
| Account-Based | Target account shows buying signals | ABM platform alert |
| Expansion | Existing customer upsell/cross-sell opportunity | CS → AE handoff |
| Channel | Distributor/reseller submits deal | Channel portal |

Regardless of source, every opportunity requires:
- **Account context** — Who is the customer, what is their relationship history
- **Contact roles** — Who are the key stakeholders (Economic Buyer, Champion, Technical Evaluator, Procurement)
- **Need validation** — What problem is being solved
- **Value proposition** — Why this solution over alternatives
- **Expected close date** — When the deal will be decided
- **Estimated amount** — Expected contract value

#### Sales Stages

Sales stages define the sequential steps an opportunity passes through from creation to close. Each stage represents a meaningful progression in the buyer's journey and the seller's understanding.

A typical B2B sales stage framework:

| Stage | Description | Buyer Activity | Seller Activity |
|-------|-------------|---------------|-----------------|
| 1. Qualify | Confirm fit and engage stakeholders | Agree to engage | Discovery call, BANT check |
| 2. Discover | Understand requirements deeply | Share pain points, needs | Deep discovery, stakeholder mapping |
| 3. Demo / Evaluate | Demonstrate solution fit | Attend demo, evaluate | Solution demo, POC proposal |
| 4. Proposal | Present solution and pricing | Receive and review proposal | Proposal creation, pricing |
| 5. Negotiate | Negotiate terms and price | Counter, request changes | Discounting, legal review |
| 6. Close | Final approvals and signature | Execute contract | Obtain signature, handoff prep |

The number of stages varies by business model. Enterprise deals may have 8-12 stages. SMB self-serve may have 2-3. The principle is the same: each stage must have a clear purpose and defined entry/exit criteria.

#### Exit Criteria

Exit criteria are the conditions that must be met before an opportunity can move from one stage to the next. They eliminate subjectivity from pipeline management.

Example exit criteria:

| Stage Transition | Criteria |
|-----------------|----------|
| Qualify → Discover | Budget confirmed, at least two stakeholders identified |
| Discover → Demo | Requirements documented, technical evaluation team identified |
| Demo → Proposal | Demo completed to decision-maker, product fits requirements |
| Proposal → Negotiate | Proposal delivered to at least one decision-maker |
| Negotiate → Close | All decision-makers engaged, no competitor shortlisted, legal review initiated |

Exit criteria should be:
- **Objective** — Based on observable events, not subjective judgment
- **Verifiable** — Can be confirmed by a manager reviewing the opportunity
- **Mandatory** — Deals should not advance without meeting criteria
- **Trackable** — Data fields in the CRM capture whether each criterion is met

Without exit criteria, stage movement becomes arbitrary. Deals sit in late stages indefinitely because there is no defined path forward. Deals skip critical qualification steps because there is no requirement to complete them.

#### Pipeline Hygiene

Pipeline hygiene is the practice of maintaining accurate opportunity data. Poor hygiene is the leading cause of unreliable forecasts.

Common hygiene issues:

- **Stale deals** — Opportunities with no activity for 30+ days that have not been moved or closed
- **Amount inflation** — Reps inflating deal amounts to create pipeline optics
- **Stage creep** — Deals pushed to later stages without meeting exit criteria
- **Ghost deals** — Opportunities that no longer exist but have not been marked closed-lost
- **Duplicate opportunities** — Multiple records for the same deal
- **Missing data** — Required fields not populated (close date, competitor, amount)

Hygiene is enforced through automation, validation rules, and regular pipeline reviews.

#### Deal Reviews

Deal reviews are structured meetings where sales management and RevOps evaluate the health of the pipeline and specific opportunities. There are three levels:

- **Weekly 1:1** — Manager reviews each rep's top 3-5 deals by amount. Focus: coaching, next steps, risk identification.
- **Weekly Pipeline Call** — Team-level review. Focus: aggregate pipeline health, coverage, aging.
- **Monthly Executive Review** — VP/CRO reviews with RevOps. Focus: forecast, big deals, strategic risks, resource allocation.

Each level requires different data. Weekly 1:1 needs deal-level detail. Executive review needs aggregate trends with drill-down capability.

---

### 2. Process Maps

#### Opportunity Lifecycle

```mermaid
flowchart TD
    START[Opportunity Created] --> STAGE1[1. Qualify]
    STAGE1 -->|Exit Criteria Met| STAGE2[2. Discover]
    STAGE1 -->|Failed Criteria| LOST[Closed Lost]
    
    STAGE2 -->|Exit Criteria Met| STAGE3[3. Demo / Evaluate]
    STAGE2 -->|Failed Criteria| LOST
    
    STAGE3 -->|Exit Criteria Met| STAGE4[4. Proposal]
    STAGE3 -->|Failed Criteria| LOST
    
    STAGE4 -->|Exit Criteria Met| STAGE5[5. Negotiate]
    STAGE4 -->|Counter Required| STAGE5
    
    STAGE5 -->|Exit Criteria Met| STAGE6[6. Close]
    STAGE5 -->|Lost to Competitor| LOST
    STAGE5 -->|No Decision| STALLED[Stalled]
    
    STALLED -->|Re-engage Attempt| STAGE5
    STALLED -->|Aged > 90d| LOST
    
    STAGE6 -->|Signed| WON[Closed Won]
    STAGE6 -->|Lost in Final Review| LOST
```

#### Deal Review Cadence

```mermaid
flowchart TD
    subgraph Weekly 1-1
        DIRECTION[Rep lists Top 5 Deals] --> REVIEW
        REVIEW[Manager Reviews Each] --> ACTION{Action Needed}
        ACTION -->|Coaching| COACH[Provide Guidance]
        ACTION -->|Resources| RESOURCE[Deploy SE/Exec]
        ACTION -->|Risk Flag| RISK[Escalate to RevOps]
        ACTION -->|No Issue| TRACK[Continue Tracking]
        COACH --> CRM[CRM Updates Logged]
        RESOURCE --> CRM
        RISK --> CRM
        TRACK --> CRM
    end
    
    subgraph Monthly Executive
        CRM --> AGG[RevOps Aggregates Data]
        AGG --> PRESENT{Pipeline Health}
        PRESENT -->|Coverage < 3x| ALERT[Coverage Alert]
        PRESENT -->|Aging > 60d| CLEAN[Cleanup Campaign]
        PRESENT -->|Win Rate Declining| DIAGNOSE[Root Cause Analysis]
        PRESENT -->|Healthy| CONTINUE[Maintain Cadence]
    end
```

#### Opportunity Stage Progression with Exit Criteria

```mermaid
flowchart LR
    subgraph Stage 1-3
        Q[1. Qualify] -->|BANT Confirmed\nStakeholders Mapped| D[2. Discover]
        D -->|Requirements Doc'd\nBudget Verified| E[3. Demo]
    end
    subgraph Stage 4-6
        E -->|Demo Complete\nTA Validated| P[4. Proposal]
        P -->|Proposal Delivered\nDecision-maker Engaged| N[5. Negotiate]
        N -->|Terms Agreed\nLegal Review| C[6. Close]
    end
    
    C --> WON[Closed Won]
    C --> LOST[Closed Lost]
    
    Q -.->|Lost| LOST
    D -.->|Lost| LOST
    E -.->|Lost| LOST
    P -.->|Lost| LOST
    N -.->|Lost| LOST
```

#### Forecast Update Flow

```mermaid
flowchart TD
    REP[Rep Updates Forecast Category] --> MGR{Manager Review}
    MGR -->|Commit| REVIEW[RevOps Cross-Check]
    MGR -->|Upside| NOTE[Flag as Upside]
    MGR -->|Pipeline| IGNORE[No Action]
    
    REVIEW --> CHECK{Historical Accuracy Check}
    CHECK -->|Rep Commit Accuracy > 80%| ACCEPT[Accept Commit]
    CHECK -->|Rep Commit Accuracy < 80%| ADJUST[Apply Historical Adjustment]
    
    ACCEPT --> AGG_FORECAST[Aggregate to Team Forecast]
    ADJUST --> AGG_FORECAST
    
    AGG_FORECAST --> COMPARE{Compare to Target}
    COMPARE -->|Above Target| GREEN[Green - On Track]
    COMPARE -->|Within 90%| YELLOW[Yellow - Watch]
    COMPARE -->|< 90%| RED[Red - Intervention Required]
    
    RED --> ESCALATION[Exec Escalation]
    ESCALATION --> ACTIONS[Pipeline Generation, Discount Authority, Pull-in Plans]
```

---

### 3. Data Models

#### Opportunity Object Model

```mermaid
erDiagram
    Account ||--o{ Opportunity : has
    Contact ||--o{ OpportunityContactRole : plays-role-in
    OpportunityContactRole ||--|| Opportunity : belongs-to
    Opportunity ||--o{ Quote : has
    Opportunity ||--o| Contract : generates
    Opportunity ||--o{ ProductLineItem : contains
    Opportunity ||--o{ StageHistory : tracks
    Opportunity ||--o{ Competitor : lists
    Opportunity ||--|| Campaign : influenced-by
```

#### Core Opportunity Fields

| Field | Type | Purpose |
|-------|------|---------|
| Opportunity ID | Auto-number | Unique identifier |
| Name | Text | Deal name (typically Account + Product) |
| Account ID | Lookup | Target account |
| Amount | Currency | Expected contract value |
| Expected Close Date | Date | Projected close date |
| Stage | Picklist | Current sales stage |
| Probability | Percentage (0-100) | Win probability (stage-based or rep-entered) |
| Forecast Category | Picklist | Commit / Upside / Pipeline / Omitted |
| Lead Source | Picklist | Original lead source (inherited) |
| Type | Picklist | New Business / Expansion / Renewal |
| Territory ID | Lookup | Territory assignment |
| Primary Campaign ID | Lookup | Influencing marketing campaign |
| Win Probability | Number | Calculated or custom |
| Amount Weighted | Currency | Amount × Probability |
| Days in Stage | Number | Duration in current stage |
| Last Activity Date | DateTime | Most recent touchpoint |
| Next Step | Text | Planned action |
| Close Plan | Textarea | Strategy for closing |
| Loss Reason | Picklist | Why deal was lost |
| Competitor | Picklist | Primary competitor (if applicable) |

#### Stage History Object

| Field | Type | Purpose |
|-------|------|---------|
| Opportunity ID | Lookup | Related opportunity |
| Old Stage | Picklist | Previous stage value |
| New Stage | Picklist | Current stage value |
| Changed Date | DateTime | When stage changed |
| Changed By | Lookup | User who made the change |
| Duration in Stage | Number | Days in previous stage |

Stage history is critical for velocity analysis. Without it, RevOps cannot calculate stage-level conversion rates, identify bottlenecks, or measure the impact of process changes on sales cycle length.

#### Opportunity Contact Roles

| Field | Type | Purpose |
|-------|------|---------|
| Opportunity ID | Lookup | Related opportunity |
| Contact ID | Lookup | Related contact |
| Role | Picklist | Economic Buyer / Champion / Technical Evaluator / Procurement / User / Influencer |
| Influence Level | Picklist | High / Medium / Low |
| Access | Picklist | Primary Contact / Informed / No Access |

Contact roles capture the buying group. An opportunity with no champion mapped is a red flag. An opportunity where the Economic Buyer has no access is unlikely to close.

#### Competitor Tracking

| Field | Type | Purpose |
|-------|------|---------|
| Opportunity ID | Lookup | Related opportunity |
| Competitor Name | Picklist | Primary competitor |
| Competitive Position | Picklist | Leading / At Parity / Trailing |
| Strengths | Text | Competitor advantages |
| Weaknesses | Text | Competitor vulnerabilities |
| Win Strategy | Textarea | Plan to differentiate |

#### Key Pipeline Views

| View | Filter | Purpose |
|------|--------|---------|
| Working Pipeline | Stage < Close, Active | Daily rep view |
| Aged Pipeline | Days in Stage > 30 | Hygiene cleanup |
| Commit Pipeline | Forecast Category = Commit | Forecast rollup |
| Big Deal Pipeline | Amount > $100K | Executive visibility |
| Stale Pipeline | Last Activity > 14d | At-risk deals |
| Stage Distribution | Group by Stage | Funnel health |

---

### 4. Metrics

#### Conversion Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Win Rate | Won Opportunities / (Won + Lost Opportunities) | 25-40% |
| Stage Conversion Rate | % of deals advancing to next stage | Varies by stage |
| Stage-to-Stage Velocity | Average days in each stage | Decreasing trend |
| Total Sales Cycle | Average days from opportunity creation to close | Varies by segment |
| Lead-to-Win Rate | Won Opportunities / Total Leads | 5-15% |

#### Pipeline Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Pipeline Coverage | Weighted Pipeline / Remaining Quota | 3x-5x |
| Pipeline Creation | $ value of new pipeline created | >= quota target |
| Pipeline Generation Ratio | Pipeline Created / Bookings | 4:1 to 6:1 |
| Aged Pipeline % | % of pipeline > 90 days old | < 20% |
| Stale Pipeline % | % of pipeline with no activity > 14d | < 10% |
| Average Deal Size | Total Pipeline Value / Number of Deals | Stable or increasing |

#### Forecast Accuracy Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Commit Accuracy | Actual Won / Commit Amount | > 85% |
| Forecast Bias | (Forecast - Actual) / Actual | ±10% |
| Upside Conversion | % of Upside that becomes Commit | 30-50% |
| Pipeline-to-Commit Rate | % of pipeline in Commit category | 20-40% |
| Forecast Churn | Deals moving from Commit to lower category | < 10% per period |

#### Hygiene Metrics

| Metric | Definition | Red Flag |
|--------|------------|----------|
| Stale Deal % | Deals with no activity > 30 days | > 15% |
| Missing Close Date % | Opportunities without close date | > 5% |
| Missing Amount % | Opportunities without amount | > 5% |
| Late Stage Churn Rate | Deals lost in stage 5 or 6 | > 10% |
| Stage Regressions | Deals moved backward in stages | > 5% of active deals |

---

### 5. Case Studies

#### Case Study: OmniCorp's Pipeline Inflation

*This case continues from Chapter 4, where OmniCorp fixed its handoff problems.*

**Background**

After OmniCorp resolved its marketing-to-sales handoff issues, pipeline volume improved from 2.2x to 3.8x coverage. However, the quarterly forecast continued to miss — actual revenue was consistently 15-20% below the forecast at quarter end. The board was losing confidence.

**The Problem**

RevOps analyzed the pipeline data and found:

- Commit category contained 3.5x the amount that typically closed. Reps were marking nearly every active deal as Commit.
- Average deal amount in Commit was 30% higher than the average closed-won amount, suggesting systematic over-estimation.
- 45% of deals in Commit had no activity in the past 14 days.
- Deals in stage 5 (Negotiation) had been there an average of 45 days — well beyond the expected 14 days.
- There was no verification process. Reps self-categorized and the system accepted whatever was entered.

**Intervention**

1. **Forecast category redefinition** — Clear definitions were established:
   - Commit: Verbal agreement from customer, PO or signature expected within current period
   - Upside: Strong confidence but missing one or more commitment criteria
   - Pipeline: Active opportunity, not yet at commit confidence
   - Omitted: Deals that should not be in the forecast

2. **Manager verification** — Before any deal entered Commit, the manager must review and confirm. The system tracked who verified each deal.

3. **Historical adjustment** — For reps with a pattern of overstatement, RevOps applied an automated adjustment factor. A rep who historically closed 60% of Commit value had their Commit pipeline discounted to 60%.

4. **Stage hygiene automation** — Deals in late stages with no activity for 14 days triggered an automated alert to the rep and manager. After 30 days of inactivity, deals were automatically moved to Closed Lost unless the manager intervened.

5. **Monthly pipeline cleanup campaign** — The last Friday of each month was designated Pipeline Cleanup Day. Reps reviewed all opportunities and closed, re-staged, or added next steps to every deal.

**Result**

- Commit accuracy improved from 65% to 88% within two quarters
- Forecast variance narrowed from ±18% to ±7%
- Pipeline coverage dropped from 4.2x to 3.1x — but the pipeline was real, not inflated
- Sales managers gained trust in their own forecasts
- The board re-approved quarterly guidance based on the improved accuracy

#### Case Study: TechNova's Stage Creep Problem

**Background**

TechNova, a $75M ARR cybersecurity company, had a 7-stage sales process. The average deal size was $85K. Average sales cycle was 5 months. The win rate was 28%.

**The Problem**

The VP of Sales noticed that deals were clustering in stages 5 (Negotiation) and 6 (Legal Review). 40% of all active opportunities were in these two stages, yet only 25% of deals in those stages eventually closed.

RevOps investigated and found:

- There were no exit criteria defined for any stage. Stage movement was at the rep's discretion.
- Reps were pushing deals to late stages to improve their personal pipeline metrics. Stage 5 and 6 deals looked better on weekly reports.
- The Demo stage (stage 3) was being skipped entirely for 30% of deals — reps went from Discovery straight to Proposal.
- Deals that skipped Demo had a 40% lower win rate than deals that completed it.

**Intervention**

RevOps designed and implemented stage exit criteria:

1. **Exit criteria defined** — Each of the 7 stages received 3-5 mandatory criteria that must be met before advancing:
   - Stage 1→2: Minimum 2 stakeholder contacts identified
   - Stage 2→3: Requirements document shared with customer
   - Stage 3→4: Demo completed with decision-maker present, technical validation initiated
   - Stage 4→5: Proposal delivered to at least one economic stakeholder
   - Stage 5→6: Verbal commitment obtained, legal terms scoped
   - Stage 6→7: All terms agreed, signature expected within 5 business days

2. **CRM enforcement** — Stage movement required checking a checklist of criteria in the CRM. The system prevented stage advancement for incomplete criteria. Managers could override, but overrides were logged and reviewed.

3. **Grace period** — Deals that failed to meet exit criteria within 14 days of attempting stage advancement were auto-escalated to the VP of Sales.

4. **Training** — The RevOps team conducted training for all AEs and managers on the new stage framework and the rationale behind it.

**Result**

- Deals in late stages (5-7) dropped from 40% to 22% of total pipeline
- Stage 5→7 conversion improved from 25% to 48%
- Overall win rate increased from 28% to 34%
- Average sales cycle increased by 8 days (as qualifying activities that were previously skipped were now required), but the deals that advanced were higher quality

---

### 6. Executive View

Opportunity management is the operational core of the revenue engine. If lead management answers "are we fishing in the right pond?", opportunity management answers "are we catching the fish we hook?"

For the CRO or CEO, the critical questions are:

**Can we trust the pipeline?** Most pipeline metrics are aspirational. Deals are inflated, stages are overstated, and categories are optimistic. The executive question is not "what is our pipeline coverage?" but "what is our verified pipeline coverage?" Verified means deals that have been reviewed by a manager, have documented exit criteria, and have recent activity. Everything else is noise.

**Where do deals go to die?** Every company has a stage where deals stall or are lost. It might be after demo, after proposal, or during legal review. The executive should know exactly which stage is the bottleneck and what the conversion rate is through each stage transition. The stage with the largest drop in conversion rate is where the most leverage exists.

**Are we forecasting or hoping?** A forecast is a prediction based on data and methodology. Hope is a target with no path. If the forecast methodology cannot be explained — "we take the commit deals, adjust for historical accuracy, add a percentage of upside, and here is why we trust that number" — it is not a forecast. The executive should demand methodological transparency.

**How much pipeline do we really need?** Pipeline coverage targets (3x, 4x, 5x) are meaningless without stage weighting. A deal in stage 1 is not equivalent to a deal in stage 5. The executive should measure coverage by stage and ensure that each stage has enough volume to generate the required output at the next stage.

A healthy opportunity management system produces a reliable forecast. A reliable forecast enables the company to manage the business proactively. Without it, every quarter is a surprise and every board meeting includes a moment of tension around the number.

---

### 7. RevOps View

For the RevOps operator, opportunity management is a system of stage definitions, data quality rules, process automation, and governance rhythms.

**Stage Framework Design**

The stage framework should reflect how customers buy, not how the company wants to sell. Map the buyer's decision process and align stages to it. Each stage should answer: what does the customer need to decide or do before the deal advances?

When designing stages:
- Start with the buyer's key decision points
- Define 4-8 stages (too few lacks granularity, too many creates burden)
- Assign probability percentages based on historical conversion from that stage
- Document clear, objective exit criteria
- Design for the highest-volume segment (customize for others as needed)

**System Configuration**

| Component | Configuration |
|-----------|---------------|
| Stage picklist | Ordered values with probability mapping |
| Exit criteria | Custom checkbox fields per stage, validation rules |
| Stage history | Enabled on opportunity object |
| Forecast categories | Picklist with conditional visibility rules |
| Pipeline views | Saved views for each stakeholder group |
| Automated alerts | Stage inactivity, missing fields, stage timeouts |
| Manager verification | Approval step on Commit classification |
| Stage movement restrictions | Validation rules preventing skipped stages |

**Operating Rhythms**

| Frequency | Activity | RevOps Deliverable |
|-----------|----------|--------------------|
| Daily | Fresh pipeline report to managers | Pipeline snapshot with aging, coverage, stage distribution |
| Weekly | Pipeline review data pack | Stage-level conversion, top deals by amount, stale deal alerts |
| Monthly | Forecast revision | Updated forecast with accuracy tracking, gap analysis |
| Monthly | Pipeline cleanup campaign | Stale deal report, cleanup tracking dashboard |
| Quarterly | Stage framework audit | Conversion rate analysis, stage duration trends, win/loss analysis |
| Quarterly | Probability calibration | Actual vs. predicted win rate by stage, model refresh |

**Common Pitfalls**

- **Stage inflation** — Too many stages create too much data entry burden. Reps spend more time updating CRM than selling. Keep stages minimal but sufficient.
- **Exit criteria as checkbox compliance** — Reps check the boxes without doing the work. Mitigation: require evidence (uploaded documents, call notes, email thread) not just checkboxes.
- **Over-rotation on hygiene** — Cleanup campaigns that consume too much selling time. Limit cleanup to 2 hours per month and automate what can be automated.
- **Ignoring the competitive landscape** — Opportunity fields for competitor tracking are rarely used. Make competitor fields mandatory at stage 3+ to ensure data exists for win/loss analysis.
- **Forecast as performance review** — When forecast accuracy is tied to compensation, reps game the system. Separate the operational forecast (what will close) from the performance conversation (what should close).

**Win/Loss Analysis Foundation**

The opportunity data model must support win/loss analysis. Every closed opportunity should capture:
- Loss reason (structured picklist: Price, Product, Competitor, Relationship, Timing, No Decision)
- Competitor (if lost to a specific competitor)
- Deal quality score (retrospective: was this a good-fit opportunity?)
- Deal value (at standard price vs. at negotiated price)

Win/loss analysis is only as good as the data captured during the opportunity lifecycle. RevOps must design the data entry process so that it happens naturally, not as an afterthought on lost deals.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A deal has been in the "Negotiation" stage for 60 days with no change in amount, no new contacts 
   added, and a close date that has slipped three times. What pipeline hygiene issue does this 
   suggest?
   - a) Amount inflation
   - b) Ghost deal
   - c) Stage regression
   - d) Stale deal — needs verification

2. A sales rep forecasts a $500K deal as "Commit" for this quarter. 
   The deal is in "Proposal" stage with a 50% probability. Historical data shows that only 40% of 
   Proposal-stage deals close, and the manager knows this rep has a pattern of 15% over-optimism. 
   What should the adjusted forecast value be?
   - a) $200K
   - b) $170K
   - c) $250K
   - d) $500K

3. A company defines exit criteria for the "Demo" stage as "technical validation completed with 
   champion sign-off." Who should verify this criterion before the deal progresses?
   - a) The AE alone
   - b) The sales engineer who ran the demo
   - c) The deal desk or RevOps (independent verification)
   - d) The customer's procurement team

4. A company runs a weekly pipeline call where each rep's top 3 deals are reviewed by the manager. 
   Which level of deal review does this represent?
   - a) Executive review
   - b) Forecast call
   - c) Weekly 1:1
   - d) Quarterly business review

5. An analysis of stage history shows that 22% of deals that reach "Negotiation" regress back to 
   "Proposal." The cure rate (deals that eventually close after regression) is only 30%. 
   What action should RevOps take?
   - a) Eliminate the Negotiation stage
   - b) Investigate whether exit criteria for Proposal stage are weak
   - c) Increase the probability for both stages
   - d) Require manager approval for all stage progression

#### 8.2 Hands-On Exercises

#### Exercise 8.1: Design Stage Definitions

A B2B SaaS company with $25K ACV sells to mid-market companies. The sales cycle averages 60 days. 
  The current process has 3 stages (Qualify, Demo, Close) with no exit criteria. 
  The win rate is 20% and the company believes it is leaving revenue on the table.

Design a 5-stage opportunity framework including:
1. Stage names and descriptions
2. Entry and exit criteria for each stage
3. Stage probability percentages
4. Expected duration per stage
5. The data fields needed to verify each exit criterion

#### Exercise 8.2: Analyze Pipeline Health

Given the following pipeline data:

| Metric | Current | Target |
|--------|---------|--------|
| Total Pipeline Value | $12M | — |
| Weighted Pipeline | $4.2M | — |
| Quarterly Quota | $3M | — |
| Commit Pipeline | $2.1M | — |
| Deals in Stage 5+ with no activity > 14d | 18 | < 5 |
| Average days in Commit | 32 | < 14 |
| Reps with > 50% of pipeline in Commit | 6 of 15 | — |
| Last quarter commit accuracy | 72% | > 85% |

Calculate:
1. Pipeline coverage (weighted)
2. Pipeline coverage (total)
3. Commit-to-quota ratio
4. Identify the top 3 risks
5. Recommend specific actions

#### Exercise 8.3: Build a Forecast Model

A company has the following historical data for its sales team:

| Rep | Commit Accuracy (6mo avg) | Pipeline Coverage | Current Commit | Current Upside |
|-----|--------------------------|-------------------|---------------|----------------|
| Rep A | 92% | 4.1x | $450K | $300K |
| Rep B | 78% | 3.2x | $380K | $250K |
| Rep C | 65% | 2.8x | $520K | $180K |
| Rep D | 88% | 3.9x | $310K | $220K |
| Rep E | 55% | 2.1x | $280K | $150K |

The quarterly quota is $2M. Build a forecast that:
1. Applies historical accuracy adjustments to each rep's Commit
2. Adds a conservative contribution from Upside (assume 35% conversion for high-accuracy reps, 20% 
   for low-accuracy reps)
3. Calculates the adjusted forecast total
4. Identifies the gap to quota
5. Recommends actions to close the gap

#### Exercise 8.4: Design a Pipeline Cleanup Process

A company has 400 active opportunities, but the RevOps team suspects that 25-30% are stale or 
  inaccurate. Design a pipeline cleanup campaign including:
1. Criteria for identifying stale/inaccurate deals
2. A workflow for rep review and validation
3. Escalation process for disputed deals
4. Frequency and duration of the cleanup campaign
5. Metrics to track cleanup effectiveness over time

---

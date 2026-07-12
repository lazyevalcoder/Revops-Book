# Part III: Revenue Processes

## Chapter 7: Lead Management

---

**Key Outcomes:**
- Increase lead-to-opportunity conversion rates through standardized capture, objective scoring, and intelligent routing
- Reduce lead response time to minutes with automated assignment based on source, territory, and rep capacity
- Eliminate lead leakage at the top of funnel by processing every lead through a consistent qualification framework
- Improve marketing ROI by attributing revenue to specific source categories with a standardized taxonomy
- Align sales and marketing on a common definition of a qualified lead, ending the "leads are bad" finger-pointing

### 1. Concepts

#### What Is Lead Management?

Lead management is the system of processes, rules, and data structures that govern how potential customers enter the revenue engine, are evaluated for fit and intent, and are distributed to the right sales resource at the right time. It is the operational bridge between demand generation and revenue.

A lead management system does three things:
1. **Capture** leads from every source in a consistent format
2. **Qualify** leads to determine readiness for sales engagement
3. **Route** qualified leads to the correct person with appropriate context

Without a lead management system, leads are lost, delayed, or mishandled. Companies leak revenue at the top of the funnel not because they lack demand but because they lack the operational infrastructure to process demand.

#### Lead Sources Taxonomy

Leads come from many channels. A standardized source taxonomy is the foundation of lead management because it enables routing, scoring, attribution, and performance analysis.

| Source Category   | Source Sub-Category   | Source Detail                  |
|-------------------|-----------------------|--------------------------------|
| Inbound Organic   | Web Search            | google-organic                 |
|                   | Direct Traffic        | direct-typein                  |
|                   | Blog / Content        | blog-post-url                  |
| Inbound Paid      | Paid Search           | google-ads                     |
|                   | Social Ads            | linkedin-sponsored             |
|                   | Display / Retarget    | criteo-remarketing             |
| Inbound Earned    | Referral              | customer-referral              |
|                   | Partner               | partner-co-sell                |
|                   | PR / Media            | press-article                  |
| Outbound          | SDR Prospecting       | sdr-outbound                   |
|                   | ABM Campaign          | abm-target-account             |
|                   | Event List            | conference-attendee            |
| Sales-Initiated   | Inbound Call           | prospect-call-in                |
|                   | Chat                  | website-chat                   |
|                   | Email Reply           | email-reply                    |
| Account-Based     | Target Account        | abm-tier-1                     |
|                   | Existing Contact      | existing-contact-reengagement  |

Each lead should carry its source detail as a first-class data attribute. Source detail drives routing decisions (partner leads route to partner team), scoring weights (referral leads score higher), and analytics (which channels produce the highest conversion to revenue).

#### Lead Qualification Frameworks

Qualification is the process of determining whether a lead meets the minimum criteria for sales engagement. The two most common frameworks are:

**BANT** — Budget, Authority, Need, Timeline
- Budget: Does the prospect have funding?
- Authority: Does the prospect have decision power?
- Need: Does the prospect have a problem the product solves?
- Timeline: When does the prospect intend to buy?

**CHAMP** — Challenges, Authority, Money, Prioritization
- Challenges: What problem is the prospect solving?
- Authority: Can they make or influence the decision?
- Money: Do they have budget and is it allocated?
- Prioritization: How important is this relative to other initiatives?

**MEDDIC** — Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, Champion
- Favored in enterprise sales for its depth

The choice of framework depends on deal size, sales cycle length, and organizational maturity. Three-person startups evaluating a $100/mo tool do not need MEDDIC. A $500K enterprise deal requires depth beyond BANT.

In practice, the qualification framework is implemented as a set of fields on the Lead object that capture the assessment at each touchpoint.

#### Lead Scoring

Lead scoring assigns a numerical value to each lead representing its likelihood to convert to revenue. Scoring has two dimensions:

**Explicit Scoring** — Based on who the lead is (fit)
- Company attributes: industry, revenue, employee count, location
- Contact attributes: job title, seniority, department, role
- Fit is typically modeled on the ICP (Chapter 5)

**Implicit Scoring** — Based on what the lead does (intent)
- Website visits, page depth, content downloads
- Email opens, clicks, replies
- Event attendance, webinar registration, trial signup
- Recency and frequency of engagement

Total score = Fit Score + Intent Score, often with decay applied to older activity.

Scoring models range from simple weighted sums to machine learning models. The critical requirement is that the model be transparent, measurable, and regularly recalibrated.

```
Scoring Model Example (Simple Weighted)

Fit Component (0-50 points):
  ICP Industry Match        : 15 points
  Revenue Tier Match        : 10 points
  Title Seniority Match     : 15 points
  Geography Match           : 10 points

Intent Component (0-50 points):
  Website Visit (last 7d)   :  5 points per visit (max 15)
  Content Download          : 10 points
  Demo Request              : 25 points
  Email Click (last 30d)    :  2 points per click (max 10)

Thresholds:
  MQL    : Score ≥ 40
  SAL    : Score ≥ 60 + BANT confirmed
  SQL    : Score ≥ 60 + meeting booked
```

#### Lead Lifecycle States

Leads move through a defined set of states. The standard lifecycle is:

```
Raw Lead → Marketing Qualified Lead (MQL) → Sales Accepted Lead (SAL) → Sales Qualified Lead (SQL) → Opportunity
```

| State | Definition | Owner |
|-------|------------|-------|
| Raw Lead | Unprocessed, not yet evaluated | System |
| MQL | Met scoring threshold, ready for SDR outreach | Marketing → SDR |
| SAL | SDR accepted and is actively working | SDR |
| SQL | Qualification confirmed, meeting scheduled with AE | SDR → Sales |
| Opportunity | Deal created in pipeline | Sales |
| Disqualified | Does not meet ICP or no current need | SDR/Marketing |
| Recycled | Not ready now, return to nurture | Marketing |
| Lost | Engaged but chose competitor or went dark | SDR |

The recycle loop is one of the most underutilized capabilities in lead management. Most leads that are not ready today will be ready at some future point. A nurture track with periodic re-scoring recaptures leads that would otherwise be lost.

#### Lead Routing

Lead routing determines which sales resource gets the lead. Routing criteria include:

- **Round-robin** — Distribute evenly across available reps
- **Territory-based** — Route by geographic or segment assignment
- **Named account** — Route to the account owner
- **Skill-based** — Route by product expertise or language capability
- **Capacity-based** — Route by current workload or open pipeline

The routing engine must consider availability. A lead routed to a rep who is on PTO or at maximum capacity will age and degrade. Time-based escalation rules ensure no lead sits unassigned beyond a threshold.

---

### 2. Process Maps

#### Lead Lifecycle Flow

Step 1: Lead Capture -> Qualification

```mermaid
flowchart TD
    CAPTURE[Lead Captured] --> SCORE{Scoring Engine}

    SCORE -->|Score ≥ MQL| MQL[MQL Created]
    SCORE -->|Score < MQL| NURTURE[Nurture Track]

    MQL --> ROUTE{Lead Routing}

    ROUTE -->|Round Robin| SDR[SDR Assigned]
    ROUTE -->|Territory / Account| AE[AE Assigned]

    SDR --> CONTACT{Contact Attempted}

    CONTACT -->|Within SLA| QUALIFY[Qualification Call]
    CONTACT -->|SLA Missed| ESCALATE[Escalate]
    
    ESCALATE --> REASSIGN[Re-route]

    QUALIFY -->|Qualified| SQL[SAL → SQL]
    QUALIFY -->|Not Ready| RECYCLE[Return to Nurture]
    QUALIFY -->|Bad Fit| DISQUALIFY[Disqualified]

    NURTURE -->|Score ≥ MQL| MQL
    NURTURE -->|Aged > 180 days| ARCHIVE[Archived]
```

Step 2: SQL -> Opportunity Lifecycle

```mermaid
flowchart TD
    SQL[SAL → SQL] --> MEETING{Meeting Status}

    MEETING -->|Held| OPPTY[Opportunity Created]

    MEETING -->|No Show| RESCHEDULE[Reschedule Attempt]

    RESCHEDULE --> MEETING
```

#### Lead Scoring Decision Tree

```mermaid
flowchart TD

    INPUT[Lead Attributes + Behavior] --> ICP{ICP Fit}

    subgraph FIT["Fit Score"]
        ICP -->|Strong Match| FIT_HIGH[Fit: 30-50]
        ICP -->|Partial Match| FIT_MED[Fit: 10-25]
        ICP -->|No Match| FIT_LOW[Fit: 0]
    end

    FIT_HIGH --> INTENT{Intent Signals}
    FIT_MED --> INTENT
    FIT_LOW --> INTENT

    subgraph INT["Intent Score"]
        INTENT -->|Demo Request| INT_HIGH[Intent: 40-50]
        INTENT -->|Multiple Engagements| INT_MED[Intent: 20-35]
        INTENT -->|Single Touch| INT_LOW[Intent: 5-15]
        INTENT -->|No Activity| INT_NONE[Intent: 0]
    end

    INT_HIGH --> CALC[Total Score = Fit + Intent]
    INT_MED --> CALC
    INT_LOW --> CALC
    INT_NONE --> CALC

    CALC --> THRESHOLD{Score}

    subgraph OUTCOME["Lead Outcome"]
        THRESHOLD -->|≥ 80| HOT[Hot Lead<br/>Immediate Outreach]
        THRESHOLD -->|50-79| WARM[Warm Lead<br/>Standard Outreach]
        THRESHOLD -->|30-49| MQL[MQL]
        THRESHOLD -->|< 30| NURTURE[Nurture]
    end
```

#### Lead Routing Engine Logic

Step 1: Lead Routing Decision

```mermaid
flowchart TD

    LEAD[Lead Arrives] --> TYPE{Lead Type}

    TYPE -->|Named Account| ACCOUNT[Account Lookup]
    ACCOUNT -->|Owner Found| AE[Assign AE]
    ACCOUNT -->|No Owner| TERRITORY

    TYPE -->|Inbound| TERRITORY{Territory Match?}

    TERRITORY -->|Yes| SDR[Assign SDR]
    TERRITORY -->|No| ROUND[Round Robin]

    TYPE -->|Partner Referral| PARTNER[Partner Channel]
    PARTNER --> PM[Assign Partner Manager]

    ROUND --> ASSIGN[Initial Assignment]
    AE --> ASSIGN
    SDR --> ASSIGN
    PM --> ASSIGN
```

Step 2: Assignment Validation

```mermaid
flowchart TD

    ASSIGN[Initial Assignment] --> AVAIL{Rep Available?}
    AVAIL -->|Yes| NOTIFY[Notify + Assign]
    AVAIL -->|At Capacity| QUEUE[Backup Queue<br/>2hr Timer]
    AVAIL -->|Out of Office| COVERAGE[Re-route<br/>Coverage Rep]
    QUEUE -->|Timeout| ESCALATE[Escalate Manager]
```

#### Lead Aging and Recycle Process

```mermaid
flowchart TD

    START((Lead Assigned))
    START --> ACTIVE[Working Lead<br/>Contact SLA: 24h]
    ACTIVE -->|No Contact<br/>24h| AGING[Lead Aging<br/>Auto Reminder]
    AGING -->|48h Total| ESCALATE[Escalated to Manager]
    ACTIVE --> DISPOSITION{Lead Disposition}
    DISPOSITION -->|Interested - Future| FOLLOWUP[Set Follow-up Date]
    DISPOSITION -->|Not Ready| RECYCLE[Recycle to Nurture]
    DISPOSITION -->|Bad Fit| DISQUALIFY[Disqualified]
    FOLLOWUP --> REENGAGE[Auto Reminder<br/>Re-engage]
    REENGAGE -->|Interested Again| ACTIVE
    RECYCLE --> NURTURE[Nurture Cadence]
    NURTURE --> SCORE[Monthly Re-score]
    SCORE -->|Score ≥ Threshold| ACTIVE
    SCORE -->|No Activity 180d| ARCHIVE[Archived]
    ESCALATE --> ACTIVE
```

---

### 3. Data Models

#### Lead Object Core Fields

```mermaid
flowchart TD

    LEAD((Lead))
    LEAD --> SOURCE[Campaign Source]
    LEAD --> SCORE[Lead Score]
    SCORE --> COMPONENTS[Scoring Components<br/>Fit + Intent]
    LEAD --> ACTIVITY[Tasks & Activities]
    LEAD --> HISTORY[Lead History]
    HISTORY --> STAGE[Stage Changes]
    LEAD --> CONVERSION[Conversion]
    CONVERSION --> CONTACT[Contact]
    CONVERSION --> OPPORTUNITY[Opportunity]
```


| Field | Type | Purpose |
|-------|------|---------|
| Lead ID | Auto-number | Unique identifier |
| First Name / Last Name | Text | Contact identity |
| Company | Text | Account name |
| Email | Text (unique) | Primary communication channel |
| Phone | Phone | Secondary contact |
| Lead Source | Picklist | Source category + detail |
| Campaign ID | Lookup | Originating campaign |
| Lead Status | Picklist | Raw / MQL / SAL / SQL / Disqualified / Recycled |
| Lead Score | Number (0-100) | Composite scoring value |
| Fit Score | Number (0-50) | ICP match component |
| Intent Score | Number (0-50) | Behavioral component |
| BANT Status | Picklist (Per Criteria) | Budget / Authority / Need / Timeline |
| ICP Match | Boolean | Automated ICP check result |
| Routing Rule Applied | Text | Which rule assigned the lead |
| Assigned User | Lookup | Current owner |
| Assignment Date | DateTime | When routing occurred |
| First Contact Attempt | DateTime | SLA tracking start |
| Last Activity Date | DateTime | Most recent engagement |
| Days in Status | Number | Staleness indicator |
| Disposition Reason | Picklist | Why lead was disqualified/recycled |
| Recycle Count | Number | How many times recycled |

#### Lead Scoring Data Model

```mermaid
erDiagram
    Lead ||--|| LeadScoreProfile : has
    LeadScoreProfile ||--|{ ScoringRule : evaluates
    ScoringRule ||--|| ScoringCategory : belongs-to
    ScoringRule ||--|| ScoringCondition : defines
    
    Lead ||--o{ BehaviorEvent : generates
    BehaviorEvent ||--|| BehaviorType : classified-as
    BehaviorEvent ||--|| ScoringRule : triggered-by
```

| Object | Key Fields |
|--------|------------|
| LeadScoreProfile | Lead ID, Total Score, Fit Score, Intent Score, Score Date, Model Version |
| ScoringRule | Rule Name, Category, Condition Logic, Points, Active Boolean, Weight |
| ScoringCategory | Category Name, Max Points, Calculation Method (Sum / Max / Average) |
| ScoringCondition | Field, Operator, Value, Points |
| BehaviorEvent | Lead ID, Event Type, Timestamp, URL / Content, Source IP, Duration |

#### Lead Routing Rules Table

| Priority | Condition | Action | Fallback |
|----------|-----------|--------|----------|
| 10 | Account is Named Account + Owner exists | Assign to Account Owner | Route to Territory SDR |
| 20 | Source = Partner Referral | Assign to Partner Manager | Route to Partner Queue |
| 30 | Territory matches rule | Assign to Territory SDR | Route to Round-Robin Pool |
| 40 | Product interest matches | Assign to Product Specialist | Route to General Pool |
| 50 | No other rule matches | Round-robin across available SDRs | Escalate to Manager |

#### Lead Source Taxonomy (Data Dictionary)

| Source Category | Source Sub-Category | Scoring Weight Multiplier | Expected Conversion Rate |
|----------------|---------------------|--------------------------|-------------------------|
| Inbound Paid | Paid Search | 1.0x | 2-5% |
| Inbound Paid | Social Ads | 0.8x | 1-3% |
| Inbound Organic | Web Search | 1.2x | 3-8% |
| Inbound Organic | Content Download | 1.5x | 5-12% |
| Inbound Earned | Referral | 2.0x | 10-25% |
| Inbound Earned | Partner | 1.5x | 8-18% |
| Outbound | SDR Prospecting | 1.0x | 2-6% |
| Outbound | ABM Campaign | 1.3x | 5-15% |
| Event | Conference | 1.1x | 3-8% |
| Sales-Initiated | Inbound Call | 1.4x | 8-20% |

---

### 4. Metrics

#### Volume Metrics

| Metric | Definition | Health Range |
|--------|------------|--------------|
| Total Leads Created | Count of new leads per period | Depends on channel mix |
| MQLs Created | Leads scoring above MQL threshold | 20-40% of total leads |
| SALs Created | Leads accepted by SDR | 60-80% of MQLs |
| SQLs Created | Leads qualified to opportunity stage | 30-50% of SALs |
| Opportunities Created | SQLs that became opportunities | 70-90% of SQLs |

#### Conversion Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Lead-to-MQL Rate | MQLs / Total Leads | 20-40% |
| MQL-to-SQL Rate | SQLs / MQLs | 20-35% |
| SQL-to-Opportunity Rate | Opportunities / SQLs | 70-90% |
| Lead-to-Opportunity Rate | Opportunities / Total Leads | 5-15% |
| Opportunity-to-Win Rate | Won Opps / Total Opps | 25-40% |

#### Velocity and Responsiveness Metrics

| Metric | Definition | Target |
|--------|------------|--------|
| Time to First Response | Lead assignment to first contact attempt | < 1 hour |
| Lead Acceptance Time | MQL created to SDR acceptance | < 4 hours |
| Lead Conversion Time | Lead created to SQL created | < 14 days |
| Lead Aging | Days since last activity on working leads | < 7 days |
| SLA Compliance Rate | % of leads contacted within SLA | > 90% |

#### Quality Metrics

| Metric | Definition | Red Flag |
|--------|------------|----------|
| Lead Acceptance Rate | SALs / MQLs (how many MQLs SDR accepts) | < 60% indicates scoring misalignment |
| Lead Disqualification Rate | Disqualified / Total Leads | > 20% indicates targeting issues |
| Lead Recycle Rate | Recycled / Total Leads | > 40% indicates scoring threshold too low |
| False Positive Rate | MQLs that are immediately disqualified by SDR | > 15% indicates scoring model drift |
| Lead-to-Revenue Time | Days from lead creation to first payment | Benchmark-dependent |

---

### 5. Case Studies

#### Case Study: ConstructCorp's Lead Flow Redesign

*This case continues from Chapter 3, where ConstructCorp implemented unified journey tracking.*

**Background**

ConstructCorp was generating 500 MQLs per month from industry events, web search, and paid advertising. The sales team was closing 15% of MQLs. The CEO believed the problem was lead volume and pushed marketing to spend more.

However, the journey tracking system (implemented in Chapter 3) revealed something more specific: leads were entering but not advancing. The qualified-to-opportunity rate was 48%, well below the target of 70%.

**The Problem**

RevOps analyzed the lead management data and found:

- Lead scoring was a simple 0-10 scale based on job title. An intern at a construction firm scored the same as a VP.
- There was no scoring for behavioral signals. A lead that visited the pricing page five times was treated the same as one that bounced after one page.
- Leads were routed using round-robin regardless of territory. An SDR in the Northeast was getting California leads and vice versa.
- The MQL threshold was set so low that 80% of raw leads triggered MQL. SDRs were overwhelmed and began ignoring leads, cherry-picking only the ones that seemed promising from the email address.

**Intervention**

RevOps rebuilt the lead management system:

1. **New scoring model** — A 0-100 composite model with fit and intent components. Fit was weighted on company revenue tier ($5M+, $1-5M, <$1M), project type (commercial vs. residential), and title seniority. Intent was weighted on page depth, content downloads, and email engagement.

2. **MQL threshold recalibrated** — Set at 40 (out of 100). At this threshold, approximately 25% of raw leads triggered MQL — a volume the SDR team could handle.

3. **Territory-based routing** — Leads were routed by US region with backup round-robin for unassigned territories.

4. **SLA enforcement** — Leads not contacted within 4 hours were re-routed to a shared pool. SDR managers received daily SLA compliance reports.

5. **Feedback loop** — SDRs logged a disposition reason for every lead outcome. Marketing received weekly reports of which sources produced the highest-scoring leads.

**Result**

Within two quarters:

- MQL-to-SQL conversion improved from 48% to 72%
- Lead-to-opportunity rate increased from 15% to 22%
- SDR satisfaction improved — leads arriving were actually qualified
- Marketing spend shifted toward channels producing high-fit leads, reducing CPL by 20%

The issue was not lead volume. It was lead management design. The same volume of leads, properly scored, routed, and handled, produced significantly more revenue.

#### Case Study: DataStream's Lead Aging Crisis

**Background**

DataStream, a $200M ARR data infrastructure company, had a well-funded marketing team producing 3,000 leads per month. The sales organization had 80 SDRs and 200 AEs. Lead management seemed functional — leads were scored, routed, and tracked.

**The Problem**

The VP of Sales noticed that conversion rates had been declining for six months despite increasing marketing spend. RevOps was asked to investigate.

The analysis revealed:

- Average time-to-first-contact was 47 hours. Industry best practice is under 1 hour.
- 40% of leads were first contacted more than 72 hours after creation.
- Leads contacted within 1 hour converted at 18%, while leads contacted after 72 hours converted at 3%.
- The routing engine did not check rep availability. 25% of leads were being assigned to reps who were on PTO or at quota capacity.
- There was no escalation path. If a lead was not contacted in 24 hours, nothing happened.

**Intervention**

1. **Routing engine upgrade** — Added availability checking. Reps could set status (Available, At Capacity, Out of Office). New logic: if primary rep is unavailable, route to backup rep within the same territory.

2. **Escalation framework** — At 2 hours without contact, lead owner receives automated reminder. At 4 hours, manager is notified. At 8 hours, lead is recycled to shared pool.

3. **Segmentation** — Different SLAs by lead score: Hot leads (score > 80) contacted within 15 minutes, Warm leads (50-79) within 1 hour, Nurture leads within 24 hours.

4. **Reporting** — Daily lead aging dashboard sent to SDR managers with individual rep SLA compliance scores.

**Result**

- Average time-to-first-contact dropped from 47 hours to 38 minutes
- Overall lead-to-opportunity conversion increased 60%
- Lead waste (not contacted within 7 days) dropped from 55% to 8%

---

### 6. Executive View

Lead management is not a marketing operations function or a sales operations function. It is the system that determines whether the company's demand generation investment translates into revenue or waste.

For the CRO or CEO, the critical questions are:

**Are we wasting our demand spend?** The typical company spends 20-40% of marketing budget on leads that are never contacted or never qualified. This is not a marketing problem or a sales problem — it is a lead management problem. A lead that arrives and is not routed to the right person within the hour loses 80% of its conversion potential. The executive question is not "are we generating enough leads?" but "is our lead management system processing leads at the speed and quality required?"

**Do we know which sources produce revenue?** Most companies can tell you which sources produce the most MQLs. Few can tell you which sources produce the most revenue, at what cost, and with what customer retention rate. The lead source taxonomy and attribution model must go deep enough to answer these questions. If the CMO and VP of Sales cannot agree on source quality, the lead management system has failed.

**What is our lead capacity?** Just as sales capacity determines how many deals can be worked, lead management capacity determines how many leads can be processed. If the SDR team can handle 200 qualified leads per month and marketing is producing 400, the system will break. Leaders must balance demand generation with lead processing capacity, or invest in automation to close the gap.

**How fast are we responding?** Speed of response is the single highest-leverage variable in lead management. Companies that respond to leads within 5 minutes achieve 10x higher conversion than those that respond within 1 hour — and 100x higher than those that respond within 24 hours. Every hour of delay is revenue lost.

The executive's role is not to design the scoring model. It is to insist that a lead management system exists, that its performance is visible on a dashboard, and that it improves month over month.

---

### 7. RevOps View

For the RevOps operator, lead management is a system of rules, data, and automation that must be designed, built, monitored, and continuously improved.

**System Design Principles**

- **Capture everything** — Every inbound touchpoint should generate a lead record. The cost of capturing an unqualified lead is near zero. The cost of missing a qualified lead is potentially infinite.
- **Classify immediately** — Scoring and routing should happen in real time, not in a batch process. A lead that waits 2 hours for scoring is a lead that has already begun aging.
- **Route with intelligence** — The routing engine should consider availability, capacity, skill set, and relationship history, not just territory.
- **Track the full chain** — Every lead should be traceable from source through opportunity to revenue. This requires a data model that preserves the lead ID through conversion.

**Implementation Checklist**

| Component | RevOps Deliverable |
|-----------|--------------------|
| Source taxonomy | Standardized picklist with mapping from all upstream systems |
| Lead capture | Form integrations, API endpoints, email parsing, chat connectors |
| Scoring model | Rule configuration, field creation, score calculation logic |
| Routing rules | Assignment rules, queue configuration, escalation triggers |
| SLA framework | Timer-based automation, notification triggers, escalation workflows |
| Disposition tracking | Picklist values, required fields on status change |
| Feedback loops | Weekly reports showing source quality, scoring accuracy, routing performance |
| Lead conversion | Lead-to-contact conversion settings, field mapping, data preservation |

**Common Pitfalls**

- **Over-scoring** — Scoring models with 50+ variables that nobody understands. Leads get delayed because scoring takes too long. Keep it simple: 5-10 variables per dimension with clear rationale.
- **Static thresholds** — MQL thresholds set once and never reviewed. Markets change, products change, ICP changes. Score thresholds should be recalibrated quarterly based on conversion data.
- **No recycle loop** — Leads that are not ready today are dumped into a black-hole nurture database. A lead that was qualified six months ago but not ready will never be re-evaluated.
- **SDR as gatekeeper** — SDRs given too much discretion to accept or reject leads. This introduces variability and bias. Scoring and routing should be automated. SDR judgment should be limited to qualification depth, not routing decisions.
- **Data loss on conversion** — When a lead becomes a contact and later an opportunity, the lead source, score history, and behavior data are lost if the data model does not preserve them.

**Monitoring Cadence**

| Frequency | Activity |
|-----------|----------|
| Daily | Lead volume, aging report, SLA compliance |
| Weekly | Conversion rates by source, scoring model accuracy |
| Monthly | Lead-to-revenue analysis, model recalibration, routing effectiveness |
| Quarterly | Full lead management process audit, threshold review |
| Annually | Source taxonomy review, routing design refresh |

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A company uses BANT for qualification. A lead matches the ICP on company size and industry (fit 
   score 85/100) and has visited the pricing page 4 times this week (intent score 70/100). 
   Total score with 30% decay for intent activity older than 7 days is 145. 
   The MQL threshold is 120, SQL is 160. What should the lead status be?
   - a) Raw Lead
   - b) MQL
   - c) SAL
   - d) SQL

2. An SDR receives a lead that was previously disqualified 90 days ago because the prospect had no 
   budget. The prospect is now at a new company. How should the system handle this?
   - a) Auto-disqualify — once rejected, always rejected
   - b) Recycle — the lead re-enters scoring with fresh data
   - c) Route to the oldest SDR on the team
   - d) Convert to a contact and ignore the lead

3. A company has 6 lead sources: organic search, paid ads, partner referral, outbound prospecting, 
   trade show, and webinar. Each generates a different conversion rate to opportunity. 
   What taxonomy structure best supports analysis?
   - a) Flat list of 6 sources
   - b) Two-level hierarchy: Category (Inbound/Outbound) → Source Detail
   - c) Alphabetical sorting by source name
   - d) Assignment by SDR preference

4. The MQL-to-SQL conversion rate dropped from 30% to 18% after the SDR team was restructured. 
   Which is the most appropriate diagnostic step?
   - a) Fire the SDR manager
   - b) Check whether the MQL threshold was changed or scoring criteria drifted
   - c) Reduce the number of MQLs generated
   - d) Increase the SQL threshold to compensate

5. A lead scoring model has fit (explicit) weighted at 60% and intent (implicit) at 40%. 
   A prospect from a target industry with a C-level title (fit = 90) has downloaded one white paper 
   45 days ago (intent score after decay = 15). What is the total score?
   - a) 54
   - b) 60
   - c) 69
   - d) 105

#### 8.2 Hands-On Exercises

#### Exercise 7.1: Build a Lead Scoring Model

A B2B SaaS company sells project management software to mid-market companies ($50M-500M revenue). 
  Target customers are in professional services, technology, and construction industries. 
  The typical buyer is a Director of Operations or VP of Project Management.

Design a lead scoring model with:
1. Five explicit (fit) scoring criteria with weights and point values
2. Five implicit (intent) scoring criteria with weights and point values
3. The MQL, SAL, and SQL score thresholds
4. A decay function for older behavior
5. A process for model recalibration

#### Exercise 7.2: Design Routing Rules

A company has the following sales structure:
- 3 enterprise AEs (named accounts only, each managing 15 accounts)
- 10 mid-market AEs organized by region (East, Central, West)
- 5 SDRs supporting all segments (round-robin for inbound)
- 1 partner manager (partner-sourced leads)
- 1 inside sales rep (leads under $10K ACV)

Define a complete routing rule set with:
1. Priority-ordered rules
2. Conditions for each rule
3. Fallback logic
4. Escalation thresholds for unassigned leads

#### Exercise 7.3: Analyze Lead Conversion Data

Given the following monthly data:

| Metric | Value |
|--------|-------|
| Raw Leads | 2,000 |
| MQLs | 800 |
| SALs | 480 |
| SQLs | 240 |
| Opportunities | 192 |
| Won | 58 |
| Average time MQL→SAL | 3.2 days |
| Average time SAL→SQL | 11.5 days |
| Average time SQL→Opp | 5.1 days |
| Leads not contacted within 24h | 640 |
| Leads aged > 30 days in SAL | 96 |

Calculate:
1. Each conversion rate in the lead lifecycle
2. The lead-to-win rate
3. Identify the biggest bottleneck
4. Estimate the revenue impact of fixing the bottleneck (assume $25K ACV)

#### Exercise 7.4: Design a Lead Recycle Program

A company nurtures leads that are not ready to buy. Currently, 60% of MQLs are recycled rather than 
  disqualified. However, only 5% of recycled leads ever re-enter the active queue. 
  The company has 50,000 leads in the nurture database.

Design a program to improve the recycle-to-revenue conversion including:
1. Re-scoring frequency and criteria
2. Nurture track design (email cadence, content offer timing)
3. Re-entry triggers
4. Archive policy for permanently cold leads

---

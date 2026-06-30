# Chapter 27: End-to-End RevOps Case Study

## Concepts

This capstone chapter integrates the concepts, frameworks, and processes from all preceding chapters into a comprehensive RevOps operating model design exercise. Students will build a complete Revenue Operations function for a fictional company, applying knowledge from business model design, organizational architecture, process management, data systems, analytics, and strategic planning to create a cohesive operating model.

The exercise demonstrates how RevOps components interconnect — how territory design affects lead routing, how CRM architecture supports forecasting, how compensation aligns with strategy, how data quality enables intelligence, and how process governance sustains operational excellence. RevOps is not a collection of isolated functions but an integrated system where each component reinforces and depends on the others.

The case study company is NovaSync, a B2B SaaS platform providing workflow automation for mid-market technology companies. NovaSync is at a critical inflection point — having grown from $8 million to $42 million in ARR over three years through founder-led sales and product referrals — and now requires professional RevOps infrastructure to support its board-directed plan to reach $120 million in ARR over the next 24 months.

NovaSync's current state presents realistic challenges that require application of multiple RevOps disciplines. The company has 85 employees, including a revenue organization of 55 people spanning inside sales, enterprise sales, customer success, and marketing. The technology stack includes Salesforce (used inconsistently), a marketing automation platform, a sales engagement tool, and basic analytics — but no integrated RevOps infrastructure, no standardized processes, and no dedicated RevOps team beyond a part-time systems administrator.

The operating model design exercise requires students to create nine deliverables that together constitute a complete RevOps function. Each deliverable builds on previous ones, creating a cumulative exercise that mirrors the interconnected nature of actual RevOps work. The deliverables are:

1. ICP definition and territory plan
2. Lead routing design
3. CRM architecture
4. Funnel dashboard
5. Forecast model
6. Compensation plan
7. Renewal strategy
8. Executive KPI dashboard

These deliverables span all four RevOps pillars — People (territory design, compensation), Process (lead routing, renewal strategy), Data (CRM architecture, funnel dashboard, forecast model), and Technology (CRM architecture, dashboard tools).

The operating model must be designed for NovaSync's specific context — a technology company selling a mid-market workflow automation platform with an average deal size of $45,000, a sales cycle of 6-8 weeks, a current net revenue retention of 98% (indicating significant churn risk), and a growth trajectory that requires doubling the revenue organization while improving efficiency.

## Process Maps

```mermaid
flowchart TD
    A[ICP & Segmentation] --> B[Territory Design]
    B --> C[Lead Routing]
    C --> D[CRM Architecture]
    D --> E[Funnel Analytics]
    E --> F[Forecast Model]
    F --> G[Compensation Plan]
    G --> H[Renewal Strategy]
    H --> I[Executive KPI Dashboard]
    I --> A
```

```mermaid
graph LR
    A[Marketing Source] --> B{ICP Match?}
    B -->|No| C[Self-Serve Path]
    B -->|Yes| D[Lead Qualification]
    D --> E{MQL Criteria Met?}
    E -->|No| F[Nurture Stream]
    E -->|Yes| G[Lead Scoring]
    G --> H{Score Threshold}
    H -->|Above| I[Route to SDR]
    H -->|Below| F
    I --> J[SDR Outreach]
    J --> K{Meeting Booked?}
    K -->|Yes| L[Route to AE]
    K -->|No| F
    L --> M[Opportunity Created]
```

```mermaid
flowchart TD
    A[Account Created] --> B[Health Score Calculation]
    B --> C{Health Status}
    C -->|Green| D[Standard Engagement]
    C -->|Yellow| E[Success Review]
    C -->|Red| F[Intervention Protocol]
    D --> G[Renewal Timeline]
    E --> G
    F --> H[Retention Plan]
    H --> G
    G --> I[Renewal Execution]
    I --> J[Expansion Assessment]
```

## Data Models

The integrated RevOps data model connects all operational components.

| Object | Key Fields | Relationships |
|--------|-----------|---------------|
| Account | Account Name, ICP Fit Score, Tier, Territory, ARR, Renewal Date | 1:N to Opportunity, Contact, Health Score |
| Opportunity | Opp Name, Stage, Amount, Close Date, Probability, Source | N:1 to Account, 1:N to Activity |
| Lead | Lead Source, MQL Status, Score, Routing Rule, Assigned Rep | 1:N to Contact, N:1 to Campaign |
| Subscription | Subscription ID, Plan, Start Date, End Date, Monthly Value | N:1 to Account |
| Activity | Activity Type, Date, Duration, Outcome, Related Record | N:1 to Opportunity/Account |
| Health Score | Score Value, Components, Trend, Last Updated | 1:N to Account |

The integrated model ensures that account data flows consistently across lead management, opportunity tracking, subscription management, and health monitoring. ICP fit scores determine routing and territory assignment. Health scores drive renewal prioritization and intervention protocols. Opportunity data feeds funnel analytics and forecasting models.

## Metrics

The integrated metric framework connects operational activity to revenue outcomes.

| Category | Metrics | Target |
|----------|---------|--------|
| Acquisition | MQL Volume, SQL Conversion, CAC, Pipeline Generated | Growth targets |
| Conversion | Lead-to-Opportunity Rate, Opportunity-to-Win Rate, Sales Cycle | Industry benchmarks |
| Revenue | ARR, New Logo Revenue, Expansion Revenue, Average Deal Size | Board targets |
| Retention | GRR, NRR, Churn Rate, Renewal Lead Time | NRR above 110% |
| Efficiency | Revenue per Employee, CAC Payback Period, Pipeline Coverage | Coverage 3x+ |
| Forecast | Forecast Accuracy, Pipeline Variance, Stage Conversion | Accuracy above 88% |

## Case Study: NovaSync — Building the Operating Model

### Company Background

NovaSync provides a cloud-based workflow automation platform that helps technology companies streamline project management, resource allocation, and client reporting. The platform serves companies with 100-1,000 employees in the technology, professional services, and manufacturing sectors. NovaSync's competitive advantages include superior integration capabilities (connecting with 200+ tools), AI-powered workflow suggestions, and an intuitive user interface that enables rapid adoption with minimal training.

NovaSync's current customer base of 340 accounts generates $42 million in ARR, with an average contract value of $12,350 and a blend of annual and multi-year subscriptions. The company operates primarily in North America with 15% of revenue from EMEA. The product is priced on a per-workflow basis with tiered pricing: Starter ($500/month), Professional ($1,500/month), and Enterprise (custom, starting at $3,000/month).

The revenue organization structure includes:
- 1 VP of Sales (enterprise)
- 6 Enterprise Account Executives (territory-assigned)
- 1 Inside Sales Manager
- 8 SDRs
- 8 Account Executives (inside)
- 1 Customer Success Manager (promotions/expansion)
- 4 Customer Success Representatives (onboarding and retention)
- 1 Marketing Manager (generalist)
- 1 RevOps Administrator (part-time, handles Salesforce maintenance)

### Deliverable 1: ICP Definition and Territory Plan

**ICP Definition:**

The Ideal Customer Profile for NovaSync is defined across four dimensions:

*Firmographic criteria:*
- Company size: 100-500 employees (primary), 500-1,000 (secondary)
- Industry: Technology services (45%), professional services (25%), manufacturing technology (20%), other (10%)
- Geography: North America (primary), EMEA (secondary)
- Annual revenue: $10M-$100M
- Technology maturity: Uses 10+ cloud tools, has dedicated project management function

*Behavioral criteria:*
- Current state: Uses 2+ disjointed tools for project management, experiences manual reporting processes, has grown 20%+ in past 12 months
- Pain indicators: Client delivery delays, resource utilization below 75%, reporting takes 8+ hours per week
- Buying signals: Hired project management roles, expanded client base, evaluated competing solutions

*Economic criteria:*
- Budget availability: $50,000+ annual technology budget for operational tools
- Decision timeline: 2-4 months from evaluation to purchase
- Value realization: Expected to deliver 20%+ improvement in project delivery efficiency within 6 months

**Territory Design:**

The territory plan divides the revenue organization into three segments with distinct motions:

*Enterprise segment (150+ employees, $25,000+ ACV):*
- 6 Account Executives assigned by industry vertical
- Technology Services vertical: 2 AEs, named account list of 60 accounts
- Professional Services vertical: 2 AEs, named account list of 50 accounts
- Manufacturing Technology vertical: 2 AEs, named account list of 40 accounts
- Motion: Relationship selling with solutions engineering support
- Quota: $800,000 per AE

*Inside Mid-Market segment (100-150 employees, $12,000-$25,000 ACV):*
- 8 Account Executives assigned by geographic territory
- Northeast: 2 AEs
- Southeast: 2 AEs
- Midwest: 2 AEs
- West Coast: 2 AEs
- Motion: Inside sales with SDR support
- Quota: $500,000 per AE

*SDR coverage:*
- 8 SDRs split between enterprise (4) and inside (4)
- Enterprise SDRs support named account research and outreach for enterprise AEs
- Inside SDRs manage inbound lead qualification and outbound prospecting for inside AEs
- Quota: 15 meetings booked per quarter per SDR

**Territory Potential Analysis:**

The territory design is informed by territory potential scoring based on addressable market, existing customer density, competitive intensity, and economic activity indices. Enterprise verticals are assigned based on market size and NovaSync's existing win rates by vertical. Geographic territories are balanced to ensure comparable TAM, with adjustments for economic activity and technology adoption rates.

### Deliverable 2: Lead Routing Design

**Lead Sources and Classification:**

NovaSync's lead sources are classified into six categories, each with distinct routing rules:

| Source Type | Description | Routing |
|------------|-------------|---------|
| Inbound Website | Forms, chat, demo requests | Auto-score, route within 1 hour |
| Marketing Campaign | Email, content, webinar leads | Nurture or route based on scoring |
| SDR Outbound | Proactively sourced by SDRs | Assigned to SDR queue |
| Partner Referral | Channel partner-sourced leads | Route to designated AE within 4 hours |
| Customer Expansion | Existing customer upsell signals | Route to CSM |
| Event/Conference | Trade shows, webinars, events | Route within 24 hours |

**Lead Scoring Model:**

Lead scores are calculated based on explicit and implicit signals:

*Explicit signals (firmographic fit):*
- Company size (100-500 employees): +25 points
- Industry match (technology, professional services, manufacturing): +20 points
- Geographic match (North America, EMEA): +10 points
- Annual revenue ($10M-$100M): +15 points

*Implicit signals (behavioral engagement):*
- Website visits (3+ in 7 days): +10 points
- Demo request: +30 points
- Content download (whitepaper, case study): +5 points per asset
- Email engagement (opened 3+ emails): +10 points
- Webinar attendance: +15 points

*MQL threshold:* 75 points triggers MQL designation and SDR outreach.

**Routing Rules:**

1. Leads scoring above 75 points are routed to the appropriate SDR queue based on segment (enterprise or inside) determined by firmographic fit.
2. Enterprise-segment leads are assigned to enterprise SDRs who conduct discovery and book meetings for enterprise AEs.
3. Inside-segment leads are assigned to inside SDRs who conduct discovery and book meetings for inside AEs.
4. Leads between 50-74 points enter a nurture stream with targeted content and are re-evaluated weekly.
5. Leads below 50 points enter general nurture and are not actively pursued.
6. Partner-referral leads bypass scoring and are routed directly to designated AEs.
7. Customer expansion signals are routed to the assigned CSM for assessment.

**SLA Requirements:**

- Inbound leads: First contact within 1 hour during business hours
- Partner referrals: First contact within 4 hours
- Event leads: First contact within 24 hours
- SDR outreach: 8 touch attempts over 14 days before placement in nurture

### Deliverable 3: CRM Architecture

**Object Structure:**

The Salesforce architecture is designed to support NovaSync's multi-segment, multi-motion operations:

*Core objects:*
- Account: Company information, ICP fit score, tier, territory, industry, employee count, ARR, renewal date
- Contact: Individual information, role, buying committee membership, engagement history
- Opportunity: Deal information, stage, amount, close date, probability, competitors, source
- Lead: Lead source, scoring data, qualification status, assigned representative
- Campaign: Marketing campaign tracking, member management, attribution
- Subscription: Contract details, plan tier, billing frequency, start/end dates, MRR/ARR
- Activity: Calls, emails, meetings, demos with timestamps and outcomes
- Health Score: Quarterly assessment with component scores and trend data

*Custom fields for RevOps analytics:*
- ICP Fit Score (calculated): 0-100 based on firmographic criteria
- Expansion Opportunity (checkbox + text): Indicates upsell/cross-sell potential
- Competitive Displacement (checkbox): Indicates deal involves replacing competitor
- AI Feature Adoption (percentage): Tracks adoption of NovaSync's AI capabilities
- Integration Count (number): Number of tools integrated with NovaSync

**Stage Definitions:**

*Lead stages:*
1. New — Lead created, not yet contacted
2. Contacted — Initial outreach attempted
3. Qualified — MQL criteria met, meeting booked
4. Nurture — Below MQL threshold, in nurture stream
5. Disqualified — Not a fit, no future potential

*Opportunity stages:*
1. Prospecting — Initial discovery, need identified
2. Solution Evaluation — Demo completed, technical evaluation
3. Value Confirmation — ROI analysis, stakeholder alignment
4. Negotiation — Pricing discussion, contract review
5. Closed Won — Contract signed, implementation begins
6. Closed Lost — Deal not won, reason documented

*Exit criteria for each opportunity stage:*
- Prospecting to Solution Evaluation: Discovery completed, budget confirmed, decision process mapped
- Solution Evaluation to Value Confirmation: Demo completed, technical requirements validated, champion identified
- Value Confirmation to Negotiation: ROI analysis approved, legal engaged, procurement notified
- Negotiation to Closed Won: Terms agreed, contract sent, legal approval obtained

**Page Layouts and Record Types:**

Three record types support distinct motions:
- Enterprise Account: Additional fields for named account planning, executive sponsorship, account strategy
- Inside Account: Standard fields optimized for inside sales workflow
- Customer Account: Subscription management fields, health score tracking, renewal timeline

Three opportunity record types with motion-specific page layouts and stage picklists ensure that data capture is appropriate for each segment while maintaining unified reporting.

**Permission Sets:**

- SDRs: Create and edit Leads, view Accounts/Contacts, create Opportunities (no edit after creation)
- Account Executives: Full access to Accounts, Contacts, Opportunities in assigned territories
- Customer Success: Read access to Accounts and Opportunities, edit access to Health Scores and Subscriptions
- Marketing: Campaign management, lead creation, report access (no edit to Opportunities)
- RevOps: System-wide administrative access, report and dashboard creation, workflow configuration

### Deliverable 4: Funnel Dashboard

**Dashboard Structure:**

The funnel dashboard provides real-time visibility into revenue pipeline performance across all segments and motions.

*Executive view (CRO, VP Sales, Marketing Director):*
- Total pipeline by stage (all segments combined)
- Pipeline vs. quota attainment by month
- Conversion rates: Lead-to-MQL, MQL-to-SQL, SQL-to-Win
- Average sales cycle length by segment
- New logo revenue vs. target (monthly, quarterly, YTD)

*Sales manager view:*
- Team pipeline by stage and rep
- Rep quota attainment and gap analysis
- Activity metrics: calls, emails, meetings per rep
- Stage aging: opportunities stalled in each stage beyond expected duration
- Win/loss analysis by segment, competitor, and reason

*Marketing view:*
- Lead volume by source and campaign
- MQL conversion rate by source
- Cost per MQL by channel
- Lead-to-opportunity conversion by campaign
- Pipeline generated by marketing source

**Funnel Health Metrics:**

| Metric | Current State | Target | Calculation |
|--------|--------------|--------|-------------|
| Total Pipeline | $8.4M | $126M (3x quota) | Sum of all open opportunities |
| Lead-to-MQL Rate | 18% | 25% | MQLs divided by total leads |
| MQL-to-SQL Rate | 32% | 40% | SQLs divided by MQLs |
| SQL-to-Win Rate | 28% | 35% | Closed won divided by SQLs |
| Average Sales Cycle | 7 weeks | 6 weeks | Average days from opp creation to close |
| Pipeline Coverage | 2.1x | 3.0x | Total pipeline divided by quota |

**Funnel Leakage Analysis:**

The dashboard includes leakage identification that flags stages with conversion rates below target. Current analysis shows significant leakage at the Lead-to-MQL stage (18% vs. 25% target), indicating that lead qualification criteria or scoring model requires refinement. The MQL-to-SQL rate (32% vs. 40% target) suggests SDR outreach effectiveness needs improvement.

### Deliverable 5: Forecast Model

**Forecast Methodology:**

NovaSync uses a stage-weighted statistical forecasting model supplemented by rep judgment for deals in early stages.

*Stage-weighted probabilities:*
- Prospecting: 10% (based on historical conversion of 12%)
- Solution Evaluation: 30% (based on historical conversion of 28%)
- Value Confirmation: 65% (based on historical conversion of 62%)
- Negotiation: 85% (based on historical conversion of 88%)
- Closed Won: 100%

*Weighted pipeline calculation:*
Each opportunity's weighted value equals the opportunity amount multiplied by its stage probability. The sum of weighted values provides the statistical forecast baseline.

*Rep judgment adjustment:*
For opportunities in Prospecting and Solution Evaluation stages, reps provide subjective probability assessments that are compared to stage-weighted probabilities. Adjustments above or below 15 percentage points require documented justification and manager approval.

*Forecast categories:*
- Best Case: All opportunities at maximum expected close date and amount
- Commit: Opportunities with high confidence (Value Confirmation stage or later with manager validation)
- Most Likely: Stage-weighted baseline with rep judgment adjustments
- Overage: Opportunities in Negotiation stage with agreed terms

**Forecast Accuracy Tracking:**

| Quarter | Forecast | Actual | Variance | Accuracy |
|---------|----------|--------|----------|----------|
| Q1 | $9,500,000 | $8,200,000 | -$1,300,000 | 86.3% |
| Q2 | $10,200,000 | $9,800,000 | -$400,000 | 96.1% |
| Q3 | $10,800,000 | $9,100,000 | -$1,700,000 | 84.3% |
| Q4 | $11,500,000 | $10,600,000 | -$900,000 | 92.2% |
| Average | — | — | — | 89.7% |

The forecasting model targets 90%+ accuracy. Current average of 89.7% is near target but shows quarter-to-quarter variance. Q3's 84.3% accuracy indicates external factors (market conditions, competitive activity) or internal issues (pipeline inflation, inaccurate stage assignments) that require investigation.

**Forecast Process:**

- Weekly: Reps update opportunity stages and amounts; managers review pipeline health
- Bi-weekly: Pipeline review meetings with VPs and directors
- Monthly: Forecast submission with supporting documentation for adjustments
- Quarterly: Forecast calibration session to review accuracy and refine probability weights

### Deliverable 6: Compensation Plan

**Enterprise Account Executive Compensation:**

| Component | Details |
|-----------|---------|
| Base Salary | $95,000 annually |
| Quota | $800,000 annually |
| On-Target Earnings | $195,000 ($95,000 base + $100,000 variable) |
| Commission Rate (0-100% attainment) | 10% of closed revenue |
| Accelerator (100-125% attainment) | 15% of revenue above quota |
| Super Accelerator (above 125%) | 20% of revenue above 125% |
| New Logo Bonus | $2,500 per new logo (first-year ARR under $20,000) |
| Retention Threshold | GRR below 90% reduces variable compensation by 25% |

**Inside Account Executive Compensation:**

| Component | Details |
|-----------|---------|
| Base Salary | $75,000 annually |
| Quota | $500,000 annually |
| On-Target Earnings | $150,000 ($75,000 base + $75,000 variable) |
| Commission Rate (0-100% attainment) | 12% of closed revenue |
| Accelerator (100-125% attainment) | 18% of revenue above quota |
| Accelerator (above 125%) | 24% of revenue above 125% |
| SPIFF (quarterly) | $1,000 for highest new logo count |
| Retention Threshold | GRR below 90% reduces variable compensation by 25% |

**SDR Compensation:**

| Component | Details |
|-----------|---------|
| Base Salary | $55,000 annually |
| Quota | 15 meetings booked per quarter |
| On-Target Earnings | $85,000 ($55,000 base + $30,000 variable) |
| Meeting Bonus | $500 per qualified meeting booked |
| SQL Bonus | $750 per meeting that converts to SQL |
| Accelerator | $750 per meeting above 15 per quarter |
| Team Bonus | $2,000 split if team achieves 80%+ collective quota |

**Customer Success Compensation:**

| Component | Details |
|-----------|---------|
| Base Salary | $70,000 annually |
| Quota | Net revenue retention target of 110% |
| On-Target Earnings | $110,000 ($70,000 base + $40,000 variable) |
| Variable Calculation | Based on GRR and NRR performance |
| GRR Component (60% of variable) | 100% payout at 95%+ GRR; reduced proportionally below 95% |
| NRR Component (40% of variable) | 100% payout at 110%+ NRR; accelerator above 120% NRR |
| New Logo Support Bonus | $500 per new logo assisted in first 90 days |

**Compensation Governance:**

- Commission paid monthly, 30 days after customer payment receipt
- Clawback provision: 100% clawback if customer churns within 90 days of purchase
- Cap on accelerators: No individual commission payout exceeds 3x base salary in a quarter
- Dispute resolution: Reps have 15 days to contest commission calculations
- Plan review: Annual review with communication 60 days before implementation

### Deliverable 7: Renewal Strategy

**Health Scoring Model:**

Account health is assessed quarterly across five dimensions:

| Dimension | Weight | Metrics | Green Threshold | Red Threshold |
|-----------|--------|---------|----------------|---------------|
| Product Adoption | 25% | Active users, feature usage, login frequency | 70%+ of licensed users active weekly | Below 30% |
| Usage Growth | 20% | Month-over-month workflow count, integration count | Stable or growing | 15%+ decline |
| Support Interaction | 15% | Ticket volume, resolution time, CSAT | Below 2 tickets/month, CSAT 4.0+ | 4+ tickets/month, CSAT below 3.0 |
| Business Relationship | 20% | Executive engagement, response time, meeting attendance | Quarterly executive review completed | No executive contact in 90 days |
| Financial Standing | 20% | Payment timeliness, contract status, expansion discussion | Current on payments, expansion discussed | Late payments, renewal avoidance |

Health score calculation: Weighted average of dimension scores (0-100).

- Green: 70-100 — Standard engagement, proactive expansion discussion
- Yellow: 40-69 — Success review initiated, improvement plan developed
- Red: 0-39 — Intervention protocol activated, executive escalation

**Renewal Timeline and Process:**

| Timeline | Action | Owner |
|----------|--------|-------|
| 180 days before renewal | Renewal risk assessment, health score review | CSM |
| 150 days | Expansion opportunity identification | CSM |
| 120 days | Renewal communication sent, pricing discussion initiated | CSM |
| 90 days | Contract sent for multi-year renewal incentive | CSM |
| 60 days | Executive business review for strategic accounts | CSM + AE |
| 30 days | Final terms agreed, contract signed or escalation | CSM + Manager |
| 14 days | Implementation of renewed terms, billing update | RevOps |
| 0 days | Renewal effective date | System |

**Retention Interventions:**

*Yellow account interventions:*
- CSM initiates improvement plan with specific milestones
- Weekly check-ins until trend reverses
- Product training session scheduled
- Executive sponsor introduced if relationship score is low

*Red account interventions:*
- Escalation to Customer Success Manager and VP of Customer Success
- Immediate executive outreach from NovaSync leadership
- Custom retention plan with specific commitments
- Pricing adjustment considered if competitive displacement is factor
- Daily monitoring until status improves

**Multi-Year Renewal Strategy:**

- 12-month discount: 5% off annual rate
- 24-month discount: 10% off annual rate
- 36-month discount: 15% off annual rate
- Multi-year commitment required for discount
- Early termination clause: Pro-rated refund minus 10% administrative fee

**Expansion Strategy:**

Expansion identification is driven by health score components:
- High product adoption + usage growth = upsell to higher tier
- High integration count = cross-sell additional modules
- Executive engagement + business growth = expansion to additional teams
- Multi-year renewal = expansion discussion bundled with renewal terms

### Deliverable 8: Executive KPI Dashboard

**Dashboard Structure:**

The executive KPI dashboard provides the CEO, CFO, and CRO with a single-view representation of revenue performance, operational health, and strategic progress.

*Revenue performance (primary view):*
- ARR: Current value, target, variance, YoY growth rate
- New Logo Revenue: Monthly, quarterly, YTD vs. target
- Expansion Revenue: Monthly, quarterly, YTD vs. target
- Churn Revenue: Monthly, gross churn rate, net churn rate
- Pipeline: Total pipeline, pipeline coverage ratio, pipeline by stage

*Operational efficiency:*
- Revenue per Employee: Current, trend, YoY improvement
- CAC: Current, CAC payback period, trend
- Sales Cycle: Average length by segment, trend
- Forecast Accuracy: Current quarter, rolling 4-quarter average
- Quota Attainment: Percentage of reps at 100%+, distribution

*Customer health:*
- Net Revenue Retention: Current, target, trend by segment
- Gross Revenue Retention: Current, target, trend
- Customer Count: Total, new, churned, net change
- Health Score Distribution: Green/Yellow/Red percentages
- Expansion Rate: Percentage of accounts with expansion in past quarter

*Financial metrics:*
- Gross Margin: Current, target, trend
- Operating Expense as % of Revenue: Current, target
- Commission Payout Ratio: Total commissions / Total revenue
- Book-to-Bill Ratio: New contracts / Renewals

**Dashboard Design Principles:**

- Single page, scrollable layout with sections by category
- Real-time data refreshed from Salesforce and billing system
- Color-coded variance indicators (green on target, yellow within 10%, red outside 10%)
- Trend arrows showing direction of change (improving, stable, declining)
- Drill-down capability from summary to detail views
- Mobile-responsive design for executive access anywhere

**Review Cadence:**

- Daily: CRO and VP Sales review revenue performance and pipeline
- Weekly: Revenue leadership review operational efficiency metrics
- Monthly: Executive team review full dashboard with board-level preparation
- Quarterly: Board presentation with annualized trends and strategic analysis

## Exercises

### Exercise 1: Integrated Operating Model Design

**Objective:** Build a complete RevOps operating model for NovaSync by completing all eight deliverables.

**Instructions:**

Using the case study context provided, develop each deliverable with sufficient detail to serve as an implementation blueprint. Ensure that deliverables are internally consistent — the territory design must align with the lead routing rules, the CRM architecture must support the funnel dashboard requirements, the compensation plan must incentivize the renewal strategy objectives, and the executive KPI dashboard must measure the outcomes that the forecast model predicts.

**Deliverables checklist:**
- [ ] ICP definition with firmographic, behavioral, and economic criteria
- [ ] Territory plan with segment definitions, motion assignments, and quota allocations
- [ ] Lead routing design with scoring model, routing rules, and SLA requirements
- [ ] CRM architecture with object structure, stage definitions, and permission model
- [ ] Funnel dashboard with metric definitions, targets, and leakage analysis
- [ ] Forecast model with methodology, probability weights, and accuracy tracking
- [ ] Compensation plan with structure, rates, accelerators, and governance
- [ ] Renewal strategy with health scoring, timeline, and intervention protocols
- [ ] Executive KPI dashboard with metric categories, design principles, and review cadence

**Evaluation criteria:**
- Internal consistency across deliverables
- Alignment with NovaSync's strategic context and growth objectives
- Completeness and specificity of each deliverable
- Application of frameworks and concepts from preceding chapters
- Practical feasibility of the proposed operating model

### Exercise 2: Scenario Analysis

**Scenario A:** NovaSync's board accelerates the growth target, requiring $120 million in ARR within 18 months instead of 24 months. How must the operating model change? Address each deliverable and identify which components require immediate modification versus iterative refinement.

**Scenario B:** A major competitor launches a feature that directly competes with NovaSync's AI-powered workflow suggestions, resulting in a 25% increase in competitive deals over two quarters. How must the operating model adapt? Address messaging, lead routing, forecasting adjustments, and competitive intelligence integration.

**Scenario C:** NovaSync acquires a smaller competitor with 50 customers and an existing sales team of 8. How must the operating model accommodate the acquisition? Address CRM integration, territory consolidation, compensation alignment, and customer retention.

### Exercise 3: Implementation Roadmap

**Objective:** Create a 90-day implementation plan for deploying the NovaSync operating model.

**Instructions:**

Develop a phased implementation roadmap that sequences the deliverables based on dependencies and priority. Phase 1 (Days 1-30) should address foundational elements — CRM architecture, ICP definition, and lead routing. Phase 2 (Days 31-60) should implement operational components — funnel dashboard, forecast model, and compensation plan. Phase 3 (Days 61-90) should deploy strategic components — renewal strategy and executive KPI dashboard.

For each phase, specify:
- Deliverables completed
- Dependencies from previous phases
- Resources required (internal team, external vendors, tool configuration)
- Success criteria for phase completion
- Risks and mitigation strategies

### Exercise 4: Metric Design and Validation

**Objective:** Design the metric measurement framework that validates operating model effectiveness.

**Instructions:**

For each operating model component, define the metrics that measure effectiveness, the data sources required, the calculation methodology, the reporting frequency, and the target values. Create a metric dictionary that serves as the definitive reference for all RevOps measurements.

**Metric dictionary template:**
| Component | Metric | Calculation | Data Source | Frequency | Target | Owner |
|-----------|--------|-------------|-------------|-----------|--------|-------|
| Lead Management | MQL Conversion Rate | MQLs / Total Leads | Salesforce | Weekly | 25% | RevOps Analyst |

### Exercise 5: Cross-Functional Alignment

**Objective:** Design the governance structures that ensure cross-functional alignment on RevOps execution.

**Instructions:**

Create governance frameworks for NovaSync that define decision-making authority, escalation paths, and communication cadences across RevOps, sales, marketing, and customer success.

**Framework components:**
- Revenue Operations Council: Membership, meeting cadence, decision authority, agenda structure
- Process Change Request: Submission criteria, review process, approval authority, implementation timeline
- Data Governance: Data ownership assignments, quality standards, remediation process, monitoring frequency
- Technology Advisory: Tool evaluation process, implementation criteria, vendor management, architecture review

## Executive View

From the executive perspective, the operating model is the blueprint for how NovaSync will execute its growth strategy. The CEO evaluates the operating model on three dimensions: strategic alignment (does it support the $120 million target?), operational feasibility (can the organization execute it?), and financial efficiency (does it improve margins and ROI?).

The CEO's primary questions about the operating model:
- Does the territory design ensure comprehensive market coverage without gaps or overlaps?
- Will the lead routing system deliver qualified opportunities to sellers efficiently?
- Is the CRM architecture providing the data integrity needed for accurate forecasting?
- Does the compensation plan incentivize the behaviors that drive sustainable growth?
- Will the renewal strategy improve NRR to the level required for efficient growth?
- Does the executive dashboard provide the visibility needed for informed decision-making?

The CFO's evaluation focuses on financial implications:
- What is the total cost of implementing the operating model (headcount, technology, training)?
- What is the expected ROI based on efficiency improvements and revenue acceleration?
- How does the compensation plan affect commission payout ratios and margin trajectory?
- Will the forecast model improvement reduce revenue variance and improve capital planning?
- What is the CAC payback improvement from lead routing and conversion optimization?

The CRO's evaluation centers on execution capability:
- Does the operating model give my sellers the tools, processes, and data they need to perform?
- Will the territory design create fair opportunity access that motivates and retains talent?
- Can the revenue organization adopt the new processes within the 90-day implementation timeline?
- Does the forecast model provide the pipeline visibility I need for confident board reporting?
- Will the renewal strategy give my CSMs the framework they need to protect and grow accounts?

## RevOps View

From the operator's perspective, the operating model implementation requires disciplined project management, cross-functional coordination, and iterative refinement. The 90-day implementation timeline is aggressive but achievable with focused execution and executive sponsorship.

**Phase 1 Implementation (Days 1-30): Foundation**

Day 1-7: CRM architecture configuration
- Configure objects, fields, page layouts, and record types
- Set up permission sets and sharing rules
- Import and cleanse existing account and contact data
- Validate data integrity with test scenarios

Day 8-14: ICP definition and territory design
- Finalize ICP criteria based on existing customer analysis
- Score all existing accounts against ICP criteria
- Assign accounts to territories based on potential and fairness
- Communicate territory assignments to sales team

Day 15-21: Lead routing configuration
- Configure lead scoring model in Salesforce
- Set up automated routing rules and assignment algorithms
- Configure SLA tracking and escalation workflows
- Test routing with sample leads from each source

Day 22-30: Lead routing go-live and monitoring
- Activate lead routing for all sources
- Monitor routing accuracy and SLA compliance daily
- Address configuration issues and refine scoring weights
- Train SDR team on new routing processes

**Phase 2 Implementation (Days 31-60): Operations**

Day 31-37: Funnel dashboard development
- Build dashboard components in Salesforce Reports and Dashboards
- Configure metric calculations and data refresh schedules
- Validate dashboard accuracy against source data
- Review with sales managers and marketing leadership

Day 38-44: Forecast model implementation
- Configure stage-weighted probability assignments
- Build forecast customization hierarchy
- Train managers on forecast review process
- Run parallel forecast (new model alongside existing) for validation

Day 45-52: Compensation plan configuration
- Configure commission calculation in compensation system
- Set up quota assignments for all reps
- Build compensation dashboards for visibility
- Communicate new plan details to all comp recipients

Day 53-60: Phase 2 go-live and optimization
- Activate funnel dashboard for all managers
- Transition to new forecast model for official reporting
- Begin commission calculation under new plan
- Collect feedback and refine configurations

**Phase 3 Implementation (Days 61-90): Strategy**

Day 61-67: Health scoring model development
- Configure health score calculation in CRM
- Define dimension weights and threshold values
- Calculate baseline health scores for all accounts
- Validate scores against CSM qualitative assessments

Day 68-75: Renewal strategy deployment
- Communicate renewal timeline and process to CSM team
- Configure renewal task automation in CRM
- Train CSMs on intervention protocols
- Begin 180-day renewal tracking for upcoming renewals

Day 76-83: Executive KPI dashboard development
- Build executive dashboard with all metric categories
- Configure real-time data integration from CRM and billing
- Test dashboard accuracy and refresh performance
- Review with CEO, CFO, and CRO

Day 84-90: Full deployment and handoff
- Activate executive dashboard for leadership access
- Conduct operating model training for all revenue roles
- Document all configurations, processes, and governance frameworks
- Transition from implementation team to operational RevOps team

**Success Criteria for 90-Day Implementation:**

- CRM architecture fully configured and adopted by revenue organization
- Lead routing achieving 95%+ accuracy and 90%+ SLA compliance
- Funnel dashboard providing accurate, real-time pipeline visibility
- Forecast accuracy improving from 89.7% to 92%+
- Compensation plan fully operational with accurate monthly calculations
- Health scoring baseline established for all accounts with active renewals
- Renewal timeline automation reducing administrative burden by 50%
- Executive KPI dashboard deployed and used in weekly leadership reviews
- Revenue organization training completed with satisfaction score above 4.0/5.0

**Risks and Mitigations:**

- *Risk:* Revenue organization resistance to new processes
  *Mitigation:* Involve sales leaders in design, communicate benefits clearly, provide comprehensive training, address concerns promptly

- *Risk:* Data quality issues delaying CRM configuration
  *Mitigation:* Begin data cleansing immediately, prioritize critical fields, use temporary workarounds for legacy data

- *Risk:* Implementation timeline compression causing quality issues
  *Mitigation:* Prioritize critical-path deliverables, defer non-essential enhancements, maintain executive visibility into progress

- *Risk:* Forecast model accuracy does not improve as expected
  *Mitigation:* Run parallel models during validation period, be prepared to adjust probability weights, supplement with enhanced manager judgment

## Capstone Integration

This case study demonstrates that RevOps is an integrated system. The ICP definition determines territory design, which determines lead routing, which determines CRM architecture, which enables funnel analytics, which supports forecasting, which informs compensation design, which aligns with renewal strategy, all of which is visible through the executive KPI dashboard. Each component depends on the others, and the operating model's effectiveness depends on the quality of every link in the chain.

The preceding 26 chapters provide the theoretical foundation, frameworks, and detailed methodologies that inform each deliverable. This capstone integrates them into a practical exercise that mirrors the work of real RevOps professionals building operating models for growing companies. The knowledge and skills developed through studying the preceding chapters are validated and reinforced through the application required by this capstone exercise.

The RevOps operating model is not static. It evolves as the company grows, as market conditions change, and as new capabilities become available. The 90-day implementation is the foundation — the beginning of continuous improvement, not the endpoint. The operating model will be refined through experimentation, informed by revenue intelligence, adapted to scaling requirements, and maintained through governance processes. This capstone provides the starting point for that ongoing journey.

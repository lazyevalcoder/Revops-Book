# Part VI: Strategic RevOps

## Chapter 19: Revenue Strategy

---

**Key Outcomes:**
- Enable informed capital allocation across growth levers (acquisition, expansion, retention, price, velocity) backed by quantified ROI modeling
- Execute repeatable go-to-market motions with operational infrastructure purpose-built to support PLG, SLG, partner-led, or hybrid models
- Ensure market expansion readiness through territory capacity modeling, compensation design, and tech-stack localization before entering new segments
- Realize M&A revenue synergy via systematic system integration, data migration, and process alignment that prevents pipeline visibility loss

### 1. Concepts

#### What Revenue Strategy Means in RevOps

Revenue strategy is the set of decisions about which customers to pursue, through which channels, with which offers, at what price, and at what scale. While strategy is traditionally the domain of the C-suite, RevOps plays a critical role in translating strategic intent into operational reality. A revenue strategy that cannot be executed through systems, processes, and data is not a strategy — it is a wish.

The RevOps role in revenue strategy includes:

1. **Quantifying growth levers.** Modeling the expected return of different go-to-market motions so leadership can make informed trade-offs.
2. **Designing operational infrastructure.** Ensuring the CRM, automation, and analytics environment can support the chosen growth motions.
3. **Measuring strategy effectiveness.** Tracking whether strategic initiatives are producing the expected outcomes.
4. **Feeding data back into strategy.** Surfacing operational data that challenges or validates strategic assumptions.

Revenue strategy sits at the intersection of three domains:

- **Market strategy:** Which markets, segments, and accounts to target.
- **Growth model:** How customers are acquired, expanded, and retained.
- **Monetization strategy:** How value is captured through pricing, packaging, and contracting.

#### Growth Levers

A growth lever is a controllable input that, when adjusted, produces a predictable change in revenue output. The major growth levers available to most B2B organizations are:

**Customer Acquisition.** Increasing the number of new customers through greater marketing investment, expanded sales capacity, or improved conversion rates. This is the most intuitive lever and the one most organizations pull first. The operational question is whether the unit economics support scaling acquisition (see Ch6: Revenue Planning).

**Expansion.** Increasing revenue from existing customers through upsells, cross-sells, and price increases. Expansion typically has lower CAC, shorter sales cycles, and higher margins than new acquisition. For mature customer bases, expansion can become the primary growth driver (see Ch10: Customer Success Operations).

**Retention.** Reducing churn to preserve the revenue base. A 5% reduction in churn can have the same net revenue effect as a 10% increase in new acquisition, depending on the business model. Retention is the most operationally intensive lever because it requires ongoing customer engagement rather than episodic campaigns (see Ch10: CS Ops).

**Price.** Increasing average revenue per customer through price optimization, packaging changes, or usage-based pricing tiers. Price changes have zero marginal cost of goods sold but carry risk of customer pushback and churn (see Ch20: Pricing and Packaging).

**Velocity.** Accelerating the time from first touch to first payment. Faster velocity improves cash flow, reduces CAC, and increases the number of revenue cycles per period. Velocity improvements come from process optimization, lead qualification improvements, and sales enablement (see Ch7: Lead Management, Ch8: Opportunity Management).

The leverage of each lever depends on the business model (Ch2) and the company's maturity stage:

| Company Stage | Highest-Leverage Growth Levers | Rationale |
|---|---|---|
| Early (0-10 customers) | Acquisition, Price | Need initial customers and revenue; brand and product are unproven |
| Growth (10-100 customers) | Acquisition, Velocity | Market share and credibility are the priority; speed compounds growth |
| Scale (100-1000 customers) | Expansion, Retention | Existing customer base is large enough that retention directly protects revenue |
| Mature (1000+ customers) | Expansion, Price, Retention | New acquisition is saturated; price changes have zero COGS and scale across the entire base |

#### Growth Lever Allocation Framework

Choosing between growth levers requires comparing them across multiple dimensions simultaneously. Use this weighted decision matrix:

| Criterion | Weight | Scoring (1-5) |
|-----------|--------|---------------|
| Expected ROI | 25% | 5 = >5:1 return, 3 = 2-3:1, 1 = <1:1 |
| Time to Impact | 20% | 5 = <3 months, 3 = 6-12 months, 1 = >18 months |
| Implementation Complexity | 20% | 5 = existing capability, 3 = moderate build, 1 = new function needed |
| Execution Risk | 20% | 5 = <10% failure probability, 3 = 30-50%, 1 = >70% |
| Organizational Capacity | 15% | 5 = dedicated team exists, 3 = can staff, 1 = no available bandwidth |

**How to apply.** Score each lever 1-5 on each criterion. Multiply each score by its weight and sum. Allocate budget proportional to weighted scores, then sanity-check against strategic priorities.

**Example.** A $50M ARR company evaluating three levers with $5M to invest:
- **Acquisition:** ROI 2:1 (3), 6-month impact (3), moderate complexity (3), 30% risk (3), capacity available (4) → 3.15
- **Retention:** ROI 5:1 (5), 9-month impact (2), high complexity (2), 20% risk (4), limited capacity (2) → 3.05
- **Expansion:** ROI 3:1 (3), 4-month impact (4), moderate complexity (3), 25% risk (3), capacity available (4) → 3.35

Result: Expansion scores highest. Proportional allocation: $1.7M expansion, $1.6M acquisition, $1.6M retention. The retention investment is tied — its high ROI is offset by longer time-to-impact and limited current capacity.

#### Product-Led Growth (PLG)

PLG is a go-to-market model where the product itself drives acquisition, retention, and expansion. Users discover, try, and adopt the product with minimal human intervention. PLG represents a fundamental shift from sales-led models because the value demonstration happens in the product rather than in a sales conversation.

**Core PLG mechanisms:**

**Free tier or freemium.** A no-cost entry point that delivers genuine value while creating a natural upgrade path. The free tier must be valuable enough to drive adoption but constrained enough to create purchase intent.

**Self-serve purchase.** Users can buy without talking to a salesperson. Credit card transactions, automated provisioning, and instant access are required.

**Viral loops.** Users invite other users as part of their natural workflow. The product experience includes collaboration, sharing, or network effects that drive organic growth.

**Product-qualified leads (PQLs).** Rather than marketing-qualified leads (MQLs), PLG organizations focus on users who have demonstrated purchase intent through product behavior: usage exceeding free tier limits, inviting team members, or attempting premium features.

**RevOps implications of PLG:**

- **Data model changes.** The CRM must track product usage events, not just sales activities. PQL scoring replaces or supplements MQL scoring.
- **System architecture.** The product, billing, and CRM systems must be tightly integrated. User sign-up triggers CRM record creation automatically.
- **Handoff design.** PLG does not eliminate human sales — it changes when and how sales engages. Sales typically enters at the PQL stage or for enterprise accounts that need custom terms.
- **Metrics shift.** Free-to-paid conversion rate, time-to-value, and expansion rate become as important as traditional pipeline metrics.

**PLG is not for every business.** Products with high implementation complexity, long time-to-value, or high price points are poor candidates for pure PLG. Many organizations adopt a hybrid model where PLG serves the mid-market and sales-led serves enterprise.

#### PLG Applicability Assessment

Not every product is suited for PLG. Evaluate your product against these criteria:

| Criterion | Pass Condition | Why It Matters |
|-----------|---------------|----------------|
| Implementation complexity | User derives value in <30 minutes without help | PLG requires zero-touch value delivery |
| Price point | ACV <$10K for self-serve; <$1K for pure PLG | High prices require a sales conversation |
| Buyer process | Single user can decide to adopt and pay | Multi-stakeholder purchasing blocks self-serve |
| Product complexity | Core value is demonstrable without training | If users need demos, they need salespeople |
| Market norms | Target segment expects self-serve options | Enterprise buyers expect relationships and support |

**Scoring guide.** 5/5 pass = strong PLG candidate. 3-4/5 = hybrid model recommended (PLG for mid-market, sales-led for enterprise). <3/5 = stay sales-led and invest in product readiness first.

*Cross-reference: the Growth Motion Selection Process in Section 2 provides the full decision tree with ACV tiers and implementation effort thresholds.*

#### Sales-Led Growth (SLG)

SLG is the traditional go-to-market model where human sales representatives drive the buying process through discovery, demonstration, negotiation, and closing. The sales organization owns the relationship from lead to close.

**Core SLG mechanisms:**

**Outbound prospecting.** Sales reps identify, research, and contact potential buyers through email, phone, and social selling. Outbound requires territory design (Ch5), list generation, and sequence management.

**Inbound response.** Marketing generates leads through campaigns, content, and events. Sales follows up on inbound inquiries with the goal of qualifying and advancing opportunities.

**Account-based sales.** Sales targets specific high-value accounts with personalized outreach and customized solutions. This is the highest-touch, highest-cost motion and is reserved for strategic accounts.

**Channel sales.** Sales works through partners, resellers, or distributors who have existing relationships with target buyers. Channel sales requires partner recruitment, enablement, and incentive design.

**RevOps implications of SLG:**

- **Capacity planning.** Sales headcount, territory coverage, and quota allocation are the primary operational levers (see Ch6: Revenue Planning).
- **Process rigor.** Stage gates, exit criteria, and forecast categories must be clearly defined and enforced (see Ch8: Opportunity Management).
- **Compensation design.** Commission plans, accelerators, and SPIFFs drive rep behavior (see Ch21: Compensation Design).
- **Data hygiene.** CRM data quality directly impacts forecasting accuracy, pipeline analysis, and territory assignment.

#### Partner-Led Growth

Partner-led growth leverages third-party organizations — resellers, systems integrators, technology partners, referral partners, and marketplace partners — to reach customers that the direct sales organization cannot efficiently access.

**Partner types and their operational requirements:**

| Partner Type | Revenue Model | Operational Needs |
|---|---|---|
| Reseller | Buy at discount, sell at list | Deal registration, discount management, contract management |
| Referral partner | Commission on sourced revenue | Tracking source, attribution rules, payment processing |
| Technology partner | Revenue share on joint solutions | Lead sharing, co-selling, integration trackers |
| Systems integrator | Services-led with product influence | Opportunity registration, joint pipeline tracking |
| Marketplace partner | Platform commission | API integration, automated billing, usage tracking |

**RevOps responsibilities for partner programs:**

- **Partner portal.** A system where partners can register deals, access collateral, submit quotes, and track commissions. The portal must integrate with the core CRM.
- **Deal registration.** A process for partners to claim exclusive rights to pursue a deal. Deal registration prevents channel conflict and provides visibility into partner-sourced pipeline.
- **Attribution and compensation.** Rules for attributing revenue to partners, calculating commissions, and processing payments. Attribution becomes complex when multiple partners touch the same deal.
- **Partner tiering.** Partners are typically tiered by revenue contribution, certification level, or strategic importance. Each tier has different discount rates, support levels, and program requirements.

#### Market Expansion

Market expansion is the strategic decision to enter new geographic regions, customer segments, or use cases. Expansion creates new revenue pools but requires significant operational investment before returns materialize.

**Expansion strategies:**

**Geographic expansion.** Entering new countries or regions. Requires localization (pricing, currency, language, legal compliance), new sales capacity, and often new partnerships. The operational complexity increases non-linearly with each new country due to tax, regulatory, and employment law differences.

**Segment expansion.** Moving upmarket (from mid-market to enterprise) or downmarket (from enterprise to mid-market). Upmarket expansion requires more senior sales talent, longer contract terms, and more complex implementations. Downmarket expansion requires product simplification, self-serve capabilities, and lower price points.

**Use case expansion.** Applying the product to adjacent problems or industries. Requires new messaging, new sales collateral, often new product features, and sometimes new pricing models.

**RevOps role in market expansion:**

- **Capacity modeling.** How many reps are needed to cover the new market? What is the expected ramp time? What is the cost per fully ramped rep?
- **Compensation design.** Do sellers in the new market have different commission rates? Do they have a ramp period with guaranteed compensation?
- **Territory design.** How is the new market divided into territories? What is the account assignment logic? (See Ch5: Territory and Segmentation.)
- **Tech stack readiness.** Does the existing CRM, billing, and analytics infrastructure support the new market? Are there language, currency, or compliance requirements?

#### Market Expansion Readiness Scorecard

Before entering a new market, assess readiness across six dimensions. Each must pass its minimum threshold:

| Dimension | Minimum Threshold | Assessment Question |
|-----------|-----------------|-------------------|
| Product Readiness | Core feature set supports market requirements (localization, compliance, integrations) | Does the product meet regulatory and language requirements? |
| Capacity Readiness | Sales capacity is staffed and ramped before launch target | Are reps hired with enough time to ramp (typically 3-6 months)? |
| Territory Readiness | Target accounts are identified, enriched, and assigned | Is there a named account list with coverage plan? |
| Comp Readiness | Compensation plans are designed and communicated | Do sellers know how they will be paid for new-market deals? |
| Tech Readiness | CRM, billing, and analytics support the new market | Can the tech stack handle currency, language, and compliance needs? |
| Process Readiness | Lead-to-cash is adapted for local requirements | Have contracting, billing, and compliance processes been adapted? |

**Decision rule.** Pass 5 of 6 to proceed. If 3-4 pass, proceed with a limited pilot only. If fewer than 3 pass, defer 6-12 months and address gaps in priority order: Product → Process → Tech first (foundational), then Territory → Comp → Capacity (executional).

#### M&A Integration

Mergers and acquisitions are among the highest-leverage and highest-risk events in a company's growth. RevOps is responsible for integrating the revenue systems, data, processes, and teams of the acquired company into the parent organization — without disrupting revenue.

##### Why M&A Integration Matters for RevOps

When companies acquire, they acquire customers, contracts, pipeline, systems, and people. If these are not integrated, the expected revenue synergies never materialize. Common post-acquisition outcomes:

- **Pipeline visibility lost** — Acquired pipeline sits in a separate CRM that no one monitors
- **Revenue leakage** — Acquired contracts continue on different billing cycles and terms that the billing system does not support
- **Data fragmentation** — Customers of the acquired company become orphans in the parent CRM
- **Rep attrition** — Acquired sales reps leave because comp plans, territories, and processes are unclear
- **Systems sprawl** — The combined company inherits duplicate systems with no retirement plan

##### The RevOps M&A Integration Process

**Phase 1: Pre-Close Assessment (Due Diligence)**

RevOps should be involved before the deal closes. The assessment answers:

- **CRM and systems inventory** — What systems does the target use? What is the data model? What integrations exist?
- **Data quality assessment** — What is the state of CRM data? Are there data privacy or compliance issues?
- **Process compatibility** — How do lead management, opportunity management, QTC, and CS processes compare?
- **Contract and billing audit** — What contracts exist? What are the billing terms, revenue recognition methods, and outstanding receivables?
- **Team assessment** — Who are the key RevOps and systems people? Are they staying?

**Phase 2: Integration Planning (Day 1-30)**

Define the integration approach:

| Approach | Description | Best For |
|----------|-------------|----------|
| Consolidation | All data and processes move to parent systems | Strong parent systems, low complexity |
| Coexistence | Both systems operate with integration between them | High complexity, different geos/segments |
| Migration | Parent moves to the target's systems | Target has superior systems |
| Best-of-breed | Select the best system for each function from both companies | Large-scale merger of equals |

The integration plan must also define data migration scope, object mapping, process alignment, and a 30-60-90 day timeline with clear go/no-go gates.

**Phase 3: Data Migration (Day 30-60)**

Data migration is the most technically complex phase. Key steps:

1. **Schema mapping** — Map fields, picklist values, and relationships between systems
2. **Data cleansing** — Deduplicate, standardize, and enrich before migration
3. **Test migration** — Migrate a subset, validate completeness and accuracy, fix issues
4. **Full migration** — Execute in a controlled window
5. **Post-migration validation** — Compare record counts, field values, and relationship integrity

Common pitfalls: migrating bad data, underestimating picklist mapping complexity, and not testing integration points that depend on migrated data.

**Phase 4: Process and System Integration (Day 30-90)**

- **Pipeline integration** — Acquired pipeline is visible in the parent CRM with accurate stage mapping
- **Quote-to-cash alignment** — CPQ, contracting, billing, and collections processes are unified
- **Compensation harmonization** — Acquired reps transition to parent comp plans or a bridge plan
- **User access and training** — Acquired team members have system access, roles, permissions, and training
- **Reporting integration** — Combined pipeline, forecast, and revenue reporting is live

**Phase 5: Stabilization and Optimization (Day 90-180)**

Post-integration, RevOps monitors pipeline and forecast accuracy, revenue leakage from misaligned billing, adoption of new processes by the acquired team, and system performance.

##### Common M&A Integration Mistakes

- **RevOps brought in after the deal closes** — The most common and most damaging mistake. RevOps needs to assess integration complexity before the deal is signed.
- **Integration scope creep** — Prioritize: pipeline visibility first, then QTC, then reporting, then long-term optimization.
- **Cultural differences ignored** — Forcing immediate alignment causes attrition of acquired talent.
- **No retention plan for acquired RevOps talent** — The people who know the acquired systems and data are critical to a successful integration.

---

### 2. Process Maps

#### Revenue Strategy Formulation Process

```mermaid
flowchart TB
    A[External Analysis<br/>Market Size, Competition, Trends] --> C[Strategy Synthesis]
    B[Internal Analysis<br/>Current Revenue, Margins, Capacity] --> C
    C --> D[Growth Lever Selection<br/>Acquire / Expand / Retain / Price / Velocity]
    D --> E[Motion Design<br/>PLG / SLG / Partner / Hybrid]
    E --> F[Target Setting<br/>Revenue Targets by Lever & Motion]
    F --> G[Operational Planning<br/>Headcount, Budget, Systems, Timeline]
    G --> H[Board Approval]
    H --> I[Implementation]
    I --> J[Monthly Review<br/>Actual vs. Plan by Lever]
    J --> C
```

#### Growth Motion Selection Decision Process

```mermaid
flowchart LR
    A[Target Segment] --> B{Product Complexity}
    B -->|Low| C{Price Point}
    B -->|High| D[Sales-Led]
    C -->|<$1K ACV| E[PLG]
    C -->|$1K-$10K ACV| F{Implementation Effort}
    C -->|>$10K ACV| D
    F -->|Low| E
    F -->|High| G[Hybrid PLG + Sales]
    D --> H{Partner Available?}
    H -->|Yes| I[Sales-Led + Partner]
    H -->|No| D
```

#### PLG-to-Sales Handoff Process

```mermaid
flowchart TB
    A[User Signs Up] --> B[Free Tier Usage]
    B --> C{Triggers PQL?}
    C -->|No| D[Continue Self-Serve]
    C -->|Yes| E[Assign to SDR]
    E --> F[Outreach Sequence]
    F --> G{Responds?}
    G -->|No| H[Nurture Sequence]
    G -->|Yes| I[Discovery Call]
    I --> J[Qualification]
    J --> K{Qualified?}
    K -->|Yes| L[Handoff to AE]
    K -->|No| M[Return to Self-Serve]
    L --> N[Sales-Assisted Close]
```

---

### 3. Data Models

#### Growth Lever Fact Table

```mermaid
erDiagram
    FACT_GROWTH_LEVER {
        string lever_id PK
        string period_id FK
        string motion_type
        decimal revenue_attributed
        decimal cost
        int headcount
        decimal conversion_rate
        decimal average_deal_size
        int deal_count
    }
    DIM_PERIOD {
        string period_id PK
        date start_date
        date end_date
        string fiscal_quarter
        string fiscal_year
    }
    DIM_GROWTH_MOTION {
        string motion_id PK
        string motion_name
        string motion_type
        string target_segment
        decimal target_acv
    }
    FACT_GROWTH_LEVER ||--o{ DIM_PERIOD : "has"
    FACT_GROWTH_LEVER ||--o{ DIM_GROWTH_MOTION : "uses"
```

#### PLG Conversion Funnel Table Structure

The `fact_plg_conversion` table tracks PLG funnel progression:

- **Identifiers:** conversion_id, user_id, account_id
- **Funnel milestones:** signup_date, activated_date, pql_date, trial_start_date, trial_end_date, conversion_date
- **Conversion type:** conversion_type (free / self-serve / sales-assisted)
- **Payment:** first_payment_amount, first_payment_date
- **Attribution:** channel (organic / referral / paid / viral), source_campaign
- **Derived durations:** days_to_activate, days_to_pql, days_to_convert

#### Market Expansion Tracking Model

The `fact_market_expansion` table tracks new market entry performance:

- **Identifiers:** expansion_id, market_id, target_segment
- **Timeline:** entry_date, ramp_target_date, actual_ramp_date
- **Capacity:** initial_headcount, current_headcount
- **Results:** cost_to_date, revenue_to_date, pipeline_to_date, customers_won
- **Targets:** target_revenue_yr1, target_revenue_yr2, target_revenue_yr3

---

### 4. Metrics

#### Growth Lever Metrics

| Metric | Definition | Target Range | Calculation |
|---|---|---|---|
| Revenue Growth Rate | Period-over-period revenue change | 20-100%+ (depends on stage) | (Current Period Revenue - Prior Period Revenue) / Prior Period Revenue |
| New Revenue % | Revenue from new customers | 20-60% of total | New Customer Revenue / Total Revenue |
| Expansion Revenue % | Revenue from existing customer upsells/cross-sells | 10-30% of total | Expansion Revenue / Total Revenue |
| Net Revenue Retention | Revenue retained net of churn and expansion | >100% for SaaS | (Beginning ARR - Churn - Contraction + Expansion) / Beginning ARR |
| Growth Lever ROI | Return per dollar invested in growth lever | >3x | Incremental Revenue Attributed / Cost of Lever |

#### PLG Metrics

| Metric | Definition | Target Range |
|---|---|---|
| Free-to-Paid Conversion Rate | % of free users who become paying | 2-10% |
| Time to Value (TTV) | Days from signup to first value milestone | <7 days for PLG |
| PQL Rate | % of free users who become PQLs | 5-20% |
| Viral Coefficient | Average number of invitations sent per user × conversion rate | >1.0 for viral growth |
| Self-Serve Close % | % of paid conversions with no human touch | 30-80% |

**Compound conversion.** Overall free-to-paid conversion is the product of each stage rate, not a single number. Example: 40% signup→activation × 25% activation→PQL × 30% PQL→paid = 3% overall. To improve the overall rate, find and fix the weakest stage — a 10-percentage-point improvement in the weakest stage often moves the overall rate more than a 20-point improvement in the strongest.

#### Market Expansion Metrics

| Metric | Definition | Purpose |
|---|---|---|
| Time to First Revenue in New Market | Months from entry to first closed deal | Measures operational efficiency of expansion |
| Ramp Time for New Market Reps | Months to reach full quota | Indicates market readiness and enablement quality |
| New Market Pipeline Coverage | Pipeline / Quota ratio for new market | Early indicator of future revenue |
| New Market Win Rate vs. Core Market | Comparison of close rates | Validates market selection |
| Cost to Enter | Total investment before first dollar of revenue | Capital efficiency of expansion |

---

### 5. Case Studies

#### Case Study A: Velocity SaaS Moves Upmarket (Connects to Ch2, Ch5, Ch6)

**Background.** Velocity SaaS had grown to $20M ARR serving mid-market companies ($10K-$50K ACV) through a sales-led model. The founders decided to expand into the enterprise segment ($100K+ ACV) to accelerate growth.

**The Strategy Decision.** The leadership team evaluated three growth levers: (1) increase mid-market acquisition spend, (2) launch a PLG motion, (3) move upmarket. After modeling each lever, they determined that mid-market acquisition would yield diminishing returns (saturation in their vertical), PLG would require 12+ months of product investment, and upmarket expansion could deliver $15M in incremental ARR within 18 months.

**RevOps Execution.** The RevOps team was responsible for:
- **Territory design.** Carving 12 enterprise territories from the existing mid-market coverage, ensuring no account conflict (Ch5).
- **Capacity modeling.** Determining that enterprise reps would need 6 months to ramp and that the first hire should be 3 months before the target launch date (Ch6).
- **Compensation.** Designing a 50/50 base-variable split with a 6-month ramp guarantee (Ch21).
- **Pipeline creation.** Building a target account list of 200 enterprise prospects, enriched with firmographic and technographic data.

**Outcome.** Enterprise revenue reached $8M by month 18 (versus $15M target). The miss was traced to two factors: (1) enterprise sales cycles were longer than modeled (11 months vs. 8 months), and (2) the product lacked enterprise features (SSO, audit logs) that came up in every evaluation. RevOps built a feature gap tracker and fed requirements back to product.

**Key Lesson.** Market expansion requires product readiness, not just sales readiness. RevOps should include a product readiness assessment in the expansion planning process.

#### Case Study B: MultiTouch Corp Adopts PLG (Connects to Ch2, Ch3, Ch7)

**Background.** MultiTouch Corp had a $15M ARR B2B SaaS product with a sales-led motion. ACV was $5K-$15K. The product was simple enough for self-service adoption, and competitor analysis showed that PLG-native competitors were growing 2x faster.

**The Strategy Decision.** The executive team decided to introduce a freemium tier with the goal of converting 5% of free users to paid within 90 days. The paid tier would remain sales-assisted for accounts above $10K ACV, creating a hybrid model.

**RevOps Execution:**
- **Data model changes.** The CRM was extended with product event objects. A PQL scoring model was built using product usage data (features used, frequency, team size, storage consumed) (Ch7).
- **System integration.** The product team implemented Segment to pipe product events into the CRM. Customer.io was connected for automated nurture sequences triggered by product behavior.
- **Handoff design.** Free users who triggered PQL criteria were automatically assigned to an SDR for outreach within 24 hours. Users who self-serve converted below $10K were handled entirely without human touch.
- **Metrics dashboard.** A PLG conversion funnel was built showing signup → activation → PQL → close, with conversion rates and time-in-stage for each step.

**Outcome.** Free-to-paid conversion reached 3.8% in the first six months (below the 5% target). Analysis revealed that users who activated within 7 days had a 12% conversion rate, while users who took longer than 30 days to activate had a 0.4% conversion rate. The team shifted focus from maximizing signups to maximizing activations.

**Key Lesson.** PLG success depends on time-to-value, not time-to-signup. RevOps should measure and optimize the activation step as the critical leading indicator.

---

### 6. Executive View

**For CEOs and CROs: Revenue strategy is the most important conversation you will have every year, and RevOps is the function that makes it real.**

A revenue strategy without operational rigor is a PowerPoint exercise. The most common failure pattern is the "strategy hop" — changing growth levers every quarter without giving any lever enough time or investment to produce results. RevOps prevents this by building measurement systems that give honest feedback about whether each lever is working.

When evaluating growth levers, resist the temptation to pursue all of them simultaneously. Focus on the one or two levers that have the highest expected return given your company's stage and market position. The cost of doing everything is that nothing gets the focus it needs.

PLG is not a silver bullet. It requires product investment, system integration, and an operational model that most sales-led organizations do not have. If you pursue PLG, commit to at least 12-18 months of investment before expecting meaningful results.

Market expansion should be treated as a portfolio, not a bet. Each new market should have explicit decision gates: how much are we willing to invest before we pull out? What would have to be true for us to double down? This prevents the sunk cost trap that plagues expansion efforts.

The executive team should review growth lever performance monthly, not quarterly. Monthly reviews allow course correction within the quarter rather than after the quarter is lost.

---

### 7. RevOps View

Revenue strategy is the most strategic work RevOps does — and the most invisible when done well.

**You are the translator between strategy and operations.** The executive team thinks in terms of "enterprise expansion" and "PLG motion." Your job is to translate those concepts into data models, system configurations, process designs, and measurement frameworks. If you cannot operationalize a strategy, that strategy is not ready for execution.

**Build the growth lever measurement system before the lever is pulled.** The worst time to build a PLG conversion funnel is after the free tier launches. The data infrastructure, attribution rules, and reporting should be in place before the first user signs up. This means you need to be in the strategy conversation early enough to plan the operational work.

**Be the honest broker of data about what is working.** Every growth lever has internal advocates who will interpret ambiguous data as confirmation of their preferred strategy. Your job is to present data neutrally, with clear caveats about statistical significance and attribution limitations. Do not let the narrative drive the numbers.

**Capacity for the strategy function is often underestimated.** A single growth initiative — launching a new market, building a PLG motion, adding a partner channel — can consume 25-50% of a RevOps team's bandwidth for 3-6 months. When planning the annual RevOps budget, explicitly allocate capacity for strategic initiatives beyond steady-state operations.

**The most common failure mode is strategic ADD.** Organizations that pursue three growth motions simultaneously typically execute none of them well. If your executive team insists on a multi-motion strategy, push for phased implementation: sequence the motions over 6-month windows rather than launching them all at once.

**Document strategic decisions in the CRM.** When an account is assigned to enterprise rather than mid-market, or when a deal is excluded from a PLG conversion funnel, record the rationale in a custom field. This creates an audit trail and prevents confusion when the strategy inevitably evolves.

The ultimate measure of RevOps contribution to revenue strategy is not the quality of the strategy document — it is whether the strategy produced the expected revenue outcome. Build measurement systems that can answer that question with data, not opinions.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A $50M ARR company has $5M to invest across growth levers. 
   Historical data shows acquisition spend has a 2:1 ROI, retention investment has a 5:1 ROI, and 
   expansion programs have a 3:1 ROI. Which allocation is most likely to maximize revenue impact?
   - a) All $5M in acquisition
   - b) $2.5M acquisition, $2M retention, $500K expansion
   - c) $1M acquisition, $2.5M retention, $1.5M expansion
   - d) $5M equally split across all three

2. A PLG company tracks users through signup → activation → PQL → conversion. 
   The signup-to-activation rate is 40%, activation-to-PQL is 25%, and PQL-to-paid conversion is 30%. 
   What is the overall free-to-paid conversion rate?
   - a) 1.5%
   - b) 3.0%
   - c) 10.0%
   - d) 24.0%

3. A company acquired a competitor and needs to merge two CRMs, align overlapping territories, and 
   harmonize compensation plans. Six months after close, sales productivity is down 25%. 
   What was likely missed in the integration?
   - a) The brand name change
   - b) Pre-close assessment of system and process compatibility by RevOps
   - c) Marketing campaign alignment
   - d) Customer communication

4. A company expanding from the US to Europe has signed 5 customers but each took 9 months to close 
   (vs. 4 months in the US). Ramp time for new reps is 8 months (vs. 3 months at home). 
   What does this suggest?
   - a) European customers are harder to win — this is normal
   - b) The market expansion lacked adequate capacity planning and readiness assessment before 
        launch
   - c) European reps are less skilled
   - d) The product needs localization

5. A mature company with $500M ARR uses all five growth levers. 
   Which lever typically provides the highest ROI at this stage?
   - a) Acquisition — there is always more market to capture
   - b) Velocity — small improvements in sales cycle have outsized impact at scale
   - c) Price — a 5% price increase flows entirely to margin
   - d) Partner channel — new channel partners are easy to onboard

#### 8.2 Hands-On Exercises

#### Exercise 1: Growth Lever Allocation

Your company has $5M in incremental budget for the next fiscal year. Current ARR is $50M. 
  Model three allocation scenarios:

| Scenario | Acquisition Spend | Expansion Program | Retention Investment |
|---|---|---|---|
| Aggressive Acquisition | $4M | $500K | $500K |
| Balanced | $2.5M | $1.5M | $1M |
| Retention-First | $1M | $1.5M | $2.5M |

For each scenario, estimate the expected revenue impact assuming:
- Acquisition: 3:1 ROI in year 1, 5:1 in year 2
- Expansion: 4:1 ROI in year 1, 6:1 in year 2
- Retention: Each $1 reduces churn by 0.5 percentage points (starting at 10% annual churn)

Which scenario produces the highest year-2 ARR? What assumptions would change your recommendation?

#### Exercise 2: Design a Hybrid PLG-SLG Motion

For a hypothetical B2B SaaS product with $8K ACV, low implementation complexity, and a target market 
  of mid-market companies (50-500 employees):

1. Define the PQL criteria (minimum 5 behavioral signals)
2. Design the handoff rules (when does self-serve become sales-assisted?)
3. Define the SDR outreach sequence for PQLs
4. Design a dashboard to measure the health of the hybrid motion

#### Exercise 3: Market Expansion Readiness Assessment

Choose a real or hypothetical company and evaluate readiness for expansion into a new geographic 
  market:

1. Identify the top 3 operational requirements (tax, legal, employment, localization)
2. Estimate the cost of entry (headcount, legal, systems, marketing)
3. Design a territory plan for the first 12 months
4. Define the success criteria and decision gates (when would you pull out?)

---

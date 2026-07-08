# Part VI: Strategic RevOps

## Chapter 20: Pricing and Packaging

---

**Key Outcomes:**
- Maximize revenue through value-based pricing tiers, bundle architecture, and usage-based components that align willingness-to-pay with realized price
- Prevent discount leakage via a tiered authority matrix, mandatory reason codes, sunset clauses, and automated CPQ approval routing
- Execute price changes without customer disruption through grandfathering rules, phased migration schedules, and monitored churn impact
- Drive ACV expansion through intentional land-and-expand packaging where entry tiers reduce friction and natural upgrade paths capture growing value

### 1. Concepts

#### Why Pricing Is a RevOps Function

Pricing is often treated as a product or finance responsibility. In practice, pricing decisions require operational infrastructure that RevOps owns: the CRM price book, CPQ configuration, discount approval workflows, contract terms, and the analytics that measure price performance. A pricing strategy cannot be executed without operational systems, making RevOps a necessary participant in every pricing decision.

The three pillars of pricing are:

1. **Value creation.** Understanding what customers are willing to pay based on the value they receive.
2. **Value capture.** Translating willingness-to-pay into price points, tiers, and packages.
3. **Value preservation.** Preventing discount erosion, leakage, and inconsistency that reduce realized price.

RevOps contributes to all three pillars through data, systems, and process design.

#### Pricing Strategies

**Cost-Plus Pricing.** The simplest approach: calculate cost of goods sold, add a target margin. Cost-plus ignores customer willingness-to-pay and competitive dynamics. It is used primarily in commoditized markets or as a floor price. Cost-plus is common in services businesses where project profitability is the primary concern (Ch2).

**Competitive Pricing.** Set prices relative to competitors: at market, premium, or discount. Competitive pricing requires accurate competitive intelligence and a clear positioning strategy. It is reactive by nature — your price moves when competitors move. It works best in mature markets with clear competitors and standardized offerings.

**Value-Based Pricing.** Set prices based on the value the customer receives from the product. This is the most sophisticated and most profitable approach but requires deep customer understanding. Value-based pricing starts with customer research: what is the customer's willingness-to-pay? What is the economic impact of your product? How much does the alternative cost?

Value-based pricing follows this logic:

```
Customer's Current Cost (alternative) = $100K/year
Your Solution's Impact = 30% cost reduction = $30K/year savings
Your Price = 40% of savings = $12K/year
Customer's Net Benefit = $18K/year
```

The key insight is that value-based pricing requires the customer to recognize the value. A price based on value the customer does not perceive is simply an unvalidated price.

**Usage-Based Pricing.** Price is determined by consumption: seats, API calls, storage, transactions, or processing volume. Usage-based pricing aligns cost with value — customers pay more when they get more value. It reduces the upfront commitment barrier because customers start small and scale.

Usage-based pricing requires:
- Accurate metering infrastructure
- Transparent billing
- Clear pricing units that correlate with value
- Predictable cost for the customer (caps, tiered rates, or volume discounts)

**Hybrid Pricing.** Most B2B companies use hybrid models: a base subscription (fixed) plus usage components (variable). This combines the predictability of subscriptions with the alignment of usage pricing. Example: Salesforce charges per seat per month with additional costs for add-on products and data storage.

#### Packaging Strategies

Packaging determines what customers can buy and how they buy it. Good packaging makes it easy for customers to find the right solution and hard for them to make the wrong choice.

**Tiered Packaging (Good, Better, Best).** Three tiers that increase in functionality and price. The middle tier is typically the most popular (the "Goldilocks" effect). The top tier is priced to make the middle tier look reasonable. The bottom tier captures price-sensitive customers and serves as an entry point.

Tiered packaging works because:
- It reduces choice overload (3 options is manageable)
- It creates an anchor effect (the top tier makes others seem reasonable)
- It provides a natural upsell path

**Modular / À La Carte.** Customers select individual features or modules. This provides maximum flexibility but increases decision complexity. Modular packaging works best for experienced buyers who know what they need.

**Bundle vs. Unbundle.** Bundling combines multiple products or features into a single price. Unbundling separates them. The economics:

| Strategy | Advantages | Disadvantages |
|---|---|---|
| Bundle | Higher total revenue per customer, simpler buying, cross-sell built in | May leave money on the table (low-usage customers subsidize high-usage) |
| Unbundle | Customers pay only for what they use, higher ACV per power user | Complex buying, feature comparison fatigue, lower adoption of non-core features |

**Land-and-Expand Packaging.** The entry tier is deliberately narrow to reduce friction. After activation, expansion paths lead customers to higher tiers or additional modules. This is the dominant packaging strategy for PLG companies (Ch19).

#### Discount Governance

Pricing strategy is meaningless without discount governance. Discounts are the primary mechanism through which price leakage occurs. A well-designed discount governance framework includes:

**Discount authority matrix.** Who can approve what discount depth?

| Discount Depth | Approver | Documentation Required |
|---|---|---|
| 0-10% | Sales rep (automatic) | None |
| 10-20% | Sales manager | Competitive justification |
| 20-30% | VP Sales | Multi-deal competitive analysis |
| 30%+ | CRO / CEO | Executive review with finance |

**Discount reason codes.** Every discount must have a reason: competitive threat, volume commitment, strategic account, nonprofit status, multi-year commitment, payment terms. Reason codes enable analysis of discount patterns.

**Discount targets.** Target average discount by segment, deal size, and product. Monitor actual against target monthly.

**Sunset clauses.** Time-limited discounts automatically expire unless renewed. This prevents permanent discounting masquerading as temporary deals.

#### Price Change Management

Changing prices is one of the highest-risk operational activities. A poorly executed price change can destroy customer relationships and create churn.

**Price increase process:**
1. **Research.** Customer value perception, competitive landscape, willingness-to-pay.
2. **Modeling.** Impact on revenue, churn, and margin under different scenarios.
3. **Grandfathering.** Existing customers at current prices (locked for 12 months) or phased increases.
4. **Communication.** Customer notification with clear rationale and advance notice (typically 30-90 days).
5. **Execution.** CPQ updates, contract template changes, billing system updates.
6. **Monitoring.** Churn rate, price increase success rate, support call volume.

---

### 2. Process Maps

#### Pricing Strategy Development Process

```mermaid
flowchart TB
    A[Customer Research<br/>Willingness-to-Pay, Value Perception] --> D
    B[Competitive Analysis<br/>Market Prices, Positioning] --> D
    C[Cost Analysis<br/>COGS, Margin Requirements] --> D
    D[Pricing Model Selection<br/>Value / Competitive / Cost-Plus / Hybrid]
    D --> E[Packaging Design<br/>Tiers, Modules, Bundles]
    E --> F[Price Point Setting]
    F --> G[Discount Policy Design]
    G --> H[Legal & Finance Review]
    H --> I[CPQ Configuration]
    I --> J[Sales Enablement<br/>Positioning, Negotiation Guides]
    J --> K[Launch]
    K --> L[Monthly Monitoring<br/>Realization, Discount Depth, Churn]
    L --> D
```

#### Discount Approval Workflow

```mermaid
flowchart LR
    A[Quote Created] --> B{Discount <br/>Threshold?}
    B -->|Within Authority| C[Auto-Approved]
    B -->|Exceeds Authority| D{Discount Reason<br/>Provided?}
    D -->|No| E[Return to Rep]
    D -->|Yes| F[Route to Approver]
    F --> G{Approver Decision}
    G -->|Approve| C
    G -->|Reject| H[Notify Rep<br/>with Reason]
    C --> I[Quote Sent to Customer]
```

#### Price Change Execution Flow

```mermaid
flowchart TB
    A[Price Change Decision] --> B[Impact Modeling]
    B --> C{Grandfathering<br/>Decision}
    C -->|Grandfather Existing| D[Identify Grandfathered Accounts]
    C -->|Phased Migration| E[Define Migration Schedule]
    D --> F[Update Price Book in CPQ]
    E --> F
    F --> G[Update Contract Templates]
    G --> H[Customer Communication]
    H --> I[Billing System Update]
    I --> J[Go-Live Date]
    J --> K[Monitor: Churn, Support Volume, Complaints]
    K --> L{Issues?}
    L -->|Yes| M[Remediation Plan]
    L -->|No| N[Standard Monitoring]
```

---

### 3. Data Models

#### Price Book Structure

```mermaid
erDiagram
    DIM_PRODUCT {
        string product_id PK
        string product_name
        string product_line
        string product_type
        string unit_of_measure
    }
    DIM_PRICE_BOOK {
        string price_book_id PK
        string price_book_name
        date effective_date
        date end_date
        string region
        string segment
        string currency
        string price_book_type
    }
    FACT_PRICE {
        string price_id PK
        string product_id FK
        string price_book_id FK
        decimal list_price
        decimal minimum_price
        decimal target_price
        string pricing_model
        decimal unit_cost
    }
    FACT_DISCOUNT {
        string discount_id PK
        string price_id FK
        string deal_id FK
        decimal discount_percent
        decimal discount_amount
        string discount_reason
        string approver_id
        date approval_date
    }
    DIM_PRODUCT ||--o{ FACT_PRICE : "has"
    DIM_PRICE_BOOK ||--o{ FACT_PRICE : "contains"
    FACT_PRICE ||--o{ FACT_DISCOUNT : "discounted in"
```

#### Packaging Configuration Table

The `dim_packaging` table defines each package offering:

- **Identifiers:** package_id, package_name
- **Tiering:** package_tier (1=Basic, 2=Pro, 3=Enterprise), package_type (tier / module / bundle)
- **Pricing:** monthly_price, annual_price, annual_discount_pct
- **Segmentation:** target_segment, active_flag, effective_date, end_date

The `dim_package_feature` table tracks features included in each package:

- **Identifiers:** feature_id, package_id (FK)
- **Feature:** feature_name, feature_category, feature_limit (e.g., "5 users"), is_highlight_flag, display_order

#### Price Elasticity Model Input Table

The `fact_price_test` table captures A/B price experiment results:

- **Identifiers:** test_id, product_id
- **Timing:** test_start_date, test_end_date, test_group (control / variant)
- **Prices:** current_price, test_price
- **Results:** conversion_count, total_impressions, revenue_at_current, revenue_at_test, churn_rate_at_current, churn_rate_at_test

---

### 4. Metrics

#### Price Performance Metrics

| Metric | Definition | Target | Calculation |
|---|---|---|---|
| Price Realization | Actual price / List price | 85-95% | Net Revenue / Gross Revenue at List Price |
| Average Discount Depth | Weighted average discount % | Varies by segment | SUM(Discount Amount) / SUM(List Revenue) |
| Discount Frequency | % of deals with any discount | <60% | Deals with Discount / Total Deals |
| Price Waterfall | Revenue at each discount tier | Monitor trend | Segment revenue by discount % buckets |
| Price Elasticity | % change in demand / % change in price | Varies | (ΔQ/Q) / (ΔP/P) |

#### Packaging Metrics

| Metric | Definition | Target |
|---|---|---|
| Tier Distribution | % of customers in each tier | 10-20% Basic, 50-60% Mid, 20-30% Top |
| Tier Migration Rate | % of customers moving up/down tiers per period | 5-15% annual upsell |
| Bundle Adoption | % of customers buying bundled vs. à la carte | >50% for bundle strategy |
| Feature Adoption Gap | % of customers who use a feature vs. have access | >60% for core features |
| Time-to-Upsell | Months from initial purchase to tier upgrade | <12 months |

#### Price Change Metrics

| Metric | Definition | Target |
|---|---|---|
| Price Increase Success Rate | % of customers who accept increase without churning | >90% |
| Grandfathering Rate | % of customers on legacy pricing | <20% 12 months post-change |
| Support Ticket Spike | % increase in billing-related tickets post-change | <50% increase, normalize in 2 weeks |
| Revenue Impact | Actual revenue vs. modeled revenue post-change | Within 5% of model |

---

### 5. Case Studies

#### Case Study A: EnterpriseCo's Discount Spiral (Connects to Ch8, Ch9, Ch18)

**Background.** EnterpriseCo, a $100M ARR B2B SaaS company, had seen average discount depth grow from 12% to 34% over three years. Revenue was growing but margins were shrinking. The CEO blamed sales reps for "giving away the farm."

**The Discovery.** RevOps analyzed 18 months of discount data segmented by rep, territory, deal size, and competitive situation. Three patterns emerged:

1. **No discount governance.** The approval process was a rubber stamp. Reps requested 30% discounts, managers approved them immediately, and no one tracked reason codes.
2. **Entrenched discount expectations.** Customers who received 35% discounts in year 1 demanded similar or deeper discounts in year 2. The "discount treadmill" meant prices were permanently depressed.
3. **Competitive discounting without evidence.** 60% of discounts were attributed to "competitive pressure" but only 15% had actual competitive evidence (quotes, evaluation results).

**The Solution.** RevOps implemented:
- **Discount authority matrix** with hard limits per role level
- **Mandatory competitive evidence** for discounts above 15%
- **Discount reason code enforcement** in CPQ
- **Monthly discount dashboard** shared with the executive team showing discount depth by segment, deal size, and rep
- **Sunset clause policy** — all discounts expire at renewal unless re-approved

**Outcome.** Average discount depth dropped from 34% to 18% over 12 months. Price realization improved from 66% to 82%. Revenue per deal increased 14% despite a 3% decline in win rate (the company lost some discount-dependent deals but won others at higher margins). The net revenue impact was +11%.

**Key Lesson.** Discount creep is a systems problem, not a people problem. If the CPQ system allows a 40% discount with one click and a manager approval, the system is designed to produce 40% discounts. Change the system, change the behavior.

#### Case Study B: Velocity SaaS Adopts Usage-Based Pricing (Connects to Ch2, Ch19)

**Background.** Velocity SaaS, now at $30M ARR with a hybrid PLG-SLG model, had always charged per-seat pricing. Customers consistently asked for usage-based pricing because they had variable numbers of users month-to-month.

**The Challenge.** Per-seat pricing was simple but misaligned with customer value. Some customers with 50 seats who used the product daily for 8 hours were paying the same as customers with 50 seats who used it weekly for 30 minutes. The seat-based model left money on the table with power users and created churn risk with light users.

**The New Model.** Velocity introduced a hybrid pricing model: base tier per month (included 10 seats and core features) + overage per active user beyond 10 + premium features at higher tiers. Existing customers were grandfathered for 12 months with an option to switch early.

**RevOps Execution:**
- **Usage metering.** The engineering team built an event tracking system that counted daily active users (DAU) per account. Events were piped to the billing system via API (Ch14).
- **CPQ updates.** Two price books were maintained: legacy (per-seat) and new (hybrid). New quotes defaulted to the hybrid model.
- **Grandfathering tracking.** A segment of accounts on legacy pricing was created with migration reminders at 6 months and 11 months.
- **Billing integration.** Stripe was configured for usage-based billing with the metered events as input.

**Outcome.** Within 6 months of launch:
- 40% of new customers chose the usage-based model
- Average revenue per customer increased 22% (power users paid more, light users paid less but had reduced churn)
- Churn decreased from 4.5%/month to 3.2%/month (the lower entry price attracted more customers and the alignment helped retain light users)

**Key Lesson.** Usage-based pricing requires significant operational investment in metering, billing, and data infrastructure. The investment is worthwhile when usage correlates with value and the customer base has heterogeneous usage patterns.

---

### 6. Executive View

**For CEOs and CFOs: Pricing is the highest-leverage profit lever you have, and it is the most underinvested function in most companies.**

A 1% improvement in price realization drops directly to the bottom line at 100% margin contribution. To achieve the same profit impact through cost reduction, you would need to cut costs by the equivalent of your margin rate times the price improvement. For a 70% margin business, a 1% price improvement equals a 3.3% cost reduction.

The most common pricing failures are not about choosing the wrong price — they are about failing to enforce the price you set. Discount governance is not a restriction on sales; it is a strategy preservation mechanism. If your average discount exceeds 20%, you do not have a pricing problem. You have a systems and governance problem.

When considering a price increase, the key question is not whether you will lose some customers — you will. The question is whether the revenue from retained customers at the new price exceeds the revenue from all customers at the old price. Most companies overestimate the churn impact of price increases and underestimate the revenue impact.

Usage-based pricing is gaining momentum because it aligns cost with value. But it requires operational maturity: accurate metering, transparent billing, and predictable cost communication. Do not launch usage pricing without the infrastructure to support it.

---

### 7. RevOps View

Pricing and packaging is where RevOps has the highest strategic impact per hour invested — if you position yourself correctly.

**Own the price book.** The price book is the single source of truth for what customers can buy and at what price. It lives in your CPQ system. You control it. When the product team releases a new feature, you decide which tier it goes in. When the CRO wants to test a new price point, you create the test price book. This is power — use it responsibly.

**Build discount analytics before anyone asks.** The executive team will eventually ask about discount depth. Build the dashboard proactively: average discount by rep, manager, region, segment, deal size, and competitive situation. Be the first to flag discount creep. By the time the CEO asks for the data, you should already have presented it.

**Be the pricing process owner.** Pricing decisions involve product (what to charge for), finance (margin requirements), sales (competitive reality), and marketing (positioning). No one else owns the process end-to-end. RevOps should be the function that schedules pricing reviews, prepares the data, facilitates the discussion, and executes the changes.

**Test prices the way you test features.** Price changes do not need to be all-or-nothing. Use pilot segments, A/B tests, and phased rollouts. Run a price test with new customers only. If the test goes poorly, the impact is contained. Price testing requires the same rigor as feature testing.

**Grandfathering creates operational debt.** Every grandfathered price is a data management problem: a customer segment that lives on a different price book, requires different contract terms, and needs to be tracked separately. Plan for the end state of grandfathering from day one. Set a sunset date. Build the migration path.

**The integration between CPQ, billing, and the CRM is the most critical pricing system.** A disconnected system architecture creates price leakage: sales quotes a price in CPQ, billing invoices a different price, and the CRM shows neither. Ensure these three systems share a consistent price book and exchange data in real time.

The most satisfying RevOps pricing work is not the big strategic pricing projects — it is the day-to-day discipline of enforcing discount governance, maintaining the price book, and surfacing pricing anomalies. That discipline is what makes the strategy real.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A product saves customers $50K/year compared to the alternative. Competitors charge $8-12K/year. 
   COGS is $2K/year. Using a value-based approach at 50% of value delivered, what is the recommended 
   price?
   - a) $10,000
   - b) $15,000
   - c) $25,000
   - d) $50,000

2. A company launches Good/Better/Best tiers. Six months later, 70% of new customers choose the 
   middle tier, 20% choose Best, and 10% choose Good. What does this distribution suggest?
   - a) The tiers are poorly designed
   - b) The middle tier is likely the value sweet spot — the decoy effect is working as intended
   - c) Good tier pricing is too high
   - d) Best tier pricing is too low

3. A company grandfathers existing customers at the old price after a 15% price increase. 
   After 12 months, 85% of grandfathered customers are still on the old price. 
   Revenue from the grandfathered cohort has not grown. What risk does this pose?
   - a) Customer satisfaction is too high
   - b) Revenue leakage at scale — grandfathered customers should be migrated with clear timelines
   - c) Price increases do not work
   - d) The company should not grandfather anyone

4. A sales rep proposes a 35% discount on a product with 60% margin. 
   The rep has authority up to 20%, manager up to 30%, and VP up to 40%. 
   What is the correct approval path?
   - a) Rep approves it — 35% is within total authority
   - b) Manager approves it — 35% is between manager and VP thresholds
   - c) VP must approve — it exceeds the manager's 30% limit
   - d) Deal desk must review because it exceeds 30%

5. A company measures price realization at 88%, average discount depth at 22%, and discount 
   frequency at 55%. The CFO wants to improve price realization to 93%. 
   What is the most direct intervention?
   - a) Raise list prices
   - b) Reduce discount frequency by enforcing reason codes and tightening the approval matrix
   - c) Fire the lowest-performing reps
   - d) Eliminate all discounts

#### 8.2 Hands-On Exercises

#### Exercise 1: Build a Pricing Model

You are launching a new SaaS product targeting mid-market companies. Based on customer research:

- Customers' current alternative costs $50K/year
- Your product saves customers approximately 20% of that cost
- Competitors charge $8K-$12K/year for similar products
- Your COGS is $2K/year per customer

**Tasks:**
1. Calculate the value-based price range (40-60% of value delivered)
2. Determine the competitive price position
3. Design three pricing tiers with features and price points
4. Model the revenue impact at each price point assuming 100 customers at target price and different 
   adoption rates per tier
5. Calculate the margin per customer at each tier

#### Exercise 2: Discount Governance Design

Your company has $50M ARR with an average discount depth of 28%. 
  The CRO wants to reduce it to 18% in 12 months.

**Tasks:**
1. Design a discount authority matrix with 4 approval levels
2. Define 6 mandatory discount reason codes
3. Build a monthly discount monitoring dashboard (5 key metrics)
4. Model the revenue-margin impact of reducing discount depth by 10 percentage points, assuming 5% 
   of discount-dependent deals are lost
5. Draft the discount policy document

#### Exercise 3: Price Change Planning

Your company is planning a 15% price increase for the basic tier of a three-tier SaaS product.

**Tasks:**
1. Identify which customer segments should be grandfathered and for how long
2. Design the customer communication timeline (what gets communicated, when, and through which 
   channel)
3. Model the financial impact under three scenarios: 0% churn, 5% churn, 10% churn
4. List all system changes required (CPQ, billing, contracts, website)
5. Define the success metrics and monitoring cadence for the first 90 days post-launch

---

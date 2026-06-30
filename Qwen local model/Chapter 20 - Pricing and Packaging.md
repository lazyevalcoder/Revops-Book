# Chapter 20: Pricing and Packaging

## Concepts

Pricing and packaging is the mechanism through which a company captures value from its customers and translates product capability into revenue. It is one of the most powerful levers in the revenue engine, with direct impact on acquisition, retention, expansion, and overall profitability. Poor pricing design leaves money on the table or drives away willing buyers. Well-designed pricing aligns customer perception of value with the company's revenue objectives.

Value-based pricing is the foundation of effective pricing strategy. It requires understanding what the customer values, how that value can be quantified, and what the customer is willing to pay for that value. Value-based pricing is distinct from cost-based pricing, which adds a markup to production costs, and from competitive pricing, which sets prices based on what competitors charge. While cost and competition provide useful reference points, value-based pricing anchors the price to the economic impact the product creates for the customer.

In B2B SaaS contexts, value drivers typically include time savings, revenue generation, risk reduction, compliance enablement, and operational efficiency. A security compliance platform may deliver value through risk reduction and avoidance of regulatory fines. A sales enablement tool may deliver value through increased rep productivity and higher close rates. The pricing model must capture a portion of this value while leaving the customer with a clear return on investment.

Pricing architecture determines how prices are structured and communicated to the customer. The most common SaaS pricing architectures include tiered pricing, which offers multiple feature bundles at different price points; usage-based pricing, which charges based on consumption volume; per-seat pricing, which charges for each user; and hybrid models, which combine multiple approaches. Each architecture has distinct advantages and challenges.

Tiered pricing simplifies the buying decision by offering three to five clearly differentiated options. The tiers should be designed to guide buyers toward the mid-tier option, which typically offers the best value proposition for the target customer. Tier design requires careful analysis of feature usage patterns, customer willingness to pay, and competitive positioning. Poorly designed tiers create cannibalization, where customers downgrade to a lower tier, or confusion, where buyers cannot distinguish between options.

Usage-based pricing aligns cost with value delivered and scales revenue with customer growth. It is particularly effective for platforms where value is directly proportional to consumption — such as data processing, storage, or API calls. However, usage-based pricing introduces revenue predictability challenges. Customer usage may fluctuate significantly month to month, making forecasting difficult and creating cash flow uncertainty. The most successful usage-based models combine a base subscription with usage overages, providing a predictable foundation with variable upside.

Per-seat pricing is straightforward to understand and administer, making it effective for collaboration tools and applications where each user derives independent value. However, per-seat pricing can create customer friction when users are added or removed, and it may not align with how customers perceive the product's value. A customer who derives significant value from a platform through automation and workflow efficiency may resent paying for seats they do not actively use.

Packaging is the art of grouping features and capabilities into coherent offerings that match customer needs and buying preferences. Effective packaging reduces decision fatigue by presenting clear, differentiated options. It also enables price discrimination — charging different customers different prices for the same product based on their willingness to pay — without appearing arbitrary.

Feature-based packaging groups capabilities into tiers, with higher tiers offering more advanced functionality. This approach works well when feature usage correlates with customer size or maturity. A basic tier may include core functionality sufficient for small teams, while enterprise tiers add advanced reporting, custom workflows, and priority support.

Outcome-based packaging ties pricing to specific business outcomes or metrics. An email marketing platform may price based on the number of contacts managed rather than the number of seats. A customer support platform may price based on the number of tickets resolved rather than agents employed. Outcome-based packaging requires close alignment between the priced metric and the value delivered, but it creates strong customer alignment when executed well.

Discounting and pricing controls are essential components of pricing governance. Without disciplined discounting policies, sales reps may erode margins through excessive concessions that undermine the pricing architecture. Discounting frameworks define authorized discount levels, approval thresholds, and justification requirements. The most effective pricing programs treat discounting as a strategic tool rather than a default negotiation position.

Price optimization is an ongoing discipline that combines market research, customer analytics, and competitive intelligence to refine pricing over time. A/B testing price points, analyzing conversion rates at different price levels, and monitoring win-loss data by price tier provide the evidence base for pricing decisions. Revenue strategy determines the direction of pricing changes — moving upmarket through price increases, expanding addressable market through lower entry points, or adjusting for competitive pressure.

Revenue recognition rules also influence pricing and packaging decisions. Under ASC 606 and IFRS 15, companies must allocate transaction price across performance obligations and recognize revenue as control transfers to the customer. Complex packaging with multiple components may create allocation challenges that affect reporting and financial planning. Pricing structures that align with distinct, separable value propositions simplify revenue recognition.

## Process Maps

```mermaid
flowchart TD
    A[Value Analysis] --> B[Identify Value Drivers]
    B --> C[Quantify Customer ROI]
    C --> D[Design Pricing Architecture]
    D --> E[Create Package Tiers]
    E --> F[Set Price Points]
    F --> G[Test & Validate]
    G --> H{Performance Adequate?}
    H -->|Yes| I[Launch]
    H -->|No| D
    I --> J[Monitor & Optimize]
    J --> K{Market Changed?}
    K -->|Yes| A
    K -->|No| J
```

```mermaid
graph LR
    A[Deal Entered] --> B{Discount Level}
    B -->|Under 10%| C[Rep Authorization]
    B -->|10-20%| D[Manager Approval]
    B -->|20-30%| E[Director Approval]
    B -->|Over 30%| F[VP/CFO Approval]
    C --> G[Record Justification]
    D --> G
    E --> G
    F --> G
    G --> H[Update Contract]
    H --> I[Revenue Recognition Setup]
```

## Data Models

The pricing and packaging data model captures price structures, discount activity, and revenue outcomes.

| Object | Key Fields | Relationships |
|--------|-----------|---------------|
| Pricing Tier | Tier Name, Price, Billing Cycle, Feature Set | 1:N to Product |
| Usage Metric | Metric Name, Unit Cost, Threshold, Overage Rate | 1:N to Subscription |
| Discount Rule | Rule Name, Max Discount, Approval Level, Validity Period | 1:N to Opportunity |
| Price Book | Price Book Name, Currency, Effective Date, Status | 1:N to Price Tier |
| Contract Term | Start Date, End Date, Term Length, Auto-Renewal | 1:N to Subscription |

The pricing tier object defines the available package options and their associated features and prices. The usage metric object supports usage-based pricing by defining how consumption is measured and priced. The discount rule object enforces pricing governance by specifying authorization levels and justification requirements. The price book object manages currency and regional pricing variations. The contract term object captures the duration and renewal terms that affect revenue recognition.

## Metrics

Pricing and packaging performance is measured through margin analysis, conversion metrics, and customer value indicators.

| Metric | Definition | Target Benchmark |
|--------|-----------|------------------|
| Average Selling Price | Total revenue divided by number of deals | Increasing YoY |
| Discount Rate | Average discount as percentage of list price | Below 15% |
| Package Mix | Revenue distribution across pricing tiers | Balanced, mid-tier dominant |
| Price Realization | Actual revenue as percentage of list price | Above 85% |
| Expansion Revenue Rate | Revenue growth from existing customers | 20-40% annually |
| Win Rate by Price Tier | Deals won at each tier level | Tier-appropriate |
| Customer ROI Realization | Measured value delivered vs. price paid | 3x-10x |

Price realization is a critical governance metric. If the average price realization is 70%, the company is effectively discounting 30% across all deals, which may indicate weak pricing discipline, overgenerous discounting authority, or misaligned price points. Tracking price realization by rep, team, and region identifies where pricing governance needs reinforcement.

The package mix metric reveals whether the pricing architecture is functioning as designed. If the majority of revenue comes from the entry tier, the mid-tier may be insufficiently differentiated or overpriced. If no customers select the entry tier, the price floor may be too low for the target market. Package mix analysis informs iterative pricing refinement.

## Case Study: Prism Commerce — The Pricing Transformation

Prism Commerce, a B2B e-commerce platform provider with $25 million in ARR, faced a pricing crisis. The company had grown from $5 million to $25 million in four years through aggressive sales-led growth and generous discounting. The average deal size had increased from $30,000 to $65,000, but gross margins had declined from 78% to 71%. The CFO reported that the company was leaving an estimated 18% of potential revenue on the table through unstructured discounting and inconsistent pricing.

The revenue strategy assessment revealed several problems. First, Prism Commerce had a single flat-price model that charged a fixed annual fee regardless of company size or feature usage. Smaller customers were overpaying relative to the value they received, while larger customers were significantly underpaying. Second, discounting was unstructured. Sales representatives had implicit authority to discount based on their perception of competitive pressure, with no formal approval process or margin guardrails. Third, the feature set was not packaged into differentiated tiers, making it difficult to justify price differentiation between customers.

Prism Commerce designed a three-tier pricing architecture. The Starter tier, priced at $12,000 annually, included core e-commerce functionality with standard support and usage limits appropriate for companies with up to $10 million in revenue. The Growth tier, priced at $35,000 annually, added advanced analytics, custom workflows, priority support, and higher usage thresholds. The Enterprise tier was custom-priced starting at $75,000 and included dedicated account management, custom integrations, SLA guarantees, and unlimited usage.

The packaging design was informed by customer usage analysis. Prism Commerce analyzed six months of feature usage data across its customer base and identified usage patterns that correlated with company size and willingness to pay. Features used by 80% of customers at high frequency were included in all tiers. Features used primarily by larger organizations were reserved for Growth and Enterprise tiers. Usage thresholds were set at the 75th percentile of current customer usage, creating natural expansion triggers as customers grew.

The discounting framework established four authorization levels. Deals with discounts under 10% required no approval. Discounts between 10% and 20% required the sales director's approval. Discounts between 20% and 30% required the VP of Revenue's approval. Discounts above 30% required CFO authorization. Each discount level required a written justification documenting the competitive context, strategic value of the deal, and expected ROI.

Implementation required changes to the CRM, CPQ tool, and compensation plan. The CPQ tool was configured with the new price books, package tiers, and discount approval workflows. The compensation plan was adjusted to reduce the base commission rate slightly while introducing a price realization bonus — reps who achieved price realization above 90% received an additional 2% commission on the deal. This alignment ensured that reps had financial incentive to sell at list price rather than default to discounting.

Within 12 months of the pricing transformation, Prism Commerce achieved several outcomes. Average selling price increased from $65,000 to $82,000, driven by mix shift toward the Growth and Enterprise tiers. Price realization improved from 78% to 88%. Gross margins recovered to 76%. New customer acquisition declined by 8% in the first quarter as the higher entry price filtered out price-sensitive prospects who were not a good product fit, but this was offset by improved retention — the better-aligned customers were more satisfied and more likely to expand.

The transition revealed an important lesson in pricing change management. Prism Commerce grandfathered existing customers under the old pricing model for 12 months, which created a two-tier customer base with different pricing structures. This approach avoided customer dissatisfaction but complicated reporting and required dual price book maintenance in the CPQ system. The company planned to migrate existing customers to the new pricing structure at their next renewal date, with price increases capped at 5% for customers who committed to multi-year terms.

## Exercises

1. **Tier Design Exercise.** Design a three-tier pricing structure for a fictional project management SaaS platform. Define the target customer for each tier, the features included, the price point, and the usage limits. Justify the differentiation between tiers based on value drivers and customer needs.

2. **Discounting Framework.** Create a discounting governance framework for a company with an inside sales team of 30 representatives. Define authorization levels, approval workflows, justification requirements, and monitoring metrics. Include escalation procedures for deals that require exceptions.

3. **Usage-Based Pricing Model.** Design a usage-based pricing model for a data analytics platform that charges based on data volume processed. Define the base subscription, usage thresholds, overage rates, and billing mechanics. Analyze the revenue predictability implications and recommend a hybrid approach that combines base subscription with usage charges.

## Executive View

From the executive perspective, pricing is a strategic asset, not a tactical variable. The CEO and CFO should view pricing architecture as a core component of the company's competitive positioning and margin structure. Pricing decisions affect not only revenue but also product development priorities, market positioning, and customer composition.

The CFO's primary pricing concerns are margin protection, revenue predictability, and financial compliance. The CFO monitors price realization, discount rates, and gross margin trends to ensure the pricing program supports financial targets. The CFO also ensures that pricing structures comply with revenue recognition standards and that contract terms support accurate financial reporting.

The CRO views pricing through the lens of win rate, deal size, and sales efficiency. The CRO balances price realization against competitive positioning — understanding that higher prices may reduce win rates in certain segments but improve overall revenue quality. The CRO ensures that the sales organization has the tools, training, and incentives to sell at appropriate price levels.

Product leadership contributes to pricing through value proposition design and feature prioritization. The product team provides the data on feature usage, customer demand, and competitive differentiation that informs packaging decisions. The most effective pricing programs involve product leadership in pricing design because feature architecture directly determines packaging possibilities.

The board and investors evaluate pricing through unit economics and margin trajectory. Strong pricing demonstrates to investors that the company understands its value proposition, can capture value effectively, and has runway for margin improvement through price optimization. Weak pricing signals to investors that the company may be overpaying for growth through excessive discounting or that the product's value proposition is insufficiently differentiated.

## RevOps View

From the operator's perspective, pricing and packaging execution requires CRM configuration, CPQ implementation, compensation alignment, and monitoring infrastructure.

The CRM must be configured with price books that reflect the approved pricing architecture. Each price book should include all available tiers, usage metrics, and add-on options. Custom fields should capture deal-specific pricing data, including list price, discount amount, final price, and discount justification. This data enables the price realization and discount analysis reporting that pricing governance requires.

The CPQ tool is the primary enforcer of pricing discipline. It automates price calculation, enforces discount approval workflows, and ensures that only valid package combinations are offered. The CPQ configuration should reflect the exact pricing structure approved by leadership, with no manual overrides available to sales representatives except through the defined approval process.

Compensation alignment is essential for pricing execution. The commission plan should reward price realization, not just revenue volume. Price realization bonuses, tier-based commission differentials, and minimum price thresholds all incentivize reps to sell at appropriate price levels. RevOps collaborates with finance and sales leadership to design compensation structures that align rep behavior with pricing strategy.

Monitoring infrastructure includes dashboards that track pricing metrics in real time. The RevOps operator maintains dashboards showing price realization by rep, team, and region; discount rate trends; package mix distribution; and win rate by price point. These dashboards enable early detection of pricing drift and support data-driven pricing optimization cycles.

Customer communication and sales enablement are operational responsibilities that support pricing execution. RevOps ensures that sales materials, proposal templates, and competitive battle cards reflect the current pricing architecture. Sales enablement training covers value-based selling techniques that justify price points through ROI articulation rather than feature comparison.

Contract management processes must support the pricing structure's complexity. Multi-year contracts with annual price escalators, usage-based billing with variable charges, and custom enterprise agreements all require contract templates and approval workflows that reflect the approved pricing terms. RevOps ensures that the contract management system enforces pricing governance from deal creation through revenue recognition.

Finally, RevOps supports the pricing optimization cycle by providing the data and analysis that inform pricing decisions. Through win-loss analysis by price point, customer usage pattern analysis, and competitive pricing benchmarking, RevOps identifies opportunities for pricing refinement. The operator presents these findings to the revenue leadership team and supports the implementation of pricing changes through system configuration, communication planning, and change management.

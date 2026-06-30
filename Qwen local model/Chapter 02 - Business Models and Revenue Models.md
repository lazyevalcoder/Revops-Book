# Chapter 2: Business Models and Revenue Models

## Concepts

Every revenue operation exists within the context of a business model. The structure of that business model — how the company creates value, delivers it to customers, and captures revenue in return — fundamentally shapes every RevOps decision. A SaaS company with monthly subscriptions operates differently from a marketplace that takes a commission on transactions. An e-commerce business with one-time purchases manages customer relationships differently from a services firm with long-term contracts. Understanding these differences is essential for designing revenue processes that fit the underlying economics.

Business models fall into several broad categories, each with distinct revenue characteristics. B2B (business-to-business) models involve selling products or services to other organizations. Transactions tend to involve longer sales cycles, multiple stakeholders in the buying decision, and higher average deal values. B2C (business-to-consumer) models sell directly to individual consumers, typically with shorter decision cycles, lower average transaction values, and volume-driven economics. Many companies operate hybrid models that combine both B2B and B2C elements.

The SaaS (Software as a Service) model has become particularly influential in shaping modern RevOps practices. SaaS companies sell access to software products on a subscription basis, creating recurring revenue that accumulates over time. This model creates specific incentives: customer acquisition is only the beginning, and customer retention, expansion, and lifetime value become as important as new sales. The recurring nature of SaaS revenue also enables more predictable financial planning, which is why SaaS metrics have become standard reference points across the broader RevOps community.

Marketplace models connect buyers and sellers, taking a commission or fee on each transaction. Examples include platforms for freelance services, e-commerce marketplaces, and ride-sharing apps. Revenue in marketplace models depends on maintaining liquidity — the balance between supply and demand. RevOps in a marketplace context focuses on metrics and processes that optimize this balance, such as listing volume, transaction frequency, and take rate.

E-commerce businesses sell physical or digital products through online channels. Revenue is typically transactional rather than recurring, though some e-commerce companies incorporate subscription elements. The revenue lifecycle in e-commerce emphasizes acquisition, conversion, average order value, and repeat purchase rate. Customer success operations focus on delivery, returns, and loyalty programs rather than adoption and expansion.

Services businesses generate revenue by delivering professional or consulting services, typically through time-based billing or fixed-price engagements. Revenue depends on capacity utilization, billable rates, and project margins. RevOps in services organizations focuses on resource allocation, pipeline management for new engagements, and utilization tracking.

Subscription businesses extend beyond SaaS to include content subscriptions, physical product subscriptions, and membership models. Like SaaS, these models rely on recurring revenue and emphasize retention and churn management. The specific metrics and processes vary based on the nature of the subscription.

Usage-based pricing represents a growing alternative to flat-rate subscriptions. Under this model, customers pay proportional to their consumption of the product or service. Usage-based pricing aligns cost with value, which can reduce barriers to adoption and naturally scale revenue as customers derive more value. However, it introduces complexity in billing, forecasting, and customer communication, since usage patterns can fluctuate significantly.

Hybrid models combine two or more of the approaches above. Many SaaS companies, for example, combine flat-rate subscriptions with usage-based overage charges. Marketplaces may combine transaction commissions with premium listing fees. Understanding how a company's revenue model combines different elements is essential for designing operations that support each component.

Regardless of the specific model, several key financial concepts provide the foundation for revenue analysis. ARR (Annual Recurring Revenue) represents the standardized annual value of active subscriptions, excluding one-time fees. MRR (Monthly Recurring Revenue) is the monthly equivalent. ACV (Annual Contract Value) measures the average annual value of a contract, including both recurring and predictable one-time components. TCV (Total Contract Value) represents the total value of a contract over its entire duration. Revenue recognition, governed by accounting standards such as ASC 606 in the United States, determines when and how revenue is recorded financially statements, which often differs from when billing occurs or cash is received.

These concepts are not merely accounting terms. They are operational metrics that drive planning, forecasting, and performance management. RevOps professionals must understand how revenue models translate into these metrics and how those metrics inform business decisions at every level.

## Process Maps

```mermaid
graph LR
    subgraph "SaaS Revenue Model"
        A[Monthly Subscription] --> B[MRR Accumulation]
        B --> C[ARR Calculation]
        C --> D[Revenue Recognition]
        D --> E[Financial Reporting]
    end
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e9
    style D fill:#f3e5f5
    style E fill:#c8e6c9
```

```mermaid
graph TD
    subgraph "Revenue Model Comparison"
        direction TB
        SaaS[<b>SaaS</b><br/>Recurring, Predictable<br/>High Retention Focus]
        Marketplace[<b>Marketplace</b><br/>Transaction-based<br/>Liquidity Focus]
        Ecommerce[<b>E-commerce</b><br/>Transactional<br/>Volume Focus]
        Services[<b>Services</b><br/>Capacity-based<br/>Utilization Focus]
        Usage[<b>Usage-Based</b><br/>Consumption-driven<br/>Adoption Focus]
    end
    
    style SaaS fill:#e3f2fd
    style Marketplace fill:#fff3e0
    style Ecommerce fill:#e8f5e9
    style Services fill:#f3e5f5
    style Usage fill:#f3e5f5
```

```mermaid
flowchart TD
    subgraph "Financial Metrics Framework"
        ARR[Annual Recurring Revenue]
        MRR[Monthly Recurring Revenue]
        ACV[Annual Contract Value]
        TCV[Total Contract Value]
        
        MRR --> ARR
        ACV --> ARR
        TCV -->|TCV / Contract Term| ACV
    end
```

## Data Models

| Entity | Key Fields | Relationships |
|--------|-----------|---------------|
| Subscription | Plan Type, Billing Frequency, Start Date, End Date, Status, MRR, ARR | Many-to-one with Account; One-to-many with Invoices, Usage Records |
| Contract | Contract Number, Start Date, End Date, TCV, ACV, Renewal Date | One-to-many with Subscriptions, Amendments |
| Account | Account Name, Industry, Size, Model Type (SaaS, Marketplace, etc.), ARR | One-to-many with Contacts, Opportunities, Subscriptions, Contracts |
| Invoice | Invoice Number, Date, Amount, Status, Related Subscription | Many-to-one with Subscription; One-to-many with Payments |
| Payment | Payment Date, Amount, Method, Status, Related Invoice | Many-to-one with Invoice |
| Usage Record | Record Date, Metric, Quantity, Rate, Charge Amount | Many-to-one with Subscription |
| Revenue Recognition | Recognition Date, Amount, Related Invoice | Many-to-one with Invoice |

## Metrics

| Category | Metric | Formula / Definition |
|----------|--------|---------------------|
| SaaS | MRR | Sum of all active subscription monthly fees |
| SaaS | ARR | MRR x 12 (or sum of annual subscription values) |
| SaaS | ACV | Total Contract Value / Contract Term in Years |
| SaaS | TCV | Total value of contract over its full duration |
| SaaS | Net Revenue Retention | (Starting ARR - Churn + Expansion) / Starting ARR |
| Marketplace | Take Rate | Commission Revenue / Total Transaction Volume |
| Marketplace | GMV | Gross Merchandise Volume (total value of transactions) |
| E-commerce | Average Order Value | Total Revenue / Number of Orders |
| E-commerce | Repeat Purchase Rate | Customers with 2+ Purchases / Total Customers |
| Services | Utilization Rate | Billable Hours / Total Available Hours |
| Services | Revenue per Employee | Total Revenue / Number of Employees |
| Usage-Based | Average Usage per Account | Total Usage Units / Number of Active Accounts |
| Usage-Based | Overage Revenue | Revenue from usage exceeding plan limits |

## Case Study: Prism Commerce's Model Transition

Prism Commerce, a mid-market B2B company, sold industrial equipment through a traditional transactional model. Customers placed orders, received products, and rarely returned. Revenue was lumpy and unpredictable, driven by large sporadic orders from a small number of accounts. The sales team operated on commission with quarterly quotas, and the company had no customer success function because the nature of the business made repeat purchases infrequent.

The company's leadership recognized two problems. First, revenue volatility made planning difficult. Some quarters produced exceptional results; others fell far short. Second, competitors were beginning to offer equipment leasing and maintenance subscriptions, which created more predictable revenue relationships with customers. Prism Commerce's leadership decided to pivot toward a hybrid model that combined traditional equipment sales with recurring service subscriptions.

This transition required significant RevOps changes. The most immediate challenge was data. The existing CRM tracked accounts and opportunities around one-time equipment sales. There was no concept of subscriptions, recurring revenue, or service contracts. The data model needed to be extended to support subscription objects, billing schedules, and usage tracking for equipment that customers leased rather than purchased.

The revenue process also required redesign. Sales representatives needed to be trained on selling subscriptions alongside equipment. Quotas and commission structures needed adjustment to incentivize recurring revenue, not just one-time sales. The compensation plan introduced accelerators for subscription revenue and decelerators for equipment-only deals, signaling the strategic shift to the entire sales organization.

Customer success operations were created from scratch. Unlike the transactional model, where the relationship effectively ended after delivery, the subscription model required ongoing engagement to ensure equipment was properly maintained and customers derived maximum value. Health scores were developed based on equipment usage data, service ticket volume, and customer satisfaction surveys. Accounts showing declining usage or increasing support issues triggered proactive outreach from customer success representatives.

Within 18 months, the subscription component accounted for 35 percent of total revenue. ARR provided a more predictable baseline, even though equipment sales remained variable. The company's valuation, which in the B2B space was typically based on a multiple of annual revenue, increased because investors assigned a higher multiple to recurring revenue than to transactional revenue.

The Prism Commerce case illustrates a broader principle: the business model determines the operating model. When the model changes, RevOps must redesign processes, data structures, metrics, and compensation to support the new economics.

## Exercises

1. Select a company you are familiar with — or create a fictional one — and classify its business model. Identify which revenue metrics (ARR, MRR, ACV, TCV, etc.) are most relevant and which are not. Explain why certain metrics matter more than others for that specific model.

2. Design a hybrid revenue model for a SaaS company that currently charges a flat monthly fee per user. Propose a usage-based component that could be added, identify the data model changes required, and describe how the sales compensation plan would need to adapt.

3. Compare the RevOps priorities of a B2B services firm with those of a B2C e-commerce company. For each, identify the top three metrics that should drive quarterly reviews and explain why those metrics reflect the underlying business model.

## Executive View

From an executive perspective, the business model is the strategic foundation upon which all revenue operations are built. The choice of business model — or the decision to evolve one — is a strategic decision that affects product development, market positioning, financial planning, and organizational design.

The CEO and CFO care most about revenue predictability and efficiency. Recurring revenue models provide predictability because they create a baseline of known or anticipated revenue that carries forward from one period to the next. Transactional models are inherently less predictable because each sale is a discrete event. This does not mean one model is superior to the other. It means that the operating model must be designed to match the economics of the revenue structure.

The CRO focuses on how the business model shapes the go-to-market strategy. A subscription business requires investment in customer success because retention directly impacts revenue. A marketplace requires investment in liquidity management because supply-demand balance drives transaction volume. A services business requires investment in capacity planning because revenue is constrained by available talent hours. Understanding the model allows the CRO to allocate resources appropriately and set realistic expectations for growth trajectories.

## RevOps View

For the RevOps practitioner, Chapter 2 establishes the critical link between business model and operational design. The practical takeaways include:

- **Understand the revenue economics.** Before designing any process or metric, clarify how the company makes money. Is revenue recurring or transactional? Is it volume-driven or value-driven? The answers determine which operational levers matter most.

- **Align data models to revenue structures.** The CRM data model must reflect the revenue model. If the company sells subscriptions, the data model must support subscription objects, billing cycles, and recurring revenue calculations. If the company operates a marketplace, the data model must track transactions, participants, and commission calculations.

- **Select metrics that match the model.** ARR and MRR are critical for subscription businesses but irrelevant for transactional e-commerce. Utilization rates matter for services firms but not for product companies. Choose metrics that reflect the actual drivers of revenue in the specific business model.

- **Design processes that support the lifecycle.** The customer lifecycle in a subscription business extends far beyond the sale. Onboarding, adoption, and renewal processes are as important as acquisition processes. In transactional models, the post-sale lifecycle may be shorter, but repeat purchase and loyalty processes take their place.

- **Prepare for model evolution.** Business models evolve. Companies add subscription components to transactional businesses, introduce usage-based pricing to flat-rate models, or expand from B2B to B2C channels. RevOps must build flexible data and process foundations that can adapt to these changes without requiring complete重建.

The RevOps practitioner's role is to ensure that operations always reflect the economics of the business model, not the other way around.

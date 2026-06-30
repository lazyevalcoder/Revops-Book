# Chapter 4: Go-To-Market Architecture

## Concepts

The go-to-market (GTM) architecture defines how an organization structures its revenue-generating functions to reach target customers, convert prospects into buyers, and deliver ongoing value. It is the organizational expression of the company's revenue strategy — a blueprint for how different roles coordinate to move prospects through the customer journey and generate predictable revenue.

GTM architecture is not simply an organizational chart. It is a system of roles, responsibilities, handoffs, and ownership models designed to ensure that every stage of the revenue lifecycle has clear accountability. When GTM architecture is well-designed, each function operates as an integrated component of a larger machine. When it is poorly designed, gaps and overlaps create friction, confusion, and revenue leakage.

The core components of GTM architecture typically include marketing, sales development, sales, solutions engineering, customer success, account management, and support. Each component plays a distinct role in the revenue engine, and each requires specific processes, metrics, and technology to function effectively.

Marketing is responsible for generating awareness and interest in the company's offerings. At a strategic level, marketing develops positioning, messaging, and campaign strategies that reach target audiences and communicate value propositions. At an operational level, marketing executes campaigns across multiple channels — digital advertising, content marketing, events, email, social media, and public relations — to generate demand and produce leads for the sales organization. Marketing operations manages the technology platforms, data systems, and reporting infrastructure that enable campaign execution and measurement. The primary output of marketing is qualified demand — prospects who have demonstrated interest and meet defined criteria for further engagement.

Sales development encompasses the SDR (Sales Development Representative) and BDR (Business Development Representative) functions. SDRs typically focus on outbound prospecting — initiating contact with prospects who fit the ideal customer profile but may not have expressed direct interest. BDRs typically focus on inbound lead qualification — engaging with prospects who have responded to marketing campaigns or other demand-generation activities. In many organizations, the SDR/BDR distinction is not strictly maintained, and the combined function is simply called sales development. The role of sales development is to convert marketing-qualified leads into sales-qualified opportunities by conducting initial discovery, validating fit, and scheduling demonstrations or deeper conversations for account executives. Sales development is the bridge between marketing and sales, and its effectiveness determines the quality and velocity of the pipeline.

Sales encompasses the account executives and sales representatives who own the revenue quota and manage opportunities through the closing process. Account executives are responsible for conducting product demonstrations, understanding prospect requirements, navigating complex buying committees, negotiating terms, and closing deals. Their effectiveness depends on access to qualified opportunities, sales enablement resources, and support from solutions engineers and other internal stakeholders. Sales is the function most directly accountable for revenue generation, and sales performance metrics — quota attainment, win rates, deal sizes, and sales cycle length — are closely monitored by executive leadership.

Solutions engineering (also known as pre-sales or sales engineering) provides technical expertise to support the sales process. Solutions engineers help account executives understand prospect technical requirements, design solution architectures, conduct product demonstrations, respond to technical questions during the evaluation process, and support RFP (Request for Proposal) responses. In complex B2B sales environments, solutions engineers are essential because deals often require technical validation before prospects proceed to purchase. The solutions engineering function reports to sales in some organizations and to a separate pre-sales leadership role in others, but its purpose is always to accelerate the sales process through technical credibility and expertise.

Customer success is responsible for ensuring that customers achieve their desired outcomes after purchase. Customer success differs from traditional support in that it is proactive rather than reactive. Customer success teams monitor customer health, identify adoption risks, guide onboarding, and drive product education to ensure customers derive ongoing value. The primary objective of customer success is to maximize retention, drive expansion, and cultivate advocacy. Customer success metrics — retention rates, net revenue retention, churn, and expansion revenue — are critical indicators of long-term business health, particularly for subscription-based models.

Account management encompasses the roles responsible for managing and growing existing customer relationships. In some organizations, account management is a distinct function separate from customer success, focused specifically on expansion and cross-sell activities. Account managers own the commercial relationship with key accounts, identifying opportunities for upselling, cross-selling, and contract renewal. In other organizations, account management responsibilities are integrated into the customer success function, with customer success managers handling both adoption and expansion. The account management function is particularly important in enterprise and mid-market segments, where account values are high and relationships are complex.

Support (also known as customer support or technical support) provides assistance to customers who encounter issues with the product or service. Support can be organized at multiple tiers, with tier-one support handling basic troubleshooting and tier-two or tier-three support addressing more complex technical issues. Support operations manage ticketing systems, knowledge bases, and escalation processes to ensure that customer issues are resolved efficiently. While support is not directly a revenue-generating function, support quality significantly impacts customer satisfaction, retention, and advocacy. Poor support experiences are a leading cause of churn, while excellent support can become a competitive differentiator.

Understanding how these functions coordinate is as important as understanding each function individually. The handoffs between marketing and sales development, sales development and account executives, sales and customer success, and customer success and account management are critical transition points that determine the effectiveness of the entire GTM architecture. Each handoff requires clear ownership definitions, standardized information transfer processes, and aligned metrics to ensure that prospects and customers experience a seamless journey regardless of which internal team they are interacting with.

## Process Maps

```mermaid
flowchart TD
    subgraph "GTM Function Flow"
        Mkt[Marketing<br/>Awareness & Demand] -->|Leads| SDR[Sales Development<br/>Qualification]
        SDR -->|Opportunities| AE[Account Executive<br/>Closing]
        AE -->|Customers| CS[Customer Success<br/>Onboarding & Adoption]
        CS -->|Expansion Signals| AM[Account Management<br/>Growth & Renewal]
        AM -->|Renewals| CS
        CS -->|Support Issues| Sup[Support<br/>Issue Resolution]
        Sup -->|Resolved| CS
    end
    
    style Mkt fill:#e3f2fd
    style SDR fill:#e8f5e9
    style AE fill:#fff3e0
    style CS fill:#f3e5f5
    style AM fill:#fce4ec
    style Sup fill:#efebe9
```

```mermaid
flowchart LR
    subgraph "Handoff Points"
        H1[Marketing → SDR<br/>Lead Qualification Handoff]
        H2[SDR → AE<br/>Opportunity Handoff]
        H3[AE → CS<br/>Customer Handoff]
        H4[CS → AM<br/>Expansion Handoff]
    end
    
    style H1 fill:#fff9c4
    style H2 fill:#fff9c4
    style H3 fill:#ffccbc
    style H4 fill:#c8e6c9
```

```mermaid
flowchart TD
    subgraph "Role Ownership Models"
        R1[<b>Marketing</b><br/>Owns: Demand Generation<br/>MQL Volume, Cost per Lead]
        R2[<b>SDR/BDR</b><br/>Owns: Qualified Opportunities<br/>Meetings Scheduled, SAL Rate]
        R3[<b>Account Executive</b><br/>Owns: Revenue Quota<br/>Win Rate, Deal Size]
        R4[<b>Solutions Engineer</b><br/>Owns: Demo Quality<br/>Technical Validation Rate]
        R5[<b>Customer Success</b><br/>Owns: Retention & Adoption<br/>GRR, NRR, Health Score]
        R6[<b>Account Manager</b><br/>Owns: Expansion Revenue<br/>Upsell Rate, Renewal Rate]
        R7[<b>Support</b><br/>Owns: Issue Resolution<br/>CSAT, First Response Time]
    end
    
    style R1 fill:#e3f2fd
    style R2 fill:#e8f5e9
    style R3 fill:#fff3e0
    style R4 fill:#f3e5f5
    style R5 fill:#e8f5e9
    style R6 fill:#f3e5f5
    style R7 fill:#efebe9
```

## Data Models

| Entity | Key Fields | Relationships |
|--------|-----------|---------------|
| Role | Role Title, Department, Reports To, Quota (if applicable), Territory | Many-to-one with Team; One-to-many with Owners (Leads, Opportunities, Accounts) |
| Team | Team Name, Function (Marketing, SDR, Sales, CS, AM, Support), Manager | One-to-many with Roles, Members |
| Handoff Record | Source Role, Target Role, Source Date, Target Date, Status, Notes | Many-to-one with Opportunity or Account |
| Account Owner Assignment | Account ID, Assigned Owner, Assignment Date, Assignment Rule | Many-to-one with Account; Many-to-one with Role |
| Quota Assignment | Quota Period, Quota Amount, Assigned To, Actual Achievement | Many-to-one with Role; One-to-many with Quota History |

## Metrics

| Function | Metric | Formula / Definition |
|----------|--------|---------------------|
| Marketing | MQL Volume | Number of Marketing Qualified Leads per period |
| Marketing | Cost per Lead | Total Marketing Spend / Number of Leads |
| Marketing | Marketing-Sourced Pipeline | Pipeline Value Generated from Marketing Activities |
| Sales Development | SAL Volume | Number of Sales Accepted Leads |
| Sales Development | Meeting Scheduled Rate | Meetings Scheduled / Total Leads Assigned |
| Sales Development | Lead Response Time | Average time from lead receipt to first outreach |
| Sales | Quota Attainment | Actual Revenue / Quota Amount |
| Sales | Win Rate | Closed-Won Opportunities / Total Opportunities |
| Sales | Average Deal Size | Total Revenue / Number of Closed-Won Deals |
| Sales | Sales Cycle Length | Average days from opportunity creation to close |
| Solutions Engineering | Demo-to-Proposal Rate | Proposals after Demo / Total Demos Conducted |
| Solutions Engineering | Pre-Sales Engagement | Number of SE-Assisted Deals |
| Customer Success | Gross Retention Rate | (Starting ARR - Churned ARR) / Starting ARR |
| Customer Success | Net Revenue Retention | (Starting ARR - Churn + Expansion) / Starting ARR |
| Customer Success | Health Score | Composite score based on usage, engagement, support tickets |
| Account Management | Expansion Revenue | Revenue from Upsells and Cross-sells |
| Account Management | Renewal Rate | Renewed Contracts / Total Contracts Due |
| Support | First Response Time | Average time from ticket creation to first agent response |
| Support | CSAT | Customer Satisfaction Score from support surveys |
| Support | Ticket Resolution Rate | Resolved Tickets / Total Tickets |

## Case Study: Horizon Systems' GTM Restructuring

Horizon Systems, a B2B SaaS company with $60 million in ARR and approximately 300 employees, had grown rapidly over five years. The company had started with a small team where marketing and sales were managed by the same person. As the company scaled, new roles were added — SDRs, account executives, a customer success manager — but the GTM architecture evolved organically rather than through intentional design.

Several problems emerged as a result. Marketing generated leads, but there was no dedicated sales development function to follow up on them quickly. Leads sat in the CRM for an average of 36 hours before any sales representative contacted them, by which time prospect interest had significantly declined. The account executives who did respond to leads were senior representatives handling enterprise accounts, meaning they spent time on low-qualified leads instead of focusing on high-value opportunities.

The handoff between sales and customer success was equally problematic. When an account executive closed a deal, the customer was added to customer success's queue with minimal context. The customer success manager had no visibility into what was promised during the sales process, what the customer's success criteria were, or which stakeholders were involved. New customers frequently reported feeling "thrown over the wall" after signing their contracts.

Customer success and account management were combined into a single function with ambiguous priorities. Customer success managers were expected to manage onboarding, drive adoption, handle expansion, and manage renewals — often for portfolios of 80 to 100 accounts. The workload was unsustainable, and the competing priorities meant that none of the responsibilities were executed effectively. Renewals were managed reactively — typically triggered only when the contract was within 90 days of expiration — rather than through proactive, ongoing relationship management.

Horizon Systems' leadership engaged in a GTM architecture review. The changes implemented included:

1. **Dedicated sales development team.** Three SDRs were hired to focus exclusively on lead qualification and outbound prospecting. Marketing-qualified leads were routed to SDRs within one hour, and SDRs conducted first outreach within two hours. This improved lead response time from 36 hours to under two hours and increased the meeting scheduled rate from 15 percent to 32 percent.

2. **Tiered account executive structure.** Account executives were organized into tiers based on account size and complexity. Tier 1 AEs handled enterprise accounts (deal sizes above $100,000), Tier 2 AEs handled mid-market accounts ($25,000 to $100,000), and SDRs routed qualified inbound leads to Tier 2 AEs, freeing enterprise AEs to focus on high-value opportunities.

3. **Separation of customer success and account management.** Customer success was restructured to focus on onboarding, adoption, and retention, with customer success managers handling portfolios of 40 to 50 accounts. Account management was established as a separate function, with account managers responsible for expansion and renewal activities on strategic accounts. This specialization allowed each function to develop focused processes and metrics.

4. **Formalized sales-to-success handoff.** A standardized handoff process was implemented requiring account executives to complete a customer success brief before closing deals. The brief captured success criteria, key stakeholders, implementation expectations, and any commitments made. Customer success managers reviewed the brief during a structured handoff meeting before the customer was officially onboarded.

Within one year, Horizon Systems saw gross retention improve from 88 percent to 94 percent, net revenue retention increase from 102 percent to 115 percent, and sales cycle length decrease by 18 percent due to better lead qualification and focused account executive attention. The GTM restructuring demonstrated that organizational design is not an administrative exercise — it is a revenue strategy.

## Exercises

1. Design a GTM architecture for a fictional B2B SaaS company selling a cybersecurity platform to enterprise customers. Define the roles, team structures, and handoff processes needed to support complex, long-cycle enterprise sales. Include considerations for solutions engineering, customer success, and account management.

2. Analyze a company where customer success and account management are combined into a single function. Identify the conflicts of interest and operational challenges that arise from this structure. Propose a reorganization plan that separates the functions while maintaining continuity in customer relationships.

3. Create a handoff process document for the transition from sales development to account executive ownership. Define the information that must be transferred, the criteria for handoff completion, the roles responsible for each step, and the metrics used to evaluate handoff effectiveness.

## Executive View

From an executive perspective, GTM architecture is a strategic lever for growth. The way an organization structures its revenue functions determines its ability to scale, its efficiency in converting prospects to customers, and its capacity to deliver consistent results quarter after quarter.

The CEO evaluates GTM architecture through the lens of scalability and efficiency. A well-designed GTM organization can grow revenue proportionally to headcount additions. A poorly designed one creates bottlenecks, redundancies, and diminishing returns as more people are added. The CEO's question is not which roles exist but whether the overall structure enables predictable, efficient growth.

The CRO views GTM architecture as the operating system for revenue generation. The CRO is accountable for revenue outcomes, and the GTM structure determines whether those outcomes are achievable. The CRO assesses whether each function has clear ownership, whether handoffs are smooth, whether metrics are aligned across functions, and whether the organization is structured to execute on the revenue strategy. A misaligned GTM architecture is one of the most common causes of revenue underperformance, regardless of the quality of individual contributors.

## RevOps View

For the RevOps practitioner, GTM architecture is the organizational foundation that determines how all other RevOps activities are structured. The practical implications include:

- **Map the current GTM structure.** Document every revenue-generating role, team, and function. Identify reporting relationships, ownership models, and handoff points. This map reveals structural gaps, overlaps, and misalignments that RevOps can address.

- **Align CRM design to GTM structure.** The CRM data model, permission structure, and reporting dashboards should reflect the actual GTM architecture. If the organization has tiered account executives, the CRM should support tier-based assignment rules and reporting. If handoffs are formalized, the CRM should capture handoff data for tracking and analysis.

- **Design handoff processes.** Each transition between functions — marketing to sales development, sales development to sales, sales to customer success — requires a defined process. Document the criteria, information transfer, timing, and accountability for each handoff. Track handoff metrics to identify bottlenecks and degradation.

- **Establish function-specific metrics with cross-functional alignment.** Each function needs metrics that reflect its specific responsibilities, but those metrics must align with overall revenue objectives. Marketing metrics should connect to pipeline generation. Sales metrics should connect to revenue attainment. Customer success metrics should connect to retention and expansion. Ensure that metrics do not create conflicting incentives.

- **Support GTM evolution.** As the company grows, the GTM architecture will need to evolve. New markets, product lines, or customer segments may require new roles or structural changes. RevOps must maintain flexibility in data models, processes, and technology to support these changes without disruption.

GTM architecture is not a one-time design exercise. It is an ongoing operational responsibility that requires continuous monitoring, measurement, and adjustment. The RevOps practitioner is the steward of this architecture, ensuring that it evolves in alignment with the company's revenue strategy.

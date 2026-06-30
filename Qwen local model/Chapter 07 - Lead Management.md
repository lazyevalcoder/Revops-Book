# Chapter 7: Lead Management

## Concepts

Lead management is the process of generating, capturing, tracking, nurturing, qualifying, and routing leads through the early stages of the revenue pipeline. It is the entry point of the revenue engine — the mechanism by which marketing-generated demand is converted into sales-ready opportunities. Effective lead management ensures that the right leads reach the right sales representatives at the right time, with the right context to engage meaningfully.

The lead management process begins with lead sources — the channels through which prospects first interact with the company. Common lead sources include organic search, paid advertising, content downloads, webinar registrations, event attendance, referrals, outbound prospecting, and inbound phone or web inquiries. Each source has different characteristics in terms of lead quality, conversion rates, and cost. Understanding source performance is essential for optimizing marketing investment and setting realistic expectations for lead volume.

Lead qualification is the process of determining whether a prospect meets the criteria for further sales engagement. Not every person who expresses interest in a company's offerings is a viable customer. Qualification filters out prospects who lack the budget, authority, need, or timeline to make a purchasing decision. Several qualification frameworks are commonly used. BANT (Budget, Authority, Need, Timeline) evaluates whether the prospect has financial capacity, decision-making authority, a defined need, and a timeframe for purchase. CHAMP (Challenges, Authority, Money, Prioritization) focuses on the prospect's challenges first, then validates authority, budget, and how urgently the problem needs to address. MEDDIC (Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, Champion) is a more comprehensive framework used in complex enterprise sales that requires detailed validation of the buying process and identification of the economic buyer and internal champion.

Lead routing determines how qualified leads are assigned to sales representatives for follow-up. Lead routing rules define the logic that governs assignment — for example, leads from a specific geographic region are routed to the representative responsible for that territory, leads from a specific industry are routed to the representative with domain expertise in that industry, or leads are distributed on a round-robin basis to ensure even workload distribution. Effective lead routing ensures that every lead is assigned to the most appropriate representative and that no lead falls through the cracks.

Lead scoring is a methodology for ranking leads based on their perceived readiness to purchase. Lead scoring assigns numerical values to lead characteristics and behaviors — such as job title, company size, website visits, content downloads, email engagement, and demo requests — to produce a composite score that indicates purchase likelihood. High-scoring leads are prioritized for immediate outreach, while lower-scoring leads enter nurturing sequences designed to build engagement over time. Lead scoring can be explicit, based on information the prospect provides (such as company size or budget range), or implicit, based on observed behaviors (such as page views, email opens, and content downloads).

The concept of marketing-qualified leads (MQLs) represents a critical milestone in lead management. An MQL is a lead that marketing has determined meets predefined criteria for sales follow-up. The MQL definition is a joint agreement between marketing and sales about what constitutes a lead that is ready for sales engagement. MQL criteria typically include demographic fit (company size, industry, job title) and behavioral engagement (content downloads, event attendance, website activity). The MQL concept exists to create a shared language between marketing and sales about lead readiness, though in practice, the MQL definition is often a source of tension if marketing and sales disagree on what qualifies.

Sales-accepted leads (SALs) represent the next step in the qualification process. After a sales development representative contacts an MQL, the lead is either accepted as sales-ready or rejected as not ready for sales engagement. The SAL metric measures the percentage of MQLs that sales accepts, providing a feedback loop that helps marketing improve lead quality over time. A low SAL rate — for example, if only 40 percent of MQLs are accepted by sales — indicates that marketing's lead definitions are misaligned with sales' reality and that lead qualification processes need adjustment.

Sales-qualified leads (SQLs) represent leads that sales has validated as genuine opportunities. An SQL has been contacted by a sales development representative, confirmed to have a defined need, budget authority, and purchase timeline, and advanced to an opportunity stage in the CRM. The MQL-to-SQL conversion rate is a key metric for evaluating the effectiveness of the lead management process. A high MQL volume with a low MQL-to-SQL conversion rate suggests that marketing is generating volume without quality. A low MQL volume with a high MQL-to-SQL conversion rate suggests that marketing is overly conservative and may be leaving opportunities on the table.

Lead management is not a linear process. Leads can move back and forth between stages — a rejected MQL may be nurtured and re-submitted later. A stalled opportunity may be returned to marketing for re-engagement. Effective lead management systems support these fluid movements, tracking lead history and ensuring that no lead is permanently lost regardless of its current status.

## Process Maps

```mermaid
flowchart TD
    subgraph "Lead Management Lifecycle"
        A[Lead Source<br/>Organic, Paid, Referral, Event] --> B[Lead Capture<br/>CRM / Marketing Automation]
        B --> C[Lead Scoring<br/>Explicit + Implicit]
        C --> D{Score Threshold?}
        D -->|High| E[Immediate Routing<br/>to SDR]
        D -->|Medium| F[Nurturing<br/>Email Sequences]
        D -->|Low| G[Long-term Nurturing<br/>Content Programs]
        E --> H[SDR Outreach<br/>First Contact]
        H --> I{Qualified?}
        I -->|Yes| J[MQL Created]
        I -->|No| F
        J --> K[SDR Qualification<br/>Discovery Call]
        K --> L{Accepted by Sales?}
        L -->|Yes| M[SAL → SQL<br/>Opportunity Created]
        L -->|No| N[Rejected MQL<br/>Return to Nurturing]
    end
    
    style A fill:#e3f2fd
    style B fill:#e3f2fd
    style C fill:#fff3e0
    style E fill:#e8f5e9
    style F fill:#f3e5f5
    style J fill:#fff9c4
    style M fill:#c8e6c9
    style N fill:#ffcdd2
```

```mermaid
flowchart LR
    subgraph "Lead Status Definitions"
        MQL[Marketing-Qualified Lead<br/>Meets Marketing Criteria<br/>Ready for Sales Contact]
        SAL[Sales-Accepted Lead<br/>Sales Confirms<br/>Relevance & Fit]
        SQL[Sales-Qualified Lead<br/>Validated Need, Budget,<br/>Authority, Timeline]
        
        MQL --> SAL --> SQL
    end
    
    style MQL fill:#fff9c4
    style SAL fill:#fff3e0
    style SQL fill:#c8e6c9
```

```mermaid
flowchart TD
    subgraph "Lead Routing Engine Design"
        Input[New Lead] --> Check{Geography?}
        Check -->|NA| GeoNA[NA Territory]
        Check -->|EU| GeoEU[EU Territory]
        GeoNA --> Check2{Industry?}
        GeoEU --> Check2
        Check2|Financial Services| IndFS[FS Specialist AE]
        Check2|Healthcare| IndHC[HC Specialist AE]
        Check2|Other| IndGen[Generalist AE]
        IndFS --> Assign[Assign to Rep]
        IndHC --> Assign
        IndGen --> Assign
    end
```

## Data Models

| Entity | Key Fields | Relationships |
|--------|-----------|---------------|
| Lead | Source, Status, Score, Company, Industry, Title, Email, Phone, Geographic Region | Converted to Contact + Account + Opportunity |
| Lead Score | Score Type (Explicit/Implicit), Criteria, Points Assigned, Total Score | Many-to-one with Lead |
| Lead Routing Rule | Rule Name, Criteria (Geography, Industry, Size), Assigned Territory, Assignment Method | One-to-many with Leads |
| MQL Definition | Definition Name, Criteria (Demographic, Behavioral), Required Fields, Exclusion Rules | Used by: Lead Scoring, Lead Routing |
| Nurture Campaign | Campaign Name, Trigger Criteria, Touchpoints, Duration, Goal | One-to-many with Nurture Touchpoints; Many-to-one with Leads |

## Metrics

| Category | Metric | Formula / Definition |
|----------|--------|---------------------|
| Lead Volume | Total Leads | Number of new leads captured in period |
| Lead Volume | Leads by Source | Leads segmented by acquisition channel |
| Lead Quality | MQL Volume | Number of leads meeting MQL criteria |
| Lead Quality | MQL-to-SAL Conversion Rate | SALs / MQLs |
| Lead Quality | MQL-to-SQL Conversion Rate | SQLs / MQLs |
| Lead Quality | SAL Rejection Rate | Rejected MQLs / Total MQLs |
| Lead Velocity | Lead Response Time | Average time from lead capture to first SDR contact |
| Lead Velocity | Lead-to-Opportunity Conversion Rate | Opportunities / Total Leads |
| Lead Scoring | Average Lead Score by Source | Mean score segmented by acquisition channel |
| Lead Scoring | Score Distribution | Percentage of leads in low/medium/high score bands |

## Case Study: Streamline Media's Lead Routing Overhaul

Streamline Media, a B2B SaaS company selling marketing automation software with $35 million in ARR, was experiencing a persistent lead quality problem. Marketing was generating 2,000 MQLs per month, but sales was accepting only 600 of them — a 30 percent acceptance rate that sales leadership considered unacceptable. The sales development team complained that marketing was sending them leads from industries Streamline Media did not serve, leads from companies with fewer than 50 employees (below the minimum account size), and leads from regions where the company had no sales coverage.

An analysis of rejected leads revealed the root cause: Streamline Media had no formal lead routing engine. All inbound leads were distributed to sales development representatives on a simple round-robin basis, regardless of lead characteristics. Marketing's MQL definition was based solely on behavioral criteria — anyone who downloaded a whitepaper or requested a demo was automatically classified as an MQL — without any demographic filtering. The result was high volume, low relevance.

Streamline Media's RevOps team redesigned the lead management process from the ground up. The first step was to redefine the MQL criteria in collaboration with sales leadership. The new MQL definition required prospects to meet both demographic and behavioral criteria: company size of 200 or more employees, presence in a target industry (technology, financial services, healthcare), and demonstrated engagement (at least two content downloads or one demo request). This reduced the MQL volume from 2,000 to 900 per month but increased the sales acceptance rate from 30 percent to 72 percent.

The second step was to implement a lead routing engine in the CRM. The routing engine evaluated each new lead against a set of rules: geographic location determined the territory, industry determined the specialist assignment, and company size determined the tier. Leads from the technology industry in North America were routed to the technology vertical team. Leads from financial services in Europe were routed to the European financial services team. Small business leads (under 200 employees) were routed to an inside sales team optimized for shorter sales cycles and self-serve onboarding.

The third step was to implement an automated lead response system. Leads were routed to sales development representatives within five minutes of capture, and the CRM sent automated alerts via email and Slack when a new lead was assigned. SDRs were required to attempt first contact within two hours of assignment. This eliminated the previous average response time of 18 hours, which had been a major contributor to lead degradation.

Within two quarters, Streamline Media's MQL-to-SQL conversion rate increased from 15 percent to 38 percent. The sales development team's productivity increased significantly because representatives were spending time on relevant leads rather than filtering out poor fits. Marketing and sales alignment improved because the shared MQL definition created a common understanding of lead quality. The lead routing overhaul demonstrated that lead management is not about volume — it is about relevance, speed, and fit.

## Exercises

1. Design a lead scoring model for a B2B SaaS company selling an HR management platform. Define at least ten explicit scoring criteria (demographic) and ten implicit scoring criteria (behavioral), assign point values to each, and establish threshold scores for immediate routing, nurturing, and long-term nurturing.

2. Create a lead routing engine design for a company with sales teams in North America and Europe, serving three industries (technology, healthcare, financial services), with two account tiers (enterprise over $100,000 ACV and mid-market under $100,000 ACV). Define the routing rules, assignment logic, and escalation procedures for unassigned leads.

3. Calculate the MQL-to-SQL conversion metrics for a company that generated 1,500 MQLs in a quarter, of which 900 were accepted as SALs and 450 were advanced to SQLs. If the company increased MQL volume to 2,000 while maintaining the same SAL acceptance rate and MQL-to-SQL conversion rate, what would the new SQL volume be? What operational changes would be needed to support this increase?

## Executive View

From an executive perspective, lead management is the intake valve of the revenue engine. The volume and quality of leads determine the size of the pipeline, which directly influences revenue outcomes. Poor lead management — whether through insufficient volume, poor quality, or slow response times — creates pipeline starvation that no amount of sales effort can fully compensate for.

The CEO evaluates lead management through the lens of marketing efficiency and pipeline health. Is marketing generating leads cost-effectively? Is the pipeline large enough to support revenue targets? Are lead quality trends improving or deteriorating? The CEO's concern is that lead management metrics provide an early warning system for revenue performance — declining lead quality or slowing lead velocity typically precede revenue shortfalls by one to two quarters.

The CRO views lead management as the foundation of sales team effectiveness. Account executives cannot close deals that do not exist, and the lead management process determines how many qualified opportunities enter the pipeline. The CRO monitors lead metrics closely because they are leading indicators of pipeline health. A decline in MQL volume or MQL-to-SQL conversion rate is a signal that requires immediate investigation and corrective action.

## RevOps View

For the RevOps practitioner, lead management is one of the highest-impact operational areas because it touches every function in the revenue organization. Practical steps include:

- **Define MQL and SQL criteria collaboratively.** The MQL definition must be a joint agreement between marketing and sales, not a marketing-created standard that sales disputes. Facilitate regular calibration sessions where sales provides feedback on lead quality and marketing adjusts criteria accordingly.

- **Implement lead scoring.** Develop a scoring model that combines explicit (demographic) and implicit (behavioral) criteria. Start simple with five to ten criteria and iterate based on conversion data. Regularly review score distributions and adjust point values to ensure scores correlate with actual conversion outcomes.

- **Design the lead routing engine.** Configure CRM routing rules that match leads to the most appropriate sales representative based on geography, industry, company size, and workload balance. Ensure rules are documented, transparent, and regularly reviewed as markets and team structures evolve.

- **Establish lead response SLAs.** Define and enforce service level agreements for lead response times. Track actual response times against targets and implement automated alerts for leads that are approaching response time thresholds without contact.

- **Monitor lead metrics continuously.** Track MQL volume, MQL-to-SAL conversion, MQL-to-SQL conversion, lead response time, and lead-to-opportunity conversion rate on a weekly dashboard. Identify trends early and investigate anomalies before they impact pipeline and revenue.

Lead management is the first operational touchpoint between marketing and sales. Getting it right creates momentum for the entire revenue engine. Getting it wrong creates friction that undermines the effectiveness of every downstream function.

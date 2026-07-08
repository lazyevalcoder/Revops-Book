# Part IV: Revenue Data and Systems

## Chapter 14: Integrations and Automation

---

**Key Outcomes:**
- Eliminate manual data entry and reconciliation between revenue systems by implementing reliable integration patterns (iPaaS, ETL, reverse ETL, event-driven)
- Enable real-time revenue operations where a closed-won opportunity automatically triggers billing, onboarding, and provisioning without human intervention
- Reduce operational error rates by replacing manual handoffs with automated workflows that enforce consistent transformation and routing rules
- Unlock operational analytics by completing the bi-directional data loop between operational systems and the data warehouse
- Scale revenue processes without linear headcount growth by automating lead routing, deal approvals, renewal triggers, and health score interventions

### 1. Concepts

#### What Are Revenue Integrations and Automation?

Revenue integrations connect the systems in the RevTech stack so that data flows reliably between them. Revenue automation uses rules, workflows, and triggers to execute business processes without manual intervention. Together, they transform the RevTech stack from a collection of disconnected tools into a unified revenue operating system.

A revenue integration strategy answers four questions:
- **Which data** flows between systems?
- **Which direction** does it flow? (Unidirectional, bidirectional, event-triggered)
- **How frequently** does it flow? (Real-time, near-real-time, batch)
- **What transformations** are applied? (Mapping, normalization, enrichment)

Revenue automation answers a different set:
- **What decisions** can be automated? (Lead routing, deal approval, renewal triggers)
- **What conditions** trigger automation? (Record creation, field change, time-based)
- **What actions** follow the trigger? (Field update, email, task, API call)
- **Who gets notified** when automation fails?

#### Integration Architecture Patterns

Revenue integrations follow five fundamental architectural patterns:

**1. Point-to-Point Integration** — A direct integration between two systems using native APIs or connectors.

```
System A ----→ System B
```

Pros: Simple to implement, minimal infrastructure. Cons: Does not scale — N systems require N×(N-1)/2 connections. Used for: Simple, low-volume integrations.

**2. Hub-and-Spoke (iPaaS)** — All integrations route through a central integration platform (Workato, Tray, Celigo, Mulesoft).

```
System A --→ iPaaS --→ System B
System C --→ iPaaS --→ System D
```

Pros: Single integration layer, centralized monitoring, reusable connectors. Cons: Single point of failure, vendor lock-in. Used for: Complex multi-system workflows, 5+ integrated systems.

**3. Data Warehouse-Centric (ETL)** — All operational systems push data to a central data warehouse as the analytical source of truth.

```
CRM ---→ ETL ---→ Data Warehouse
MAP ---→ ETL ---→ Data Warehouse
```

Pros: Single queryable source for analytics. Cons: Batch latency, does not solve operational data sync. Used for: Reporting and BI.

**4. Reverse ETL** — The data warehouse pushes computed data back to operational systems.

```
Data Warehouse ---→ Reverse ETL ---→ CRM / MAP / CSP
```

Pros: Enables operational analytics — computed scores, segments, predictions in operational tools. Cons: Adds another system layer. Used for: Audience sync, computed field backfill.

**5. Event-Driven Architecture** — Systems publish and subscribe to events through an event bus (Kafka, AWS EventBridge, Pub/Sub).

```
Event Bus
├── CRM publishes: "Opportunity Closed Won"
├── Billing subscribes: "Create Invoice"
├── CS subscribes: "Start Onboarding Sequence"
```

Pros: Real-time, decoupled, highly scalable. Cons: Complex to implement, requires event schema governance. Used for: Real-time revenue operations.

```mermaid
flowchart LR
    A[Point-to-Point] -->|2-3 systems| B[iPaaS]
    B -->|Add data warehouse| C[ETL + iPaaS]
    C -->|Add reverse ETL| D[Bi-Directional Warehouse]
    D -->|Real-time requirements| E[Event-Driven]
```

#### ETL vs. Reverse ETL

| Dimension | ETL | Reverse ETL |
|-----------|-----|-------------|
| Direction | Operational systems → Data warehouse | Data warehouse → Operational systems |
| Purpose | Analytics, reporting, BI | Operational activation of analytical data |
| Frequency | Batch (hourly/daily) | Batch or streaming |
| Data volume | High (all records) | Lower (key fields, computed attributes) |
| Typical tools | Fivetran, Airbyte, Stitch | Hightouch, Census, Grouparoo |

The combined pattern creates a bi-directional data loop:

```mermaid
flowchart TD
    subgraph "Operational Systems"
        CRM
        MAP[Marketing Automation]
        BILL[Billing]
        CSP[CS Platform]
    end

    subgraph "Analytics Layer"
        ETL[ETL: Fivetran] --> DW[Data Warehouse]
        DW --> BI[BI Tool]
    end

    subgraph "Activation Layer"
        DW --> RE[Reverse ETL: Hightouch]
        RE --> CRM
        RE --> MAP
        RE --> CSP
    end

    CRM -->|"Customer data"| ETL
    MAP -->|"Campaign responses"| ETL
    BILL -->|"Transaction data"| ETL
    CSP -->|"Health scores"| ETL
```

#### APIs: The Building Block of Integrations

Every modern revenue system exposes APIs. Understanding API patterns is essential even for non-coding RevOps professionals.

**REST APIs** are the dominant pattern:
- Resources identified by URLs: `GET /api/v2/contacts`
- Actions use HTTP methods: GET (read), POST (create), PATCH/PUT (update), DELETE
- Data is JSON, authentication is OAuth 2.0 or API key

**GraphQL APIs** let the client specify exact data requirements, reducing over-fetching. Used by HubSpot, Shopify, GitHub.

**Webhooks** are the reverse of APIs — the server pushes data when an event occurs. They enable real-time event-driven integration.

**Key API Concepts:**

| Concept | Definition | Why It Matters |
|---------|------------|----------------|
| Rate Limit | Max requests per time window | Prevents throttling |
| Pagination | How to iterate through large result sets | Ensures complete sync |
| Idempotency | Repeating operation produces same result | Prevents duplicate records on retry |
| Bulk API | Optimized for large data volumes | Reduces sync time |
| Delta Sync | Only sync changed records | Reduces API consumption |
| Error Handling | How API failures are communicated | Integration reliability |

#### Workflow Automation Patterns

Seven recurring automation patterns in revenue operations:

**Pattern 1 — Assignment Automation**: When a record is created, determine ownership based on rules (territory + role → owner).

**Pattern 2 — Notification Automation**: When a threshold is crossed, notify the relevant person (closed won → alert CS team).

**Pattern 3 — Data Synchronization**: When a field changes in one system, update it in another (email change in CRM → update in MAP).

**Pattern 4 — Approval Workflow**: When a record needs authorization, route through an approval chain (discount > 30% → manager → VP).

**Pattern 5 — Scheduled Processing**: When time-based conditions are met, execute an action (90 days before contract end → create renewal opp).

**Pattern 6 — Conditional Field Update**: When a condition is met, update a computed field (stage = closed won → set renewal date).

**Pattern 7 — Sequence Orchestration**: When a lifecycle stage is reached, begin a multi-step sequence (lead converted → welcome sequence).

#### Integration Error Handling

Every integration will fail. The question is how failures are handled.

**Error categories:**
- **Transient**: Network timeout, rate limit exceeded. Retry with exponential backoff.
- **Data**: Missing required field, invalid format. Log error, send alert, do not retry without intervention.
- **Authentication**: Expired API key, revoked OAuth token. Alert immediately, requires human action.
- **Schema**: Field changed or removed in source system. Requires integration update.

**Error handling best practice:**

```mermaid
flowchart TD
    A[Integration Run] --> B{Success?}
    B -->|Yes| C[Log Success, Update Watermark]
    B -->|No| D{Error Type?}

    D -->|Transient| E[Retry with Backoff]
    D -->|Data| F[Log Failed Record, Continue]
    D -->|Auth| G[Alert Admin, Stop Integration]
    D -->|Schema| H[Alert RevOps, Pause Integration]

    E --> I{Retry Count < 3?}
    I -->|Yes| A
    I -->|No| J[Alert, Move to Failed Queue]

    F --> C
    G --> K[Manual Intervention Required]
    H --> K
```

A robust integration logs every error with: timestamp, record ID, source system, target system, error message, retry count, and resolution status.

---

### 2. Process Map: Integration Lifecycle

```mermaid
flowchart TD
    A[Identify Integration Need] --> B[Define Requirements]
    B --> C[Evaluate Integration Pattern]

    C --> D{Pattern Selection}

    D -->|Point-to-Point| E[Build Direct Connector]
    D -->|iPaaS| F[Configure Integration Platform]
    D -->|ETL| G[Set Up Data Pipeline]

    E --> H[Development]
    F --> H
    G --> H

    H --> I[Testing]
    I --> J{Test Results?}

    J -->|Pass| K[Deploy to Production]
    J -->|Fail| L[Debug and Fix]
    L --> H

    K --> M[Monitoring]
    M --> N{Production Issues?}
    N -->|Yes| O[Triage and Remediate]
    O --> M
    N -->|No| P[Documentation]

    P --> Q[Ongoing Maintenance]
    Q --> R[Quarterly Review]
    R --> S{Still Needed?}
    S -->|Yes| Q
    S -->|No| T[Deprecation Plan]
    T --> U[Decommission]
```

#### Process Map: Automation Decision Tree

```mermaid
flowchart TD
    A[Identify Manual Process] --> B{Does this process\nrepeat at scale?}
    B -->|No| C[Document as SOP, Leave Manual]
    B -->|Yes| D{Can a rule define\nthe decision?}

    D -->|Yes| E{Does the rule change\nfrequently?}
    D -->|No| F[Too Complex for Automation\nRequires Human Judgment]

    E -->|No| G[Build Declarative Automation]
    E -->|Yes| H{Built-in tool or\ncustom code?}

    H -->|Built-in| I[Configure Native Automation]
    H -->|Custom| J[Develop Script / Flow]

    G --> K[Test with Edge Cases]
    I --> K
    J --> K

    K --> L{Edge cases handled?}
    L -->|Yes| M[Deploy]
    L -->|No| N[Add Fallback for Edge Cases]
    N --> K

    M --> O[Monitor Failure Rate]
    O --> P[Iterate]
```

---

### 3. Data Model: Integration Management Objects

```mermaid
erDiagram
    Integration {
        string IntegrationId PK
        string Name
        string SourceSystem FK
        string TargetSystem FK
        string Pattern "P2P / iPaaS / ETL / ReverseETL / Event"
        string Frequency "RealTime / NearRealTime / BatchHourly / BatchDaily"
        string Direction "Unidirectional / Bidirectional"
        string Status "Active / Paused / Failed / Deprecated"
        string OwnerId FK
        string DocumentationUrl
        date LastSuccessfulRun
        date LastFailure
        int FailureCount
    }

    IntegrationRun {
        string RunId PK
        string IntegrationId FK
        datetime StartTime
        datetime EndTime
        string Status "Success / Failed / Partial"
        int RecordsProcessed
        int RecordsFailed
        string ErrorMessage
        string RunBy "Automated / Manual"
    }

    IntegrationFieldMapping {
        string MappingId PK
        string IntegrationId FK
        string SourceObject
        string SourceField
        string TargetObject
        string TargetField
        string Transformation "Direct / Formula / Lookup / Conditional"
        string FormulaDefinition
        string DefaultValue
        boolean IsRequired
    }

    AutomationRule {
        string RuleId PK
        string RuleName
        string ObjectName
        string TriggerEvent "Create / Update / Delete / TimeBased"
        string ConditionFormula
        string ActionType "FieldUpdate / Email / Task / API / Approval"
        string ActionDefinition
        int ExecutionOrder
        boolean IsActive
        int ErrorCount
        string FallbackAction
    }

    AutomationExecutionLog {
        string LogId PK
        string RuleId FK
        string RecordId
        datetime ExecutionTime
        string Status "Success / Failed / Skipped"
        string ErrorDetail
        string ExecutedBy
    }

    WebhookEndpoint {
        string EndpointId PK
        string Name
        string Url
        string SecretToken
        string EventsSubscribed JSON
        string Status "Active / Suspended"
        int LastHttpStatus
        datetime LastCalled
        int FailureCount
    }
```

#### Integration Monitoring Dashboard Schema

| Metric | Source | Refresh |
|--------|--------|---------|
| Integration Status Count (Active / Failed / Paused) | Integration.Status | Real-time |
| Records Synced (24h) | IntegrationRun | Hourly |
| Integration Failure Rate | IntegrationRun | Hourly |
| Average Sync Latency | IntegrationRun | Hourly |
| Automation Execution Count | AutomationExecutionLog | Real-time |
| Automation Failure Rate | AutomationExecutionLog | Real-time |
| Top-5 Failing Integrations | Integration.FailureCount | Daily |

---

### 4. Metrics

#### Integration Health Metrics

**Integration Uptime**
Percentage of time an integration is operational and syncing data.

```
Uptime = (Total Time - Downtime) / Total Time × 100
```

Target: >99.5% for Tier 1 (revenue-critical) integrations; >98% for Tier 2

**Sync Latency**
Time from source data change to target data availability.

```
P50 Latency runs at 2-5 minutes for batch integrations
P95 should not exceed 2x the scheduled interval
```

Target: P95 < 15 minutes for critical integrations (lead, opportunity)

**Data Loss Rate**
Percentage of records that fail to sync and are not recovered.

```
Loss Rate = (Unrecoverable Failed Records) / (Total Records Attempted) × 100
```

Target: <0.01%

**Integration Failure Rate**
Percentage of integration runs that end in error.

```
IFR = (Failed Runs) / (Total Runs) × 100
```

Target: <1% for Tier 1; <3% for Tier 2

**Mean Time to Detect (MTTD)**
Average time between integration failure and alert notification.

Target: <5 minutes

**Mean Time to Resolve (MTTR)**
Average time from detection to restored operation.

Target: <30 minutes for Tier 1; <2 hours for Tier 2

#### Automation Effectiveness Metrics

**Automation Coverage Rate**
Percentage of eligible processes that are automated.

```
Coverage = (Automated Processes) / (Automated + Manual Processes) × 100
```

Target: >80% for repeatable revenue processes

**Automation Success Rate**
Percentage of automation executions that complete without error.

```
ASR = (Successful Executions) / (Total Executions) × 100
```

Target: >95%

**Manual Intervention Rate**
Percentage of automated processes requiring human override per period.

Target: <5%

**Cost per Automated Transaction**
Total automation maintenance cost divided by number of automated transactions.

```
Cost = (Integration Platform Cost + Admin Time) / (Transactions Automated)
```

---

### 5. Case Study: Real-Time Integration at Velocity SaaS

**Background**: Velocity SaaS, a $80M B2B SaaS company, had a standard batch-integrated RevTech stack: Salesforce CRM, Marketo MAP, Outreach (sales engagement), Gainsight (CS), Snowflake (DW), Tableau (BI). Integrations ran on hourly ETL schedules through Fivetran. The system worked for reporting but created three critical problems:

1. **Lead response time was 2-4 hours** — a lead submitted via webform was enriched in Marketo, then synced to Salesforce on the next hourly batch. By the time an SDR received the lead, the prospect had often engaged with a competitor.

2. **Forecast was always stale** — the finance team pulled data from Snowflake, which was 1-2 hours behind the CRM. Forecast meetings started with "these numbers might be slightly off because of the sync lag."

3. **CS health scores were always yesterday's data** — health scores computed in Gainsight used product usage data from a daily batch. A customer who went dark at 9 AM was not flagged until the next day's score refresh.

**The Problem**:
- Hourly batch latency was designed for reporting convenience, not operational speed
- The lead-to-SDR time of 2-4 hours was acceptable in 2018 but unacceptable in 2025
- Forecast reconciliation consumed 3 hours per week of 5 people's time
- Churn interventions were consistently 24 hours late

**The Solution: Event-Driven Architecture Migration**

**Phase 1 — Audit and Prioritization (3 weeks)**
Mapped every data flow and classified by latency requirement:

| Data Flow | Current Latency | Required Latency | Priority |
|-----------|----------------|------------------|----------|
| Lead from webform to CRM | 60 min | < 30 sec | Critical |
| Lead enrichment data | 60 min | < 1 min | High |
| Opportunity stage change to forecast | 60 min | < 1 min | High |
| Product usage to health score | 24 hours | < 1 hour | Medium |
| Campaign response to CRM | 60 min | < 5 min | Medium |
| Closed won to billing | 60 min | < 30 min | Low |

**Phase 2 — Event Bus Implementation (8 weeks)**
Deployed AWS EventBridge as the central event bus:
- Salesforce published events via Change Data Capture (CDC) — lead created, opp stage changed
- Marketo published events via custom webhook — form submitted, email clicked
- Product DB published events via Kafka connector — user login, feature used
- Gainsight subscribed to health-score-relevant events
- A custom event processor enriched lead data in real time (Clearbit API on lead creation)

**Phase 3 — Real-Time Lead Processing (4 weeks)**
Built a real-time lead pipeline:
1. Prospect submits form on website (captured by Marketo)
2. Marketo publishes "Lead Created" event to EventBridge
3. EventBridge triggers Lambda function: enriches lead (Clearbit), scores lead (ML model), routes to SDR round-robin
4. Lambda creates lead in Salesforce via REST API
5. Salesforce record triggers Outreach sequence assignment
6. SDR receives Slack notification with enriched lead profile

**Pipeline (before):**
```
Form → Marketo (batch) → Salesforce (hourly) → SDR reviews queue
Total time: 2-4 hours
```

**Pipeline (after):**
```
Form → Marketo (event) → EventBridge → Lambda → Salesforce (API) → Outreach → SDR
Total time: 8-12 seconds
```

**Phase 4 — Real-Time Forecast Updates (3 weeks)**
Connected opportunity stage changes directly to the forecast model:
- Salesforce CDC published opportunity updates to EventBridge
- A forecast computation service recalculated pipeline coverage on every stage change
- The updated forecast was written to a real-time dashboard (Tableau with live connection)
- Finance team could see current pipeline without "sync lag" disclaimers

**Phase 5 — Real-Time Health Scoring (4 weeks)**
Connected product usage events directly to Gainsight:
- User activity events streamed from Product DB → Kafka → EventBridge → Gainsight
- Health scores recalculated on every significant usage event (login, feature use, support ticket)
- CS team received alerts when a customer's health score dropped by >10 points in 1 hour

**Results**:
- Lead-to-SDR response time: 2-4 hours → 12 seconds
- Lead-to-meeting conversion improved 34% (faster response drove engagement)
- Forecast reconciliation time: 3 hours/week → 0 hours (real-time alignment)
- Churn detection speed: 24 hours → < 1 hour
- Integration failure rate: 2.3% → 0.4%
- Annual integration cost: $180K → $210K (event bus was more expensive than batch ETL, but the revenue improvement offset the cost 6:1)

**Lessons Learned**:
1. Not every data flow needs real-time — classify by business impact, not technical capability
2. Event-driven architecture is more expensive to operate than batch — justify the cost by revenue impact
3. Change Data Capture is essential for real-time CRM integration — polling is too slow
4. Real-time requires idempotent consumers — events can arrive out of order or duplicated
5. Start with the highest-ROI use case (lead response), prove the model, then expand

---

### 6. Executive View

> "I don't care how the systems talk to each other. I care that when I ask for a number, it's the same number everyone else sees."

A CEO or CRO experiences integrations and automation only through their failures. When a lead is not routed for 4 hours, the CEO hears about it from an angry VP of Sales. When the forecast shows different numbers in the CRM vs. the BI tool, the CRO's credibility with the board is damaged. When a renewal is missed because the CS platform did not receive the contract end date, revenue is lost.

**The three questions executives should ask about integration:**
1. How fast does a lead reach an SDR? (If the answer is "hours," that is a competitive disadvantage.)
2. How often do our systems disagree on the same metric? (If the answer is "more than 5% of the time," there is a trust problem.)
3. When an integration fails, how long does it take us to notice? (If the answer is "someone complains," there is no monitoring.)

**The investment logic:**
- Every hour of lead response delay costs measurable conversion percentage points
- Every integration failure costs more than the integration platform
- Every manual data entry point is an automation opportunity with measurable ROI
- Every "system reconciliation" meeting is a sunk cost that automation eliminates

**The executive mandate for integration:**
1. Measure and report integration health metrics monthly
2. Fund the integration platform before funding tool number 6
3. Invest in real-time capability for any flow that directly touches revenue
4. Hold system owners accountable for integration reliability, not just system uptime

---

### 7. RevOps View

The RevOps team designs, builds, monitors, and maintains integrations and automation. This is the most technical domain within RevOps and requires understanding both business process and system architecture.

**Integration principles:**

**Start with the business process, not the system.** Before designing any integration, map the process it supports. If the process is broken, integration will make it fail faster.

**Document before you build.** Every integration must have: architecture diagram, field mapping, transformation rules, error handling specification, and a runbook. Documentation is not optional — it is the only way to maintain an integration when the original builder is unavailable.

**Prefer declarative over code, native over custom.** Use the simplest integration tool that meets requirements. A native connector is better than a custom script. A declarative workflow is better than code. Code is the last resort, not the first choice.

**Automate the monitoring before you automate the process.** An integration without monitoring is a known failure waiting to happen. Every integration must have: success logging, failure alerting, and a health dashboard.

**The daily integration rhythm:**

```mermaid
flowchart LR
    A[Morning: Check Integration Dashboard] --> B{Any Failures?}
    B -->|Yes| C[Triage]

    C --> D{Can I Fix?}
    D -->|Yes, transient| E[Restart Integration]
    D -->|Yes, data issue| F[Correct Source Data, Re-Run]
    D -->|No, needs vendor| G[Open Support Ticket]

    E --> H[Log Resolution]
    F --> H
    G --> I[Escalate, Set Follow-Up]

    B -->|No| J[Review Automation Logs]
    H --> J
    I --> J

    J --> K[Process Field Change Requests]
    K --> L[End of Day: Verify Sync Health]
```

**Automation governance:**

Not everything should be automated. The following criteria help decide:

| Automate | Do Not Automate |
|----------|----------------|
| High-volume, low-variance decisions | Low-volume, high-impact judgment calls |
| Rules that do not change frequently | Processes with frequent exceptions |
| Data movement between systems | Customer-facing communications |
| Compliance-mandated steps | Strategic decisions with multiple good options |

**The RevOps integration toolkit:**

- **iPaaS**: Workato, Tray.io, Celigo, Mulesoft (orchestration platform)
- **ETL**: Fivetran, Airbyte, Stitch (data pipeline)
- **Reverse ETL**: Hightouch, Census (data activation)
- **Event Bus**: AWS EventBridge, Kafka, Google Pub/Sub (real-time events)
- **API Testing**: Postman (API exploration and debugging)
- **Monitoring**: Datadog, Grafana, PagerDuty (integration health)
- **CRM Automation**: Flow Builder (Salesforce), Workflows (HubSpot)

**The golden rule of integration:**
An integration that is not monitored is not reliable. An integration that is not documented does not exist. An integration that cannot be tested in isolation will eventually fail in production.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A company connects Salesforce to Snowflake using a nightly batch job. 
   The marketing team needs real-time lead assignment from a landing page form to SDRs. 
   Which of the following describes the best architecture for this scenario?
   - a) Point-to-point for both connections
   - b) ETL for the analytical pipe (Salesforce → Snowflake) and API/webhook for the operational 
        pipe (form → Salesforce)
   - c) Reverse ETL for both
   - d) Manual CSV upload for both

2. An integration between Salesforce and the billing system fails at 2 AM due to a schema change on 
   the billing side — a field was renamed from "Invoice_Amount" to "Amount." The integration log 
   shows all records after the change were rejected. What integration pattern failure is this?
   - a) Transient error
   - b) Data error (schema mismatch)
   - c) Authentication error
   - d) Rate limit exceeded

3. A company wants to automate the following: "When a support ticket is marked as 'Product Bug' and 
   the customer is in 'Expansion' stage, notify the CSM and create a case in the product team's 
   Jira." What automation pattern(s) are needed?
   - a) Notification only
   - b) Conditional field update and notification
   - c) Sequence orchestration with notification and record creation
   - d) Scheduled processing

4. A company needs customer health scores from the CS platform to be available in Salesforce for the 
   weekly pipeline review. The data changes daily but a 24-hour delay is acceptable. 
   What integration type and frequency is appropriate?
   - a) Reverse ETL, daily batch
   - b) REST API, real-time
   - c) ETL, hourly
   - d) Webhook, event-driven

5. A marketing automation integration has a 3.2% failure rate for lead creation events. 
   Each failure means a lead from a paid ad campaign is lost. 
   The system currently retries failed events once after 5 minutes. 
   What should the next improvement be?
   - a) Increase retry to 10 attempts with exponential backoff
   - b) Stop retrying and alert immediately
   - c) Reduce the failure rate target to 5%
   - d) Switch from API to CSV import

#### 8.2 Hands-On Exercises

**Exercise 14.1 — Design an Integration Architecture**

You have 7 systems: Salesforce CRM, HubSpot MAP, Outreach (sales engagement), Gainsight (CS), 
  Snowflake (DW), Tableau (BI), and QuickBooks (billing).

Design an integration architecture that:
1. Minimizes point-to-point connections
2. Enables real-time lead routing
3. Provides daily revenue reporting to the executive team
4. Supports weekly health score updates from product usage data

Draw the architecture diagram (conceptual), specify the integration pattern for each connection, and 
  justify your choices.

**Exercise 14.2 — Write an Automation Specification**

You need to automate the following process:
"When a customer reaches 90% of their licensed user limit, the CSM should be notified. 
  If the CSM does not respond within 48 hours, the account executive should be notified. 
  If the AE does not respond within 72 hours, a renewal escalation alert should be sent to the VP of 
  CS."

Write the automation specification including:
1. Trigger condition
2. Decision logic (flowchart)
3. Actions at each step
4. Error handling
5. Fallback if automation fails

**Exercise 14.3 — Calculate Integration TCO**

Your company currently has 12 point-to-point integrations maintained by a contractor ($80/hour, 20 
  hours/week). You are evaluating an iPaaS platform ($50K/year) that would require 10 hours/week of 
  internal admin time ($60/hour blended cost).

Calculate:
1. Current annual integration maintenance cost
2. iPaaS annual cost
3. Breakeven point in months
4. Non-financial factors that favor either approach

**Exercise 14.4 — Design an Error Handling Framework**

You are building an integration between Salesforce and a billing system. List:
1. Three specific transient errors that could occur
2. Three specific data errors that could occur
3. Your retry strategy (count, interval, backoff)
4. Alerting thresholds (when do you page someone vs. log and continue)
5. Recovery procedure for each error type

**Exercise 14.5 — Map an Event-Driven Flow**

Choose one of these scenarios and design the event-driven flow:
- A deal is marked Closed Lost → what happens?
- A customer submits a support ticket with Priority = Critical → what happens?
- A contract is 90 days from expiration → what happens?

For your chosen scenario, specify:
1. The event(s) published
2. The subscribers to each event
3. The action each subscriber takes
4. The latency requirement
5. The error handling at each step

---

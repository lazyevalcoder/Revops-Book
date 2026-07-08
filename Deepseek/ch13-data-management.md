# Part IV: Revenue Data and Systems

## Chapter 13: Data Management

---

**Key Outcomes:**
- Improve forecast reliability by eliminating the 15-30% pipeline overestimation caused by poor data quality
- Reduce operational spend on data reconciliation by establishing governance, ownership, and stewardship disciplines
- Enable accurate revenue attribution and segmentation through standardized data definitions, consistent formatting, and deduplication
- Maintain data accuracy over time by combating CRM data decay with proactive enrichment and validation
- Ensure compliance with data regulations by defining sensitivity levels and access controls for every field

### 1. Concepts

#### What Is Revenue Data Management?

Revenue data management is the discipline of ensuring that customer and revenue data is accurate, complete, consistent, timely, and accessible across all revenue systems. It is the least visible and most impactful function in RevOps — when data management is working well, no one notices. When it breaks, every forecast, every report, and every process becomes unreliable.

Data management sits at the intersection of three domains:

| Domain | Focus | Example |
|--------|-------|---------|
| Data Governance | Rules, roles, and policies for data | "Account ownership must be defined for every record" |
| Data Quality | Accuracy and completeness of data | "95% of Accounts must have a populated Industry field" |
| Data Operations | Day-to-day data stewardship | "Merge 50 duplicate Contacts each week" |

The cost of poor data management is measurable. Studies show that 25-30% of CRM data decays annually (contacts change jobs, companies merge, phone numbers change). Organizations with poor data quality overestimate pipeline by 15-30%, under forecast revenue by 10-20%, and spend 20-40% of their operational budget reconciling data discrepancies.

#### Data Governance

Data governance defines who can do what with which data. It is the policy layer of data management. Governance does not make data clean — it creates the conditions under which data can stay clean.

**Governance Framework Components:**

**1. Data Ownership** — Every data element must have a named owner who is accountable for its quality. Ownership is not about entry — the owner may never touch the data — but about outcomes. If Account Industry data is wrong, the data owner is responsible for fixing the process, not the records.

**2. Data Definition** — Every field must have a single, unambiguous definition. "Closed Won" means the same thing to Marketing, Sales, CS, Finance, and the executive team. Picklist values must have descriptions. Formula fields must have documented logic.

**3. Data Standards** — Data must be entered in a consistent format. Standards include:
- Naming conventions (Account names: "Acme Corp" not "acme corporation" or "Acme, Inc.")
- Address standardization (use ISO country codes, USPS address format)
- Phone and email formatting
- Currency and date formats
- Industry classification (NAICS, custom taxonomy)

**4. Data Classification** — Data must be classified by sensitivity:
- Public: Can be shared externally (company name, industry)
- Internal: Can be shared within the company (deal size, pipeline)
- Confidential: Restricted access (contract terms, pricing)
- Regulated: Subject to compliance requirements (PII, GDPR, HIPAA)

**5. Data Lineage** — Every data point should have traceable origin:
- Which system created the record?
- Which integration last updated this field?
- Who manually edited this value and when?
- What transformation was applied?

#### Data Quality

Data quality is measured across six dimensions:

```mermaid
flowchart TD
    A[Data Quality] --> B[Accuracy]
    A --> C[Completeness]
    A --> D[Consistency]
    A --> E[Timeliness]
    A --> F[Uniqueness]
    A --> G[Validity]

    B --> B1[Matches real-world value]
    C --> C1[Required fields populated]
    D --> D1[Same value across systems]
    E --> E1[Available when needed]
    F --> F1[No duplicate records]
    G --> G1[Conforms to format rules]
```

**Accuracy**: The data reflects reality. A Contact's phone number is the number they actually answer. An Account's employee count matches the current headcount, not what it was three years ago.

**Completeness**: Required fields are populated. For CRM data, this typically means:
- Account: Name, Industry, Billing Country, Owner, Type
- Contact: Name, Email, Phone, Title, Account
- Lead: Name, Company, Email, Source, Status
- Opportunity: Name, Amount, Stage, Close Date, Account, Owner

**Consistency**: The same value is used for the same entity across systems. Acme Corp is not "Acme Corporation" in the CRM and "ACME Corp" in the MAP. The same customer has one Account record, not three.

**Timeliness**: Data is current enough to be actionable. Outdated data is worse than missing data because it creates false confidence. A six-month-old contact title is not data — it is a hazard.

**Uniqueness**: Each real-world entity has exactly one record. Duplicates are the largest source of CRM data quality degradation. A customer with three Account records has no accurate view of their pipeline, support history, or expansion potential.

**Validity**: Data conforms to defined formats and constraints. Email fields contain valid email addresses. Currency fields contain positive numbers. Date fields contain valid dates.

#### Deduplication

Deduplication is the process of identifying and merging records that represent the same real-world entity. It is the most critical data quality activity because duplicates degrade every downstream process.

**Matching Methods:**

| Method | How It Works | Best For |
|--------|-------------|----------|
| Exact Match | Fields match exactly | Email, domain, unique ID |
| Fuzzy Match | Fields match with tolerance for typos | Name, company name |
| Deterministic | Rule-based (name + domain = same company) | Account merging |
| Probabilistic | Statistical scoring across multiple fields | Contact matching |
| Machine Learning | Trained model on historical matches | Large-scale dedup |

**Matching Rule Example: Contact Deduplication**

```
Score = 0
If Email matches exactly: Score += 50
If FirstName matches (fuzzy, >80%): Score += 20
If LastName matches (fuzzy, >80%): Score += 20
If Company matches (fuzzy, >70%): Score += 10
If Phone matches exactly: Score += 10

If Score >= 70: Auto-merge (high confidence)
If 50 <= Score < 70: Flag for manual review
If Score < 50: Not a duplicate
```

**Merge Strategy:**

When two records are identified as duplicates, one record is designated the **master** and the other is **merged** or **archived**. The merge strategy determines which field values survive:

| Strategy | Behavior | Use When |
|----------|----------|----------|
| Master Wins | Keep master value | Master has higher data quality |
| Most Recently Updated | Keep most recently modified value | Data freshness matters |
| Most Complete | Keep record with more populated fields | Completeness priority |
| User Decision | Present conflict to user for manual choice | High-value or ambiguous data |

A merge must preserve:
- All related records (opportunities, cases, activities) re-parented to the master
- All history data (field history tracking)
- Audit trail showing the merge action
- Cross-reference to the archived record ID

#### Data Enrichment

Data enrichment is the process of appending missing or enhancing existing data using third-party sources. Enrichment is not a substitute for quality data entry, but it is essential for maintaining data completeness at scale.

**Common Enrichment Providers and Data:**

| Provider | Data Provided |
|----------|---------------|
| ZoomInfo | Company firmographics, contact details, intent data |
| Clearbit | Company data, technology stack, social profiles |
| Dun & Bradstreet | DUNS number, company hierarchy, financial data |
| LeadIQ / Lusha | Contact data from email/phone identification |
| HG Insights | Technographic data, intent signals |

**Enrichment Maturity Levels:**

```mermaid
flowchart LR
    A[Level 1: Manual] -->|Reps look up and paste| B[Level 2: Batch]
    B -->|Monthly enrichment of new records| C[Level 3: Automated]
    C -->|API enrichment at capture| D[Level 4: Predictive]
    D -->|AI-suggested enrichment before record creation]
```

**Enrichment Best Practices:**
- Enrich at point of capture (not after the fact) when possible
- Never overwrite human-entered data with enrichment data without confirmation
- Maintain a data source field to track which values come from enrichment
- Enrichment should augment, not replace, first-party data collection
- Monitor enrichment accuracy through periodic sampling

#### Data Stewardship

Data stewardship is the operational arm of data management — the day-to-day activities that maintain data quality. Every revenue organization needs a defined stewardship model:

**Centralized Stewardship**: A dedicated data steward or team manages all data quality activities. Best for organizations with complex data needs or compliance requirements. Ensures consistency but may create a bottleneck.

**Decentralized Stewardship**: Business users are responsible for data quality in their domain. Marketing owns lead data quality. Sales owns opportunity data quality. Scales well but requires clear handoff definitions and consistent enforcement.

**Hybrid Stewardship**: A central data governance team sets standards and policies, while domain-specific stewards execute maintenance. This is the most common model in mature RevOps organizations.

**Stewardship Activities:**

| Frequency | Activity | Owner |
|-----------|----------|-------|
| Daily | Review and merge duplicate alerts (automated matching) | RevOps Analyst |
| Weekly | Check data completeness dashboard, follow up on gaps | Data Steward |
| Monthly | Run enrichment batch for incomplete records | Marketing Ops |
| Quarterly | Full data quality audit with sampling | RevOps Manager |
| Annually | Data governance policy review and update | VP RevOps |

#### Source of Truth Framework

Revenue data exists in multiple systems, but each data element should have exactly one **source of truth** — the system where it is created, maintained, and from which it is propagated to all other systems.

```mermaid
flowchart LR
    subgraph "Source Systems"
        CRM[CRM]
        MAP[Marketing Automation]
        PROD[Product DB]
        BILL[Billing System]
    end

    subgraph "Data Warehouse"
        DW[(Central Warehouse)]
    end

    subgraph "Consuming Systems"
        BI[BI Tools]
        CSP[CS Platform]
        ENRICH[Enrichment Tools]
    end

    CRM -->|Customer data| DW
    MAP -->|Campaign data| DW
    PROD -->|Usage data| DW
    BILL -->|Transaction data| DW
    DW --> BI
    DW --> CSP
    DW --> ENRICH
```

**Data Ownership Matrix:**

| Data Element | Source of Truth | System Owner | Data Owner |
|-------------|----------------|-------------|------------|
| Company Name | CRM | Salesforce Admin | RevOps Manager |
| Contact Email | CRM | Salesforce Admin | Marketing Ops |
| Lead Source | MAP | Marketo Admin | Marketing Ops |
| Deal Amount | CRM | Salesforce Admin | Sales Ops |
| Contract Value | Billing System | Finance Systems | Finance Ops |
| Product Usage | Product DB | Engineering | CS Ops |
| Customer Segment | CRM (computed) | RevOps | RevOps Manager |

---

### 2. Process Map: Data Governance Operating Model

```mermaid
flowchart TD
    subgraph "Policy Layer"
        A[Define Data Standards] --> B[Define Ownership]
        B --> C[Establish Quality Thresholds]
        C --> D{Publish Governance Charter}
    end

    subgraph "Monitoring Layer"
        D --> E[Automated Quality Scans]
        E --> F[Dashboard: Data Quality Score]
        F --> G{Thresholds Met?}
        G -->|No| H[Alert Data Owner]
        G -->|Yes| I[Update Scorecard]
    end

    subgraph "Remediation Layer"
        H --> J[Root Cause Analysis]
        J --> K{Process Gap\nor Data Entry Gap?}
        K -->|Process Gap| L[Update Standard/Validation]
        K -->|Data Entry Gap| M[Clean Records]
        L --> N[Retrain Users]
        M --> N
        N --> E
    end

    subgraph "Governance Cadence"
        I --> O[Weekly: Stewardship Review]
        O --> P[Monthly: Quality Report to Ops]
        P --> Q[Quarterly: Governance Board Review]
        Q --> R[Annual: Policy Update]
        R --> A
    end
```

#### Process Map: Duplicate Management Workflow

```mermaid
flowchart TD
    A[Duplicate Detected] --> B{Confidence Score}
    B -->|High| C[Auto-Merge]
    B -->|Medium| D[Queue for Manual Review]
    B -->|Low| E[Ignore, Log for Pattern]

    C --> F[Select Master Record]
    F --> G[Apply Merge Rules]
    G --> H[Archive Merged Record]
    H --> I[Update Related Records]
    I --> J[Log Merge to Audit Trail]

    D --> K[Review by Data Steward]
    K --> L{Confirm Duplicate?}
    L -->|Yes| M[Manual Merge]
    L -->|No| N[Mark as Non-Duplicate]
    M --> J
    N --> O[Update Matching Rules]
    O --> E
```

---

### 3. Data Model: Data Quality Management Objects

```mermaid
erDiagram
    DataQualityRule ||--o{ DataQualityRun : "evaluated in"
    DataQualityRule {
        string RuleId PK
        string RuleName
        string ObjectName "Account / Contact / Lead / Opportunity"
        string RuleType "Completeness / Accuracy / Consistency / Uniqueness / Validity"
        string Severity "Critical / High / Medium / Low"
        string ThresholdFormula
        string OwnerId FK
        boolean IsActive
        string QueryDefinition
        string RemediationGuide
    }

    DataQualityRun {
        string RunId PK
        string RuleId FK
        datetime RunTimestamp
        int RecordsScanned
        int RecordsFailed
        decimal PassRate
        string Status "Passed / Failed / Warning"
        string ErrorDetails
        string RunBy
    }

    DataQualityIssue {
        string IssueId PK
        string RuleId FK
        string RunId FK
        string RecordId
        string ObjectName
        string FieldName
        string ExpectedValue
        string ActualValue
        string IssueType
        string Status "Open / Assigned / Resolved / Ignored"
        string AssignedTo
        datetime CreatedDate
        datetime ResolvedDate
        string Resolution
    }

    DuplicateRule {
        string RuleId PK
        string RuleName
        string ObjectName
        string MatchCriteria JSON
        string Action "AutoMerge / Flag / Report"
        int ConfidenceThreshold
        string MasterSelectionStrategy
        boolean IsActive
    }

    DuplicateRecordSet {
        string SetId PK
        string RuleId FK
        datetime CreatedDate
        decimal ConfidenceScore
        string MasterRecordId
        string MergedRecordIds JSON
        string Status "Open / Reviewed / Merged / Ignored"
        string ReviewedBy
    }

    DataEnrichmentLog {
        string LogId PK
        string RecordId
        string EnrichmentProvider
        string FieldName
        string OriginalValue
        string EnrichedValue
        datetime EnrichedDate
        string SourceConfidence
    }
```

#### Data Quality Dashboard Fields

| Metric | Definition | Data Source |
|--------|------------|-------------|
| Data Quality Score (DQS) | Weighted average of pass rates across all active rules | DataQualityRun |
| Completeness Rate | % of required fields populated per object | DataQualityRule (Completeness type) |
| Accuracy Score | % of sampled records with correct values vs source of truth | Manual Audit + Sampling |
| Duplicate Rate | % of records with confirmed duplicates | DuplicateRecordSet |
| Time to Remediation | Average time from issue detection to resolution | DataQualityIssue |
| Stale Record Count | Records with no update activity in >90 days | Object LastModifiedDate |
| Enrichment Coverage | % of records enriched within 30 days of creation | DataEnrichmentLog |

---

### 4. Metrics

#### Core Data Quality Metrics

**Data Quality Score (DQS)**
A composite index of data quality across all critical objects.

```
DQS = SUM(Rule_Weight × Rule_Pass_Rate) / SUM(Rule_Weight)
```

Each rule is weighted by severity (Critical = 5, High = 3, Medium = 1, Low = 0.5).

Target: DQS > 90 (on a 0-100 scale, where 100 = perfect)

**Record Completeness Rate (RCR)**
Percentage of required fields populated on a given object.

```
RCR_Field = (Records with Field Populated) / (Total Records) × 100
RCR_Object = AVG(RCR_Field) across all required fields
```

Target per field: >95% for required, >80% for business-critical optional fields
Target per object: >90%

**Duplicate Density**
Number of duplicate record sets per 1,000 records.

```
Duplicate Density = (Duplicate Record Sets) / (Total Records) × 1000
```

Target: <5 duplicate sets per 1,000 Accounts; <10 per 1,000 Contacts

**Data Decay Rate**
Percentage of data elements that become inaccurate over a 12-month period.

```
Decay Rate = (Records Needing Update in Period) / (Total Records at Period Start) × 100
```

Benchmark: 25-30% annual decay for Contacts (job changes); 15-20% for Accounts

**Time-to-Enrich**
Average time from record creation to completion of first enrichment pass.

```
Time-to-Enrich = AVG(First_Enrichment_Date - Record_Creation_Date)
```

Target: <24 hours for Leads; <7 days for Accounts

**Data Stewardship Velocity**
Number of data quality issues resolved per steward per week.

```
Velocity = (Issues Resolved) / (Active Stewards) / (Weeks)
```

Target: >20 issues per steward per week

#### Data Management Cost Metrics

**Cost of Poor Data Quality**
Estimated cost impact of data errors. Includes:
- Lost revenue from bad pipeline data
- Wasted marketing spend on bad contact data
- Operational cost of manual reconciliation
- Compliance penalties from data errors

A rule-of-thumb estimate: Cost = (Data Error Rate) × (Revenue Impact per Error). At a $100M company with a 5% error rate and estimated $10K per error impact, the annual cost is $5M.

**Enrichment ROI**
Return on data enrichment investment.

```
Enrichment ROI = (Revenue Attributed to Enriched Records) / (Cost of Enrichment)
```

Measured by comparing conversion rates of enriched vs. non-enriched records.

---

### 5. Case Study: Data Quality Transformation at Ascend Technologies

**Background**: Ascend Technologies, a $400M enterprise software company, had a CRM with 120,000 Accounts, 350,000 Contacts, and 80,000 Opportunities. Data quality had degraded over 8 years of rapid growth and multiple acquisitions. The company was acquired by a larger firm that required clean data for integration — giving Ascend 6 months to diagnose and fix its data quality problem.

**The Problem**:
- 24% of Accounts were duplicates (28,800 redundant records)
- 38% of Contacts had missing email addresses
- 15% of Opportunities had incorrect Stage names (free-text entries bypassing picklist)
- No data standards existed — Account names included "Acme Corp", "Acme Corporation", "Acme (formerly Beta)", "acme_inc"
- 8 integration points between 4 acquired CRMs created conflicting data
- Revenue forecast accuracy was 62% — the lowest in the acquirer's portfolio

**The Transformation**:

**Phase 1 — Data Audit (4 weeks)**
Built a complete data quality assessment:
- Scanned every record across all objects for completeness, accuracy, uniqueness
- Sampled 5,000 records for manual accuracy verification
- Interviewed 30 revenue team members about data pain points
- Documented every integration that touched CRM data

**Phase 2 — Standards and Governance (3 weeks)**
Created a Data Governance Charter covering:
- Field definitions for every object (200+ fields)
- Naming conventions (account names, picklist values, custom field naming)
- Required fields per object per lifecycle stage
- Data ownership for every field (one owner per field)
- Integration data flow rules (source of truth per data element)

**Phase 3 — Deduplication (8 weeks)**
Executed a systematic dedup across Accounts, Contacts, and Leads:
- Built 15 matching rules (exact email, fuzzy name+domain, probabilistic scoring)
- Ran automated matching, identified 28,800 Account duplicates and 65,000 Contact duplicates
- Merged in batch with manual review for records scoring 50-70 confidence
- Consolidated from 120K to 92K Accounts (23% reduction)

**Phase 4 — Data Cleanup (4 weeks)**
- Standardized 92K Account names using address and domain matching
- Enriched 45K Contacts with missing emails via ZoomInfo bulk
- Cleaned 12K Opportunity records with invalid stage values
- Built validation rules to prevent recurrence

**Phase 5 — Operationalization (4 weeks, ongoing)**
- Implemented weekly automated quality scans with email alerts to data owners
- Assigned 3 data stewards (one per region) for ongoing maintenance
- Built a data quality dashboard for executive reporting
- Integrated data quality metrics into the operational review cadence

**Outcomes**:
- Data Quality Score improved from 47 to 91 (on 0-100 scale)
- Duplicate rate decreased from 24% to 2.1%
- Forecast accuracy improved from 62% to 87%
- Acquisition integration completed on schedule with no data issues
- Annual cost savings: $1.2M (reduced manual reconciliation, improved marketing ROI)

**Lessons Learned**:
1. Data quality is a process problem, not a technology problem — tools help, but standards and ownership are the foundation
2. Deduplication before standardization duplicates bad data — standardize first, then deduplicate
3. A data quality score that the executive team sees and cares about is the single best investment
4. Data quality degrades the moment you stop measuring it — ongoing monitoring is non-negotiable

---

### 6. Executive View

> "We spent $2M on a new CRM and $400K on training. We still have bad data because we never defined what 'good data' looks like."

A CEO or CRO depends on revenue data for every strategic decision. Board decks, investor updates, quarterly guidance, and compensation decisions all rely on CRM data being accurate. When data quality fails, the consequences are not operational — they are strategic: the board loses confidence, investors question guidance, and the executive team spends meetings arguing about whose numbers are right instead of deciding what to do.

**The three data questions every executive should ask:**
1. What is our Data Quality Score, and is it improving?
2. Who owns data quality, and are they accountable for it?
3. How much time does our team spend fixing data vs. using data?

**The cost of ignoring data quality:**
- Every quarter with bad data is a quarter where decisions are made on a fiction
- Every integration failure is a symptom of a data model that is not aligned
- Every spreadsheet used instead of the CRM is a data quality failure in disguise
- Every "we need to reconcile" meeting is a tax on the most expensive people in the room

**The executive mandate for data management:**
1. Assign a chief data steward with budget and authority
2. Publish a Data Quality Score monthly, report it quarterly to the board
3. Invest in data enrichment at the same level as demand generation
4. Never treat a data quality problem as a one-time cleanup — it is an ongoing capability

---

### 7. RevOps View

Data management is the least glamorous and most valuable thing a RevOps team does. A data steward who prevents one major forecast error pays for themselves many times over. The operator's perspective is relentlessly practical — data quality is maintained in small, consistent actions, not big projects.

**Daily habits that build data quality:**
- Every record view should include a quick scan for missing critical fields
- Every merge should include a check for related records that need re-parenting
- Every integration failure should be traced to a data quality root cause
- Every new field request should be met with "where is the data coming from?"

**Tools and techniques:**

**Deduplication cadence:**
- Daily: Automated matching rules run and flag potential duplicates
- Weekly: Steward reviews flagged duplicates, merges confirmed sets
- Monthly: Full matching re-run across all objects
- Quarterly: Audit for systematic duplicates (import errors, integration bugs)

**Enrichment strategy:**
- Enrich Accounts at creation (company data)
- Enrich Contacts on first activity (email, phone)
- Re-enrich Accounts quarterly (firmographics change)
- Re-enrich Contacts at renewal (job changes)

**Validation rules that prevent data rot:**
- Prevent saving an Account without a name, industry, or owner
- Prevent saving a Contact without an email or account
- Prevent closing an Opportunity without a populated close date, amount, and next step
- Prevent converting a Lead without assigning it to a user

**The data steward's toolkit:**
- Data loader (bulk operations: export, import, update, delete)
- Deduplication tool (built-in or third-party matching engine)
- Data enrichment API (Clearbit, ZoomInfo integration)
- Data quality dashboard (Tableau/Looker visualizations)
- Data governance document (the canonical reference for every field)

**The stewardship dashboard:**
```mermaid
flowchart LR
    subgraph "Daily Metrics"
        A[Dupes Flagged: 12]
        B[New Records: 85]
        C[Quality Score: 91%]
    end

    subgraph "Weekly Actions"
        D[Merge 38 Duplicate Contacts]
        E[Enrich 52 Incomplete Accounts]
        F[Review 7 Open Data Quality Issues]
    end

    subgraph "Monthly Report"
        G[DQS Trend: +2% vs Last Month]
        H[Completeness by Object]
        I[Top-5 Data Issues by Count]
    end

    A --> D
    B --> E
    C --> F
    F --> G
```

**The golden rule of data management:**
Data quality is not something you fix once. It is something you maintain every day, like brushing your teeth. The organizations that treat data quality as a project fail. The ones that treat it as a discipline succeed.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A CRM has 10,000 account records. An audit finds 1,200 have no phone number, 800 have no 
   industry, and 150 are confirmed duplicates. What is the completeness rate for phone number?
   - a) 78%
   - b) 85%
   - c) 88%
   - d) 92%

2. A company merges two duplicate accounts. One has the correct phone number but an outdated 
   industry; the other has the correct industry but a wrong phone number. 
   What merge strategy would produce the most complete record?
   - a) Always use the most recently updated record
   - b) Use the oldest record
   - c) Apply rules by field: use the most recent non-null value per field
   - d) Always use the master record

3. A data enrichment vendor charges $5 per contact and processes 100 contacts. 
   The API finds 30 corrections. Each incorrect phone number costs an estimated $200 in missed sales 
   calls. What is the ROI?
   - a) 150%
   - b) 600%
   - c) 1,100%
   - d) 3,000%

4. A data governance policy states that Account Name is sourced from the billing system, not from 
   CRM manual entry. The CRM field should be read-only for sales users. 
   What framework concept does this illustrate?
   - a) Data classification
   - b) Single source of truth (data provenance)
   - c) Owner designation
   - d) Data retention

5. A company has a data quality score (DQS) of 72/100. The VP of Sales argues data quality is fine. 
   The RevOps analyst shows that 15% of opportunities have missing close dates and 22% have no 
   campaign source. Which quality dimension is most affected?
   - a) Accuracy
   - b) Completeness
   - c) Uniqueness
   - d) Timeliness

#### 8.2 Hands-On Exercises

**Exercise 13.1 — Design a Data Quality Scorecard**

Design a data quality scorecard for a B2B SaaS company. Include:
1. 5 metrics with their formulas and targets
2. A weight for each metric in an overall score
3. A visual representation (conceptual — describe the chart)
4. The audience for each metric (executive vs. operational)

**Exercise 13.2 — Write a Data Governance Policy**

Draft the following policies for a 200-person revenue organization:
1. Account naming standards (rules for 3 scenarios: new company, subsidiary, DBA)
2. Data retention policy for Leads (how long before recycling or deleting)
3. Field modification governance (who can add/change/delete a field)
4. Data export control (who can download CRM data, and under what conditions)

**Exercise 13.3 — Build a Matching Rule**

Design a matching rule for Contact deduplication. Specify:
1. The fields you would use for matching
2. The weight for each field
3. The confidence thresholds for auto-merge, manual review, and ignore
4. How you would handle the case where Email matches but Name does not

**Exercise 13.4 — Calculate Enrichment ROI**

Your company spends $40K/year on ZoomInfo. In the past year, enriched Contact records have:
- 12% higher email deliverability
- 8% higher lead-to-meeting conversion
- 5% higher opportunity win rate

Currently, 30% of your 200K Contact records are enriched. Average deal size is $25K. 
  Average enriched Contact generates 0.5 touches per year. Calculate the ROI of enrichment. 
  Should you increase enrichment coverage?

**Exercise 13.5 — Audit Your Own Data**

If you have access to a CRM, run a quality audit on one object:
1. What percentage of records have populated Industry, Employee Count, and Annual Revenue?
2. How many duplicate Account names can you find?
3. What is the oldest record that has never been updated?
4. How many Contacts have no Email or no Phone?

If you do not have CRM access, design the SQL query you would run to answer each question.

---

# Part VI: Strategic RevOps

## Chapter 22: Operational Excellence

---

**Key Outcomes:**
- Compress revenue cycles by systematically eliminating process waste (waiting, rework, handoff delays, redundant data entry) via Lean analysis
- Establish process consistency through BPMN-style as-is mapping, documented standard work, and version-controlled SOPs
- Resolve recurring revenue disruptions permanently through 5 Whys and fishbone root-cause analysis
- Drive change adoption velocity where stakeholder-involved design and tiered training convert documentation into frontline behavior change

### 1. Concepts

#### What Operational Excellence Means in RevOps

Operational excellence is the practice of designing, measuring, and continuously improving the systems and processes that generate revenue. It is the discipline that separates high-performing RevOps organizations from those that simply "keep the lights on."

Operational excellence is not a project. It is a mindset and a set of practices applied continuously across every revenue process in the organization.

The three pillars of operational excellence in RevOps:

1. **Process design.** Creating processes that are efficient, repeatable, and scalable.
2. **Measurement.** Defining what good looks like and tracking whether processes deliver it.
3. **Improvement.** Identifying root causes of failure and systematically eliminating them.

#### Process Mapping

Process mapping is the foundation of operational excellence. You cannot improve a process you have not documented.

**Map levels (the pyramid):**

| Level | Scope | Audience | Example |
|---|---|---|---|
| **Level 1: Value Stream** | End-to-end across functions | Executives | Lead-to-Cash (Ch7 through Ch9) |
| **Level 2: Process** | Within a function | Managers | Quote approval workflow |
| **Level 3: Sub-process** | Specific steps | Operators | Discount escalation |
| **Level 4: Procedure** | Individual tasks | Individuals | Entering a quote in CPQ |

**Mapping conventions (BPMN-style):**

```mermaid
flowchart TB
    Start([Start]) --> Task1[Task Box]
    Task1 --> Gateway1{Decision Diamond}
    Gateway1 -->|Yes| Task2[Another Task]
    Gateway1 -->|No| End([End])
    Task2 --> End
```

- **Boxes (rectangles).** Tasks or activities performed.
- **Diamonds.** Decisions or gateways. One input, two or more outputs.
- **Circles / stadiums.** Start and end points.
- **Arrows.** Sequence flow showing the order of activities.
- **Swimlanes (pools).** Horizontal or vertical bands showing who performs each task.

**Process mapping best practices:**
1. Map what actually happens, not what should happen (the "as-is" process first).
2. Involve the people who do the work. They know the real process, including the workarounds.
3. Keep maps at the right level of detail. A process that spans multiple screens is too detailed; a process that fits on one page is too high-level.
4. Highlight handoffs — the points where work moves from one person or system to another. Handoffs are where errors and delays accumulate (see Ch3).
5. Label decision criteria explicitly. A diamond labeled "Approved?" is not useful. A diamond labeled "Discount < 20%?" is.

#### Lean Principles for RevOps

Lean originated in manufacturing but applies directly to revenue operations. The core idea: eliminate waste to maximize customer value.

**The eight types of waste (DOWNTIME) applied to revenue processes:**

| Waste | Definition | RevOps Example |
|---|---|---|
| **D**efects | Errors requiring rework | Incorrect quote terms that require re-approval |
| **O**verproduction | Doing more than needed | Creating reports no one reads |
| **W**aiting | Idle time between steps | Sales rep waiting 3 days for contract approval |
| **N**on-utilized talent | Not using people's skills | RevOps analyst manually entering data instead of automating |
| **T**ransportation | Moving work unnecessarily | Data exported from CRM to Excel to BI tool |
| **I**nventory | Excess work in progress | 200 opportunities in "Negotiation" with no movement |
| **M**otion | Excessive movement to complete work | Switching between 7 systems to close a deal |
| **E**xtra processing | Redundant activities | Entering the same data in CPQ, billing, and accounting |

**Value-added vs. non-value-added:**

Every step in a process is either:
- **Value-added.** The customer would pay for this step. Example: a product demonstration.
- **Business non-value-added.** Required for compliance or control but the customer would not pay for it. Example: credit check.
- **Non-value-added.** Pure waste. Example: waiting for approval, re-entering data.

The goal is to eliminate non-value-added steps and minimize business non-value-added steps.

#### Continuous Improvement (Kaizen)

Continuous improvement is the practice of making small, incremental improvements to processes on an ongoing basis — rather than large, infrequent transformations.

**The PDCA Cycle (Deming Cycle):**

```mermaid
flowchart TB
    P[Plan<br/>Identify problem,<br/>define target state] --> D[Do<br/>Implement the change,<br/>ideally as a pilot]
    D --> C[Check<br/>Measure results against<br/>target state]
    C --> A[Act<br/>Standardize if successful,<br/>or restart the cycle]
    A --> P
```

**Kaizen in RevOps practice:**
- Weekly or bi-weekly 30-minute process reviews
- Focus on one process at a time
- Frontline operators drive the improvements (they know the problems)
- Small changes implemented quickly (days, not months)
- Results measured over 4-6 weeks before the next cycle

#### Root Cause Analysis

When a process fails — a deal slips, a lead is lost, a forecast misses — the natural instinct is to fix the symptom. Root cause analysis identifies the underlying cause so it can be permanently eliminated.

**The 5 Whys:**

Ask "why" five times to move from symptom to root cause.

*Example: Quarterly forecast was wrong by 25%.*

1. **Why was the forecast wrong?** Because the largest deal in the pipeline slipped.
2. **Why did the deal slip?** Because the customer's procurement process took longer than expected.
3. **Why was the procurement timeline not anticipated?** Because the rep had not engaged with procurement stakeholders.
4. **Why did the rep not engage procurement?** Because the rep was focused on the economic buyer and ignored process stakeholders.
5. **Why was the rep evaluated only on economic buyer engagement?** Because the CRM stage gate criteria do not require procurement stakeholder identification until Negotiation stage.

**Root cause:** The CRM stage gates do not require procurement engagement at earlier stages. The forecast was not wrong because of a rep error — it was wrong because of a process design gap.

**Fishbone (Ishikawa) Diagram:**

A fishbone diagram categorizes potential root causes into standard groups to ensure comprehensive analysis. Common categories for revenue processes:

- **People.** Training, skill, motivation, turnover.
- **Process.** Design gaps, missing steps, unclear criteria.
- **Technology.** System limitations, integration failures, data quality.
- **Data.** Missing fields, inconsistent definitions, stale data.
- **Policy.** Rules that prevent effective behavior.
- **Measurement.** Wrong metrics, missing feedback loops.

#### Change Management

Operational excellence requires not just designing better processes, but getting people to adopt them. A process that exists only in documentation is not an improvement — it is overhead. Change management is the discipline of moving an organization from how it works today to how it should work tomorrow.

##### Why Process Changes Fail in RevOps

Revenue process changes fail for predictable reasons:

- **No stakeholder buy-in** — The process was designed in isolation and pushed to teams who had no input
- **No communication** — Teams learned about the change when it was already live
- **No training** — People were told what to do but not how to do it
- **No adoption measurement** — Leadership assumed adoption happened automatically
- **No feedback loop** — Issues discovered post-launch had no channel for resolution

##### The Change Management Framework for RevOps

**Phase 1: Design with Stakeholders**

Involve the people who will use the process in its design. A RevOps-designed process without input from the frontline is a guess. A process designed jointly with sales, marketing, and CS is a solution.

- Identify all stakeholders affected by the change
- Run working sessions to understand current pain points and gather requirements
- Prototype the process and walk through it with a small group before finalizing
- Document what changes and what stays the same

**Phase 2: Communicate the Why**

People resist change when they do not understand why it is happening. The communication plan should answer:

- What is changing and what is not?
- Why is this change necessary?
- How does it benefit the individual, not just the company?
- What is the timeline?

Communication should happen in multiple channels (email, Slack, team meetings, all-hands) and multiple touchpoints (announcement, reminder, launch day, post-launch follow-up).

**Phase 3: Train and Enable**

Training must go beyond documentation. The level of training depends on the complexity of the change:

| Change Type | Training Approach | Example |
|-------------|------------------|---------|
| Simple (new field, new report) | Email / Slack notification + written guide | New lead source field |
| Moderate (new workflow, new process step) | Live group training + recorded walkthrough + job aid | New discount approval workflow |
| Complex (new system, full process redesign) | Staged rollout with cohort training, certification, and shadowing | CRM migration, CPQ implementation |

**Phase 4: Roll Out in Stages**

A phased rollout reduces risk and builds confidence:

1. **Pilot** — 1-2 teams or a single region. Gather feedback, fix issues, refine
2. **Beta** — Expand to 20-30% of the organization. Monitor adoption metrics
3. **Full rollout** — Company-wide launch after pilot and beta success
4. **Hypercare** — 2-4 weeks of intensive support post-launch

Each stage has a go/no-go decision based on adoption and success criteria.

**Phase 5: Measure Adoption and Sustain**

Adoption is not binary — it is a spectrum. Define what "good" looks like:

| Metric | Definition | Target |
|--------|------------|--------|
| Process compliance rate | % of transactions following the new process | > 90% after 30 days |
| Time-to-adoption | Days from rollout to consistent compliance | < 14 days |
| Error rate | % of transactions with process errors | < 5% |
| User sentiment | Survey score: "The new process makes my work easier" | > 4.0 / 5.0 |

Sustainment requires ongoing monitoring, a feedback channel, and a process for continuous iteration.

##### The RevOps Role in Change Management

RevOps is uniquely positioned to lead change management because it owns the process design, has objective adoption data, and spans the entire revenue organization. The most common mistake is treating change management as a one-time communication event rather than an ongoing discipline with stages, metrics, and governance.

#### RACI Matrix

A RACI matrix defines roles and responsibilities for processes:

| Letter | Meaning | Implication |
|---|---|---|
| **R**esponsible | Does the work | One per task; could be more but avoid ambiguity |
| **A**ccountable | Answers for the outcome | Exactly one per task; signs off |
| **C**onsulted | Provides input before decision | Two-way communication |
| **I**nformed | Told after decision | One-way communication |

**RACI principles for RevOps:**
- Every task has exactly one "A" (Accountable). Shared accountability is no accountability.
- The "R" and "A" should not be the same person in most cases (no self-audit).
- The "C" and "I" should be as few as possible. Over-consulting slows processes down.

#### SIPOC Diagram

SIPOC (Suppliers, Inputs, Process, Outputs, Customers) is a high-level process mapping tool used in Six Sigma. It defines the boundaries of a process before detailed mapping begins.

| Element | Definition | RevOps Example (Lead-to-Cash) |
|---|---|---|
| **S**uppliers | Who provides inputs | Marketing, events, partners |
| **I**nputs | What is needed to start | Lead records, campaign data |
| **P**rocess | High-level steps | Lead → MQL → SQL → Opp → Quote → Close |
| **O**utputs | What the process produces | Closed won deals, contract terms |
| **C**ustomers | Who receives the outputs | Sales, finance, customer success |

SIPOC is most useful when:
- Defining the scope of a new process design
- Clarifying handoffs between teams that disagree on boundaries
- Training new team members on how work flows through the organization

---

### 2. Process Maps

#### Operational Excellence Governance Process

```mermaid
flowchart TB
    A[Identify Process<br/>for Improvement] --> B[Map As-Is Process<br/>SIPOC + Swimlanes]
    B --> C[Measure Baseline<br/>Cycle Time, Error Rate, Cost]
    C --> D[Identify Waste<br/>DOWNTIME Analysis]
    D --> E[Root Cause Analysis<br/>5 Whys / Fishbone]
    E --> F[Design To-Be Process]
    F --> G[RACI Definition]
    G --> H[Pilot Implementation<br/>Small Scope, Measured]
    H --> I[Evaluate Results<br/>Compare to Baseline]
    I --> J{Improvement?}
    J -->|Yes| K[Standardize<br/>Document, Train, Roll Out]
    J -->|No| L[Revise Approach]
    L --> D
    K --> M[Monitor Sustainment<br/>3-6 Months]
    M --> A
```

#### Process Mapping Workflow

```mermaid
flowchart LR
    A[Identify Process<br/>Owner & Scope] --> B[Interview<br/>Subject Matter Experts]
    B --> C[Create Level 1<br/>Value Stream Map]
    C --> D[Create Level 2<br/>Swimlane Process Map]
    D --> E[Walk-Through<br/>With Process Participants]
    E --> F{Map Accurate?}
    F -->|No| B
    F -->|Yes| G[Identify Pain Points<br/>& Bottlenecks]
    G --> H[Document Metrics<br/>& Baseline]
    H --> I[Publish & Train]
```

#### Root Cause Analysis Process

```mermaid
flowchart TB
    A[Define the Problem<br/>Specifically, Measurably] --> B[Assemble<br/>Cross-Functional Team]
    B --> C[Brainstorm Causes<br/>Fishbone Categories]
    C --> D[Ask 5 Whys<br/>for Each Cause]
    D --> E[Identify Root Cause]
    E --> F{Actionable<br/>Root Cause?}
    F -->|No| D
    F -->|Yes| G[Design Countermeasure]
    G --> H[Implement & Verify]
    H --> I{Problem<br/>Resolved?}
    I -->|No| D
    I -->|Yes| J[Standardize & Monitor]
```

---

### 3. Data Models

#### Process Performance Fact Table

```mermaid
erDiagram
    FACT_PROCESS_PERFORMANCE {
        string measurement_id PK
        string process_id FK
        string metric_name
        string period_id FK
        decimal measured_value
        decimal target_value
        decimal baseline_value
        string outcome
        string process_owner
    }
    DIM_PROCESS {
        string process_id PK
        string process_name
        string process_level
        string owner_department
        string parent_process_id FK
        boolean active_flag
    }
    DIM_METRIC {
        string metric_id PK
        string metric_name
        string metric_type
        string unit
        string calculation_method
    }
    FACT_PROCESS_PERFORMANCE }o--|| DIM_PROCESS : "measures"
    FACT_PROCESS_PERFORMANCE }o--|| DIM_METRIC : "uses"
```

#### RACI Matrix Table Structure

The `dim_raci_matrix` table captures role-responsibility assignments per process activity:

- **Identifiers:** matrix_id, process_id (FK)
- **Activity:** activity_name, activity_number
- **Assignment:** role_name, responsibility (R / A / C / I), notes

#### Improvement Tracking Table

The `fact_improvement` table tracks process improvement initiatives from identification to outcome:

- **Identifiers:** improvement_id, process_id (FK)
- **Problem definition:** problem_statement, root_cause, proposed_change, impact_estimate
- **Timeline:** implementation_date, pilot_group
- **Results:** baseline_value, post_implementation_value, improvement_pct, sustained_flag
- **Accountability:** owner, status (proposed / pilot / implemented / abandoned)

---

### 4. Metrics

#### Process Performance Metrics

| Metric | Definition | Target |
|---|---|---|
| Process Cycle Time | Total time from start to end of process | Depends on process; monitor trend |
| Touch Time | Actual work time (not waiting) | >50% of cycle time is good |
| Process Efficiency | Touch Time / Cycle Time | >50% |
| First-Pass Yield | % of process completions without rework | >90% |
| Error Rate | % of instances with defects | Monitor trend toward zero |
| Cost per Transaction | Total process cost / Number of transactions | Depends on process; reduce over time |
| Handoff Count | Number of times work changes hands | Fewer is better |

#### Improvement Metrics

| Metric | Definition | Target |
|---|---|---|
| Improvement Velocity | Number of improvements implemented per quarter | 5-10 per process |
| Time to Implement | Days from root cause identification to change | <30 days |
| Sustainment Rate | % of improvements still in place after 6 months | >80% |
| ROI of Improvement | Cost saved or revenue gained / Cost of improvement | >3x |
| Employee Participation | % of team members who proposed an improvement | >50% |

#### Process Health Scorecard

| Dimension | Weight | Metrics |
|---|---|---|
| Effectiveness | 30% | First-pass yield, error rate, customer satisfaction |
| Efficiency | 30% | Cycle time, touch ratio, cost per transaction |
| Compliance | 20% | Audit findings, policy adherence rate |
| Agility | 20% | Time to change, improvement velocity |

---

### 5. Case Studies

#### Case Study A: EnterpriseCo Reduces Quote-to-Cash Cycle Time (Connects to Ch9, Ch20)

**Background.** EnterpriseCo's quote-to-cash cycle averaged 23 days from quote request to cash application. Industry benchmark was 10 days. The CFO identified this as a working capital problem and asked RevOps to fix it.

**The Process Map.** RevOps mapped the as-is Q2C process in a swimlane diagram. The map revealed:

- 7 handoffs across Sales, Legal, Finance, and Customer Success
- 11 days of waiting time (48% of total cycle)
- 3 instances of redundant data entry (same data entered in CPQ, contract management, and billing)
- Legal review was the single longest step (5-7 days), but only 20% of contracts required legal review
- Discount approvals averaged 2.3 rounds per deal (rep submits, manager sends back, rep resubmits, manager approves)

**Root Cause Analysis.** Using the 5 Whys, the team identified:

- **Legal bottleneck.** All contracts went through legal review regardless of risk. Root cause: no risk-based triage criteria.
- **Discount approval delays.** Managers did not have visibility into discount guidelines, so they kept asking for more justification. Root cause: discount guidelines were not documented in the system (Ch20).
- **Data re-entry.** CPQ did not integrate with the contract management system. Root cause: no system integration (Ch14).

**The Improvements.**

1. **Risk-based legal triage.** Contracts under $50K with standard terms bypassed legal review. Estimated 60% reduction in legal touch.
2. **CPQ discount guardrails.** Discount limits built into CPQ with auto-approval within authority. Eliminated the back-and-forth on standard discounts.
3. **CPQ-to-contract integration.** Single data entry; contract auto-generated from approved quote. Saved 2 hours per deal.

**Results.** Quote-to-cash cycle time dropped from 23 days to 11 days. Working capital improved by $4M. The project cost $80K in system integration work and delivered $400K in annualized working capital benefit.

**Key Lesson.** Most process delays come from a small number of handoffs. Map the process, measure the wait times, and attack the longest wait first. Do not try to optimize everything simultaneously.

#### Case Study B: MultiTouch Corp Applies Lean to Lead Management (Connects to Ch7)

**Background.** MultiTouch Corp was generating 5,000 leads per month but converting only 0.8% to revenue. The marketing team blamed lead quality. The sales team blamed follow-up speed.

**The SIPOC Analysis.** RevOps built a SIPOC for the lead management process:

| Element | Current State |
|---|---|
| Suppliers | Website forms, events, content downloads, partner referrals |
| Inputs | Raw leads with name, email, company, source |
| Process | Lead capture → enrichment → scoring → routing → SDR sequence |
| Outputs | MQLs routed to sales |
| Customers | SDRs |

**Waste Identification.** Using DOWNTIME analysis:

- **Defects.** 30% of leads had invalid email addresses or phone numbers.
- **Waiting.** Average lead-to-contact time was 48 hours (industry best: <5 minutes).
- **Overprocessing.** Every lead was enriched with 12 data fields, but SDRs used only 4 (company size, industry, title, location).
- **Inventory.** 15,000 leads in the queue at any time.

**Improvements.**

1. **Enrichment optimization.** Reduced enrichment to 5 essential fields. Automated enrichment using an API (Ch14).
2. **Real-time routing.** Implemented automated lead routing with SLA alerts. SDR contacted within 5 minutes of high-scoring lead arrival.
3. **Lead validation gate.** Implemented email validation at point of capture. Invalid leads were flagged for manual review rather than entering the funnel.
4. **Queue management.** Set an automatic archive rule: leads untouched for 90 days moved to nurture.

**Results.** Lead-to-contact time dropped from 48 hours to 8 minutes. MQL conversion rate increased from 9% to 14%. Revenue per lead increased 35%.

**Key Lesson.** Lean principles apply directly to revenue processes. The waste in lead management was not in the lead scoring model — it was in the basic operational flow. Fix the flow first, optimize the model second.

---

### 6. Executive View

**For COOs and CROs: Operational excellence is not overhead. It is the difference between predictable revenue and surprise revenue.**

Every process in your revenue engine has a natural error rate, cycle time, and cost. If you do not measure these, you do not know whether your processes are healthy or sick. The companies that consistently hit their revenue targets are not the ones with the best products or the most aggressive sales teams — they are the ones with the most reliable revenue processes.

The metrics that matter for operational excellence are simple: first-pass yield (do things right the first time?), cycle time (how long does it take?), and cost per transaction (what does it cost to produce a dollar of revenue?). If all three are trending in the right direction, your operation is healthy. If any one is trending wrong, you have a problem that will eventually surface as a revenue miss.

Do not confuse activity with improvement. A team that processes 50% more quotes per month is not necessarily improving — they may be working around a broken process. Measure outcomes, not output.

The ROI of operational excellence is easy to calculate but hard to capture in a budget cycle. A process improvement that reduces cycle time by 5 days and improves forecast accuracy by 10% has a measurable financial impact, but it will not appear as a line item in the P&L. This does not make it less valuable. Make the case anyway.

If you have not mapped your core revenue processes in the last 12 months, they have drifted. People develop workarounds. Systems change. The documented process and the actual process diverge. Re-mapping is not optional — it is maintenance.

---

### 7. RevOps View

Operational excellence is the core competency of RevOps. If you cannot do this, nothing else you do matters.

**Map before you automate.** The most common RevOps mistake is automating a broken process. Automation makes the broken process faster — it does not make it better. Always map and improve the as-is process before introducing automation. This one discipline will save you more time than any tool you will ever buy.

**The people who do the work know the work.** Your process maps will be wrong if you build them from a conference room. Walk the process. Sit with the SDR who routes leads. Watch the AE enter a quote. Join the CSM's renewal call. The workarounds, the frustrations, and the inefficiencies are visible only at the point of work.

**Measurement is not optional.** If you do not measure the baseline, you cannot prove the improvement. Every RevOps initiative should start with a measurement plan: what is the current state? What is the target? How will we know when we get there? Without these answers, you are guessing.

**Your most important metric is first-pass yield.** In a manufacturing plant, defects are caught by quality control. In revenue operations, defects — incorrect quotes, misrouted leads, inaccurate forecasts — flow through to the customer or the P&L. A high first-pass yield means your processes are working. A low yield means you are spending your time fixing errors rather than generating revenue.

**Continuous improvement is a habit, not a project.** The organizations that excel at operational excellence do not run "improvement initiatives." They run weekly process reviews. They have a backlog of improvement ideas. They celebrate small wins. The compounding effect of one improvement per week — 50 improvements per year — is far greater than one annual transformation project.

**Documentation is an investment, not a cost.** Every time you document a process — a RACI, a process map, a data dictionary — you create an asset that can be trained from, audited against, and improved upon. The first time you document, it feels slow. The tenth time you need that documentation to onboard a new team member, resolve a dispute, or respond to an audit, it pays for itself a hundred times over.

**You have permission to challenge the way things have always been done.** Operational excellence requires a willingness to question every assumption. Why do we require legal review on every contract? Why do we refresh data weekly instead of daily? Why do we export reports to Excel? The answer is often "because that is how we have always done it." That answer is an invitation to improve.

The ultimate measure of operational excellence is boring: the absence of surprises. Revenue arrives when expected. Processes run without drama. Errors are caught before they reach the customer. It is not glamorous work, but it is the work that makes everything else possible.

---

### 8. Assessment

#### 8.1 Knowledge Check

1. A process map shows a step that takes 3 minutes of actual work but the cycle time from start to 
   finish is 2 weeks because the step requires a manager's signature and the manager only reviews 
   requests on Friday. Which lean concept does this illustrate?
   - a) Defect — the step creates errors
   - b) Waiting — the process is delayed by a bottleneck (approval cadence)
   - c) Overprocessing — too much checking
   - d) Motion — the manager is walking too much

2. A team applies the 5 Whys to a problem of "30% of invoices are sent with incorrect amounts." 
   After five iterations, they identify the root cause as "the price book is not updated when a new 
   pricing tier is launched." What category does this root cause fall into?
   - a) People — the pricing team is not competent
   - b) Process — no process exists to trigger price book updates when tiers change
   - c) Technology — the CRM is broken
   - d) Measurement — no one tracks invoice errors

3. In a RACI matrix for the lead-to-cash process, the RevOps Analyst is marked as R for "Build 
   pipeline report" and A for "Approve data quality rules." The RevOps Manager is A for the pipeline 
   report and R for "Review forecast accuracy." What is one key issue with this matrix?
   - a) Too many people involved
   - b) The RevOps Analyst is Responsible for building the report but someone else (the Manager) is 
        Accountable — this is correct design since R and A should differ
   - c) The RevOps Manager should be Responsible for everything
   - d) RACI matrices are not useful for RevOps

4. A company identifies that its quote-to-cash process has 14 handoffs between systems and 
   departments. The industry benchmark is 8. The average touch time is 45 minutes but the cycle time 
   is 10 days. What is the process efficiency?
   - a) 0.3%
   - b) 0.5%
   - c) 0.7%
   - d) 3.1%

5. A process improvement changes the lead routing step from manual assignment to automated rules. 
   After implementation, the lead-to-contact time drops from 4 hours to 12 minutes. 
   The improvement is sustained for 6 weeks. What is the next phase in the PDCA cycle?
   - a) Plan — the cycle restarts for the next improvement
   - b) Do — implement the next change immediately
   - c) Check — verify the improvement is sustained and standardize the new process
   - d) Act — roll back to the previous process

#### 8.2 Hands-On Exercises

#### Exercise 1: Map and Improve a Revenue Process

Choose a revenue process from an earlier chapter (lead management Ch7, opportunity management Ch8, 
  quote-to-cash Ch9, or forecasting Ch18).

**Tasks:**
1. Create a Level 2 swimlane process map with at least 10 steps and 3 swimlanes
2. Identify 3 instances of waste using the DOWNTIME framework
3. Calculate the current process efficiency (touch time / cycle time)
4. Apply the 5 Whys to one identified waste
5. Design a to-be process map that eliminates or reduces the waste
6. Estimate the improvement in cycle time and error rate

#### Exercise 2: Build a RACI Matrix

For the quote approval process involving Sales Rep, Sales Manager, Legal, Finance, and the Customer:

**Process steps:**
1. Rep creates quote in CPQ
2. Rep sends quote to customer
3. Customer requests discount
4. Rep negotiates discount within limits
5. Rep requests manager approval (if beyond limits)
6. Manager reviews and approves or rejects
7. Legal reviews non-standard terms
8. Finance reviews payment terms
9. Rep sends revised quote to customer
10. Customer accepts quote

**Tasks:**
1. Assign R, A, C, I for each step and role
2. Identify any steps where the R and A are the same person
3. Identify potential bottlenecks where too many people are "C"
4. Propose a simplified RACI

#### Exercise 3: Root Cause Analysis

Your company's quarterly forecast missed by 30%. The CRO is frustrated and wants to know why.

**Tasks:**
1. Use the 5 Whys technique to identify at least three potential root cause paths
2. Build a fishbone diagram with at least 5 categories and 3 causes per category
3. For each potential root cause, determine whether it is actionable
4. Propose countermeasures for the most actionable root cause
5. Design a measurement plan to verify the countermeasure works

---

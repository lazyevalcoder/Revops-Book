# Chapter 26: Building a RevOps Team

---

**Key Outcomes:**
- Achieve role-appropriate capability coverage across the data/process/technology/strategy spectrum through a defined architecture of core roles with clear competency profiles
- Retain RevOps talent via transparent career frameworks, promotion paths, and certification guidance that make progression tangible
- Build org-design resilience where the team structure (generalist vs. specialist, centralized vs. embedded) matches the company's growth stage and GTM complexity
- Establish cross-functional governance authority through properly leveled leadership with executive stakeholder relationships and decision rights

## 26.1 Concepts

### 26.1.1 The RevOps Role Architecture

Revenue Operations is not a single role — it is a function composed of multiple roles that evolve as the organization grows. Understanding the role architecture is essential for hiring, developing, and retaining RevOps talent.

Six core roles form the RevOps career framework:

| Role | Level | Primary Focus | Typical Reports To |
|---|---|---|---|
| **RevOps Analyst** | Individual contributor | Data, reporting, analysis | RevOps Manager |
| **Systems Administrator** | Individual contributor | CRM and tool configuration | RevOps Manager or Director |
| **Revenue Analyst** | Senior IC / Lead | Advanced analytics, forecasting | RevOps Director or VP |
| **RevOps Manager** | People manager | Team leadership, process design | Director or VP of RevOps |
| **Director of RevOps** | Senior manager | Strategy, cross-functional governance | VP of RevOps or CRO |
| **VP of RevOps** | Executive | Revenue strategy, executive leadership | CEO, CRO, or CFO |

### 26.1.2 Role Deep Dive

**RevOps Analyst**

The RevOps Analyst is the foundational role. They are the hands-on operators who keep the revenue engine running day-to-day.

| Attribute | Description |
|---|---|
| **Core activities** | Report building, data cleanup, process documentation, audit support |
| **Key skills** | SQL, Excel/Google Sheets, CRM reporting, data analysis, communication |
| **Typical background** | 1-3 years in operations, finance, or consulting |
| **Certifications helpful** | Salesforce Admin, HubSpot Operations Hub, Google Data Analytics |
| **Career path** | → Senior Analyst → Revenue Analyst → RevOps Manager |
| **Common challenges** | Lack of decision authority, being seen as "the report builder" |

**Systems Administrator**

The Systems Administrator is the technical backbone of the RevOps function. They configure, maintain, and optimize the revenue technology stack.

| Attribute | Description |
|---|---|
| **Core activities** | CRM configuration (objects, fields, workflows), integration maintenance, tool provisioning, user access management |
| **Key skills** | CRM administration (Salesforce/HubSpot/Dynamics), API basics, data migration, system documentation |
| **Typical background** | 2-5 years in IT, systems administration, or consulting |
| **Certifications helpful** | Salesforce Admin/Advanced Admin, HubSpot Certified, Workato Core |
| **Career path** | → Senior Admin → Systems Architect → Director of Systems |
| **Common challenges** | Being pulled into too many "quick fixes," tool sprawl without governance |

**Revenue Analyst**

The Revenue Analyst is the analytics specialist. They move beyond reporting to modeling, forecasting, and data science.

| Attribute | Description |
|---|---|
| **Core activities** | Forecasting model development, funnel analysis, cohort analysis, predictive model support, board-level reporting |
| **Key skills** | Advanced SQL, Python/R, statistics, data visualization (Tableau/Power BI/ThoughtSpot), business acumen |
| **Typical background** | 3-6 years in data analytics, finance, or business intelligence |
| **Certifications helpful** | CFA (useful but not common), MBA, Tableau Desktop Specialist |
| **Career path** | → Senior Revenue Analyst → Head of Revenue Analytics → VP Revenue Analytics |
| **Common challenges** | Being seen as "too academic" by sales leaders, model adoption resistance |

**RevOps Manager**

The RevOps Manager is the first people-management role. They lead a team of analysts and admins while owning specific process domains.

| Attribute | Description |
|---|---|
| **Core activities** | Team management, process design, cross-functional project leadership, stakeholder management |
| **Key skills** | People management, process design, project management, executive communication, conflict resolution |
| **Typical background** | 5-8 years in operations with 2+ years of team leadership |
| **Certifications helpful** | PMP, Lean Six Sigma (Green or Black Belt), Prosci Change Management |
| **Career path** | → Senior Manager → Director of RevOps → VP of RevOps |
| **Common challenges** | Straddling execution and strategy, inheriting existing process debt |

**Director of RevOps**

The Director of RevOps is a senior leader who shapes the revenue operations strategy and aligns it with business objectives.

| Attribute | Description |
|---|---|
| **Core activities** | Revenue strategy, executive stakeholder management, team structure design, process governance, budget planning |
| **Key skills** | Strategic thinking, executive communication, organizational design, business acumen, change leadership |
| **Typical background** | 8-12 years in operations with 5+ years of leadership, often MBA |
| **Certifications helpful** | MBA, certifications are secondary at this level |
| **Career path** | → VP of RevOps → CRO (rare but possible) |
| **Common challenges** | Balancing "do it" vs. "build the system to do it," managing up and down simultaneously |

**VP of RevOps**

The VP of RevOps is an executive who owns the revenue operations function as a strategic partner to the CRO, CFO, and CEO.

| Attribute | Description |
|---|---|
| **Core activities** | Revenue strategy design, executive sponsorship of major initiatives, RevOps team strategy, board-level reporting |
| **Key skills** | Executive presence, strategic vision, financial acumen, organizational influence, industry thought leadership |
| **Typical background** | 12+ years in operations with 8+ years of leadership; often prior GTM leadership experience |
| **Certifications helpful** | Certifications are not relevant at this level; track record and references are everything |
| **Career path** | → Chief Revenue Officer (10-15% of VPs make this transition) |
| **Common challenges** | Proving RevOps is strategic, not just operational; finding time for strategic thinking amid operational fires |

### 26.1.3 Hiring Archetypes

There are two fundamental hiring approaches for RevOps roles:

**The Generalist**

| Pros | Cons | Best For |
|---|---|---|
| Flexible, can handle anything | May lack depth in any domain | Growth-stage companies (1-3 person teams) |
| Cheap (single hire covers multiple needs) | Burning out from wearing too many hats | Companies with high process variability |
| Sees the big picture | May miss specialized technical requirements | First RevOps hire |

**The Specialist**

| Pros | Cons | Best For |
|---|---|---|
| Deep expertise in a domain | Can be siloed, hard to redeploy | Scale-stage companies (5+ person teams) |
| Higher quality output in their domain | More expensive | Companies with specific pain points |
| Sets the organizational standard | May resist cross-functional work | Mature RevOps organizations |

**The Hybrid Model:** Hire a generalist for the first 1-3 RevOps roles, then layer specialists as the team grows. The generalist becomes the manager; specialists become the ICs.

### 26.1.4 Career Progression Framework

```mermaid
flowchart TD
    subgraph IC["Individual Contributor Track"]
        A1[RevOps Analyst] --> A2[Senior Analyst]
        A2 --> A3[Principal Analyst]
        A3 --> A4[Distinguished IC / Architect]
        
        B1[Systems Admin] --> B2[Senior Admin]
        B2 --> B3[Systems Architect]
    end
    
    subgraph Management["Management Track"]
        M1[RevOps Manager] --> M2[Senior Manager]
        M2 --> M3[Director of RevOps]
        M3 --> M4[VP of RevOps]
    end
    
    A2 --> M1
    B2 --> M1
    A3 --> M2
    B3 --> M2
    A4 --> M3
```

The career framework recognizes two tracks:

- **IC Track:** For individual contributors who want to deepen their expertise without moving into management. Seniority is recognized through IC titles (Senior, Principal, Distinguished).
- **Management Track:** For those who want to lead teams. The transition typically happens at the Senior Analyst → Manager step.

### 26.1.5 Skills Matrix

| Skill Domain | Analyst | Systems Admin | Revenue Analyst | RevOps Manager | Director | VP |
|---|---|---|---|---|---|---|
| CRM Administration | 3 | 5 | 1 | 3 | 2 | 1 |
| SQL / Data Querying | 4 | 2 | 5 | 3 | 2 | 1 |
| Statistics / Modeling | 2 | 1 | 5 | 2 | 3 | 2 |
| Process Mapping | 3 | 2 | 2 | 5 | 4 | 3 |
| Project Management | 2 | 3 | 2 | 5 | 4 | 3 |
| Stakeholder Management | 2 | 2 | 2 | 4 | 5 | 5 |
| Executive Communication | 1 | 1 | 3 | 3 | 5 | 5 |
| Financial Modeling | 2 | 1 | 4 | 3 | 4 | 5 |
| System Design | 1 | 4 | 1 | 2 | 4 | 3 |
| Change Management | 1 | 1 | 1 | 4 | 5 | 5 |
| Team Leadership | 1 | 1 | 1 | 5 | 5 | 5 |
| Revenue Strategy | 1 | 1 | 3 | 3 | 5 | 5 |

*(1 = not required, 3 = required, 5 = must be expert)*

### 26.1.6 Team Design Principles

Four principles guide RevOps team design:

**1. Span of control.** No RevOps manager should have more than 5-7 direct reports. Beyond that, processes falter, development suffers, and burnout increases.

**2. Balance generalist and specialist coverage.** A team of all specialists becomes brittle (what happens when the specialist is out sick?). A team of all generalists lacks depth. For teams of 5+, maintain a 60/40 specialist/generalist ratio.

**3. Align responsibilities to revenue process, not tools.** Don't organize a team by "the Salesforce person" and "the Marketo person." Organize by process: "the lead-to-opportunity process owner" and "the opportunity-to-cash process owner." The tools serve the process, not vice versa.

**4. Plan for 6-12 month horizon hiring.** The person you hire today should still be effective 6-12 months from now as the company grows. If you hire a generalist today, plan to add a specialist before the generalist burns out.

### 26.1.7 Reporting Structure

Where RevOps reports has significant implications for its effectiveness:

| Reports To | Advantage | Disadvantage | Typical Stage |
|---|---|---|---|
| **CFO** | Strong financial rigor, close to planning and budgeting | May be disconnected from go-to-market reality; seen as "finance ops" | Common at growth stage |
| **CRO / VP Sales** | Close to revenue team; strong sales alignment | May neglect marketing and CS ops; seen as "sales ops" | Common at early stage |
| **CEO** | Strategic visibility, cross-functional authority | CEO bandwidth is limited; may lack operational oversight | Rare (startup stage only) |
| **COO** | Operational focus, cross-functional | Many startups don't have a COO | Common at scale stage |
| **Independent (VP RevOps)** | Highest strategic authority | Requires mature RevOps function; expensive | Enterprise stage |

The trend over time: RevOps moves from CRO → CFO → CEO or independent as the function matures.

---

## 26.2 Process Maps

### 26.2.1 RevOps Hiring Process

```mermaid
flowchart TD
    Need[Identify RevOps Need] --> Scope[Define Role & Level]
    Scope --> JD[Write Job Description]
    JD --> Post[Post & Source Candidates]
    Post --> Screen[Screen: Operations Case Study]
    
    Screen --> Phone[Phone Screen: Operations Philosophy]
    Phone --> Tech[Technical Round]
    
    subgraph Technical
        T1[Analyst: SQL test / Excel test]
        T2[Admin: CRM config exercise]
        T3[Revenue Analyst: Forecasting model case]
        T4[Manager: Process design case]
        T5[Director/VP: Strategy case]
    end
    
    Tech --> Stakeholder[Stakeholder Round]
    
    subgraph Stakeholders
        S1[GTM Leader (peer)]
        S2[Cross-functional partner]
        S3[Direct report (if managing)]
        S4[Executive sponsor]
    end
    
    Stakeholder --> Debrief[Debrief & Decision]
    Debrief --> Ref{Reference Check}
    Ref --> Offer[Make Offer]
    Offer --> Accept[Onboarding]
    
    Accept --> O1[Week 1: Systems setup, stakeholder intro]
    O1 --> O2[Week 2-4: Process deep-dive, shadowing]
    O2 --> O3[Month 2: First project, low risk]
    O3 --> O4[Month 3: Independent ownership]
    O4 --> Review[90-day review]
```

### 26.2.2 RevOps Team Build-Out Roadmap

```mermaid
flowchart LR
    subgraph Stage1["Startup ($0-10M)"]
        S1["RevOps: 0-1 (part-time)
        - Operations duties by founder/sales lead"]
    end
    
    subgraph Stage2["Growth ($10-50M)"]
        G1["Phase 1: First RevOps Hire (Manager type)
        Generalist"]
        G2["Phase 2: Add Systems Admin + Analyst
        2-3 people"]
    end
    
    subgraph Stage3["Scale ($50-200M)"]
        L1["Phase 1: Add Revenue Analyst
        Specialize analytics"]
        L2["Phase 2: Add Marketing Ops + CS Ops
        8-12 people"]
        L3["Phase 3: Add Director, Systems Architect
        12-15 people"]
    end
    
    subgraph Stage4["Enterprise ($200M+)"]
        E1["Phase 1: Add Deal Desk, Revenue Intelligence
        15-25 people"]
        E2["Phase 2: Regional Ops teams
        25-40 people"]
        E3["Phase 3: Centers of Excellence
        40-50+ people"]
    end
    
    Stage1 --> Stage2
    Stage2 --> Stage3
    Stage3 --> Stage4
```

### 26.2.3 RevOps Career Ladder

```mermaid
flowchart TD
    subgraph Level["Level & Compensation Bands"]
        L1["L1: Analyst / Associate
        $60-85K"]
        L2["L2: Senior Analyst / Admin
        $80-110K"]
        L3["L3: Lead / Manager
        $100-150K"]
        L4["L4: Senior Manager / Director
        $140-200K"]
        L5["L5: VP / Senior Director
        $180-280K"]
        L6["L6: CRO / Chief RevOps Officer
        $250-400K+"]
    end
    
    subgraph Impact["Impact Expectations"]
        I1["Execute defined tasks
        Follow established process"]
        I2["Independently solve problems
        Improve existing process"]
        I3["Lead projects or teams
        Design new processes"]
        I4["Define strategy for domain
        Manage managers"]
        I5["Set organizational direction
        Lead RevOps function"]
        I6["Shape revenue strategy
        Drive company growth"]
    end
    
    subgraph Time["Typical Tenure per Level"]
        T1["1-2 years"]
        T2["2-3 years"]
        T3["2-4 years"]
        T4["3-5 years"]
        T5["3-5 years"]
        T6["N/A"]
    end
    
    L1 --> I1
    L2 --> I2
    L3 --> I3
    L4 --> I4
    L5 --> I5
    L6 --> I6
    
    T1 -.-> L1
    T2 -.-> L2
    T3 -.-> L3
    T4 -.-> L4
    T5 -.-> L5
```

---

## 26.3 Data Models

### 26.3.1 Role Responsibility Matrix (RACI Template)

```mermaid
erDiagram
    ROLE ||--o{ RESPONSIBILITY : has
    RESPONSIBILITY ||--|| PROCESS_ACTIVITY : belongs_to
    PROCESS_ACTIVITY ||--|| PROCESS : part_of

    ROLE {
        string role_name PK
        string level
        string reporting_line
        string team
    }

    PROCESS {
        string process_id PK
        string process_name
        string domain "lead_mgmt|opp_mgmt|qtc|cs|planning"
    }

    PROCESS_ACTIVITY {
        string activity_id PK
        string process_id FK
        string activity_name
        string frequency "daily|weekly|monthly|quarterly|annually"
    }

    RESPONSIBILITY {
        string role_name FK
        string activity_id FK
        string raci_type "responsible|accountable|consulted|informed"
    }
```

### 26.3.2 Skills Assessment Framework

The `skills_assessment` table tracks team skill gaps:

- **Identifiers:** assessment_id, team_member, role, skill_domain
- **Levels:** current_level (1-5), target_level (1-5), gap (= target_level - current_level, computed)
- **Plan:** development_plan, assessment_date, next_review_date

A typical gap analysis groups by `skill_domain` and averages `current_level`, `target_level`, and the computed `gap`, sorted by largest gap first.

### 26.3.3 RevOps Team Budget Model

The `revops_budget_model` table captures the RevOps budget structure:

- **Identifiers:** budget_id, fiscal_year
- **Revenue context:** total_revenue, revops_headcount, avg_comp_per_fte
- **Costs:** total_comp_cost, tool_count, avg_tool_cost, total_tool_cost, training_budget, consulting_budget
- **Summary:** total_budget, pct_of_revenue, headcount_revenue_ratio, notes

Budget allocation percentages are derived by dividing each cost category by `total_budget`: comp_pct, tool_pct, training_pct, consulting_pct.

### 26.3.4 Onboarding Checklist Schema

The `revops_onboarding` table structures the new hire onboarding checklist:

- **Identifiers:** onboarding_id, new_hire_name, role, start_date
- **Week 1:** wk1_systems_access, wk1_stakeholder_intros, wk1_read_process_docs
- **Weeks 2-4:** wk2_shadow_support_tickets (count), wk2_attend_team_meetings (count), wk3_complete_process_walkthrough (process_id), wk4_first_small_project
- **Month 2:** m2_independent_project_id, m2_project_completed
- **Month 3:** m3_90_day_review_date, m3_90_day_rating (exceeds / meets / below), m3_90_day_outcome (extended / passed / not_passed)
- **Audit:** created_at, updated_at

---

## 26.4 Metrics

### 26.4.1 Team Effectiveness Metrics

| Metric | Formula | Target |
|---|---|---|
| **RevOps FTEs per $10M ARR** | `revops_ftes / (arr / 10000000)` | 0.5-1.5 (varies by stage) |
| **GTM:RevOps ratio** | `gtm_headcount / revops_ftes` | 20:1 to 40:1 (stage-dependent) |
| **Span of control** | `avg direct reports per RevOps manager` | 4-7 |
| **Project completion rate** | `projects completed on time / total projects` | > 80% |
| **Stakeholder satisfaction** | Annual survey: "How satisfied are you with RevOps support?" | > 4.0 / 5.0 |
| **Internal promotion rate** | `internal promotions / total hires` (12-month rolling) | > 40% |
| **Time to impact** | months from hire to independent project delivery | < 3 months |
| **Process documentation coverage** | `(documented processes / total processes) * 100` | > 80% |

### 26.4.2 Hiring and Retention Metrics

| Metric | Formula | Target |
|---|---|---|
| **Time to fill** | avg days from posting to acceptance | < 60 days |
| **Offer acceptance rate** | `offers accepted / offers extended` | > 85% |
| **90-day pass rate** | `passed 90-day review / total hires` | > 85% |
| **Voluntary turnover (annual)** | `voluntary departures / avg headcount` | < 15% |
| **Retention by level** | avg tenure by role level | Analyst: 2+ years, Manager: 3+ years |
| **Cost per hire** | total recruiting cost / number of hires | < $15K (non-exec) |
| **Diversity representation** | % underrepresented groups at each level | Match available talent pool |

### 26.4.3 RevOps ROI Calculation

```
RevOps ROI = (Revenue impact attributable to RevOps - RevOps cost) / RevOps cost
```

Attribution is challenging, but common approaches include:

| Impact Source | Attribution Method | Typical Attribution |
|---|---|---|
| **Process improvements** | Before/after conversion rate changes | 20-40% of conversion improvement credited to process change |
| **Forecast accuracy improvement** | Reduced forecast error × pipeline value | 10-20% of accuracy gain credited to RevOps |
| **Time savings** | Hours saved × fully loaded hourly cost | Direct attribution |
| **System cost reduction** | Tool consolidation savings | Direct attribution |
| **Revenue acceleration** | Reduced sales cycle days × pipeline per day | 30-50% credited to process optimization |

---

## 26.5 Case Studies

### Case Study 26-A: MultiTouch Corp Builds a RevOps Team from Scratch

**Background:** MultiTouch Corp ($28M ARR, B2B marketing software) had a loose collection of operations activities: a Systems Admin who reported to IT, a Salesforce Admin who reported to Sales, a Marketing Ops person who reported to the CMO, and a Finance Analyst who handled revenue reporting. None of these people talked to each other. The CRO was frustrated by inconsistent data, competing priorities, and a lack of ownership for end-to-end processes.

**Problem:** The fragmented operations model created misalignment. Marketing claimed 2,000 MQLs/month; Sales claimed they received 800 leads. Both were correct — they were using different definitions. There was no single owner for the lead-to-cash process. Customer handoffs between teams were invisible and unmanaged.

**Approach:**
1. **Hired a Director of RevOps** — brought in from outside with experience scaling RevOps at a $100M SaaS company
2. **Consolidated fragmented roles** — the Systems Admin, Salesforce Admin, Marketing Ops person, and Finance Analyst were all moved to report to the new Director. This was politically difficult (the CMO lost a direct report) but necessary
3. **Created 3 teams within RevOps** — Revenue Operations (lead-to-cash process), Systems & Data (CRM, integrations, data quality), Analytics & Reporting (dashboard, forecast, analysis)
4. **Backfilled and expanded** — over 12 months, replaced two people who left (one couldn't adapt to the new structure), added a Revenue Analyst and a CS Ops specialist
5. **Established governance** — weekly RevOps team standup, bi-weekly cross-functional process review, monthly exec reporting

**Results (18 months after restructuring):**

| Metric | Before | After |
|---|---|---|
| RevOps team size | 4 (fragmented) | 6 (unified) |
| Data definition consistency | 0 shared definitions | Single source of truth |
| Lead-to-cash process owner | None | Dedicated owner |
| Cross-functional process reviews | Never | Bi-weekly |
| Revenue per RevOps FTE | $7M | $4.7M (investing ahead) |
| Stakeholder satisfaction | 2.8/5.0 | 4.1/5.0 |
| Forecast accuracy | 62% | 81% |

**Key insight:** The hardest part was not hiring — it was the political negotiation to consolidate existing roles. The CMO resisted losing the Marketing Ops person, and the CFO resisted losing the Finance Analyst. The CRO had to make an executive decision that the benefit of a unified RevOps function outweighed the disruption to individual departments. The lesson: building a RevOps team is as much a political undertaking as an operational one.

### Case Study 26-B: EnterpriseCo's RevOps Career Ladder

**Background:** EnterpriseCo ($180M ARR, enterprise software) had a RevOps team of 14 that had grown organically. There was no formal career ladder, no leveling criteria, and no compensation bands. Team members didn't know how to advance, and managers didn't have a framework for development conversations.

**Problem:** The team had 30% voluntary turnover in the past year. Exit interviews cited "no career path" and "unclear expectations" as the top reasons. The remaining team was demoralized, and high performers were actively looking.

**Solution:** Built a RevOps career ladder:

1. **Defined 5 levels** (L1-L5) mapped to industry benchmarks
2. **Created leveling criteria** for each of 4 dimensions: technical skill, process ownership, stakeholder management, and business impact
3. **Established compensation bands** based on market data (Radford, Pave, Option Impact surveys)
4. **Implemented 6-month promotion cycles** with formal calibration
5. **Created an IC track** for those who didn't want management

**Level Examples:**

| Level | Title | Experience | Comp Range | Key Criteria |
|---|---|---|---|---|
| L1 | RevOps Analyst | 0-2 yrs | $65-85K | Executes defined tasks, needs supervision |
| L2 | Senior Analyst | 2-4 yrs | $85-110K | Independent problem-solving, owns a process area |
| L3 | Lead / Manager | 4-7 yrs | $110-145K | Leads projects or team, designs processes |
| L4 | Associate Director | 7-10 yrs | $145-185K | Manages managers, defines domain strategy |
| L5 | Director | 10+ yrs | $185-240K | Organizational strategy, executive stakeholder management |

**Results (12 months after implementation):**

| Metric | Before | After |
|---|---|---|
| Voluntary turnover | 30% | 12% |
| Internal promotions | 0 | 3 (L1→L2, L2→L3, L3→L4) |
| Team satisfaction (comp/career) | 2.1/5.0 | 3.8/5.0 |
| Time to fill open roles | 72 days | 48 days (people wanted to join) |
| External applicants per role | 15 | 42 |

**Key insight:** The career ladder changed the conversation from "Am I doing a good job?" to "What do I need to do to get to the next level?" The clarity reduced anxiety, increased motivation, and gave managers a structured tool for development conversations. The cost (increased comp for promotions) was more than offset by reduced turnover cost.

---

## 26.6 Executive View

**How a CEO/CRO thinks about Building a RevOps Team:**

"The first RevOps hire is not an expense. It is an investment in whether the next 50 sales hires will be productive."

Executives often under-invest in RevOps early because the team doesn't generate revenue directly. This is a mistake. RevOps's job is to make every revenue-generating employee more productive. A 10% productivity lift across an 80-person GTM team is worth 8 incremental FTE-years without hiring cost.

**When to invest in RevOps headcount:**

| Trigger | What It Signals |
|---|---|
| CRM data is inconsistent | Your systems need administration |
| Forecast misses are regular | You need analytics capability |
| New hires take > 4 months to ramp | Process documentation and enablement are missing |
| Cross-functional finger-pointing is routine | You need process governance |
| Executives disagree on basic metrics | You need data standards and ownership |
| Tool count is growing without coordination | You need systems architecture |

**The executive's role in RevOps team building:**

1. **Fund the headcount** — RevOps is not a profit center, but it's a force multiplier. Budget 0.3-0.8% of revenue for the team.
2. **Defend the consolidation** — The CMO, VP Sales, and CFO will resist losing their ops people to a centralized RevOps function. The CEO/CRO must make the case for unified operations.
3. **Set expectations** — RevOps does not "own" the revenue number. Sales does. RevOps enables Sales to hit the number. If the CEO expects RevOps to fix a broken sales motion, they will be disappointed.
4. **Be the sponsor** — The RevOps leader needs executive sponsorship to drive cross-functional change. The CEO/CRO should be the visible sponsor of major RevOps initiatives.

**Watch for:** The "Switzerland Trap." If RevOps is positioned as neutral arbiters between Sales, Marketing, and CS, it can lose its ability to drive change. RevOps is not neutral — it is aligned with the customer and the revenue process. That sometimes means telling Marketing their leads are low-quality or telling Sales they need to follow the process.

---

## 26.7 RevOps View

**How an operator builds a RevOps career:**

Building a RevOps team is also about building your own career. The field is young enough that the career paths are still being defined. Here is the practical advice:

**For someone entering RevOps:**

1. **Start in a generalist role at a growth-stage company.** You'll get exposure to everything: systems, process, analytics, strategy. The breadth of experience is invaluable.
2. **Learn the fundamentals:** SQL, CRM administration, process mapping, and basic statistics. These four skills unlock 80% of RevOps capabilities.
3. **Build domain depth in 2 areas** after 2-3 years. Common pairs: analytics + systems, process design + analytics, systems + tool architecture.
4. **Develop executive communication early.** RevOps analysts often communicate through data. Directors communicate through narrative. Practice writing exec summaries, not just data dumps.

**For someone building a RevOps team:**

1. **Hire for attitude, train for skill.** RevOps tools and processes change every 2-3 years. The specific CRM you know today may not be the one you use tomorrow. But analytical thinking, intellectual curiosity, and stakeholder empathy are permanent.
2. **Create a 90-day plan for every new hire.** The first 90 days should be: listen (week 1-2), shadow (week 3-4), contribute (week 5-8), own (week 9-12). Do not let new hires start changing things in week 1 — they don't understand the context.
3. **Invest in team development.** The half-life of RevOps skills is 3-4 years. Budget 5-10% of total comp for certifications, conferences, and training.
4. **Celebrate process wins, not just revenue wins.** RevOps' impact is indirect. If you only celebrate revenue growth, the team will feel invisible. Celebrate: "we reduced handoff time by 40%," "we improved data quality to 95%," "the team achieved 90% forecast accuracy."
5. **Build your network.** RevOps is a small field. The relationships you build at one company will be your pipeline for future hires and your support system for tough problems. Join RevOps communities (RevOps COE, Pavilion, RevGenius, local meetups).

**The future of RevOps careers:** As the field matures, expect to see:
- More VP of RevOps roles reporting to the CEO (currently ~15% report to CEO)
- RevOps as a feeder role to CRO (10-15% transition rate)
- Greater specialization in Revenue Intelligence and Data Science
- RevOps consulting firms growing as the function becomes more critical
- Certification programs and university courses in Revenue Operations

The best time to build a career in RevOps was 5 years ago. The second-best time is today.

---

## 26.8 Assessment

### 26.8.1 Knowledge Check

1. A company has 2 RevOps Analysts, 1 Systems Admin, and 1 RevOps Manager for 50 GTM staff. 
   The team handles 15 tools and manages 30 data integrations. What is the GTM:RevOps ratio?
   - a) 10:1
   - b) 12.5:1
   - c) 25:1
   - d) 50:1

2. A RevOps Director needs to hire for a role that requires SQL, CRM administration, and basic data 
   visualization. The candidate pool with all three skills is small. 
   Which hiring archetype best addresses this constraint?
   - a) Hire a specialist in SQL and train on CRM administration
   - b) Hire a generalist who can cover all three at 70% proficiency and layer in specialists as the 
        team grows
   - c) Hire a contractor for each skill
   - d) Outsource all three functions

3. A skills assessment shows the RevOps team's average current_level across 12 domains is 2.8 out of 
   5, with the largest gaps in revenue intelligence (gap = 2.1) and experimentation (gap = 1.8). 
   The company plans to expand into two new markets next year. 
   What is the appropriate development strategy?
   - a) Train the entire team on revenue intelligence immediately
   - b) Prioritize closing the biggest gaps that directly support the expansion plan; hire for RI 
        and upskill the team on experimentation
   - c) Ignore the gaps — the team has managed so far
   - d) Replace the lowest-performing team member

4. A RevOps Manager has 8 direct reports covering analytics, systems, and revenue analysis. 
   The span of control benchmark is 5-7. Project completion rates have dropped from 85% to 62% over 
   6 months. What is the likely cause?
   - a) The team is not working hard enough
   - b) The span of control exceeds the recommended range — the manager cannot effectively coach 8 
        direct reports
   - c) The projects are too difficult
   - d) The compensation is too low

5. A $5M revenue company wants to hire its first RevOps person. 
   The CEO is considering a Director-level hire with 10 years of experience at $180K OTE. 
   What is the recommended approach?
   - a) Hire the Director — experience matters most
   - b) Hire a RevOps Manager or Analyst at $100-130K — a Director-level role is premature at this 
        stage and the cost ratio is too high
   - c) Outsource RevOps entirely
   - d) Do not hire anyone — the CEO should do RevOps

### 26.8.2 Hands-On Exercises

### Exercise 26.1: RACI Matrix Design

Build a RACI matrix for the lead-to-cash process at a $50M ARR company with the following roles:
- RevOps Manager
- RevOps Analyst
- Systems Admin
- SDR Manager
- AE
- Marketing Ops Manager
- CS Ops Manager
- Finance Manager

For these activities:
1. Lead scoring model maintenance
2. Lead routing rule changes
3. Opportunity stage advancement
4. Quote approval (> 20% discount)
5. Contract generation
6. Revenue recognition trigger
7. Customer handoff from Sales to CS

### Exercise 26.2: Team Structure Design

Design a RevOps team for a $150M ARR company with 300 GTM employees. The company has:
- 3 geographic regions (NA, EMEA, APAC)
- 2 product lines (Core and Enterprise)
- Direct sales, channel, and self-serve motions

Requirements:
1. Total team size recommendation
2. Roles and reporting structure
3. Specialization breakdown (who focuses on what)
4. Geographic vs. functional alignment
5. Cross-functional governance bodies needed

### Exercise 26.3: Job Description Writing

Write a complete job description for a RevOps Manager at a $75M ARR growth-stage B2B SaaS company. 
  Include:
1. Role title and level
2. Responsibilities (bullet points, not paragraphs)
3. Required qualifications (must-have vs. nice-to-have)
4. Interview process (rounds, who conducts each, what each tests)
5. Performance objectives for first 90 days

### Exercise 26.4: Team Assessment and Development Plan

Using the skills matrix from 26.1.5, assess your own RevOps team (or a hypothetical one):

1. Score each team member across the 12 skill domains
2. Identify the top 3 skill gaps across the team
3. Create a 6-month development plan for each gap (training, project exposure, mentoring)
4. Identify which gaps should be filled by hiring vs. development
5. Present the plan to the team

---

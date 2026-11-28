export const INITIAL_ARTICLES = [
  {
    id: 'art-1',
    title: 'How to Build an ATS-Proof Tech Resume in 2026',
    slug: 'ats-proof-tech-resume-2026',
    category: 'Resume',
    readTime: '6 min read',
    author: 'Sunita Mehra, Head of Career Advisory',
    date: '2026-10-05',
    excerpt: 'Learn the exact formatting rules, keyword optimization strategies, and metrics formulas that help your tech resume breeze through modern Applicant Tracking Systems.',
    content: `
### Why Traditional Resumes Fail Modern ATS Scanners

Modern enterprise Applicant Tracking Systems (ATS) like Workday, Greenhouse, and Lever parse hundreds of applicant resumes per minute. If your resume contains nested multi-column tables, rasterized image graphics, or non-standard headers, the parser may discard your data before a recruiter ever reviews it.

#### 1. Keep Formatting Single-Column and Predictable
While two-column templates look stylish in graphic design tools, parsing algorithms prefer standard left-to-right hierarchy. Use standard headers:
- Summary
- Core Technical Skills
- Professional Experience
- Education & Certifications
- Notable Projects

#### 2. Apply the Google XYZ Metric Formula
Every accomplishment bullet should quantify your business impact:
> *"Accomplished [X], as measured by [Y], by doing [Z]."*
Instead of writing *"Optimized React dashboard"*, write:
> *"Engineered virtualized table rendering and lazy route chunking in React, slashing page load latency by 44% for 120,000 monthly active users."*

#### 3. Match Core Skill Keywords Honestly
Ensure that tools and frameworks mentioned in the target job description appear naturally in your skills section and bullet points.
    `,
    tags: ['Resume Writing', 'ATS Optimization', 'Career Tips', 'Tech Jobs']
  },
  {
    id: 'art-2',
    title: 'Mastering the System Design Interview: A Step-by-Step Blueprint',
    slug: 'mastering-system-design-interview',
    category: 'Interview',
    readTime: '8 min read',
    author: 'Vikram Joshi, Principal Architect',
    date: '2026-10-02',
    excerpt: 'A battle-tested framework for senior and staff engineering candidates to ace 45-minute distributed system architecture rounds.',
    content: `
### The 4-Stage System Design Framework

System design rounds test your ability to navigate ambiguity, balance tradeoffs, and justify architectural decisions under time constraints.

#### Stage 1: Clarify Scope and Requirements (5-7 mins)
- Functional: What actions must the user take? (e.g., submit order, view live tracking)
- Non-functional: What are the latency requirements (<100ms p99)? Availability (99.99%)? Read vs. write ratio (100:1)?
- Back-of-the-envelope estimations: Daily Active Users (DAU), storage per day, network bandwidth.

#### Stage 2: High-Level Architecture (10 mins)
Sketch the core components:
1. Client apps (Web/Mobile)
2. DNS & Content Delivery Network (CDN)
3. Load Balancer (Nginx / ALB)
4. API Gateway
5. Microservices / Application Layer
6. Caching Layer (Redis)
7. Persistent Database (SQL vs. NoSQL)

#### Stage 3: Deep Dive into Bottlenecks (15-20 mins)
Dive deep into database sharding, replication lags, cache invalidation strategies (write-through vs cache-aside), and message brokers (Kafka/RabbitMQ) for asynchronous reliability.

#### Stage 4: Wrap-up & Tradeoffs (5 mins)
Summarize single points of failure (SPOF) and explain what you would improve with more engineering time.
    `,
    tags: ['System Design', 'Technical Interview', 'Senior Engineer', 'Architecture']
  },
  {
    id: 'art-3',
    title: 'Negotiating Tech Compensation: Base, Bonus, and ESOPs',
    slug: 'negotiating-tech-compensation-guide',
    category: 'Salary',
    readTime: '7 min read',
    author: 'Aakash Raman, Executive Compensation Coach',
    date: '2026-09-28',
    excerpt: 'Step-by-step tactics to counteroffer with confidence, evaluate stock vesting schedules, and secure top-of-band packages.',
    content: `
### Demystifying Total Compensation (CTC)

In modern tech hiring, your offer letter is comprised of multiple distinct components:
1. **Fixed Base Salary:** Guaranteed monthly payout subject to standard tax withholding.
2. **Performance Bonus:** Annual or semi-annual variable payout tied to individual and company OKRs.
3. **Retention / Joining Bonus:** Paid upfront or in installments, often subject to a 12-month clawback clause.
4. **Equity / ESOPs / RSUs:** Long-term ownership with standard 4-year vesting and a 1-year cliff.

#### The Golden Rule: Never Give the First Number
When asked for current CTC or salary expectations during the initial recruiter screen, anchor politely to market rates:
> *"I'm looking for a compensation package that reflects the market benchmark for this senior role and the impact I will deliver. What is the budgeted salary band for this position?"*

#### The Multi-Offer Leverage
Having competing offers is the strongest leverage. Frame discussions collaboratively:
> *"I am exceptionally excited about this team's roadmap. However, I have an offer from another enterprise at ₹32 LPA base. If you can match that fixed base, I would be thrilled to sign immediately."*
    `,
    tags: ['Salary Negotiation', 'ESOPs', 'Tech Careers', 'Compensation']
  },
  {
    id: 'art-4',
    title: 'Transitioning from Individual Contributor to Engineering Manager',
    slug: 'transitioning-to-engineering-management',
    category: 'Career Growth',
    readTime: '9 min read',
    author: 'Deepa Narayan, VP of Engineering',
    date: '2026-09-20',
    excerpt: 'The psychological and tactical shift from writing code to multiplying the output, morale, and career growth of an engineering team.',
    content: `
### Management is a Career Change, Not a Promotion

The biggest mistake new engineering managers make is believing management is simply "Senior Engineer Plus." It is an entirely distinct discipline centered on people, process, and organizational alignment.

#### 1. Letting Go of Coding as Your Primary Metric
Your dopamine can no longer come from closing pull requests. Your new output is:
- Clear team roadmap and unblocked sprints
- High team retention and psychologically safe environment
- Timely, constructive 1-on-1 feedback loops
- Coaching engineers toward promotions

#### 2. Conducting Impactful 1-on-1s
A 1-on-1 is the engineer's meeting, not a status update. Spend time asking:
- *"What was the most frustrating part of your sprint this week?"*
- *"Are you getting enough time to work on skills aligned with your career goals?"*
- *"How can I better support you on this cross-functional dependency?"*
    `,
    tags: ['Engineering Leadership', 'Management', 'Career Growth', 'Mentorship']
  },
  {
    id: 'art-5',
    title: 'Top In-Demand Tech Skills for 2026 and Beyond',
    slug: 'top-in-demand-tech-skills-2026',
    category: 'Skills',
    readTime: '5 min read',
    author: 'Tech Talent Insights Lab',
    date: '2026-10-10',
    excerpt: 'Data analysis of over 50,000 job postings reveals the highest-paid frameworks, cloud credentials, and developer capabilities.',
    content: `
### Key Trends in Developer Hiring

Based on hiring data from YJK Job Portal and industry reports, employers are prioritizing depth in cloud-native resilience and AI integration over generalist surface knowledge.

#### 1. Full Stack TypeScript & Modern React
TypeScript has become the default across frontend and backend Node.js services. Proficiency in React custom hook architecture, performance profiling, and state machines is highly compensated.

#### 2. Cloud Native Observability & Kubernetes (K8s)
With enterprise multi-cloud setups, engineers who understand OpenTelemetry, Prometheus, distributed tracing, and automated failover are in extreme demand.

#### 3. AI Application Integration
Companies aren't just hiring PhD researchers; they need software engineers who know how to connect LLMs, manage vector embeddings, prevent hallucinations, and build evaluation pipelines.
    `,
    tags: ['Tech Skills', 'Upskilling', 'Developer Trends', 'Cloud Computing']
  },
  {
    id: 'art-6',
    title: 'Cracking the Behavioral Interview with the STAR Method',
    slug: 'cracking-behavioral-interview-star-method',
    category: 'Interview',
    readTime: '6 min read',
    author: 'Ravi Teja, Leadership Recruiter',
    date: '2026-09-25',
    excerpt: 'How to structure stories of leadership, conflict resolution, and failure using Situation, Task, Action, and Result.',
    content: `
### Why Companies Prioritize Behavioral Competencies

Technical acumen lands you the interview; behavioral maturity secures the offer. Top companies evaluate whether you elevate team psychological safety and navigate disagreements constructively.

#### Structuring with STAR:
- **Situation (20% of time):** Set the context concisely. What was the company, project, or constraint?
- **Task (10% of time):** What specific responsibility did you own?
- **Action (50% of time):** Detail the exact steps you took. Use "I", not just "We". What technical or interpersonal interventions did you make?
- **Result (20% of time):** Quantify the outcome and share what you learned from the experience.
    `,
    tags: ['Behavioral Interview', 'STAR Method', 'Soft Skills', 'Interview Prep']
  },
  {
    id: 'art-7',
    title: 'Remote Work Mastery: How to Stay Visible and Promoted',
    slug: 'remote-work-mastery-career-visibility',
    category: 'Career Growth',
    readTime: '7 min read',
    author: 'Kavita Menon, Remote Culture Consultant',
    date: '2026-09-15',
    excerpt: 'Actionable techniques for distributed team members to demonstrate impact, communicate asynchronously, and advance their careers.',
    content: `
### Combating "Out of Sight, Out of Mind"

In fully remote or hybrid environments, promotion decisions are heavily influenced by written communication clarity and proactive stakeholder alignment.

#### 1. Practice Asynchronous Transparency
Write concise weekly summaries for your team:
- What shipped this week
- What is planned for next week
- Blockers or dependencies needing managerial support

#### 2. Document Architectural Decisions (ADRs)
When you solve a tricky technical problem, author an internal Architecture Decision Record. It creates lasting institutional knowledge and puts your name on major technical breakthroughs.
    `,
    tags: ['Remote Work', 'Productivity', 'Career Growth', 'Communication']
  },
  {
    id: 'art-8',
    title: 'Portfolio Projects that Actually Impress Tech Hiring Managers',
    slug: 'portfolio-projects-that-impress-hiring-managers',
    category: 'Resume',
    readTime: '6 min read',
    author: 'Sunita Mehra, Head of Career Advisory',
    date: '2026-09-10',
    excerpt: 'Stop building generic todo apps. Discover real-world portfolio ideas that demonstrate architecture, testing, and production polish.',
    content: `
### What Recruiters Really Look for in GitHub Portfolios

Hiring managers spend less than 90 seconds scanning portfolio links. If your repository looks like a copied tutorial, it gets skipped.

#### Standout Portfolio Project Ideas:
1. **Real-time Collaborative Canvas:** Multi-user whiteboard with WebSockets, optimistic UI updates, and conflict resolution.
2. **Distributed Job Queue Dashboard:** Visualizing worker node health, retry queues, and latency metrics with Docker compose setup.
3. **Open-Source Contribution:** A merged pull request into a recognized open-source library speaks louder than five small toy repositories.
    `,
    tags: ['Portfolio', 'GitHub', 'Frontend', 'Junior Developers']
  },
  {
    id: 'art-9',
    title: 'Demystifying Equity: Understanding Stock Grants, Vesting, and Taxes',
    slug: 'demystifying-startup-equity-and-esops',
    category: 'Salary',
    readTime: '8 min read',
    author: 'Aakash Raman, Executive Compensation Coach',
    date: '2026-08-30',
    excerpt: 'Everything you need to know about strike prices, fair market value, liquidity events, and taxation on employee stock options.',
    content: `
### Understanding the Math Behind ESOPs

Many software engineers accept equity grants without understanding what they are actually worth or how much capital is required to exercise them.

#### Core Definitions:
- **Grant Date:** The day the company awards you options.
- **Strike Price (Exercise Price):** The predetermined price per share you pay to purchase the stock.
- **Fair Market Value (FMV):** The current assessed value of each share based on the latest 409A valuation.
- **Cliff:** The minimum period (usually 1 year) before any portion of your options vest.
    `,
    tags: ['ESOPs', 'Startup Equity', 'Salary', 'Finance']
  },
  {
    id: 'art-10',
    title: 'The Full Stack Roadmap for 2026: From Fundamentals to Cloud',
    slug: 'full-stack-developer-roadmap-2026',
    category: 'Skills',
    readTime: '10 min read',
    author: 'Vikram Joshi, Principal Architect',
    date: '2026-08-20',
    excerpt: 'A comprehensive curriculum roadmap covering frontend component design, backend APIs, relational data modeling, and cloud deployments.',
    content: `
### The Complete Modern Full Stack Curriculum

The modern web ecosystem moves fast. Here is the pragmatic roadmap for engineers aiming for full-stack excellence:

#### Tier 1: Core Fundamentals
- Modern ECMAScript (ES2022+), async/await, closures, prototypes
- Semantic HTML5, CSS Grid, Flexbox, responsive design tokens
- Git workflows, rebase, branching strategies

#### Tier 2: Frontend Engineering
- React: Custom hooks, Context API, state machines, component memoization
- Routing, client-side caching, optimistic mutations
- Accessibility (WCAG 2.1 AA), keyboard navigation, screen reader testing

#### Tier 3: Backend & Relational Databases
- Node.js & Express / Python & FastAPI
- PostgreSQL or MS SQL Server: Relational schemas, foreign keys, index optimization, transactions
- RESTful standards, authentication tokens (JWT / session cookies), rate limiting

#### Tier 4: Deployment & Cloud
- Docker containerization & multi-stage builds
- CI/CD automation with GitHub Actions
- Cloud hosting, environment variable hygiene, and uptime monitoring
    `,
    tags: ['Web Development', 'Full Stack', 'Roadmap', 'Programming']
  }
];

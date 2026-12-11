import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/smiit-analytics-from-power-bi-to-saas"

export const en: BlogPostText = {
  title: "From individual Power BI projects to a SaaS platform: How smiit Analytics for bexio came about",
  shortTitle: "smiit Analytics: From Power BI to SaaS",
  excerpt:
    "What started as a series of individual Power BI projects for bexio customers is now an analytics platform of its own. A first-hand account of a business model that didn't work, the architecture decisions that followed and what we learned building it with AI agents.",
  metaTitle: "smiit Analytics: From Power BI to a SaaS platform for bexio",
  metaDescription:
    "How Power BI projects for bexio customers became a SaaS platform: business model, architecture, tenant isolation, AI in the product and building with AI agents.",
  keywords: [
    "smiit Analytics",
    "bexio",
    "bexio reporting",
    "Power BI",
    "SaaS",
    "multi-tenancy",
    "row-level security",
    "semantic layer",
    "Cube",
    "AI agents",
    "AI-assisted software development",
  ],
  coverAlt: "Standard report in smiit Analytics, “Overview” page with KPIs, revenue trend, top customers and open receivables",
  blocks: [
    {
      type: "paragraph",
      text: "Most software products aren't born from an idea on the drawing board. They emerge from a pattern you eventually can't ignore any more. For us, it was a cluster of requests from a direction we hadn't expected: Swiss SMEs that finally wanted to analyse their bexio data properly.",
    },
    {
      type: "paragraph",
      text: "This article tells how those requests first turned into a Power BI-based product, why that product hit its commercial limits, and how we then rebuilt smiit Analytics as a SaaS platform of its own. It is about architecture decisions, about bugs you only find with real accounting data, and about what AI-assisted software development actually delivers on a demanding project — and what it doesn't.",
    },
    {
      type: "heading",
      text: "Why bexio, of all things?",
    },
    {
      type: "paragraph",
      text: "At its core, smiit is a service provider for apps, workflows and analytics for mid-sized companies. For a long time our focus was order management and custom business applications. Software used exclusively in Switzerland was not on our radar.",
    },
    {
      type: "paragraph",
      text: "Between late 2021 and late 2025 we then received five or six requests that related specifically to bexio. That doesn't sound like much. For a single third-party system — one outside our home market, no less — it was remarkably many. The requests were strikingly similar: the data lives in bexio, day-to-day business runs well there, but for analysis over time, across departments or for steering the company, the built-in tools fall short.",
    },
    {
      type: "paragraph",
      text: "In hindsight the pattern is easy to explain. bexio is widespread in Switzerland and reported more than 100’000 SME customers in February 2026. These companies keep accounting, orders, invoices, projects and time tracking in one system. The data for good financial controlling is already there — it just rarely gets used. Once you've recognised that, every further request stops looking like a one-off project and starts looking like a market.",
      refs: [1],
    },
    {
      type: "heading",
      text: "The first answer: smiit Analytics on Power BI",
    },
    {
      type: "paragraph",
      text: "The obvious reaction was to do what we were already good at: Power BI. In 2024 we turned our previous projects into a standardised product. It consisted of a complete data model for bexio data and a large number of ready-made reports. At the end of 2025 it went live on the bexio Marketplace.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-powerbi.webp`,
      width: 1523,
      height: 856,
      maxWidth: 960,
      alt: "Power BI report “Sales – Invoices” from the previous version of smiit Analytics: invoice trend by month, invoices by status, ABC analysis of invoices per customer and invoices per employee",
      caption: "The first version: a standardised Power BI data model with ready-made reports, set up in the customer's own environment.",
    },
    {
      type: "paragraph",
      text: "The product had real strengths:",
    },
    {
      type: "bullets",
      items: [
        "**Maximum flexibility.** Power BI is a mature tool. Almost any analysis could be built.",
        "**Data stays with the customer.** The solution was set up and operated in the customer's own environment.",
        "**Fast time to value.** The ready-made reports covered most standard needs out of the box.",
      ],
    },
    {
      type: "paragraph",
      text: "The weaknesses didn't show up in the technology, but in the business model.",
    },
    {
      type: "subheading",
      text: "Why the one-off price became a trap",
    },
    {
      type: "paragraph",
      text: "Because the solution was set up once at the customer's site and hosted there, we had no control over access or usage. A usage- or user-based subscription was practically impossible. What remained was a one-off price.",
    },
    {
      type: "paragraph",
      text: "On top of that, almost every customer wanted customisations. And every customisation was development work we had to bill by effort. The requests fell into two clearly distinct groups:",
    },
    {
      type: "bullets",
      items: [
        "**Operationally run companies** mainly wanted HR analytics: timesheets, utilisation and planned-versus-actual hours, often combined with automation such as regular emails to employees.",
        "**Fiduciaries and finance leads** were interested in the financial data. They wanted the balance sheet, income statement and KPIs structured exactly the way they need them for their clients.",
      ],
    },
    {
      type: "paragraph",
      text: "For many customers, especially smaller ones, the one-off price plus customisation effort added up to an amount that didn't fit their budget. We had a good product with a pricing model that excluded its own target group.",
    },
    {
      type: "subheading",
      text: "The lesson behind it",
    },
    {
      type: "paragraph",
      text: "In retrospect, we were caught in a tension that is well described in the literature. Cusumano shows how the software business is shifting from selling product licences towards services and recurring revenue, and what that means for margins and business models. Pine describes, under the term mass customisation, the challenge of delivering individual offerings at the cost of a standard product.",
      refs: [2, 3],
    },
    {
      type: "paragraph",
      text: "Our Power BI product was positioned wrongly on both counts. It was a product with project logic: standardised at the core, but every customisation cost just as much as in the project business. The conclusion was clear. We needed a product in which customisation no longer meant development effort on our side.",
    },
    {
      type: "image",
      src: `${IMG}/business-model-en.webp`,
      width: 3840,
      height: 1432,
      maxWidth: 1040,
      alt: "Comparison of operating models: previously, Power BI was set up and customised in each customer environment, billed via a one-off price and effort. Today, a centrally operated SaaS platform serves many bexio companies on subscription, with standard reports and AI self-service.",
      caption:
        "From a project with a product label to real SaaS: only central operation makes a fair subscription and updates for everyone possible.",
    },
    {
      type: "heading",
      text: "The reset: what the new product had to deliver",
    },
    {
      type: "paragraph",
      text: "Before writing a single line of code, we redefined the requirements. The most important ones were:",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Real SaaS instead of an installation",
          description:
            "A centrally operated application in which many customers work securely separated from one another. Only this makes updates, support and a subscription model possible at all.",
        },
        {
          title: "A fair, predictable pricing model",
          description:
            "A subscription per connected bexio company and per user, sold through the bexio Marketplace, instead of a high one-off price.",
        },
        {
          title: "Customisation without development effort",
          description:
            "The customisation requests from the Power BI days should either be part of the standard or be something customers can implement themselves.",
        },
        {
          title: "No setup at the customer's site",
          description: "Sign up, connect bexio, done. Data should stay up to date automatically, without manual exports.",
        },
        {
          title: "Data protection as a baseline",
          description: "We're dealing with accounting and HR data. Tenant isolation, encryption and auditable access are non-negotiable.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Requirement 3 led to the most important product decision: we combine a strong standard with AI assistance. The typical requests from the Power BI days — hours, utilisation, balance sheet, income statement and KPIs — are built directly into the standard report. For everything beyond that, customers can create and adapt their own reports, optionally with the help of an AI that answers questions about the data and edits reports. That way even very individual requirements fit into a standard product.",
    },
    {
      type: "subheading",
      text: "Why not simply Power BI Embedded?",
    },
    {
      type: "paragraph",
      text: "The question was obvious, and we took it seriously. Power BI Embedded is strong for classic reporting. For our goal, however, it would have tied us to a licensing and embedding model we don't control — bringing back exactly the cost structure we wanted to escape. We also rejected embedding an open-source BI tool such as Metabase or Superset: for users it quickly feels like a foreign body, and it leaves little room for an AI that is deeply integrated into the data model and reports.",
    },
    {
      type: "paragraph",
      text: "So we decided to build our own application, based on proven open-source building blocks.",
    },
    {
      type: "heading",
      text: "The architecture at a glance",
    },
    {
      type: "paragraph",
      text: "The data flow can be described in five stages:",
    },
    {
      type: "image",
      src: `${IMG}/architecture-en.webp`,
      width: 3840,
      height: 1323,
      maxWidth: 1040,
      alt: "smiit Analytics data flow: the .NET sync worker reads the bexio API, the data is prepared in PostgreSQL across the raw, staging and mart (star schema) schemas, modelled in the Cube semantic layer and displayed in the web app (Next.js, ASP.NET Core). AI features edit reports via Cube and explore the mart schema read-only. Everything runs on Microsoft Azure.",
      caption:
        "From the bexio API to the report: one database with separate schemas, a central semantic layer and row-level security on every analytical table.",
    },
    {
      type: "table",
      headers: ["Layer", "Technology", "Purpose"],
      rows: [
        [
          "Data integration",
          ".NET Worker Service",
          "Loads around 35 object types from bexio: accounting, orders, invoices, banking, projects, time entries, HR",
        ],
        ["Raw data & staging", "PostgreSQL (raw, staging)", "Stores the original responses unchanged and converts them into typed tables"],
        ["Analytical model", "PostgreSQL (mart)", "Star schema with facts and dimensions, prepared for analysis"],
        ["Semantic layer", "Cube", "Defines metrics, relationships and time logic centrally — one query language for reports and AI"],
        ["Application", "Next.js/React, ASP.NET Core API", "Reports, filters, editing, user management, AI features"],
        ["Operations", "Microsoft Azure", "Container-based, automated deployments across separate environments"],
      ],
    },
    {
      type: "paragraph",
      text: "The analytical model follows Kimball and Ross's dimensional modelling: facts such as journal lines, invoice items or time entries are connected through shared dimensions such as date, customer, account or project. That way revenue, open items and hours can be filtered together in one report without every combination having to be programmed individually.",
      refs: [4],
    },
    {
      type: "image",
      src: `${IMG}/star-schema-en.webp`,
      width: 3600,
      height: 1500,
      maxWidth: 940,
      alt: "Simplified star schema: the facts journal lines, invoices and time entries share the dimensions date, currency, customer, account, project and employee.",
      caption: "Shared dimensions connect the facts. Simplified excerpt: the model comprises around 20 facts and 17 dimensions.",
    },
    {
      type: "paragraph",
      text: "In smiit Analytics, reports are not hard-coded pages but declarative definitions: which visualisation shows which metric by which dimension. That has a far-reaching advantage. Whatever is described as data can be validated, versioned and compared — and it can be edited by an AI without any code being generated.",
    },
    {
      type: "heading",
      text: "The biggest challenges and how we solved them",
    },
    {
      type: "subheading",
      text: "1. Tenant isolation that holds even when things go wrong",
    },
    {
      type: "paragraph",
      text: "In a SaaS application, many customers share the same infrastructure. Economically, that is the core of the model — and at the same time its biggest risk. Bezemer and Zaidman point out that a wrong architecture decision on multi-tenancy quickly turns into a maintenance problem. The Force.com architecture shows how far a consistently shared model can go when isolation is anchored in the foundation. Microsoft's architecture guidance describes the range from fully isolated to fully shared models and the trade-offs of each.",
      refs: [5, 6, 7],
    },
    {
      type: "paragraph",
      text: "We opted for a shared model with several lines of defence:",
    },
    {
      type: "bullets",
      items: [
        "**The database is the last line of defence.** Every analytical table is protected by PostgreSQL row-level security. These policies also apply to the table owner (`FORCE ROW LEVEL SECURITY`). A filter forgotten in application code therefore doesn't cause a data leak — it produces an empty result.",
        "**The context travels with every query.** The application sets which bexio company is being queried per transaction. That way no context can “leak” from one request into the next on shared database connections.",
        "**The boundary is the data source.** What gets isolated is not the individual report but the connected bexio company. We corrected this decision early on. It allows several reports and users to access the same data source without weakening the isolation.",
        "**Tests prove the isolation.** Automated tests deliberately try to access other tenants' data — and must fail.",
      ],
      itemRefs: {
        "0": [8],
      },
    },
    {
      type: "image",
      src: `${IMG}/tenant-isolation-en.webp`,
      width: 3840,
      height: 1052,
      maxWidth: 1040,
      alt: "Three lines of defence for tenant isolation: authorisation for the data source, context per transaction and row-level security with FORCE. In the database, a request from company A only sees company A's rows; isolation tests deliberately attempt cross-tenant access.",
      caption: "Several lines of defence: even if application code forgets a filter, a request from company A only sees company A's rows.",
    },
    {
      type: "paragraph",
      text: "The same principle applies to platform operations. Even smiit administrators cannot see customer data unless the customer grants time-limited, logged support access.",
    },
    {
      type: "subheading",
      text: "2. The bexio integration: robust rather than quick",
    },
    {
      type: "paragraph",
      text: "“Connecting” an API is done quickly. Connecting it so that many customers' data is reliably synchronised several times a day is a different job. A few things that kept us busy:",
    },
    {
      type: "bullets",
      items: [
        "**Incremental where possible.** Where the API allows it, we only load changed records, with an overlap window as a safety net. Where it doesn't, we load everything and discard unchanged records via a hash comparison.",
        "**Detecting deleted data.** Incremental queries don't return deletions. So we run a full reconciliation at regular intervals, ensuring deleted documents don't linger in the reports.",
        "**Fair load distribution.** API limits apply per connected company. We cap parallelism per connection and overall, respect the retry delays the API specifies, and spread automatic refreshes with a random offset so that not every customer syncs on the hour.",
        "**Time isn't just time.** Timestamps arrive without a time zone, in Swiss local time. Interpret them as UTC and you shift data by one or two hours — plus twice a year because of daylight saving time.",
      ],
    },
    {
      type: "paragraph",
      text: "From the customer's perspective, all of this boils down to simple settings: every data source is refreshed automatically at times of their choosing, and a manual refresh is possible at any time. A daily refresh budget keeps the load — and therefore operating costs — predictable. That, too, is a prerequisite for a fair subscription price.",
    },
    {
      type: "image",
      src: `${IMG}/refresh-schedule-en.webp`,
      width: 1950,
      height: 753,
      maxWidth: 1040,
      alt: "“Automatic refresh” settings of a data source: a grid of 24 times with 05:00 and 12:00 selected (2 of 8). Below, the next refresh from 08/10/2026, 05:00 (Europe/Zurich), used today 0 of 12 automatic, 0 of them by the AI, and the “Reload everything” option, possible once a day.",
      caption: "Refresh from the customer's perspective: up to eight freely selectable times, a daily quota and a full reload when needed.",
    },
    {
      type: "subheading",
      text: "3. A deliberate departure from the standard stack",
    },
    {
      type: "paragraph",
      text: "For transforming raw data into the analytical model, dbt is today's de facto standard. We started with it — and dropped it again after just one week.",
    },
    {
      type: "paragraph",
      text: "The reason was a core requirement: a synchronisation has to work **end to end**. When a customer clicks “Refresh”, it shouldn't just reload the raw data. Exactly that customer's data should be computed all the way through to the report — immediately. dbt is designed as a batch tool that rebuilds entire models. It would also have added a second runtime and a second permission model alongside row-level security.",
    },
    {
      type: "flow",
      steps: [
        "Customer clicks “Refresh”",
        "Sync worker loads changed data from bexio (raw)",
        "Typing in staging",
        "SQL steps build the star schema (mart)",
        "All per data source in one transaction",
        "The report shows the new figures immediately",
      ],
    },
    {
      type: "paragraph",
      text: "We therefore built the transformation into the .NET worker as an ordered sequence of SQL steps. It runs per data source in a single transaction, writes only rows that actually changed and skips itself if nothing has changed. That was more in-house development than we would have liked. But it's the point where the architecture follows the product, not the other way round.",
    },
    {
      type: "subheading",
      text: "4. Numbers that look plausible and are still wrong",
    },
    {
      type: "paragraph",
      text: "This was the most instructive category of problems. A crash is noticed immediately. A balance sheet total that's three times too high may only be noticed by the fiduciary. A few examples we only found with real data:",
    },
    {
      type: "bullets",
      items: [
        "**Opening balances per fiscal year.** bexio books the opening balances anew in every fiscal year. A balance sheet query that isn't restricted to one fiscal year sums these balances across all years and inflates the result accordingly. Our solution is deliberately strict: the semantic layer rejects such queries before they reach the database.",
        "**Top-N lists with empty entries.** PostgreSQL sorts missing values first in descending order. As a result, a “top 10 customers by revenue” list showed customers without any revenue at the very top in certain combinations.",
        "**Year-over-year comparisons with 0% growth.** If a prior-year comparison is grouped by the year dimension rather than a real time axis, it compares every year with itself. The result is mathematically correct and useless from a business perspective.",
        "**Foreign currencies.** Every amount is held in its original currency and in the booking currency, converted at the rate valid on the document date — not today's rate.",
      ],
    },
    {
      type: "paragraph",
      text: "The common pattern: accounting rules belong in **one** central place, and wherever they could be violated, the system should rather refuse than guess. This mindset also shapes how we handle AI.",
    },
    {
      type: "subheading",
      text: "5. Individual requirements in a standard product — with AI",
    },
    {
      type: "paragraph",
      text: "This is where things come full circle back to the Power BI days. The most common customisation requests are now part of the standard. Every new workspace starts with a report covering overview, sales, purchasing, income statement, balance sheet, working hours, projects and cash flow. On top of that comes a catalogue of business KPIs, from liquidity ratios and EBITDA margin to return on equity.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-standard-report.webp`,
      width: 1916,
      height: 941,
      maxWidth: 1040,
      alt: "Standard report in smiit Analytics, “Overview” page: KPIs for revenue, result, incoming payments and open receivables, monthly revenue versus prior year, top customers by revenue, income, expenses and result per month, and revenue paid versus open; on the left, navigation from sales to cash flow",
      caption:
        "The standard report covers what used to be custom-built: from the overview to the balance sheet, working hours and cash flow.",
    },
    {
      type: "paragraph",
      text: "For the KPIs, someone has to define which accounts feed into which figure. That is exactly the work that used to cause customisation effort. Today the system suggests the mapping based on the account ranges of the Swiss SME chart of accounts and uses AI for ambiguous accounts. The customer only reviews and confirms.",
    },
    {
      type: "image",
      src: `${IMG}/account-mapping-en.webp`,
      width: 1950,
      height: 1017,
      maxWidth: 1040,
      alt: "“KPIs” settings: balance sheet KPIs such as cash and equivalents (788.89), liquidity ratio 1 (10.1%), working capital (19’375.95) or days sales outstanding (303 d), and income statement KPIs such as EBIT, EBITDA, return on total assets (92.6%) or material expenses (5’111.89), each with the number of mapped accounts and the label “automatic”; top right, the “Suggest again” button.",
      caption:
        "Account mapping: every KPI gets its accounts assigned automatically, and the amounts are calculated live. The customer reviews and adjusts where needed.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-report-editor.webp`,
      width: 889,
      height: 995,
      maxWidth: 600,
      alt: "Report editor in smiit Analytics: for the “Top customers by revenue” chart, a bar chart is selected with the revenue metric as value and contact as category; below, the KPI catalogue with invoice metrics such as new-customer revenue, open invoice amount or dunning rate",
      caption:
        "Customise rather than commission: choose a visualisation and assign metrics from the catalogue, with no development effort. (Screenshot from the German interface.)",
    },
    {
      type: "paragraph",
      text: "Beyond that, there are two AI features that we deliberately secured in different ways:",
    },
    {
      type: "bullets",
      items: [
        "**Creating and editing reports.** The AI works exclusively through the defined semantic model and changes report definitions, not code. Changes first land in a draft. Nothing is saved until the user approves.",
        "**Exploring data freely.** For questions no report anticipates (“Which customers have payment terms over 60 days and an open reminder, by canton?”), the AI may generate read-only queries. These run through a dedicated read-only database role, an allow-list of permitted tables and a read-only transaction — in addition to row-level security.",
      ],
    },
    {
      type: "image",
      src: `${IMG}/ai-lanes-en.webp`,
      width: 3600,
      height: 1650,
      maxWidth: 1040,
      alt: "Two AI lanes: when editing reports, the AI only changes the report definition via the semantic layer; the result lands in a draft and only becomes a report after approval. When exploring freely, the AI writes read-only queries that pass four barriers: read-only database role, allow-list, read-only transaction and row-level security; the result is labelled as unverified raw data.",
      caption:
        "Two paths, two security levels: whatever ends up in reports always goes through the verified model. Free exploration is allowed, but sandboxed.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-editing-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Editing reports with AI in three steps: 1. Instruction in the chat: “Please show cash flow and contribution margin on the overview page, and their development in the chart as well.” 2. The editor works on the report. 3. The AI explains the changes, notes that the contribution margin is empty because internal cost rates are missing, and lists four suggestions for the view; 8 rows and 0 pseudonyms were sent to the AI.",
      caption:
        "Editing reports with AI: the AI works in the editor and delivers suggestions. Nothing is applied until the user clicks “Apply”.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-result-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Overview before and after: the “Incoming payments” KPI card (CHF 3’722.03) becomes “Net cash flow” (CHF 588.89), and the chart “Income, expenses and result per month” becomes “Net cash flow and contribution margin per month”. The contribution margin stays empty because internal cost rates are missing.",
      caption:
        "The result on the overview. The contribution margin stays empty until internal cost rates are entered: better empty than wrong.",
    },
    {
      type: "image",
      src: `${IMG}/ai-exploration-en.webp`,
      width: 1950,
      height: 1170,
      maxWidth: 1040,
      alt: "Exploring data freely in three steps: 1. A question about how net cash flow and contribution margin are calculated and which bexio accounts or bookings were used. 2. The analyst checks the data. 3. Answer with derivation: net cash flow of CHF 588.89 from CHF 3’722.03 inflows and CHF 3’133.14 outflows on the bank account “Example Bank”; the contribution margin is empty, not CHF 0, because no internal cost rates have been entered. Plus a table of bank inflows per month, labelled as unverified raw data.",
      caption:
        "Exploring data freely: the AI discloses how it calculates and which bexio data it uses. The result is labelled as unverified raw data.",
    },
    {
      type: "paragraph",
      text: "Why this separation? Research on natural-language database queries shows that enterprise-grade text-to-SQL is still not solved, despite large language models. Complex schemas and ambiguous terms lead to queries that look plausible but don't compute what was meant. In accounting, “revenue” isn't a column — it's a rule.",
      refs: [9],
    },
    {
      type: "paragraph",
      text: "And every point at which a language model generates queries is a potential target for prompt injection — the risk that tops the OWASP list for LLM applications. Whatever ends up in a report and gets shared therefore always goes through the verified model. Free exploration is allowed, but sandboxed.",
      refs: [10],
    },
    {
      type: "paragraph",
      text: "AI usage is budgeted per workspace and can be switched off.",
    },
    {
      type: "heading",
      text: "Building with AI agents: an honest account",
    },
    {
      type: "paragraph",
      text: "smiit Analytics was built in around three months. The first line of code was written in mid-June 2026; by mid-September, data integration, data model, reporting environment, AI features, user management and the operations console were in place.",
    },
    {
      type: "grid",
      items: [
        {
          title: "~3 months",
          description: "from the first line of code to the finished platform",
        },
        {
          title: "4 languages",
          description: "German, English, French, Italian",
        },
        {
          title: "22 architecture decisions",
          description: "documented as architecture decision records",
        },
        {
          title: "~1’800 tests",
          description: "automated, including targeted isolation tests",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Without AI coding agents, that would not have been possible in this time frame. But speed is only part of the story.",
    },
    {
      type: "subheading",
      text: "What the research says",
    },
    {
      type: "paragraph",
      text: "Research doesn't paint a clear picture. In a controlled experiment, developers using GitHub Copilot completed a well-defined programming task 55.8% faster. A randomised study by METR with experienced open-source developers in large, mature codebases, by contrast, found that AI tools increased completion time by 19%. The participants themselves had expected a speed-up and perceived one in hindsight, too. The 2025 DORA report sums it up: AI acts as an amplifier. Strong teams get better, existing problems get bigger.",
      refs: [11, 12, 13],
    },
    {
      type: "paragraph",
      text: "Our experience fits this reading — and it explains why it worked for us.",
    },
    {
      type: "subheading",
      text: "What made the difference for us",
    },
    {
      type: "bullets",
      items: [
        "**Architecture decisions stay with humans.** We documented every fundamental decision — on tenant isolation, replacing dbt or securing the AI features — as an architecture decision record: context, options, decision, consequences. The AI worked out options and laid out consequences. We made the decisions. These documents were also the most important context for the agents, because an AI that knows the reasons behind a decision sticks to it far more reliably.",
        "**Tests are the guardrails.** Especially for tenant isolation and KPI logic, we didn't just describe rules — we codified them as tests. A change that breaks a rule is noticed immediately, whether it comes from a human or an AI.",
        "**Systematic review rounds.** At regular intervals, we deliberately reviewed the entire codebase for security, performance and business correctness. Every finding got an ID, was fixed and was locked in with a test. Most of the “plausibly wrong” numbers described above were found in these rounds.",
        "**Domain knowledge can't be delegated.** No AI knows on its own that bexio books opening balances anew every year, or how fiduciaries want a balance sheet structured. Four years of bexio projects were the real foundation that made the speed usable in the first place.",
      ],
      itemRefs: {
        "0": [14],
      },
    },
    {
      type: "subheading",
      text: "Where we had to be careful",
    },
    {
      type: "paragraph",
      text: "High speed also builds up technical debt quickly. Cunningham, who coined the term, wrote back in 1992 that a little debt speeds development, as long as it is paid back promptly. With AI agents, this applies all the more. Code is produced faster than you can read it. Solutions look complete at first glance, even when an edge case is missing. And documentation goes stale unless you actively maintain it. We started early to plan clean-up as a fixed part of every phase — for example consolidating database migrations, or reducing the semantic model from 29 to 9 central views.",
      refs: [15],
    },
    {
      type: "paragraph",
      text: "Our verdict on this point: AI agents didn't do our thinking for us, but they did most of the typing. If you know exactly what you want to build and consistently safeguard quality, you can deliver in weeks what used to take months.",
    },
    {
      type: "heading",
      text: "What we learned",
    },
    {
      type: "numbered",
      items: [
        {
          title: "The business model is part of the architecture",
          description:
            "Our first product didn't fail because of the technology, but because its operating model didn't allow a fair pricing model.",
        },
        {
          title: "Customisation has to scale",
          description:
            "A standard product in which every customisation means development effort is a project business with a different label.",
        },
        {
          title: "Tenant isolation belongs in the database",
          description: "Application code is the first line of defence, but not the last.",
        },
        {
          title: "Better to refuse than to miscalculate",
          description: "In financial analysis, an error message is better than a plausible but wrong number.",
        },
        {
          title: "Standards are recommendations, not obligations",
          description: "dbt is an excellent tool — it just didn't fit our core requirement.",
        },
        {
          title: "AI needs guardrails, in the product and in development",
          description: "In both cases: clear boundaries, traceable decisions, tests.",
        },
        {
          title: "Domain knowledge is the real competitive advantage",
          description: "Code can be written quickly today. Knowing which code is the right code can't be accelerated.",
        },
      ],
    },
    {
      type: "heading",
      text: "Conclusion and outlook",
    },
    {
      type: "paragraph",
      text: "smiit Analytics is the result of a detour that paid off. The Power BI version showed us what bexio customers really need — and, at the same time, how not to sell it to them. The new platform takes both lessons on board: it covers typical needs in the standard and enables individual analyses without any development effort.",
    },
    {
      type: "paragraph",
      text: "smiit Analytics will soon be available through the bexio Marketplace, as a subscription per connected bexio company and user. We look forward to developing the platform further together with our first customers. And, to be honest, we're a little proud of what has come together over the past few months.",
    },
  ],
  faq: [
    {
      question: "Who is smiit Analytics for?",
      answer:
        "For Swiss SMEs that use bexio and want to analyse their financial, sales, project and HR data — and for fiduciaries who want to support their clients with meaningful analyses.",
    },
    {
      question: "How does the new version differ from the previous Power BI solution?",
      answer:
        "The previous solution was installed at the customer's site and paid for once; customisations were billed by effort. The new version is a centrally operated SaaS application with a subscription. Customers build individual analyses themselves, optionally with AI assistance.",
    },
    {
      question: "Which bexio data is analysed?",
      answer:
        "Around 35 object types, including accounting and the chart of accounts, invoices, quotes and orders, purchasing and expenses, banking, projects, time tracking and HR data, provided the relevant permissions are granted.",
    },
    {
      question: "How up to date is the data?",
      answer: "Every data source is refreshed automatically at times of your choosing. A manual refresh is also possible.",
    },
    {
      question: "How is the data protected?",
      answer:
        "Each customer's data is separated at database level by row-level security, bexio credentials are stored encrypted, and even administrators only get access with the customer's explicit, time-limited approval.",
    },
    {
      question: "Is using the AI mandatory?",
      answer: "No. The AI features are budgeted per workspace and can be switched off. All standard reports work without AI.",
    },
    {
      question: "Do I need Power BI or other licences?",
      answer: "No. smiit Analytics runs entirely in the browser; no additional software or licence is required.",
    },
  ],
  sources: [
    {
      title: "bexio AG (2026): 100’000 Schweizer KMU setzen für ihre Administration auf bexio. Press release, 18 Feb 2026",
      url: "https://www.presseportal.ch/de/pm/100058603/100938493",
    },
    {
      title: "Cusumano (2008): The Changing Software Business – Moving from Products to Services (IEEE Computer, 41(1))",
      url: "https://doi.org/10.1109/MC.2008.29",
    },
    {
      title: "Pine (1993): Mass Customization – The New Frontier in Business Competition (Harvard Business School Press)",
    },
    {
      title: "Kimball & Ross (2013): The Data Warehouse Toolkit – The Definitive Guide to Dimensional Modeling, 3rd edition (Wiley)",
    },
    {
      title: "Bezemer & Zaidman (2010): Multi-Tenant SaaS Applications – Maintenance Dream or Nightmare? (EVOL/IWPSE, ACM)",
      url: "https://doi.org/10.1145/1862372.1862393",
    },
    {
      title: "Weissman & Bobrowski (2009): The Design of the Force.com Multitenant Internet Application Development Platform (ACM SIGMOD)",
      url: "https://doi.org/10.1145/1559845.1559942",
    },
    {
      title: "Microsoft Azure Architecture Center: Tenancy Models for a Multitenant Solution",
      url: "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models",
    },
    {
      title: "PostgreSQL 16 Documentation, Section 5.8: Row Security Policies",
      url: "https://www.postgresql.org/docs/16/ddl-rowsecurity.html",
    },
    {
      title: "Floratou et al. (2024): NL2SQL is a Solved Problem... Not! (CIDR 2024)",
      url: "https://www.cidrdb.org/cidr2024/papers/p74-floratou.pdf",
    },
    {
      title: "OWASP Gen AI Security Project (2025): OWASP Top 10 for LLM Applications 2025 – LLM01: Prompt Injection",
      url: "https://genai.owasp.org/llm-top-10/",
    },
    {
      title: "Peng, Kalliamvakou, Cihon & Demirer (2023): The Impact of AI on Developer Productivity – Evidence from GitHub Copilot",
      url: "https://arxiv.org/abs/2302.06590",
    },
    {
      title:
        "Becker, Rush, Barnes & Rein (2025): Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity (METR)",
      url: "https://arxiv.org/abs/2507.09089",
    },
    {
      title: "DORA / Google Cloud (2025): State of AI-assisted Software Development 2025",
      url: "https://dora.dev/dora-report-2025/",
    },
    {
      title: "Nygard (2011): Documenting Architecture Decisions (Cognitect Blog)",
      url: "https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions",
    },
    {
      title: "Cunningham (1992): The WyCash Portfolio Management System (OOPSLA '92 Addendum, ACM)",
      url: "https://doi.org/10.1145/157709.157715",
    },
  ],
}

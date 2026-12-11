import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/bexio-reporting-reports-and-kpis"

export const en: BlogPostText = {
  title: "Reporting for bexio: The analyses smiit Analytics builds from your bexio data",
  shortTitle: "Reporting for bexio",
  excerpt:
    "Revenue, outstanding invoices, balance sheet, hours, projects — the figures are all in bexio, yet the overview is often missing. This article shows, page by page, which reports and KPIs smiit Analytics creates from bexio data and how they adapt to your own company.",
  metaTitle: "bexio reporting: reports, KPIs and project controlling",
  metaDescription:
    "The reports and KPIs smiit Analytics builds from bexio: sales, receivables, income statement, balance sheet, liquidity, cash flow, hours and projects.",
  keywords: [
    "bexio reporting",
    "bexio analytics",
    "bexio KPIs",
    "bexio reports",
    "liquidity ratio",
    "equity ratio",
    "receivables",
    "project controlling",
    "finance report",
    "smiit Analytics",
  ],
  coverAlt:
    "“KPIs” settings in smiit Analytics: balance sheet and income statement KPIs with their values and the number of mapped accounts",
  blocks: [
    // ── 01 ──
    { type: "heading", text: "Why reporting often falls short in bexio" },
    {
      type: "paragraph",
      text: "Most Swiss SMEs that work with bexio have all their figures in one place: invoices, quotes, contacts, accounting, time tracking, projects. bexio is built to capture this data cleanly and handle day-to-day administration. The question “How are we actually doing?” is one it answers only to a limited extent.",
    },
    {
      type: "paragraph",
      text: "If you want to know how revenue compares with the prior year, which customers regularly pay late or whether a project has already exceeded its budget, in practice you usually end up in Excel. Export the data, merge spreadsheets, build charts — and by the time the monthly report is finished, the figures are out of date again.",
    },
    {
      type: "paragraph",
      text: "This is exactly where **smiit Analytics** comes in: Swiss reporting and analytics software for bexio. It reads the data through the official bexio interface, prepares it for analysis and provides ready-made reports — with no installation, no Excel and no programming. We have described how the software came about in a [separate article](post:smiit-analytics-from-power-bi-to-saas). This one is about what it actually shows.",
    },
    {
      type: "image",
      src: `${IMG}/screenshot-standard-report.webp`,
      width: 1916,
      height: 941,
      maxWidth: 1040,
      alt: "Standard report in smiit Analytics, “Overview” page: KPIs for revenue, profit, incoming payments and outstanding receivables, revenue per month versus prior year, top customers by revenue, income, expenses and profit per month, and revenue paid versus outstanding; on the left, navigation from sales to cash flow",
      caption:
        "The overview answers the four most common questions at a glance: revenue, profit, incoming payments and outstanding receivables.",
    },

    // ── 02 ──
    { type: "heading", text: "Connected in around five minutes: integration and refresh" },
    {
      type: "paragraph",
      text: "Setup is deliberately short. You create an account, set up a workspace and connect bexio. The connection runs through bexio’s official interface (OAuth 2.0 / OpenID Connect): you grant access directly in bexio, and we never learn your bexio password. Each connected bexio company becomes a **dataset** in smiit Analytics.",
    },
    {
      type: "flow",
      steps: [
        "Create an account and set up a workspace",
        "Connect bexio and grant access directly in bexio",
        "First data sync — a few minutes for most companies",
        "The standard report is created and filled automatically",
      ],
    },
    {
      type: "paragraph",
      text: "smiit Analytics then loads the data. For most companies this takes a few minutes; for larger companies with many bookings, the first sync can take longer. As soon as it is complete, a **standard report** is created automatically — nobody has to define KPIs or build charts before seeing the first figures.",
    },
    { type: "paragraph", text: "**How up to date is the data?** Each customer decides that for themselves:" },
    {
      type: "bullets",
      items: [
        "**Automatic refresh:** For each dataset you can choose up to eight times a day at which the data is reloaded from bexio — for example in the morning before work starts and in the early afternoon.",
        "**Manual refresh:** At any time with a click. It loads only the changes since the last run and is therefore quick.",
        "**Reload everything:** Once a day you can reload all bexio data from scratch, in case a lot has been changed retroactively in bexio.",
      ],
    },
    {
      type: "paragraph",
      text: "A dataset’s settings also show when the data was last refreshed and where information is missing in bexio that would matter for an analysis — with a link straight to the document concerned in bexio.",
    },
    {
      type: "image",
      src: `${IMG}/refresh-schedule-en.webp`,
      width: 1950,
      height: 753,
      maxWidth: 1040,
      alt: "“Automatic refresh” settings of a dataset: a grid of 24 times with 05:00 and 12:00 selected (2 of 8). Below, the next refresh from 08/10/2026, 05:00 (Europe/Zurich), used today 0 of 12 automatic, 0 of them by the AI, and the “Reload everything” option, possible once a day.",
      caption: "Each customer decides when the data is reloaded from bexio — up to eight times a day.",
    },

    // ── 03 ──
    { type: "heading", text: "The standard report: nine pages from day one" },
    {
      type: "paragraph",
      text: "The standard report is the centrepiece for getting started. It covers the areas that matter to almost every SME and is filled immediately after the first connection. Each page has a row of KPIs (KPI cards) at the top, with charts and tables for a closer look below.",
    },
    {
      type: "table",
      headers: ["Page", "KPIs at the top of the page"],
      rows: [
        ["Overview", "Revenue, profit, incoming payments, outstanding receivables"],
        ["Sales", "Number of invoices, avg. invoice value, quote success rate"],
        ["Customers", "Customers with revenue, new customers, revenue per customer, dunning rate"],
        ["Purchasing", "Supplier cost (net), supplier invoices, outstanding and overdue payables"],
        ["Income statement", "Income, expense, profit, EBIT margin"],
        ["Balance sheet", "Total assets, equity ratio, cash and equivalents, debt ratio"],
        ["Working time", "Hours, utilisation, over-/undertime, absence days"],
        ["Projects", "Project status, projects running today, invoiced to date, open budget"],
        ["Cash flow", "Bank inflows, bank outflows, net cash change, avg. days to payment"],
      ],
    },
    { type: "subheading", text: "Overview" },
    {
      type: "paragraph",
      text: "The start page sums up the essentials: **revenue, profit, incoming payments and outstanding receivables**. Below follow revenue per month compared with the prior year, the top customers by revenue, income, expenses and profit per month, and the invoices of the period — split into paid, credited and outstanding.",
    },
    { type: "subheading", text: "Sales" },
    {
      type: "paragraph",
      text: "The sales page goes one level deeper: number of invoices, **avg. invoice value** and **quote success rate**. Charts show revenue from existing and new customers per month, the path **from quote to order** as a funnel, the **revenue concentration by customer** (how much does revenue depend on a few customers?) and revenue per item and service.",
    },
    { type: "subheading", text: "Customers" },
    {
      type: "paragraph",
      text: "Here the individual customer takes centre stage: customers with revenue, new customers, revenue per customer and the **dunning rate**. Added to this are revenue per customer compared with the prior year, **revenue by canton** on a map of Switzerland and everything to do with open items: **receivables by due date** (not yet due, 1–30, 31–60, 61–90 and over 90 days), overdue receivables per customer, invoices per dunning level and **payment behaviour per customer**.",
    },
    {
      type: "image",
      src: `${IMG}/customers-canton-overdue.webp`,
      width: 1617,
      height: 402,
      maxWidth: 1040,
      alt: "Standard report, “Customers” page (German interface): map of Switzerland with revenue by canton, led by Zurich ahead of St. Gallen, Solothurn, Lucerne, Vaud and Zug, next to the bar chart of overdue receivables per customer with Rheintal Logistik AG at the top.",
      caption:
        "Where revenue comes from and who is behind on payments: revenue by canton and overdue receivables per customer, without searching in bexio.",
    },
    { type: "subheading", text: "Purchasing" },
    {
      type: "paragraph",
      text: "The counterpart on the supplier side: supplier cost (net), supplier invoices, outstanding and overdue payables. Charts show supplier cost per month compared with the prior year, the cost share of the largest suppliers, **payables by due date** and expenses per vendor.",
    },
    { type: "subheading", text: "Income statement" },
    {
      type: "paragraph",
      text: "Income, expense, profit and **EBIT margin** as KPIs, with the expense structure below, the income statement as an expandable table by account group and the profit build-up per month.",
    },
    { type: "subheading", text: "Balance sheet" },
    {
      type: "paragraph",
      text: "Total assets, **equity ratio**, cash and equivalents and **debt ratio**, the balance sheet with assets and liabilities by account group, bank balances per account and further KPIs such as the **cash ratio**, **return on equity** and **personnel cost ratio**.",
    },
    { type: "subheading", text: "Working time" },
    {
      type: "paragraph",
      text: "For everyone who tracks time in bexio: hours, **utilisation**, **overtime and undertime** and absence days. Charts show billable and internal hours with the billable share, absence days by month, hours per employee and per service, and **target, actual and absences per employee**. For utilisation and overtime to be correct, you enter the target working time once (more on this in section 06).",
    },
    { type: "subheading", text: "Projects" },
    {
      type: "paragraph",
      text: "Project status, projects running today, the amount invoiced to date and **open budget**. A scatter chart compares **budget and invoiced amount per project** (bubble size shows the hours booked), alongside the **budget utilisation per project** and the project timelines as a Gantt chart.",
    },
    { type: "subheading", text: "Cash flow" },
    {
      type: "paragraph",
      text: "Bank inflows, bank outflows, **net cash change** and **avg. days to payment**. Below, inflows and outflows per month, the bank balance per month, the net change per bank account and incoming payments per customer.",
    },

    // ── 04 ──
    { type: "heading", text: "The finance report: income statement, balance sheet and key figures compared" },
    {
      type: "paragraph",
      text: "Besides the standard report, you can create further reports from **templates**. The **finance report** is aimed at management, finance leads and fiduciaries who want to dig deeper into the accounting. At its core is comparison — in three forms:",
    },
    {
      type: "bullets",
      items: [
        "**with the prior year** over the same period, for example for the income statement,",
        "**month by month**, with one column per month,",
        "**fiscal year by fiscal year** for everything that comes from the balance sheet.",
      ],
    },
    { type: "paragraph", text: "The finance report has seven pages:" },
    {
      type: "numbered",
      items: [
        {
          title: "Overview",
          description: "Income, expense, result, EBIT margin, cash and cash equivalents and equity ratio, each with the prior year.",
        },
        { title: "Income statement", description: "EBITDA, EBIT and the income statement with prior year and change." },
        { title: "Monthly trend", description: "The income statement by month and the result build-up over the year." },
        {
          title: "Cost structure",
          description: "Material ratio, personnel ratio, other operating expense ratio and the expense accounts against the prior year.",
        },
        {
          title: "Balance sheet",
          description: "Total assets, equity, liabilities and net working capital, plus assets and liabilities and equity per fiscal year.",
        },
        {
          title: "Key figures",
          description:
            "Cash ratio, quick ratio and current ratio, gearing, debtor days, and revenue, result and equity ratio per fiscal year.",
        },
        {
          title: "Accounts and bookings",
          description: "The movement per account with the prior year and the latest journal lines of the period.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "A detail that is often overlooked in practice: balance sheet values are values at a reporting date and cannot be added up over several years like revenue. The finance report therefore treats them per fiscal year and says so in the subtitle of the charts concerned.",
    },
    {
      type: "image",
      src: `${IMG}/finance-kpis.webp`,
      width: 1618,
      height: 465,
      maxWidth: 1040,
      alt: "Finance report, “Key figures” page (German interface): KPI cards for cash ratio (369.5%), quick ratio (581.5%), current ratio (597.5%), gearing (60.8%) and debtor days (45 days), each with the change against the previous year; below, revenue and result per fiscal year and the equity ratio per fiscal year from 2022 to 2026.",
      caption:
        "Liquidity ratios, gearing and debtor days compared with the previous year; below, the figures per fiscal year, independent of the report period.",
    },

    // ── 05 ──
    { type: "heading", text: "The projects report: budget, hours and value of work" },
    {
      type: "paragraph",
      text: "The third template is the **projects report** for companies that work with projects and time tracking in bexio — engineering firms, agencies, trade businesses, consultancies. It has six pages:",
    },
    {
      type: "numbered",
      items: [
        {
          title: "Overview",
          description:
            "Project revenue, project hours, value of work and effective hourly rate; plus project revenue with the prior year, the top projects and “Invoiced and delivered per month”.",
        },
        {
          title: "Budget",
          description:
            "Budget, invoiced to date, open budget, budget not yet invoiced per project, and budget and work delivered per project.",
        },
        {
          title: "Hours",
          description: "Billable hours, billable share, avg. billable hourly rate and the non-billable hours per project.",
        },
        { title: "Employees", description: "Utilisation, avg. hours and avg. value of work per employee." },
        { title: "Customers", description: "Project revenue, project hours and hourly rate per customer." },
        { title: "Timeline", description: "Running and upcoming projects, project timelines and amount invoiced per project manager." },
      ],
    },
    {
      type: "paragraph",
      text: "The projects report deliberately compares **invoiced amounts with work delivered**. This shows where hours have been worked but not yet billed — even if no internal cost rates have been entered yet. If you record your cost rates, you also get margin and contribution margin.",
    },
    {
      type: "paragraph",
      text: "If a dataset contains no data for a template, for example because no projects are kept in bexio, smiit Analytics points this out when you create the report. You can still select the template.",
    },
    {
      type: "image",
      src: `${IMG}/project-budget.webp`,
      width: 1622,
      height: 370,
      maxWidth: 1040,
      alt: "Projects report, “Budget” page (German interface): scatter chart of budget against invoiced amount per project, the bubble size showing the hours recorded, next to the bar chart of budget not yet invoiced per project, led by Seeland Versicherungen, Gotthard Energie and Reuss Optik.",
      caption:
        "Budget and invoiced amount per project, next to the budget not yet invoiced: where money is still open stands out immediately.",
    },

    // ── 06 ──
    { type: "heading", text: "KPIs that fit your own chart of accounts" },
    {
      type: "paragraph",
      text: "An equity ratio is defined the same way everywhere. Which accounts count as equity in a particular bexio company is not: every chart of accounts is structured slightly differently. smiit Analytics therefore separates the **formula** (fixed) from the **account assignment** (adjustable per company). Some of the formulas as defined in smiit Analytics:",
    },
    {
      type: "table",
      headers: ["KPI", "Formula"],
      rows: [
        ["Cash ratio (liquidity ratio 1)", "Cash and equivalents ÷ current liabilities"],
        ["Quick ratio (liquidity ratio 2)", "(Cash and equivalents + receivables) ÷ current liabilities"],
        ["Current ratio (liquidity ratio 3)", "(Cash and equivalents + receivables + inventory) ÷ current liabilities"],
        ["Equity", "Total assets − current liabilities − long-term debt"],
        ["Equity ratio", "Equity ÷ total assets"],
        ["Gearing", "Debt ÷ equity"],
        ["EBIT margin", "EBIT ÷ sales revenue"],
        ["Days sales outstanding", "Receivables ÷ sales revenue × 365"],
      ],
    },
    {
      type: "paragraph",
      text: "smiit Analytics derives equity from the balance sheet instead of reading it from the equity accounts. That way the result of the current fiscal year is already included — even months before the year-end closing.",
    },
    {
      type: "bullets",
      items: [
        "**Account assignment with a proposal:** smiit Analytics derives a proposal from the chart of accounts for which accounts belong to which KPI. The AI places unclear accounts. You review the proposal and apply it in full or per KPI. Manual assignments are left untouched, and the amounts are recalculated live while you edit.",
        "**One account, several KPIs:** A bank account counts towards cash and equivalents, current assets and total assets at the same time. The assignment explicitly allows this.",
        "**Base of the ratios:** For each KPI you can decide whether it is divided by sales revenue or by total income.",
        "**Closing accounts:** Bookings such as the carry-forward at the start of the fiscal year are not business transactions. smiit Analytics detects such closing accounts by their account type in bexio and does not count them as inflow or outflow, income or expense. The detection can be corrected.",
      ],
    },
    {
      type: "image",
      src: `${IMG}/account-mapping-en.webp`,
      width: 1950,
      height: 1017,
      maxWidth: 1040,
      alt: "“KPIs” settings: balance sheet KPIs such as cash and equivalents (788.89), liquidity ratio 1 (10.1%), working capital (19’375.95) or days sales outstanding (303 d), and income statement KPIs such as EBIT, EBITDA, return on total assets (92.6%) or material expenses (5’111.89), each with the number of mapped accounts and the label “automatic”; top right, the “Suggest again” button.",
      caption:
        "The formulas are fixed, the accounts adjustable per company: each KPI shows how many accounts are assigned to it and whether the assignment was proposed automatically.",
    },
    {
      type: "paragraph",
      text: "For analyses of working time and projects there are two further settings, because bexio does not hold this information:",
    },
    {
      type: "bullets",
      items: [
        "**Target working time:** Working days per employee, changes in workload from a given date, and public holidays. The common holidays are entered automatically every year; you add cantonal holidays and half days yourself. This is what utilisation and overtime and undertime are based on.",
        "**Internal cost rates:** What an hour of work costs per employee. They are the basis for margin and contribution margin. If a rate changes, you add a new one from a given date; earlier hours keep being valued at the old rate.",
      ],
    },
    {
      type: "paragraph",
      text: "This setup is optional. The reports work from day one; the settings make them more accurate. Personal details such as reasons for absence or individual employees’ hour balances are visible only to owners and admins.",
    },

    // ── 07 ──
    { type: "heading", text: "Filter, compare, drill down: working with the reports" },
    { type: "paragraph", text: "In smiit Analytics, a report is not a static PDF but interactive. The most important tools:" },
    {
      type: "bullets",
      items: [
        "**Period:** whole fiscal year, year to date, individual months or weeks and relative periods. The periods follow the fiscal year of the bexio company in question.",
        "**Filters** at report, page or individual chart level, for example by customer, project, employee or canton — also as **Top N** (“the ten largest customers”).",
        "**Slicers:** selection lists directly on the page that filter several charts at once.",
        "**Cross-filtering:** clicking a bar or segment filters the other charts on the page as well.",
        "**Drill-down:** one level deeper, for example from the year into the months or from the account group to the individual account, and back again.",
      ],
    },
    {
      type: "paragraph",
      text: "Everyone can set up the reports the way they need them without changing them for others. How these personal views work, how to share them and how to export reports as PDF, PowerPoint or Excel is described in the article [smiit Analytics for teams and fiduciaries](post:bexio-reporting-for-teams-and-trustees).",
    },

    // ── 08 ──
    { type: "heading", text: "Project controlling: what bexio doesn’t cover" },
    {
      type: "paragraph",
      text: "For companies whose business consists of projects, a report alone is often not enough. Information is missing that simply doesn’t exist in bexio: at what hourly rate are a particular employee’s hours billed on this project? How far along is the project really, in the project lead’s view? Which special expenses belong to which work package?",
    },
    {
      type: "paragraph",
      text: "For this, smiit Analytics has a dedicated **project controlling** area alongside the reports. It adds your own entries to the data from bexio without changing anything in bexio:",
    },
    {
      type: "bullets",
      items: [
        "**External hourly rates:** For each project, a table of employees and hourly rates that apply from a given date. A later rate replaces the earlier one.",
        "**Project progress:** The project lead records the assessed progress as a percentage, per project or work package, with a date. Alongside it, smiit Analytics calculates the **effective progress**: (hours × external rate + special expenses) ÷ budget. If assessed and effective progress differ significantly, it is worth taking a closer look.",
        "**Special expenses:** Expenses from bexio can be assigned to individual work packages.",
        "**Budgeting:** Releases and cancellations of budget with date and amount. The budget is the sum of these movements.",
        "**Project details:** Custom fields per project or work package, information from bexio that can be displayed, and files attached directly (e.g. quotes, contracts or emails).",
        "**Approvals:** If you wish, changes by project leads must first be approved by owners or admins, with a history of who changed what and when.",
      ],
    },
    { type: "paragraph", text: "A simplified example for a work package:" },
    {
      type: "grid",
      items: [
        { title: "120 h × CHF 150", description: "Hours booked at the external hourly rate: CHF 18’000" },
        { title: "+ CHF 2’000", description: "Special expenses assigned to the work package" },
        { title: "÷ CHF 40’000", description: "Budget from releases and cancellations" },
        {
          title: "= 50 %",
          description: "Effective progress. If the project lead assesses progress at 40 %, more budget has been used than work completed.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Project leads see only their own projects; they are matched to the bexio users automatically where possible. Owners and admins see all projects.",
    },
    {
      type: "image",
      src: `${IMG}/project-progress-en.webp`,
      width: 2880,
      height: 1002,
      maxWidth: 1040,
      alt: "Project controlling, “Project progress” view: table with project, project lead, work package, start, end, assessed progress, effective progress and date recorded. For the work package “Datenmigration” of P-861, an assessed progress of 40 % faces an effective progress of 58.42 %, marked red; for P-848 the effective progress of 66.04 % is below the assessed 70 %, marked green.",
      caption:
        "Assessed and effective progress side by side: red means more budget has been used than the project lead has assessed as progress.",
    },

    // ── 09 ──
    { type: "heading", text: "Conclusion" },
    {
      type: "paragraph",
      text: "smiit Analytics turns the data that is already in bexio into complete reporting: nine pages of standard report from day one, templates for finance and projects, KPIs that fit your own chart of accounts, and project controlling for everything bexio doesn’t cover. bexio remains the single source of the data. smiit Analytics reads it and changes nothing there.",
    },
    {
      type: "paragraph",
      text: "If you want to go further, you can design reports yourself or ask the AI questions about your own figures. More on this in the articles [AI for bexio](post:ai-analysis-for-bexio) and [smiit Analytics for teams and fiduciaries](post:bexio-reporting-for-teams-and-trustees).",
    },
    { type: "subheading", text: "At a glance" },
    {
      type: "numbered",
      items: [
        {
          title: "Quick to set up",
          description: "Connect bexio through the official interface; after the first data sync, the standard report is ready.",
        },
        {
          title: "Nine areas in the standard report",
          description: "Overview, sales, customers, purchasing, income statement, balance sheet, working time, projects and cash flow.",
        },
        { title: "Templates for more depth", description: "Finance report (seven pages) and projects report (six pages)." },
        { title: "Comparisons built in", description: "Prior year, month by month and fiscal year by fiscal year." },
        {
          title: "KPIs that fit your chart of accounts",
          description: "Fixed formulas, account assignment with a proposal and AI support.",
        },
        { title: "Scheduled refresh", description: "Up to eight fixed times a day, plus manual refresh at any time." },
        {
          title: "Project controlling",
          description: "External hourly rates, project progress, special expenses, budgets and approvals — without changes in bexio.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Which bexio data does smiit Analytics analyse?",
      answer:
        "Invoices, credit notes, quotes and orders, contacts, items, supplier invoices and expenses, accounting with accounts and bookings, bank accounts, time tracking, absences, and projects with work packages. Which areas are available depends on what is used in the bexio company in question and released for smiit Analytics.",
    },
    {
      question: "How up to date are the figures?",
      answer:
        "For each dataset you can set up to eight times a day for the automatic refresh. You can also refresh manually at any time; only the changes since the last run are loaded.",
    },
    {
      question: "Do I have to set up the reports myself?",
      answer:
        "No. After the first connection, the standard report is created and filled automatically. You can create the finance and projects reports from the template with two clicks whenever you need them.",
    },
    {
      question: "How does smiit Analytics calculate KPIs such as the equity ratio or liquidity ratios?",
      answer:
        "The formulas are fixed. smiit Analytics proposes which accounts of a company count towards each item based on the chart of accounts; the AI places unclear accounts. You can review the assignment and adjust it at any time.",
    },
    {
      question: "Can I analyse utilisation and overtime even though bexio has no target working time?",
      answer:
        "Yes. In smiit Analytics you enter the working days per employee and the public holidays once. The common holidays are suggested automatically; you add cantonal holidays yourself.",
    },
    {
      question: "Does smiit Analytics change anything in bexio?",
      answer:
        "The reports and project controlling only read from bexio. Entries in project controlling, such as hourly rates or project progress, are stored in smiit Analytics. The only exception is the optional bexio assistant, which can make changes in bexio — but only after you have explicitly approved each individual change.",
    },
    {
      question: "Do I need Power BI or other licences?",
      answer: "No. smiit Analytics runs entirely in the browser and requires no licences other than bexio.",
    },
  ],
}

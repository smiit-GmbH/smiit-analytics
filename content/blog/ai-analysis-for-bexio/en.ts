import type { BlogPostText } from "@/lib/blog"

const IMG = "/blog/ai-analysis-for-bexio"

export const en: BlogPostText = {
  title: "AI for bexio: How smiit Analytics answers questions, builds reports and works inside bexio",
  shortTitle: "AI for bexio",
  excerpt:
    "“Which customers brought in the most revenue this year?” – in bexio that takes several clicks and usually an export. This post shows how the AI in smiit Analytics answers such questions, builds whole reports and, as the bexio assistant, gets work done in bexio – and which guardrails make sure it calculates correctly and handles the data with care.",
  metaTitle: "AI for bexio: questions, AI reports and the bexio assistant",
  metaDescription:
    "AI for bexio data: questions in plain language, reports built by AI and the bexio assistant that asks before every change – and what the AI sees and never sees.",
  keywords: [
    "bexio AI",
    "AI accounting",
    "AI analysis bexio",
    "bexio assistant",
    "AI reports",
    "AI data protection",
    "bexio analytics",
    "smiit Analytics",
  ],
  coverAlt:
    "Editing reports with AI in smiit Analytics: an instruction in the chat, the editor working on the report, the AI explaining its changes and listing suggestions",
  blocks: [
    // ── 01 ──
    { type: "heading", text: "AI on business figures needs guardrails" },
    {
      type: "paragraph",
      text: "Most AI tools are impressive with text and unreliable with numbers. Hand a chatbot a spreadsheet and ask for third-quarter revenue, and you get an answer that sounds plausible. Whether it is right is another matter. For business figures, “sounds plausible” is not enough.",
    },
    {
      type: "paragraph",
      text: "That is why we built the AI in smiit Analytics so that the language model **does not calculate anything itself**. It understands the question and writes a query; the database computes the figures. There are two clearly separated ways to do that:",
    },
    {
      type: "bullets",
      items: [
        "**Verified KPIs:** Wherever possible, the AI uses the same KPIs the reports are built on – revenue, open receivables, hours, equity ratio and many more. These results are as reliable as the report itself and can be added to a report directly.",
        "**Free exploration:** For questions no ready-made KPI covers, the AI may query the prepared bexio data directly – read-only and only within its own dataset. Such results are labelled “unverified raw data”, and the AI shows how it calculated them.",
      ],
    },
    {
      type: "paragraph",
      text: "On top of that come clear limits on permissions: the AI never sees more than the person asking, and it changes nothing that person has not explicitly confirmed. The AI features are optional and are switched on by the workspace owner.",
    },
    {
      type: "image",
      src: `${IMG}/ai-lanes-en.webp`,
      width: 3600,
      height: 1650,
      maxWidth: 1040,
      alt: "Two AI lanes: when editing reports, the AI only changes the report definition via the verified KPI model; the result lands in a draft and only becomes a report after approval. When exploring freely, the AI writes read-only queries that pass four barriers: read-only database role, allow-list, read-only transaction and row-level security; the result is labelled as unverified raw data.",
      caption:
        "Two lanes, two levels of safety: whatever ends up in a report always goes through the verified KPIs. Free exploration is allowed, but sealed off and labelled.",
    },

    // ── 02 ──
    { type: "heading", text: "The AI analyst: questions in plain language" },
    {
      type: "paragraph",
      text: "The **AI analyst** is the most direct way to an answer. You ask a question in your own words and get the answer with tables and charts, straight from your bexio data:",
    },
    {
      type: "bullets",
      items: [
        "“How has revenue developed month by month this year?”",
        "“Which ten customers bring in the most revenue?”",
        "“Which invoices are more than 60 days overdue?”",
        "“How many billable hours did the team log last quarter?”",
        "“Compare supplier costs with the previous year.”",
      ],
    },
    {
      type: "paragraph",
      text: "Follow-up questions work like a conversation: “And per quarter?” or “Only new customers” change the last analysis without rephrasing the question. If a question is ambiguous, the AI asks back.",
    },
    {
      type: "paragraph",
      text: "**Results that stay live.** If an answer comes from the verified KPIs, it is not a snapshot: when you open it again, the figures are queried afresh, without another AI call. If you like an analysis, you can **add it to a report** with one click. It is inserted there as a chart and updates with the data from then on.",
    },
    {
      type: "paragraph",
      text: "**Effort on demand.** A quick figure takes the AI a few seconds, an analysis across several areas takes longer. By default it picks the level that fits the request; if you prefer, set it to “Quick”, “Thorough” or “Maximum”.",
    },
    {
      type: "paragraph",
      text: "**Transparency.** Below every answer you can see which steps the AI took – for instance which KPIs or tables it read – and which data was sent to the AI provider along the way.",
    },
    {
      type: "image",
      src: `${IMG}/ai-exploration-en.webp`,
      width: 1950,
      height: 1170,
      maxWidth: 1040,
      alt: "Exploring data freely in three steps: 1. A question about how net cash flow and contribution margin are calculated and which bexio accounts or bookings were used. 2. The analyst checks the data. 3. Answer with derivation: net cash flow of CHF 588.89 from CHF 3’722.03 inflows and CHF 3’133.14 outflows on the bank account “Example Bank”; the contribution margin is empty, not CHF 0, because no internal cost rates have been entered. Plus a table of bank inflows per month, labelled as unverified raw data.",
      caption:
        "Free exploration: the AI shows how it calculates and which bexio data it uses. The result is labelled as unverified raw data.",
    },

    // ── 03 ──
    { type: "heading", text: "Creating and changing reports with AI" },
    {
      type: "paragraph",
      text: "The second place the AI works is the **report editor**. Here it does not just answer questions, it builds and changes reports. The instructions are the ones you would give a colleague:",
    },
    {
      type: "bullets",
      items: [
        "“Add a Customers page with revenue per customer and open items.”",
        "“Show revenue here per quarter instead of per month.”",
        "“Create a report for management with revenue, result, liquidity and project utilisation.”",
      ],
    },
    {
      type: "paragraph",
      text: "For larger tasks, the AI first plans the pages of the report and then builds them page by page. It checks its own work as it goes: it looks at the preview of each page, fixes charts that are hard to read and removes visuals whose query fails or that have no data in the report period. In the editor, the AI works exclusively with the verified KPIs.",
    },
    {
      type: "paragraph",
      text: "**Nothing is applied without confirmation.** Whatever the AI changes appears as a proposal, with a before-and-after preview. It is only saved once the person confirms it. Every saved version goes into the report’s history, where the AI’s changes are marked.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-editing-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Editing reports with AI in three steps: 1. Instruction in the chat: “Please show cash flow and contribution margin on the overview page, and their development in the chart as well.” 2. The editor works on the report. 3. The AI explains the changes, notes that the contribution margin is empty because internal cost rates are missing, and lists four suggestions for the view; 8 rows and 0 pseudonyms were sent to the AI.",
      caption: "The AI works in the editor and makes proposals. Nothing is applied until you click “Apply”.",
    },
    {
      type: "image",
      src: `${IMG}/ai-report-result-en.webp`,
      width: 1950,
      height: 1050,
      maxWidth: 1040,
      alt: "Overview before and after: the “Incoming payments” KPI card (CHF 3’722.03) becomes “Net cash flow” (CHF 588.89), and the chart “Income, expenses and result per month” becomes “Net cash flow and contribution margin per month”. The contribution margin stays empty because internal cost rates are missing.",
      caption:
        "The result before and after. The contribution margin stays empty until internal cost rates are entered: better empty than wrong.",
    },
    {
      type: "paragraph",
      text: "**House rules.** Owners and admins can set rules for the workspace that apply to every answer and every edit – for example “Always compare with the previous year”, “Amounts in thousands of CHF” or “No text fields”.",
    },
    {
      type: "paragraph",
      text: "People who may not edit a report can still use the AI: in their personal view, it adjusts filters and display for the person asking only. It does not change the report for everyone there.",
    },

    // ── 04 ──
    { type: "heading", text: "The AI knows the app and its users’ permissions" },
    {
      type: "paragraph",
      text: "An AI that only knows numbers is little help with “How do I switch this on?”. So the AI in smiit Analytics also knows the app itself: where each setting is, what each role may do and which features exist. And it knows the role of the person asking. That gives it a few practical abilities:",
    },
    {
      type: "bullets",
      items: [
        "**“Show me where”:** Instead of only describing where to click, the AI offers a button that takes you straight to the right setting, report page or chart and highlights it.",
        "**Answers that fit the role:** If a member asks for something only owners can approve, the AI says so and offers to ask the owners for approval with one click.",
        "**Hints without asking:** If the bexio connection needs renewing, a refresh fails or the data is more than three days old, the AI points it out in the empty chat on its own. Owners and admins also see when something is still missing in the setup, such as accounts for KPIs or cost rates.",
      ],
    },
    {
      type: "paragraph",
      text: "Important: this knowledge does not give the AI any extra rights. It explains and guides; the person still does the clicking. And it can never claim more than the app actually enforces, because it takes its information from the same rules that control access.",
    },

    // ── 05 ──
    { type: "heading", text: "The bexio assistant: look things up and get them done in bexio" },
    {
      type: "paragraph",
      text: "Everything described so far **reads** data. The **bexio assistant** goes one step further: it is a chat that works directly with bexio. You ask in your own words, the assistant looks it up live in bexio – and changes something there once you have approved it.",
    },
    {
      type: "paragraph",
      text: "**Look things up:** a customer’s open invoices, a contact’s details, the hours logged on a project – without clicking through bexio.",
    },
    {
      type: "paragraph",
      text: "**Get things done:** create and change contacts, quotes, invoices or time entries. The assistant can read attached files such as PDFs, images or Excel sheets and file them in bexio – a supplier invoice as a PDF, for example.",
    },
    { type: "paragraph", text: "To keep this safe, fixed rules apply:" },
    {
      type: "bullets",
      items: [
        "**Personal links:** Each person connects their own bexio login and chooses which areas the assistant may access, read-only or with editing. Their own rights in bexio always apply.",
        "**Approve every change individually:** Before the assistant creates, changes or deletes anything in bexio, it shows a preview. The change is only carried out after approval.",
        "**Private:** Links and chats are visible only to the person themselves – not even to the workspace owners.",
        "**Switched on deliberately:** The bexio assistant is off by default. An owner switches it on and explicitly confirms what that means – for example, that with the “Bank” or “Supplier invoices” areas, payment orders can be prepared as well.",
      ],
    },
    {
      type: "paragraph",
      text: "Links can be deleted at any time; this also revokes the permission in bexio.",
    },

    // ── 06 ──
    { type: "heading", text: "Data protection: what the AI sees – and what it never sees" },
    {
      type: "paragraph",
      text: "With AI on business data, the key question is not “What can it do?” but “What does the AI provider get to see?”. We answer it as concretely as we can.",
    },
    {
      type: "paragraph",
      text: "**The AI is optional.** It stays off until a workspace owner switches it on, and switching it on explains which data goes to the AI provider. The provider is currently OpenAI, via its European service, governed by the data processing agreement. The bexio data and reports themselves are stored exclusively in Switzerland.",
    },
    {
      type: "paragraph",
      text: "**Data-minimal by default.** For the AI analyst, the AI provider receives the question, the structure of the data model and query results – KPIs and at most 100 rows per query. At the standard level, people’s names leave only as pseudonyms, and free text is hidden.",
    },
    { type: "paragraph", text: "**Four levels, set by the owner:**" },
    {
      type: "table",
      headers: ["Level", "What is sent in plain text"],
      rows: [
        ["Standard", "Company names; people’s names only pseudonymised, no free text"],
        ["Names", "Also names of contact persons and of private customers, suppliers and payees"],
        ["Names + texts", "Also free text such as booking and line texts, titles and comments"],
        ["Everything", "Also names of employees (only with HR release), bexio users, members and e-mail addresses"],
      ],
    },
    {
      type: "paragraph",
      text: "Every step up must be confirmed individually; stepping back down is possible at any time without confirmation.",
    },
    {
      type: "paragraph",
      text: "**Never sent**, whatever the level: e-mail, phone, street, birthday and notes of contacts, bank details, health-related absence data, note contents and credentials.",
    },
    {
      type: "paragraph",
      text: "**The bexio assistant is a special case.** Because it works live with bexio, the AI provider receives the questions and the data it reads from bexio for them, in plain text. The AI analyst’s levels do not apply here. That is why it is switched on separately, with the owner’s explicit confirmation.",
    },
    {
      type: "paragraph",
      text: "**Control over usage.** Owners and admins can see how many AI requests each person makes.",
    },

    // ── 07 ──
    { type: "heading", text: "Conclusion" },
    {
      type: "paragraph",
      text: "The AI in smiit Analytics is not a chatbot that improvises with numbers. The language model does not calculate anything itself, it works only with the permissions of the person asking, and every change needs a confirmation. That way the AI answers questions about your own bexio data in seconds, builds whole reports from a description and, through the bexio assistant, takes care of routine work directly in bexio.",
    },
    {
      type: "paragraph",
      text: "If you want to get to know the data without AI first, the post [Reporting for bexio](post:bexio-reporting-reports-and-kpis) covers all reports and KPIs in detail. How teams and fiduciaries work with smiit Analytics is shown in [smiit Analytics for teams and fiduciaries](post:bexio-reporting-for-teams-and-trustees).",
    },
    { type: "subheading", text: "At a glance" },
    {
      type: "numbered",
      items: [
        {
          title: "The database calculates, not the language model",
          description: "The AI writes queries; wherever possible it uses the verified KPIs of the reports.",
        },
        {
          title: "Questions in plain language",
          description: "With follow-up questions in the conversation and results as a table or chart.",
        },
        {
          title: "Add answers to a report",
          description: "With one click, as a visual that updates with the data.",
        },
        {
          title: "Reports built by AI",
          description: "Plan, build, check – saved only after confirmation, with version history.",
        },
        {
          title: "The AI knows the app",
          description: "“Show me where”, hints about missing setup and answers that fit the role.",
        },
        {
          title: "bexio assistant",
          description: "Look things up and get them done live in bexio, every change approved individually, chats private.",
        },
        {
          title: "Data protection in levels",
          description: "AI optional, pseudonymised by default, sensitive data never sent.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Can I analyse my bexio data with AI?",
      answer:
        "Yes. With the AI analyst in smiit Analytics you ask questions about revenue, customers, open invoices, balance sheet, hours or projects in plain language and get answers with tables and charts straight from your bexio data.",
    },
    {
      question: "Does the AI make up numbers?",
      answer:
        "The language model does not calculate anything itself: it writes queries, and the database computes the figures. Wherever possible, the AI uses the same verified KPIs as the reports. Questions beyond these KPIs it answers with a read-only query on the prepared bexio data; such results are labelled “unverified raw data”, and the AI shows how it calculated them.",
    },
    {
      question: "Can the AI create invoices or contacts in bexio?",
      answer:
        "Yes, through the optional bexio assistant. It can create and change contacts, quotes, invoices and time entries. It shows every single change as a preview first and only carries it out after your approval.",
    },
    {
      question: "Is using the AI mandatory?",
      answer: "No. All AI features stay off until a workspace owner switches them on. Reports, filters and export work fully without AI.",
    },
    {
      question: "Which AI provider is used, and where is the data processed?",
      answer:
        "The provider is currently OpenAI, via its European service, governed by the data processing agreement. We store the bexio data and reports themselves exclusively in Switzerland.",
    },
    {
      question: "What data does the AI provider see?",
      answer:
        "At the standard level: the question, the structure of the data model and query results with at most 100 rows per query, with people’s names pseudonymised. Contact details such as e-mail, phone and address, bank details, health data and credentials are never sent. Below every answer it says what was sent.",
    },
    {
      question: "Can other employees see my chats with the bexio assistant?",
      answer: "No. Links and chats of the bexio assistant are visible only to the person themselves, not even to the workspace owners.",
    },
  ],
}

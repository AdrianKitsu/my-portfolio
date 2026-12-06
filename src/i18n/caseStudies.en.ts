import type { CaseStudyContent, CaseStudyId } from "./caseStudyTypes";

const caseStudiesEn: Record<CaseStudyId, CaseStudyContent> = {
  xtalks: {
    label: "Xtalks",
    client: "Xtalks",
    title: "Restoring a Critical Zoom Registration Integration",
    focus: [
      "Backend Development",
      "Third-Party API Integration",
      "OAuth Migration",
      "Production Troubleshooting",
    ],
    technologies: [
      "PHP",
      "WordPress",
      "WooCommerce",
      "Zoom API",
      "OAuth 2.0",
      "JavaScript",
    ],
    sections: [
      {
        heading: "The Challenge",
        blocks: [
          {
            type: "paragraph",
            text: "Xtalks relied on a custom WordPress integration to automatically register customers for Zoom Peer Circle meetings following a successful WooCommerce purchase.",
          },
          {
            type: "paragraph",
            text: "When the integration stopped functioning, customers continued receiving purchase confirmations but were no longer being registered for their associated Zoom meetings. This disrupted a critical customer-facing workflow and required manual intervention to provide access.",
          },
          {
            type: "paragraph",
            text: "I investigated the issue and discovered that the integration depended on Zoom's deprecated JWT authentication system, which had been discontinued in September 2023.",
          },
        ],
      },
      {
        heading: "My Approach",
        blocks: [
          {
            type: "paragraph",
            text: "I took ownership of investigating, updating, and validating the existing integration. The work involved:",
          },
          {
            type: "list",
            items: [
              {
                lead: "Authentication migration",
                text: "Reworked the custom plugin's Zoom API authentication to use OAuth, replacing the obsolete JWT authentication mechanism.",
              },
              {
                lead: "API troubleshooting",
                text: "Investigated failed access-token requests, missing credentials, and unexpected API responses.",
              },
              {
                lead: "Backend debugging",
                text: "Traced WooCommerce order data through the registration workflow, identifying issues with meeting IDs, customer information, and API request payloads.",
              },
              {
                lead: "Workflow restoration",
                text: "Corrected the logic responsible for creating Zoom users, assigning them to the appropriate groups, and registering them for meetings.",
              },
              {
                lead: "End-to-end testing",
                text: "Validated the integration through test purchases, new-user activation, Zoom group assignments, meeting registrations, and confirmation emails across local and staging environments.",
              },
            ],
          },
        ],
      },
      {
        heading: "The Outcome",
        blocks: [
          {
            type: "paragraph",
            text: "Successfully rebuilt the integration around OAuth authentication and validated the complete registration workflow in staging.",
          },
          {
            type: "paragraph",
            text: "Testing confirmed that new customers could complete a purchase, activate their Zoom accounts, receive appropriate group assignments, and obtain meeting registration confirmations.",
          },
          {
            type: "paragraph",
            text: "Following successful staging validation, the changes were merged and deployed to production for final client verification.",
          },
        ],
      },
      {
        heading: "Engineering Takeaways",
        blocks: [
          {
            type: "paragraph",
            text: "This project required diagnosing failures across multiple interconnected systems, rather than simply replacing an authentication method.",
          },
          {
            type: "paragraph",
            text: "It reinforced the importance of maintaining third-party API compatibility, tracing data across integration boundaries, and validating complete user journeys before production deployment.",
          },
        ],
      },
    ],
  },
  stackadapt: {
    label: "StackAdapt",
    client: "StackAdapt",
    title: "Optimizing Frontend Performance and JavaScript Execution",
    focus: [
      "Web Performance",
      "JavaScript Optimization",
      "Third-Party Integrations",
      "Production Troubleshooting",
    ],
    technologies: [
      "TypeScript",
      "JavaScript",
      "PHP",
      "WordPress VIP",
      "Gutenberg",
      "HubSpot",
      "Google reCAPTCHA",
      "Lighthouse",
    ],
    sections: [
      {
        heading: "The Challenge",
        blocks: [
          {
            type: "paragraph",
            text: "StackAdapt sought to improve desktop and mobile performance across its marketing website, with a particular focus on reducing Total Blocking Time (TBT) and unnecessary JavaScript execution.",
          },
          {
            type: "paragraph",
            text: "Initial investigations revealed that third-party scripts, including HubSpot form integrations and Google reCAPTCHA, were contributing to browser processing overhead during page load.",
          },
          {
            type: "paragraph",
            text: "These resources were being loaded on pages that did not necessarily require them, potentially affecting loading performance and responsiveness.",
          },
          {
            type: "paragraph",
            text: "The challenge was to reduce unnecessary JavaScript execution without disrupting critical lead-generation forms, analytics, or existing website functionality.",
          },
        ],
      },
      {
        heading: "My Approach",
        blocks: [
          {
            type: "paragraph",
            text: "I led the technical investigation and implemented targeted optimizations to reduce browser workload.",
          },
          { type: "subheading", text: "1. Auditing JavaScript execution" },
          {
            type: "paragraph",
            text: "Using Lighthouse, PageSpeed Insights, and code-level analysis, I investigated JavaScript execution time, main-thread activity, third-party dependencies, and custom Gutenberg block assets.",
          },
          {
            type: "paragraph",
            text: "I identified globally loaded HubSpot and reCAPTCHA resources as opportunities for improvement, while confirming that several Gutenberg block scripts were already being conditionally loaded.",
          },
          {
            type: "subheading",
            text: "2. Implementing conditional script loading",
          },
          {
            type: "paragraph",
            text: "I modified the frontend to initialize reCAPTCHA only when relevant form components were present.",
          },
          {
            type: "paragraph",
            text: "I also introduced conditional loading for HubSpot scripts, avoiding unnecessary initialization on pages without forms.",
          },
          {
            type: "paragraph",
            text: "These changes targeted JavaScript execution overhead while preserving the functionality of existing integrations.",
          },
          {
            type: "subheading",
            text: "3. Resolving cross-environment compatibility issues",
          },
          {
            type: "paragraph",
            text: "During testing, differences between development, staging, and production exposed several integration issues.",
          },
          {
            type: "paragraph",
            text: "I investigated inconsistencies involving WordPress page templates, Gutenberg block detection, and WordPress VIP caching behavior.",
          },
          {
            type: "paragraph",
            text: "The final approach accounted for forms rendered through both page content and reusable templates, ensuring that scripts could load when required without returning to unconditional site-wide loading.",
          },
          { type: "subheading", text: "4. Testing and deployment" },
          {
            type: "paragraph",
            text: "I worked through multiple rounds of Lighthouse testing, regression investigation, QA, and staging validation before the changes were deployed to production.",
          },
          {
            type: "paragraph",
            text: "The work required balancing performance improvements against the reliability of business-critical forms.",
          },
        ],
      },
      {
        heading: "Measured Results",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "35%", label: "Less main-thread work" },
              { value: "4.0 s → 2.6 s", label: "Main-thread work" },
              { value: "50–80 ms", label: "TBT across most tested pages" },
            ],
          },
          {
            type: "paragraph",
            text: "For one representative page tested in staging:",
          },
          {
            type: "table",
            head: ["Metric", "Before", "After"],
            rows: [
              { cells: ["Main-thread work", "4.0 s", "2.6 s"] },
              {
                cells: ["Main-thread work reduction", "—", "35%"],
                highlight: true,
              },
              { cells: ["TBT assessment", "Yellow", "Green"] },
              {
                cells: [
                  "JavaScript execution diagnostic",
                  "2.2 s flagged",
                  "No longer flagged",
                ],
              },
              { cells: ["Lighthouse performance score", "66", "81"] },
            ],
          },
          {
            type: "paragraph",
            text: "Additional staging QA reported TBT values of approximately 50–80 ms across most tested pages.",
          },
          {
            type: "paragraph",
            text: "The overall Lighthouse score did not consistently increase, highlighting the influence of other factors, particularly Largest Contentful Paint (LCP), hero media, and visual rendering.",
          },
          {
            type: "paragraph",
            text: "The changes were subsequently deployed to production, with further performance investigation remaining possible.",
          },
        ],
      },
      {
        heading: "Engineering Takeaways",
        blocks: [
          {
            type: "paragraph",
            text: "This project demonstrated that effective web performance optimization requires more than reducing file sizes or removing scripts.",
          },
          {
            type: "paragraph",
            text: "The work involved understanding third-party dependencies, distinguishing necessary resources from avoidable browser work, accounting for WordPress rendering and caching behavior, and testing changes across different environments.",
          },
          {
            type: "paragraph",
            text: "Most importantly, it reinforced the need to evaluate performance improvements alongside application reliability, particularly when optimizing integrations responsible for lead generation.",
          },
        ],
      },
    ],
  },
  "rbc-forms": {
    label: "RBC · Forms",
    client: "RBC Insurance",
    title: "Replacing Four Registration Forms with One Bilingual Gutenberg Block",
    focus: [
      "Gutenberg Block Development",
      "Form Security",
      "Bilingual UX",
      "Legacy Migration",
    ],
    technologies: [
      "PHP",
      "WordPress",
      "Gutenberg",
      "JavaScript",
      "WordPress AJAX",
      "ACF",
      "SCSS",
    ],
    sections: [
      {
        heading: "The Challenge",
        blocks: [
          {
            type: "paragraph",
            text: "RBC Insurance's Sales Resource Centre used four separate Ninja Forms for its BIC and i360 advisor registration forms: one per program, per language.",
          },
          {
            type: "paragraph",
            text: "The forms were structurally identical but maintained separately, with role-based conditional logic, a custom submission handler, and two theme scripts layered on top of the plugin to make it behave as required.",
          },
          {
            type: "paragraph",
            text: "The goal was to remove the Ninja Forms dependency while keeping the existing behaviour exactly: the same fields, the same role logic, the same French copy, and the same payload to the external registration endpoint, with nothing stored in WordPress.",
          },
        ],
      },
      {
        heading: "My Approach",
        blocks: [
          { type: "subheading", text: "1. One block, four variants" },
          {
            type: "paragraph",
            text: "I collapsed the four forms into a single dynamic block in the shared blocks plugin, with a variant attribute for program (BIC or i360) and language (English or French). The variants share one field schema and differ only in language strings and the PDF linked in the staff instructions.",
          },
          {
            type: "paragraph",
            text: "I followed the existing framework: the block selects the configuration for each variant, and a theme template renders the form. A WordPress nonce is included during server-side rendering and checked when the form is submitted.",
          },
          {
            type: "paragraph",
            text: "I also registered four block patterns under an \"RBC Insurance\" category, so editors can insert \"BIC Registration Form (FR)\" directly instead of adding a generic block and configuring it.",
          },
          { type: "subheading", text: "2. A dependency-free front end" },
          {
            type: "paragraph",
            text: "I replaced two legacy jQuery and Ninja Forms scripts with a single vanilla JavaScript file driven entirely by data attributes on the form, so it carries no hard-coded configuration.",
          },
          {
            type: "list",
            items: [
              {
                lead: "Role-based visibility",
                text: "Selecting \"Insurance Advisor\" reveals the full form, while the two staff roles see only instructions to download and email a PDF. Hidden fields are disabled so they neither submit nor block validation.",
              },
              {
                lead: "Progressive enhancement",
                text: "The default advisor fields are server-rendered as visible, so the correct form appears before JavaScript loads.",
              },
              {
                lead: "Inline validation",
                text: "Required fields are checked on blur and on submit using the theme's existing error styling, with localized messages and focus moved to the first invalid field.",
              },
              {
                lead: "Submission feedback",
                text: "The submit button is disabled during the request, and a localized success or error message is shown once it completes.",
              },
            ],
          },
          { type: "subheading", text: "3. Hardening the submission handler" },
          {
            type: "paragraph",
            text: "I kept the existing endpoint and payload format, and added checks to the AJAX handler:",
          },
          {
            type: "list",
            items: [
              {
                lead: "CSRF protection",
                text: "A WordPress nonce is generated at render time and verified before anything else runs.",
              },
              {
                lead: "Allowlist and sanitization",
                text: "Only ten named fields are processed, and each is unslashed and sanitized by type, an improvement over the original handler.",
              },
              {
                lead: "Server-side validation",
                text: "Required fields are re-checked on the server, so validation can't be bypassed with JavaScript disabled or a crafted request.",
              },
              {
                lead: "Honeypot",
                text: "Submissions that fill in a hidden honeypot field are discarded.",
              },
              {
                lead: "Generic errors",
                text: "Endpoint failures are logged server-side only, so internal details never reach the browser.",
              },
            ],
          },
        ],
      },
      {
        heading: "The Outcome",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "4 → 1", label: "Forms consolidated into one block" },
              { value: "0", label: "Submissions stored in WordPress" },
              { value: "0", label: "jQuery or form-plugin dependencies" },
            ],
          },
          {
            type: "paragraph",
            text: "The four registration forms are now one maintainable block with four editor-ready patterns, and advisors and staff get the same behaviour they already knew.",
          },
          {
            type: "paragraph",
            text: "I validated the full flow locally against a test endpoint (validation, submission, success message, and reset) and confirmed the payload matched the legacy contract.",
          },
          {
            type: "paragraph",
            text: "I also documented which legacy scripts and handlers to retire, so only one endpoint and one token scheme remain, along with follow-ups for the team.",
          },
        ],
      },
      {
        heading: "Engineering Takeaways",
        blocks: [
          {
            type: "paragraph",
            text: "Four forms that looked separate turned out to be one form with different strings. Modelling them as a single schema with variants removed most of the maintenance burden.",
          },
          {
            type: "paragraph",
            text: "The existing forms gave me a concrete checklist: match the payload, default selection, role behaviour, and French copy. That let me simplify the code without asking users to learn a different form.",
          },
          {
            type: "paragraph",
            text: "It also reinforced the value of documenting environment constraints. The registration endpoint is only reachable from certain environments, so I documented why local submissions time out and how to test the success path without it.",
          },
        ],
      },
    ],
  },
  "rbc-outage-banner": {
    label: "RBC · Outage Banner",
    client: "RBC Insurance",
    title: "Building a Live Outage Banner with Scheduled Auto-Resolve",
    focus: [
      "Gutenberg Block Development",
      "REST API Design",
      "Scheduled Jobs",
      "Bilingual Content",
    ],
    technologies: [
      "PHP",
      "WordPress VIP",
      "Gutenberg",
      "React",
      "JavaScript",
      "WP REST API",
      "WP-Cron",
    ],
    sections: [
      {
        heading: "The Challenge",
        blocks: [
          {
            type: "paragraph",
            text: "RBC Insurance uses a custom status-page plugin where staff publish reports when an advisor-facing application has an outage, degraded performance, or planned maintenance.",
          },
          {
            type: "paragraph",
            text: "Those reports only appeared on the status page itself. The team needed a way to surface an active issue on any page that relies on the affected application, and to have it disappear once the issue was resolved, without editors touching those pages.",
          },
          {
            type: "paragraph",
            text: "Reports also had to be resolved manually. If no one clicked \"Mark Resolved\" when a maintenance window ended, the report stayed active.",
          },
        ],
      },
      {
        heading: "My Approach",
        blocks: [
          {
            type: "subheading",
            text: "1. Banner settings in the Report Editor",
          },
          {
            type: "paragraph",
            text: "I added a Settings panel to the React-based Report Editor with a banner title, description, link text, an optional redirect URL, and an optional auto-resolve time.",
          },
          {
            type: "paragraph",
            text: "The three copy fields live inside the report's existing translatable data, so they get the same \"not yet translated\" treatment as other bilingual fields without any changes to the serialization helpers. The URL and schedule are structural, so like other structural fields they are edited on the English site and synced one way to French.",
          },
          {
            type: "paragraph",
            text: "The auto-resolve time is always read as Eastern Time, whatever the admin's browser timezone: an admin in Vancouver entering 3:00 PM means 3:00 PM Eastern. This needed two new conversion helpers, because the existing date helpers used the browser's offset.",
          },
          { type: "subheading", text: "2. The banner block" },
          {
            type: "paragraph",
            text: "Editors pick an application from a dropdown. The block is server-rendered: it looks up that application's active report, pulls the banner copy, and chooses a colour from the report type. A blank title or link falls back to a sensible default.",
          },
          {
            type: "table",
            head: ["Report type", "Banner variant"],
            rows: [
              { cells: ["Major or partial outage", "Red"] },
              { cells: ["Performance", "Yellow"] },
              { cells: ["Planned maintenance", "Blue"] },
            ],
          },
          {
            type: "paragraph",
            text: "The block and REST endpoint share one function for identifying active reports, keeping that rule in one place. I also reused the existing Banner Notice markup and collapse behaviour so the banner fits the rest of the site.",
          },
          {
            type: "subheading",
            text: "3. Live updates without a page reload",
          },
          {
            type: "paragraph",
            text: "The block always renders its markup, hidden when there's no active report, so the front end can reveal it later. A small script polls a new public REST endpoint every 10 seconds, hiding the banner when the report is resolved and updating its content when a new one goes active. The first poll runs immediately, in case the page was served from cache.",
          },
          {
            type: "paragraph",
            text: "Polling let me add frequent updates without introducing a push service. The endpoint sends no-cache headers so the script can check the current report status independently of the cached page.",
          },
          { type: "subheading", text: "4. Scheduling resolution per report" },
          {
            type: "paragraph",
            text: "My first version used a recurring five-minute cron sweep, which could leave a report active for several minutes past its due time. I replaced it with a one-time event scheduled for each report at its exact timestamp:",
          },
          {
            type: "list",
            items: [
              {
                lead: "Rescheduling on save",
                text: "Whenever the auto-resolve time changes, any pending event is cleared and a new one is scheduled. Clearing the field returns the report to manual resolution.",
              },
              {
                lead: "Defensive callback",
                text: "The event re-checks that the report is still active and due, then resolves it with the same call the manual action uses, so the existing French sync runs automatically.",
              },
              {
                lead: "Cleanup",
                text: "Resolving a report manually before its scheduled time removes the pending event.",
              },
              {
                lead: "One-time backfill",
                text: "A versioned migration schedules events for reports that already had a time set before the feature shipped.",
              },
            ],
          },
        ],
      },
      {
        heading: "The Outcome",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "10 s", label: "Banner status refresh" },
              { value: "~1 min", label: "Auto-resolve precision on WP VIP" },
              { value: "0", label: "Page edits needed during an incident" },
            ],
          },
          {
            type: "paragraph",
            text: "Staff can now publish a report once and have it appear on every page that embeds the banner for that application, updating and disappearing on its own.",
          },
          {
            type: "paragraph",
            text: "Planned maintenance can be scheduled to resolve itself to within about a minute, since WP-Cron on WP VIP runs roughly once a minute regardless of traffic.",
          },
          {
            type: "paragraph",
            text: "The feature follows the plugin's existing rules: resolution only happens from the English site, bilingual copy uses the established translation workflow, and schedules are re-registered on init because the plugin loads as an MU plugin, where activation hooks never fire.",
          },
        ],
      },
      {
        heading: "Engineering Takeaways",
        blocks: [
          {
            type: "paragraph",
            text: "Choosing polling over push was a deliberate trade-off. It isn't instant, but it delivered near-real-time behaviour with no new infrastructure and sidestepped a caching gap along the way.",
          },
          {
            type: "paragraph",
            text: "Moving from a cron sweep to per-report events showed the value of questioning a working first version: the sweep functioned, but its delay was built into the design.",
          },
          {
            type: "paragraph",
            text: "Reusing existing patterns (translation storage, one-way sync, banner markup, and the resolve call) kept the feature consistent with the rest of the plugin and reduced the room for bugs.",
          },
        ],
      },
    ],
  },
  "rbc-popularity": {
    label: "RBC · Popularity Sort",
    client: "RBC Insurance",
    title: "Sorting Bynder Assets by Popularity When the API Can't",
    focus: [
      "Backend Development",
      "Third-Party API Integration",
      "Caching Strategy",
    ],
    technologies: [
      "PHP",
      "WordPress",
      "Bynder API",
      "Gutenberg",
      "AJAX",
      "WP-Cron",
    ],
    sections: [
      {
        heading: "The Challenge",
        blocks: [
          {
            type: "paragraph",
            text: "The Sales Resource Centre's Asset Dropdown block lists forms, documents, and videos from Bynder, RBC Insurance's digital asset management platform, filtered by content type.",
          },
          {
            type: "paragraph",
            text: "The client wanted the most-used assets to appear first, ordered by a custom popularity score maintained in Bynder. However, Bynder's API can't sort by custom metaproperties, so the block could only return Bynder's default order.",
          },
        ],
      },
      {
        heading: "My Approach",
        blocks: [
          {
            type: "paragraph",
            text: "I moved the ordering into PHP, in three steps inside the block's data function:",
          },
          {
            type: "list",
            items: [
              {
                lead: "Fetch a pool",
                text: "When an option is selected, the AJAX handler requests up to 100 matching assets from Bynder, filtered by content type and any parent or language filter.",
              },
              {
                lead: "Sort in PHP",
                text: "The pool is sorted by popularity, highest first. Bynder returns scores as strings, so they're cast to integers before comparison.",
              },
              {
                lead: "Trim to the display count",
                text: "Only the top results (seven by default) are returned and rendered.",
              },
            ],
          },
          {
            type: "paragraph",
            text: "Most options match well under 100 assets, so the whole set is in the pool and the sort is exact. The pool only becomes a ceiling if a single option has more than 100 matches.",
          },
          {
            type: "paragraph",
            text: "Because popularity is the only sort mode, I kept the change entirely server-side. The block's editor, render, and front-end code stayed the same, and no new attributes were needed.",
          },
          { type: "subheading", text: "Keeping the data fresh" },
          {
            type: "paragraph",
            text: "Bynder responses already went through a cache layer, so the 100-asset fetch only reaches Bynder on a cache miss, and the sort itself is a cheap in-memory operation.",
          },
          {
            type: "paragraph",
            text: "An external script updates popularity scores monthly without notifying WordPress. I added a cache flush at the start of each month so subsequent requests can fetch the updated scores, sort them, and cache the results.",
          },
        ],
      },
      {
        heading: "The Outcome",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "100", label: "Candidate assets per option" },
              { value: "Top 7", label: "Most popular assets shown by default" },
              { value: "Monthly", label: "Cache refresh, matched to score updates" },
            ],
          },
          {
            type: "paragraph",
            text: "Each Asset Dropdown now shows the most popular resources from its fetched pool first, without extra setup for editors. The existing cache limits how often the larger asset request reaches Bynder.",
          },
          {
            type: "paragraph",
            text: "I documented two limits: a delayed monthly flush can leave older scores in the cache, and options with more than 100 matches are ranked only within the fetched pool.",
          },
        ],
      },
      {
        heading: "Engineering Takeaways",
        blocks: [
          {
            type: "paragraph",
            text: "Sorting in PHP solved the API limitation, but made the fetch limit important. I documented that limit so the team knows when a larger pool or pagination would be needed.",
          },
          {
            type: "paragraph",
            text: "Matching cache invalidation to how the data actually changes (monthly, and outside WordPress) kept the solution simple and avoided building a sync mechanism the upstream system couldn't support.",
          },
        ],
      },
    ],
  },
  "rbc-linked-assets": {
    label: "RBC · Linked Assets",
    client: "RBC Insurance",
    title: "Linking English and French Asset Versions in Search Results",
    focus: [
      "Frontend Development",
      "Bilingual UX",
      "Third-Party API Integration",
      "Performance",
    ],
    technologies: [
      "JavaScript",
      "WordPress",
      "Bynder API",
      "Gutenberg",
      "REST API",
    ],
    sections: [
      {
        heading: "The Challenge",
        blocks: [
          {
            type: "paragraph",
            text: "Many resources in the Sales Resource Centre exist in both English and French as separate Bynder assets. Search results showed each version on its own, with no way to jump from one to its counterpart.",
          },
          {
            type: "paragraph",
            text: "An earlier approach found related assets through additional calls to a single-asset endpoint and a separate resolve endpoint, adding requests for every result.",
          },
        ],
      },
      {
        heading: "My Approach",
        blocks: [
          {
            type: "paragraph",
            text: "I reworked the feature around two custom Bynder metaproperties that the client maintains on each asset: the related asset's URL and its language code. Because they're plain metaproperty values rather than a relational link field, they come back inline in the normal search response, so no extra requests are needed.",
          },
          {
            type: "paragraph",
            text: "For each result, the front end:",
          },
          {
            type: "list",
            items: [
              {
                text: "Splits both fields on commas, handling either a single counterpart or several.",
              },
              { text: "Pairs each URL with its language by index." },
              {
                text: "Renders a link for each pair after the result's own link, so an English result shows \"Open in English | Ouvrir en français\" and a French result shows the reverse.",
              },
            ],
          },
          {
            type: "paragraph",
            text: "Labels are tied to each document's language rather than translated by site locale, so a French document is always \"Ouvrir en français\" wherever it appears. The structure supports adding more languages later.",
          },
          {
            type: "paragraph",
            text: "I applied this everywhere search results appear: the Bynder Search block and the global header search dialog. In the dialog, I restructured the result card so the icon, title, and description remain one clickable link, with a separate actions row that only renders when a related link exists.",
          },
          {
            type: "paragraph",
            text: "The backend already passed the full Bynder object through to the front end, so the feature needed no PHP changes.",
          },
        ],
      },
      {
        heading: "The Outcome",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "0", label: "Extra API calls per result" },
              { value: "0", label: "Backend changes required" },
              { value: "2", label: "Search experiences updated" },
            ],
          },
          {
            type: "paragraph",
            text: "Advisors can now move between the English and French versions of a resource directly from search results, in both the search block and the header search.",
          },
          {
            type: "paragraph",
            text: "Replacing the lookup approach with inline data removed per-result requests entirely, and results without related data render exactly as before.",
          },
          {
            type: "paragraph",
            text: "I documented the data requirements for the client's content team: both language versions must reference each other, multi-value fields must stay in matching order, and the fields must remain plain values, since relational fields are stripped from search responses.",
          },
        ],
      },
      {
        heading: "Engineering Takeaways",
        blocks: [
          {
            type: "paragraph",
            text: "The best performance fix here was removing requests rather than speeding them up, by asking where the data could already live.",
          },
          {
            type: "paragraph",
            text: "A frontend feature driven by client-maintained data is only as reliable as that data, so documenting the data contract mattered as much as the code.",
          },
        ],
      },
    ],
  },
  "rbc-theme-audit": {
    label: "RBC · Theme Audit",
    client: "RBC Insurance",
    title: "Auditing WordPress Theme Dependencies Before a Design System Migration",
    focus: [
      "WordPress Architecture",
      "Codebase Audit",
      "Technical Documentation",
      "Design Systems",
    ],
    technologies: [
      "WordPress",
      "PHP",
      "theme.json",
      "ACF",
      "MultilingualPress",
      "Tealium",
    ],
    sections: [
      {
        heading: "The Challenge",
        blocks: [
          {
            type: "paragraph",
            text: "The RBC Insurance Sales Resource Centre runs on a child theme built on a parent theme shared across several RBC WordPress properties. The parent supplies navigation, core utilities, localization, and the legacy DVL design system.",
          },
          {
            type: "paragraph",
            text: "Over the project, much of the styling and functionality had moved into the child theme, but there was no single record of what was inherited, what was overridden, and what was new.",
          },
          {
            type: "paragraph",
            text: "With DVL due to be replaced by a new RBC-wide design system, the team needed a clear picture of these dependencies before the migration began.",
          },
        ],
      },
      {
        heading: "My Approach",
        blocks: [
          {
            type: "paragraph",
            text: "I reviewed both themes' setup, hooks, template tags, asset registration, and theme.json configuration, and wrote documentation aimed at both technical and non-technical stakeholders.",
          },
          {
            type: "subheading",
            text: "1. Explaining how overrides actually work",
          },
          {
            type: "list",
            items: [
              {
                lead: "Template-level overrides",
                text: "A child file with the same name and path as the parent's replaces it automatically.",
              },
              {
                lead: "Function-level overrides",
                text: "Because the child theme loads first, it can redeclare guarded parent functions under the same name. A child function with a different name overrides nothing: both exist, and only the one a template calls will render.",
              },
            ],
          },
          {
            type: "subheading",
            text: "2. Cataloguing inheritance, overrides, and extensions",
          },
          {
            type: "paragraph",
            text: "I mapped what the site inherits unchanged (menu locations, navigation utilities, localization lookups, walker classes, and the DVL library), what the child deliberately overrides (typography scale, content width, the analytics data layer, and per-template script removal), and what exists only in the child (reading time, related topics, sharing, article sorting, AJAX topic filtering, URL restructuring, new design components, and the features covered in the other RBC case studies).",
          },
          {
            type: "paragraph",
            text: "I also compared the two theme.json files setting by setting, noting which tokens are inherited, which are replaced, and which are additive.",
          },
          {
            type: "subheading",
            text: "3. Flagging risks with recommendations",
          },
          {
            type: "paragraph",
            text: "Rather than only describing the current state, I flagged places where behaviour may not match intent:",
          },
          {
            type: "list",
            items: [
              {
                lead: "Load-order conflicts",
                text: "Two cases where both themes set the same value or register an asset under the same name, so the result depends on load order rather than deliberate design. One of them currently leaves the parent's value in effect instead of the child's.",
              },
              {
                lead: "Out-of-proportion tokens",
                text: "The child fixes the content width at 1216px, but the related wide-width setting still derives from the parent's token.",
              },
              {
                lead: "Replaced font-size names",
                text: "The child replaces the parent's font-size scale, so existing content may still reference the old names.",
              },
            ],
          },
        ],
      },
      {
        heading: "The Outcome",
        blocks: [
          {
            type: "paragraph",
            text: "The team now has one reference showing what the Insurance theme inherits, what it changes, and which dependencies need further review before migration.",
          },
          {
            type: "paragraph",
            text: "The document ends with a scoped list of follow-up reviews: an ACF field comparison, a full file-by-file comparison, confirming which flyout menu version live templates use, a component-by-component audit of DVL versus child-owned styling, and an inventory of image and font assets. That way, open questions aren't lost before the design system migration.",
          },
        ],
      },
      {
        heading: "Engineering Takeaways",
        blocks: [
          {
            type: "paragraph",
            text: "In a parent/child setup, load order and naming decide more of the behaviour than they appear to, and a renamed function silently stops being an override.",
          },
          {
            type: "paragraph",
            text: "Being explicit about what was verified and what was inferred from project history made the document more trustworthy, and turned the gaps into a concrete plan for the next review.",
          },
        ],
      },
    ],
  },
};

export default caseStudiesEn;

/* ==========================================================================
   TaskAppIndex — 2026 Task Management Web Apps Interactive Logic & Dataset
   ========================================================================== */

(function () {
  'use strict';

  const ROLLOVER_META = {
    auto: { label: 'True Auto-Rollover', badgeClass: 'badge-auto', rank: 1 },
    ai: { label: 'AI Calendar Reschedule', badgeClass: 'badge-ai', rank: 2 },
    prompt: { label: '1-Click / Daily Prompt', badgeClass: 'badge-prompt', rank: 3 },
    manual: { label: 'Automation / Manual', badgeClass: 'badge-manual', rank: 4 },
  };

  const TRACK_META = {
    'rollover-planner': 'Daily Planner / Rollover',
    mainstream: 'Mainstream Task Manager',
    'workspace-oss': 'Workspace / Indie / OSS',
  };

  const APPS = [
    {
      id: 'amazing-marvin',
      name: 'Amazing Marvin',
      url: 'https://amazingmarvin.com',
      track: 'rollover-planner',
      rolloverType: 'auto',
      rolloverShort: 'Toggleable true automatic rollover for day-scheduled tasks',
      rolloverDetail:
        'Enable the "Rollover Scheduled Tasks" strategy to automatically carry unfinished past-day tasks into Today. Supports procrastination counters, daily reviews, or auto-backlogging. Caveat: hard clock-timed tasks do not auto-rollover by default.',
      subtasksShort: 'Dual: task checklists + unlimited nested Projects/Subprojects',
      subtasksDetail:
        'Offers both checklists inside tasks (roll over bundled with parent) and unlimited nested Categories → Projects → Subprojects where child tasks schedule and roll over independently.',
      categoriesShort: 'Infinite nested Categories → Projects → Subprojects, Labels, Smart Lists',
      platformsShort: 'Web, macOS, Win, Linux; Rebuilt iOS & Android; Local-cache offline',
      platformsDetail:
        'Full Web, macOS, Windows, Linux, Apple Watch, plus newly rebuilt native iOS & Android apps (v1.72+) with widgets, calendar view, habits, and AI Braindump. Local-cache offline sync.',
      rating: 8.5,
      priceMonthly: 8,
      priceDisplay: '$8/mo annual ($96/yr) or $12/mo',
      priceDetail: 'No free plan (14-day trial, no CC). $8/mo annual ($96/yr), $12/mo monthly, ~$300 lifetime. 50% student discount & pay-what-you-can policy.',
      hasFree: false,
      nestedSubtasks: true,
      strongMobile: true,
      strongOffline: true,
      tags: ['adhd', 'customizable', 'linux', 'lifetime', 'rollover', 'nested', 'widgets'],
      pros: [
        'Only app combining true auto-rollover, infinite nesting, and strong native mobile',
        'Newly rebuilt native iOS & Android apps with widgets & AI Braindump',
        '100+ toggleable workflow strategies; supports Linux and lifetime license',
      ],
      cons: [
        'Steep initial customization rabbit hole; desktop UI feels utilitarian',
        'Clock-timed tasks do not auto-rollover by default (day-scheduled tasks do)',
        'No permanent free tier',
      ],
      topPick: {
        kicker: 'Best Overall (True Auto-Rollover)',
        why: 'Combines native automatic rollover, unlimited nested categories/projects + checklists, and rebuilt native mobile apps at $8/mo annual.',
        tradeoff: 'Initial setup takes tinkering; clock-timed tasks do not auto-rollover by default.',
      },
    },
    {
      id: 'ticktick',
      name: 'TickTick',
      url: 'https://ticktick.com',
      track: 'mainstream',
      rolloverType: 'prompt',
      rolloverShort: '1-click "Postpone" all overdue + "Plan Your Day" prompt',
      rolloverDetail:
        'Overdue tasks stay visible in Today (grouped by date) with a 1-click "Postpone" button to move all overdue tasks to Today. Also includes an interactive "Plan Your Day" daily prompt and a Suggested/Long-Overdue triage view.',
      subtasksShort: 'Dual: 5-level nested Subtasks (dated) + in-note Checklists',
      subtasksDetail:
        'Supports true multi-level subtasks (up to 5 levels deep with independent due dates, reminders, and tags) AND flat in-note checklists (19 items free / 199 paid) on both Free and Premium.',
      categoriesShort: 'Folders (1-level) → Lists → Sections, Tags (1-level), Smart Filters, Colors',
      platformsShort: 'Web, macOS, Win, Linux; Strong iOS, Android, Watch; Native offline',
      platformsDetail:
        'Web app plus fast native macOS, Windows, Linux, iOS, iPadOS, Android, Apple Watch, and Wear OS apps. Full local-cache offline mode on desktop and mobile.',
      rating: 9.0,
      priceMonthly: 0,
      paidPriceMonthly: 4.17,
      priceDisplay: 'Free / $49.99/yr (~$4.17/mo)',
      priceDetail: 'Generous Free tier (9 lists, 99 tasks/list, reminders, nested subtasks, Pomodoro). Premium: $49.99/yr (~$4.17/mo) or $4.99/mo adds 299 lists, full Calendar/Timeline views, custom filters.',
      hasFree: true,
      nestedSubtasks: true,
      strongMobile: true,
      strongOffline: true,
      tags: ['pomodoro', 'habits', 'calendar', 'eisenhower', 'linux', 'free', 'nested'],
      pros: [
        'Best feature-per-dollar balance: tasks, calendar, Pomodoro, habits, Eisenhower Matrix',
        '1-click Postpone + Plan Your Day gives fast rollover without silent clutter',
        'Supports both 5-level dated subtasks and lightweight checklists on Free tier',
      ],
      cons: [
        'No silent automatic midnight rollover toggle',
        'Folders and tags are single-level only',
        'Annual Premium price increased from $35.99 to $49.99/yr',
      ],
      topPick: {
        kicker: 'Best Mainstream All-Rounder',
        why: 'Fast 1-click Postpone + Plan Your Day, 5-level subtasks + checklists, folders/tags, calendar/Pomodoro, and great free tier.',
        tradeoff: 'Requires 1 click to shift overdue tasks rather than silent midnight rollover.',
      },
    },
    {
      id: 'todoist',
      name: 'Todoist',
      url: 'https://todoist.com',
      track: 'mainstream',
      rolloverType: 'prompt',
      rolloverShort: '1-click "Reschedule" all overdue + Smart Reschedule (API/Doify for auto)',
      rolloverDetail:
        'Overdue items sit in a dedicated Overdue block at the top of Today/Upcoming. One click on "Reschedule" shifts all overdue tasks to Today (plus Smart Reschedule & relative recurring `every! day`). True silent midnight rollover is achievable via Doify, Zapier/Make, or REST API.',
      subtasksShort: '5-level nested Subtasks with independent due/recurring dates',
      subtasksDetail:
        'Up to 5 levels of nested subtasks. Every subtask is a full task supporting independent due dates, recurring schedules, priorities, and labels.',
      categoriesShort: 'Projects (3-level nested), Sections, Labels, Custom Filters, Colors',
      platformsShort: 'Web, macOS, Win, Linux; Strong iOS, Android, Watch; Native offline',
      platformsDetail:
        'Web, native macOS, Windows, Linux, iOS, iPadOS, Android, Apple Watch, Wear OS, Gmail/Outlook plugins. Native desktop & mobile work offline; Web app requires internet.',
      rating: 9.5,
      priceMonthly: 0,
      paidPriceMonthly: 5,
      priceDisplay: 'Free / $5/mo annual ($60/yr)',
      priceDetail: 'Free: 5 active projects, 3 filters, 3 labels, no custom reminders/calendar view. Pro (updated Dec 2025): $5/mo annual ($60/yr) or $7/mo monthly unlocks 300 projects, Deadlines, Calendar layout, reminders.',
      hasFree: true,
      nestedSubtasks: true,
      strongMobile: true,
      strongOffline: true,
      tags: ['nlp', 'deadlines', 'linux', 'api', 'reliable', 'nested', 'free'],
      pros: [
        'Gold standard for reliability (18+ years), sync speed, and natural-language input',
        'Deep 5-level subtasks with independent due dates + 3-level nested projects',
        'Deadlines feature cleanly separates "do date" from hard deadlines',
      ],
      cons: [
        'No built-in silent auto-rollover toggle (requires Doify or API/Zapier)',
        'Strict free tier (5 projects, no reminders or calendar layout)',
        'Web app requires an active internet connection',
      ],
      topPick: {
        kicker: 'Best Reliability & Polish',
        why: 'Unbeatable natural-language entry, 1-click bulk overdue Reschedule, 5-level dated subtasks, and rock-solid sync across every OS.',
        tradeoff: 'Strict 5-project free cap; silent midnight rollover requires a 3rd-party tool like Doify.',
      },
    },
    {
      id: 'sunsama',
      name: 'Sunsama',
      url: 'https://sunsama.com',
      track: 'rollover-planner',
      rolloverType: 'auto',
      rolloverShort: 'True midnight auto-rollover + day counter + configurable auto-archive',
      rolloverDetail:
        'Incomplete tasks automatically carry over to the next day at midnight with a consecutive day-count badge and daily progress breadcrumbs. Includes an Auto-Archive safety net to sweep chronically neglected tasks out of Today, plus guided morning/evening rituals.',
      subtasksShort: 'Native 1-level checklist (individually timeable; no independent cal block)',
      subtasksDetail:
        'Single-level native subtasks with individual time tracking. Cannot time-block individual subtasks directly on the calendar (must 1-click convert to standalone task).',
      categoriesShort: 'Color-coded Channels (Work, Personal, Projects) + Weekly Objectives',
      platformsShort: 'Web, macOS, Win, Linux; Companion iOS & Android (weak offline)',
      platformsDetail:
        'Full Web, macOS, Windows, and Linux apps. Native iOS & Android apps exist but are companion-oriented (best for capture & checking off tasks; weak offline & desktop setup required).',
      rating: 9.5,
      priceMonthly: 17,
      priceDisplay: '$17/mo annual ($204/yr) or $22/mo',
      priceDetail: 'No free tier. 14-day free trial (no credit card required). $17/mo billed annually ($204/yr) or $22/mo billed monthly.',
      hasFree: false,
      nestedSubtasks: false,
      strongMobile: false,
      strongOffline: false,
      tags: ['calm', 'time-blocking', 'ritual', 'linux', 'rollover', 'integrations'],
      pros: [
        'Best-in-class midnight auto-rollover UX with day counter & auto-archive safety net',
        'Calm, distraction-free daily planning & shutdown rituals',
        'Deep integrations with Notion, Asana, Jira, Linear, Todoist, Gmail, and Slack',
      ],
      cons: [
        'Expensive ($17–$22/mo) with no free plan',
        'Mobile app is companion-focused rather than a full standalone planner',
        'Subtasks are single-level and cannot be time-blocked individually',
      ],
      topPick: {
        kicker: 'Best Calm Daily Planner',
        why: 'Gold-standard midnight auto-rollover with day-count badges, auto-archive safety net, color-coded Channels, and serene UI.',
        tradeoff: 'Premium price ($17/mo annual) and companion-focused mobile experience.',
      },
    },
    {
      id: 'twos',
      name: 'Twos',
      url: 'https://twosapp.com',
      track: 'workspace-oss',
      rolloverType: 'auto',
      rolloverShort: 'True native auto-rollover for daily to-dos + manual carry-over button',
      rolloverDetail:
        'Built around daily lists ("Today"). Any unfinished to-do (`[]`) automatically carries over to the next day so nothing slips through. Calendar-bound reminders on specific future dates stay pinned to their date.',
      subtasksShort: 'Sublists (nested lists; not rigid standalone dated subtasks)',
      subtasksDetail:
        'Uses nested Sublists under lists or headings to group sub-items—fast and flexible, though less structured than enterprise parent-child task objects with separate due dates.',
      categoriesShort: 'Days, Lists, Sublists, Bookmarks, inline #hashtags, AI search',
      platformsShort: 'Web, macOS, Win, Linux; iOS, Android, Watch; Strong offline',
      platformsDetail:
        'Rebuilt "NewTwos" platform runs cleanly across Web, macOS, Windows, Linux, iOS, Android, Apple Watch, and Wear OS. Strong offline caching and background sync.',
      rating: 8.5,
      priceMonthly: 0,
      paidPriceMonthly: 3.33,
      priceDisplay: 'Free forever / Plus $39.99/yr',
      priceDetail: 'Free forever includes unlimited daily capture, automatic rollover, offline mode, and cross-device sync. Twos Plus: $4.99/mo, $39.99/yr, or $199 lifetime.',
      hasFree: true,
      nestedSubtasks: false,
      strongMobile: true,
      strongOffline: true,
      tags: ['free', 'rollover', 'bullet-journal', 'offline', 'lifetime', 'linux'],
      pros: [
        'True automatic next-day rollover included on the Free Forever tier',
        'Fast atomic capture across Web, Desktop, Mobile, and smartwatches',
        'Strong offline support and affordable $199 lifetime option',
      ],
      cons: [
        'Sublists are lighter than true multi-level subtasks with independent due dates',
        'Chronological "Things" model takes adjustment if you prefer rigid folders',
      ],
      topPick: {
        kicker: 'Best Free Native Auto-Rollover',
        why: 'Free forever core plan with true automatic rollover, full laptop + mobile + watch support, and strong offline caching.',
        tradeoff: 'Uses lightweight Sublists and #hashtags rather than deep subtask hierarchies.',
      },
    },
    {
      id: 'super-productivity',
      name: 'Super Productivity',
      url: 'https://super-productivity.com',
      track: 'workspace-oss',
      rolloverType: 'prompt',
      rolloverShort: 'Intentional "Overdue → Add to Today" daily prompt (1-click pull)',
      rolloverDetail:
        'Built for conscious timeboxing. Unfinished tasks from earlier days surface in an Overdue / "Add to Today" prompt during your daily review so you pull them into Today in 1 click instead of blind pile-ups.',
      subtasksShort: 'Native 1-level subtasks with independent time estimates & tracking',
      subtasksDetail:
        'Clean native subtasks supported across Web, Desktop, and Mobile, complete with per-subtask time tracking and Pomodoro integration.',
      categoriesShort: 'Folders → Projects → Tasks, Color Tags, Kanban, Eisenhower Matrix',
      platformsShort: 'Web, macOS, Win, Linux; iOS & Android; True offline-first everywhere',
      platformsDetail:
        'Web app, native macOS/Windows/Linux, and native iOS/Android (Play Store & F-Droid). True local-first offline read/write on ALL platforms including Web. Optional free E2EE SuperSync, WebDAV, or Dropbox sync.',
      rating: 9.0,
      priceMonthly: 0,
      priceDisplay: '100% Free & Open Source',
      priceDetail: 'MIT-licensed open-source software with zero paywalls or tracking. Free E2EE SuperSync (also self-hostable via Docker), WebDAV, or Dropbox sync.',
      hasFree: true,
      nestedSubtasks: false,
      strongMobile: true,
      strongOffline: true,
      tags: ['open-source', 'free', 'privacy', 'offline', 'pomodoro', 'time-tracking', 'linux', 'jira', 'github'],
      pros: [
        '100% free, MIT open-source, no vendor lock-in, privacy-first with E2EE sync',
        'True local-first offline capability on every platform—even in the browser',
        'Built-in Pomodoro, time tracking, Kanban, Eisenhower Matrix, Jira/GitHub sync',
      ],
      cons: [
        'Requires a quick 2-minute sync setup (SuperSync/WebDAV/Dropbox)',
        'Uses an intentional daily prompt rather than silent midnight rollover',
        'Developer/utility aesthetic rather than luxury consumer polish',
      ],
      topPick: {
        kicker: 'Best Free Open-Source & Offline',
        why: '100% free MIT open-source with true offline-first support everywhere, E2EE sync, native subtasks, folders/tags, and daily overdue triage.',
        tradeoff: 'Prompts daily review instead of silent rollover; requires 2-minute sync setup.',
      },
    },
    {
      id: 'morgen',
      name: 'Morgen',
      url: 'https://morgen.so',
      track: 'rollover-planner',
      rolloverType: 'prompt',
      rolloverShort: 'Pinned Overdue list (keeps original due date) + AI Planner & Frames',
      rolloverDetail:
        'Intentionally preserves original due dates rather than silently rewriting them. Missed tasks pin to the top Overdue list, and Morgen AI Planner recommends new time-blocks inside your ideal-week Frames for 1-click approval.',
      subtasksShort: 'Native subtasks across all devices; Pro time-blocks subtasks individually',
      subtasksDetail:
        'Standout feature: on Morgen Pro, individual subtasks can be dragged and time-blocked directly onto your calendar independently of their parent task.',
      categoriesShort: 'Unlimited Lists, Frames (ideal week blocks), external integration tags',
      platformsShort: 'Web, macOS, Win, Linux; Strong iOS, iPadOS & Android split-screen',
      platformsDetail:
        'Web, macOS, Windows, Linux (Snap x86_64), plus strong native iOS, iPadOS, and Android apps with split-screen drag-and-drop time-blocking and Up Next widgets.',
      rating: 9.0,
      priceMonthly: 15,
      priceDisplay: '$15/mo annual or $30/mo',
      priceDetail: 'No permanent free tier (14-day trial, no CC). $15/mo billed annually or $30/mo monthly. Teams from $10/seat/mo annual. ~25% student/academic discount.',
      hasFree: false,
      nestedSubtasks: false,
      strongMobile: true,
      strongOffline: false,
      tags: ['calendar', 'time-blocking', 'ai', 'linux', 'ipad', 'caldav', 'icloud'],
      pros: [
        'Best multi-calendar engine (Google, Outlook, iCloud, Fastmail, CalDAV)',
        'Individual subtasks can be time-blocked directly on the calendar',
        'Excellent iPad, foldable, mobile, and Linux parity',
      ],
      cons: [
        'No silent midnight rollover (uses Overdue list + AI Planner)',
        'Expensive monthly rate ($30/mo) unless billed annually ($15/mo)',
        'Native task tagging is lighter unless synced with Todoist/Notion/ClickUp',
      ],
    },
    {
      id: 'akiflow',
      name: 'Akiflow',
      url: 'https://akiflow.com',
      track: 'rollover-planner',
      rolloverType: 'prompt',
      rolloverShort: 'Auto-Overdue queue (1 hr past end) + Daily Planning Ritual & Aki AI',
      rolloverDetail:
        'Missed tasks automatically move into Today’s Overdue section 1 hour past their scheduled end time and remain pinned until triaged via the Daily Planning Ritual, keyboard shortcuts, or Aki AI.',
      subtasksShort: 'Native subtasks (parent-level rollover; task ↔ subtask conversion)',
      subtasksDetail:
        'Native subtasks live inside parent cards with easy task-to-subtask conversion. Partially completed parents roll over with finished subtasks preserved.',
      categoriesShort: 'Folders, Projects, Lists, Tags/Labels + Universal Inbox',
      platformsShort: 'Web, macOS, Win; Companion-first iOS, Android & Watch (no Linux app)',
      platformsDetail:
        'Blazing-fast Web, macOS, and Windows clients. Native iOS, Android, and smartwatch apps sync in real time, but desktop is expected for setup and heavy time-blocking.',
      rating: 8.5,
      priceMonthly: 19,
      priceDisplay: '$19/mo annual ($228/yr) or $34/mo',
      priceDetail: 'No free plan (7-day trial, credit card required). $19/mo annual ($228/yr) or $34/mo monthly. 40% student/researcher discount.',
      hasFree: false,
      nestedSubtasks: false,
      strongMobile: false,
      strongOffline: false,
      tags: ['keyboard', 'universal-inbox', 'time-blocking', 'ai', 'integrations'],
      pros: [
        'Fastest keyboard command bar & Universal Inbox (Slack, Gmail, Notion, Linear, Jira)',
        'Clear Overdue queue + rollover tracking highlights chronic procrastination',
        'Sleek, modern desktop/web UI with active AI velocity',
      ],
      cons: [
        'Steep price ($19–$34/mo) and credit-card-gated 7-day trial',
        'Mobile app feels secondary to desktop; no native Linux client',
      ],
    },
    {
      id: 'motion',
      name: 'Motion',
      url: 'https://usemotion.com',
      track: 'rollover-planner',
      rolloverType: 'ai',
      rolloverShort: 'Real-time AI auto-rescheduling into open calendar slots before deadlines',
      rolloverDetail:
        'Continuously recalculates your calendar capacity and automatically reshuffles unfinished or interrupted task blocks into the next available slots before deadlines, warning you if a deadline becomes impossible.',
      subtasksShort: 'Weak traditional subtasks (Project Tasks + Dependencies + description checklists)',
      subtasksDetail:
        'Built around Projects with linked Tasks and Dependencies rather than nested checklist subtasks. Description checklists cannot be independently AI-scheduled.',
      categoriesShort: 'Workspaces, Projects, Labels, Custom Fields, strict Priorities',
      platformsShort: 'Web, macOS, Win; Restricted companion-only iOS & Android',
      platformsDetail:
        'Web, macOS, and Windows offer full controls. Native iOS & Android apps are strictly companions for viewing your schedule, checking off tasks, and voice/quick capture.',
      rating: 8.5,
      priceMonthly: 29,
      priceDisplay: '$29/mo annual ($348/yr) or $49/mo',
      priceDetail: 'No free plan (7-day trial, credit card required). Solo Pro AI: $29/mo annual or $49/mo monthly (includes AI credits). Teams from $19/seat/mo annual.',
      hasFree: false,
      nestedSubtasks: false,
      strongMobile: false,
      strongOffline: false,
      tags: ['ai', 'auto-schedule', 'calendar', 'deadlines', 'dependencies'],
      pros: [
        'Most aggressive hands-off dynamic calendar reshuffling when meetings disrupt your day',
        'Strong project dependencies and proactive deadline-risk alerts',
      ],
      cons: [
        'Very expensive for solo users ($29–$49/mo + AI credit limits)',
        'Clunky if you want simple nested subtasks; restricted companion mobile app',
        'Automated reshuffling can feel chaotic if you prefer manual schedule control',
      ],
    },
    {
      id: 'teuxdeux',
      name: 'TeuxDeux',
      url: 'https://teuxdeux.com',
      track: 'rollover-planner',
      rolloverType: 'auto',
      rolloverShort: 'True midnight auto-rollover (signature core feature; zero clicks)',
      rolloverDetail:
        'Any unchecked task silently rolls over to the next day at midnight by default—zero configuration, zero rituals. Includes a mobile "Swipe to Tomorrow" gesture.',
      subtasksShort: 'Minimalist only: Markdown [ ] checklists inside Notes (no nesting/dates)',
      subtasksDetail:
        'Checklists exist only as Markdown brackets inside a task’s Notes popover—no multi-level nesting, no independent dates, and limited mobile note editing.',
      categoriesShort: 'Custom Tabs, bottom "Someday" lists, color highlighting (no tags)',
      platformsShort: 'Web-only on desktop (PWA); Solid minimalist iOS & Android apps',
      platformsDetail:
        'No native macOS or Windows desktop app (runs cleanly as a web app / browser PWA). Dedicated native iOS (iPhone/iPad) and Android apps mirror the clean list flow.',
      rating: 9.0,
      priceMonthly: 3,
      priceDisplay: '$3/mo annual ($36/yr) or $4/mo',
      priceDetail: 'No permanent free tier (7-day free trial, no credit card). $3/mo billed annually ($36/yr) or $4/mo monthly.',
      hasFree: false,
      nestedSubtasks: false,
      strongMobile: true,
      strongOffline: false,
      tags: ['minimalist', 'rollover', 'affordable', 'simple'],
      pros: [
        'Cheapest paid app ($3/mo annual) with 15+ years of proven reliability',
        'Effortless automatic midnight rollover with zero learning curve',
      ],
      cons: [
        'Bare-bones subtasks (Markdown notes only) and no tags or deep categories',
        'No calendar time-blocking and no native desktop app',
      ],
    },
    {
      id: 'anydo',
      name: 'Any.do',
      url: 'https://any.do',
      track: 'mainstream',
      rolloverType: 'prompt',
      rolloverShort: 'Guided "Any.do Moment" / Plan My Day prompt walks through overdue items',
      rolloverDetail:
        'Overdue tasks stay flagged under Today and in red on the Calendar. The daily "Moment" ritual walks through leftover tasks item-by-item so you tap to do Today, reschedule, or complete.',
      subtasksShort: 'Single-level checklist only (no independent dates or reminders)',
      subtasksDetail:
        'Subtasks are strictly flat checklist rows inside a task—official docs confirm subtasks cannot have independent due dates or reminders.',
      categoriesShort: 'Lists, Kanban Boards (Teams/Family), Color Tags (Premium-only)',
      platformsShort: 'Web, macOS, Win; iOS, Android, Watch; Limited offline',
      platformsDetail:
        'Full cross-platform sync across Web, macOS, Windows, iOS, Android, and smartwatches. Cloud-heavy architecture with limited offline caching.',
      rating: 7.5,
      priceMonthly: 0,
      paidPriceMonthly: 4.99,
      priceDisplay: 'Free / $4.99/mo annual ($7.99/mo)',
      priceDetail: 'Free tier includes unlimited lists & My Day, but paywalls recurring tasks and color tags. Premium: $4.99/mo annual or $7.99/mo monthly.',
      hasFree: true,
      nestedSubtasks: false,
      strongMobile: true,
      strongOffline: false,
      tags: ['whatsapp', 'family', 'grocery', 'daily-prompt', 'free'],
      pros: [
        'Polished guided daily planning ritual ("Moment") and WhatsApp reminders',
        'Strong shared family/grocery list experience',
      ],
      cons: [
        'Basic staples like recurring tasks and color tags require Premium',
        'Flat checklist subtasks without due dates; limited offline mode',
      ],
    },
    {
      id: 'remember-the-milk',
      name: 'Remember The Milk',
      url: 'https://rememberthemilk.com',
      track: 'mainstream',
      rolloverType: 'prompt',
      rolloverShort: '1-click global "Postpone" + Shift+P + Postpone Counter (MilkScript/Zapier)',
      rolloverDetail:
        'In the date-grouped Today view, a global "Postpone" link shifts all overdue tasks to Today in 1 click. Uniquely tracks a Postpone Counter (`postponed:>3`) to flag chronic procrastination. Pro unlocks MilkScript for batch shifts.',
      subtasksShort: 'Pro-only: up to 3 levels deep with independent dates (display quirk)',
      subtasksDetail:
        'Subtasks require Pro ($49.99/yr). Supports 3 levels with independent dates, but parent & child never display simultaneously in the same Smart List view.',
      categoriesShort: 'Lists, elite boolean Smart Lists, Color Tags (Pro), Locations',
      platformsShort: 'Web, macOS, Win; iOS & Android; Desktop, Mobile & Web offline (Pro)',
      platformsDetail:
        '20+ year veteran across Web, macOS, Windows, iOS, and Android. Uniquely supports offline mode even in the Web app on Pro.',
      rating: 7.5,
      priceMonthly: 0,
      paidPriceMonthly: 4.17,
      priceDisplay: 'Free / Pro $49.99/yr (annual only)',
      priceDetail: 'Free tier omits subtasks, color tags, and web offline. Pro is $49.99/yr (annual billing only) and unlocks subtasks, color tags, MilkScript, and web offline.',
      hasFree: true,
      nestedSubtasks: true,
      strongMobile: true,
      strongOffline: true,
      tags: ['gtd', 'keyboard', 'smart-lists', 'offline', 'procrastination', 'free'],
      pros: [
        '20+ year track record, fastest keyboard navigation, and unique Postpone Counter',
        'Unmatched boolean Smart List queries and offline Web app (Pro)',
      ],
      cons: [
        'Subtasks and color tags are locked behind the $49.99/yr annual-only Pro plan',
        'Utilitarian UI; parent/subtask visibility and postponing quirks',
      ],
    },
    {
      id: 'superlist',
      name: 'Superlist',
      url: 'https://superlist.com',
      track: 'mainstream',
      rolloverType: 'manual',
      rolloverShort: 'Manual only — overdue appears in Today, but NO 1-click bulk reschedule',
      rolloverDetail:
        'Today aggregates tasks due today alongside overdue items (keeping original past dates). Lacks silent auto-rollover and still lacks a 1-click "Bulk Reschedule all overdue" button.',
      subtasksShort: 'Infinite nesting (tasks, subtasks, sublists) + progress bars & docs',
      subtasksDetail:
        'Infinite nesting with dynamic completion progress bars, rich Notion-like document notes, images, assignees, due dates, and comments inside every task.',
      categoriesShort: 'Lists, Sublists, Folders, Personal/Work workspaces, Labels/Tags',
      platformsShort: 'Web, macOS, iOS, Android (Windows via Web/PWA); Queued offline',
      platformsDetail:
        'Native macOS, iOS, and Android apps plus modern Web/PWA (Windows desktop is web-first). Supports offline editing with queued sync.',
      rating: 8.0,
      priceMonthly: 0,
      paidPriceMonthly: 4.92,
      priceDisplay: 'Free / Basic ~$5/mo ($59/yr)',
      priceDetail: 'Free: unlimited tasks, capped at 5 lists. Basic: ~$5/mo annual ($59/yr) for unlimited lists & integrations. Super AI tier: ~$17–21/mo ($199/yr).',
      hasFree: true,
      nestedSubtasks: true,
      strongMobile: true,
      strongOffline: false,
      tags: ['modern-ui', 'docs', 'nested', 'voice', 'wunderlist', 'free'],
      pros: [
        'One of the cleanest, most modern UIs (built by Wunderlist founders)',
        'Infinite subtask nesting combined seamlessly with rich document pages',
      ],
      cons: [
        'No auto-rollover and no 1-click bulk overdue reschedule button',
        'Strict 5-list free cap; AI tier is steep ($199/yr)',
      ],
    },
    {
      id: 'routine',
      name: 'Routine',
      url: 'https://routine.co',
      track: 'rollover-planner',
      rolloverType: 'manual',
      rolloverShort: 'Manual only — missed items sit in Overdue view for drag-and-drop',
      rolloverDetail:
        'No automatic daily rollover. Unfinished tasks move into the Overdue view alongside Today, Upcoming, and Unplanned until you manually reschedule or drag them onto your calendar.',
      subtasksShort: 'Native subtasks inside tasks/projects (mobile lags desktop)',
      subtasksDetail:
        'Clean native subtasks on desktop/web; complex subtask manipulation on mobile trails desktop parity.',
      categoriesShort: 'Projects, Labels, Custom Databases, Universal Inbox',
      platformsShort: 'Web, macOS, Win, Linux; iOS & Android (mobile parity lags desktop)',
      platformsDetail:
        'Broad OS coverage across Web, macOS, Windows, Linux, iOS, iPadOS, Android, and smartwatches, with offline support on free tier. Desktop remains faster and more complete than mobile.',
      rating: 8.0,
      priceMonthly: 0,
      paidPriceMonthly: 5,
      priceDisplay: 'Free / Personal $5/mo annual',
      priceDetail: 'Generous Free tier (tasks, calendars, notes, offline, 250 AI credits). Personal: $5/mo annual ($8/mo); Pro: $10/mo annual ($12/mo).',
      hasFree: true,
      nestedSubtasks: false,
      strongMobile: false,
      strongOffline: true,
      tags: ['all-in-one', 'notes', 'calendar', 'free', 'linux'],
      pros: [
        'Rare daily planner with a genuine Free tier and affordable $5/mo upgrade',
        'Sleek minimalist workspace unifying tasks, calendar, and meeting notes',
      ],
      cons: [
        'No native auto-rollover or aggressive AI rescheduling',
        'Mobile app parity lags behind desktop',
      ],
    },
    {
      id: 'bydesign',
      name: 'ByDesign',
      url: 'https://bydesign.io',
      track: 'rollover-planner',
      rolloverType: 'manual',
      rolloverShort: 'Interactive / AI-assisted rescheduling (drag-and-drop or ask AI)',
      rolloverDetail:
        'Unfinished tasks persist across Daily, Weekly, and Someday lists without vanishing; you manually drag them forward or ask the AI assistant (text/voice) to reorganize your day.',
      subtasksShort: 'Native subtasks, notes, and nested pages inside tasks/projects',
      subtasksDetail:
        'Supports native subtasks alongside Notion-lite nested pages, habits, Pomodoro, and Kanban boards.',
      categoriesShort: 'Categories (Work/Personal/School), Nested Pages, Projects, Tags, Goals',
      platformsShort: 'Web, macOS, Win; Good full-featured native iOS, iPadOS & Android',
      platformsDetail:
        'Web, macOS, Windows, and full-featured native iOS (iPhone/iPad) and Android apps with widgets and bi-directional Google/Outlook/Apple calendar sync.',
      rating: 7.5,
      priceMonthly: 5.75,
      priceDisplay: 'Pro $5.75/mo annual ($69/yr)',
      priceDetail: 'No free tier (7-day trial, no CC). Pro: $5.75/mo annual ($8/mo); AI: $9.92/mo annual ($15/mo); AI Plus: $16.58/mo annual ($20/mo).',
      hasFree: false,
      nestedSubtasks: true,
      strongMobile: true,
      strongOffline: false,
      tags: ['visual', 'adhd', 'habits', 'notes', 'kanban', 'pomodoro'],
      pros: [
        'Affordable visual all-in-one combining tasks, pages, habits, and calendar sync',
        'Strong native mobile/tablet parity with widgets',
      ],
      cons: [
        'No silent automatic next-day rollover by default',
        'Younger platform with occasional sync/recurring-task edge cases',
      ],
    },
    {
      id: 'clickup',
      name: 'ClickUp',
      url: 'https://clickup.com',
      track: 'workspace-oss',
      rolloverType: 'manual',
      rolloverShort: 'Automation-based (relative-date rule `trigger + 1d`; Free quota caps out)',
      rolloverDetail:
        'Can achieve true daily rollover via ClickUp Automations (Trigger: Due date arrives → Change due date to "On trigger date + 1 day", scope: Tasks & subtasks). However, Free caps automations at 100 actions/month—paid Core/Business is required for daily rollover.',
      subtasksShort: 'Best-in-class: up to 7 nested levels + auto-remap dates + Checklists',
      subtasksDetail:
        'Up to 7 levels of nested subtasks (1,000 per parent), "Remap Subtask Due Dates" ClickApp, plus up to 250 Checklists per task.',
      categoriesShort: 'Workspace → Space → Folder → List → Tags, Custom Fields, 15+ Views',
      platformsShort: 'Web, macOS, Win, Linux; iOS & Android (offline is create-only)',
      platformsDetail:
        'Web, macOS, Windows, Linux, iOS, Android. Major caveat: Offline Mode only allows viewing cached items and creating new top-level tasks—you CANNOT edit existing tasks or create subtasks offline.',
      rating: 8.0,
      priceMonthly: 0,
      paidPriceMonthly: 9,
      priceDisplay: 'Free / Core ~$9/mo annual',
      priceDetail: 'Free Forever (unlimited tasks/subtasks, 100 automation actions/mo). Core: ~$9/mo annual (1,000 auto/mo); Business: ~$17/mo annual (10,000 auto/mo).',
      hasFree: true,
      nestedSubtasks: true,
      strongMobile: false,
      strongOffline: false,
      tags: ['nested', 'automation', 'workspace', 'gantt', 'kanban', 'free'],
      pros: [
        'Deepest subtask nesting (7 levels) and organizational hierarchy on the market',
        'Native automation can build real next-day rollover on paid tiers',
      ],
      cons: [
        'Heavy, complex UI for solo personal task management',
        'Free 100/mo automation cap breaks daily rollover quickly',
        'Severely limited offline mode (no editing existing tasks offline)',
      ],
    },
    {
      id: 'notion',
      name: 'Notion',
      url: 'https://notion.so',
      track: 'workspace-oss',
      rolloverType: 'manual',
      rolloverShort: 'No native auto-rollover (use `Due ≤ Today` view, button, or Zapier/n8n)',
      rolloverDetail:
        'Native database automations cannot run scheduled relative-date logic (`Due < Today → set Today`). Workarounds: filtered Today views (`Due ≤ Today`), manual batch buttons, or external n8n/Zapier cron scripts.',
      subtasksShort: 'Infinite nested relational sub-items + Rollups + Dependencies',
      subtasksDetail:
        'Powerful database sub-items with infinite nesting, automatic progress rollups, dependencies, and inline page checkboxes.',
      categoriesShort: 'Pages, Relational Databases (Areas → Projects → Tasks), Tags, Views',
      platformsShort: 'Web, macOS, Win; iOS & Android (partial offline: 50-row DB cap)',
      platformsDetail:
        'Web, macOS, Windows, iOS, Android + Notion Calendar. Offline Mode (launched Aug 2025) only caches up to 50 rows of the first view per database, and mobile uses a slower web-wrapped architecture.',
      rating: 9.0,
      priceMonthly: 0,
      paidPriceMonthly: 10,
      priceDisplay: 'Free / Plus $10/mo annual',
      priceDetail: 'Free: unlimited personal pages/subtasks (manual offline toggle). Plus: $10/mo annual ($15/mo) adds DB automations & auto offline; Business: $20/mo includes Notion AI.',
      hasFree: true,
      nestedSubtasks: true,
      strongMobile: false,
      strongOffline: false,
      tags: ['workspace', 'wiki', 'databases', 'nested', 'free'],
      pros: [
        'Ultimate DIY flexibility combining notes, wikis, and relational task databases',
        'Infinite nested sub-items with progress rollups',
      ],
      cons: [
        'No native automatic rollover; high DIY setup & maintenance effort',
        'Sluggish web-wrapped mobile app; offline DB cap of 50 rows',
      ],
    },
    {
      id: 'asana',
      name: 'Asana',
      url: 'https://asana.com',
      track: 'workspace-oss',
      rolloverType: 'manual',
      rolloverShort: 'No native date rollover (paid midnight Overdue rules move sections only)',
      rolloverDetail:
        'Paid Starter+ plans include a midnight "Task is overdue" Rule trigger that moves tasks into a "Today" section, but relative `Current Date + 1 day` due-date shifting requires AI Studio, Flowsana, or Zapier.',
      subtasksShort: 'Nested up to 5 levels (only level 1 inline; inheritance quirk)',
      subtasksDetail:
        'Up to 5 levels deep, though only 1st-level subtasks display inline in List/Board views and subtasks do not automatically inherit project membership or rules.',
      categoriesShort: 'Portfolios → Projects → Sections → Tags, Custom Fields (paid)',
      platformsShort: 'Web, macOS, Win; iOS & Android (ZERO desktop/web offline)',
      platformsDetail:
        'Web, macOS, Windows, iOS, Android. Desktop and Web have zero offline support; mobile supports offline edits only for proactively cached projects.',
      rating: 9.0,
      priceMonthly: 0,
      paidPriceMonthly: 10.99,
      priceDisplay: 'Free (2 users) / Starter $10.99/mo',
      priceDetail: 'Personal Free (max 2 users; no Rules or Custom Fields). Starter: $10.99/mo annual ($13.49/mo); Advanced: $24.99/mo annual.',
      hasFree: true,
      nestedSubtasks: true,
      strongMobile: true,
      strongOffline: false,
      tags: ['teams', 'enterprise', 'projects', 'free'],
      pros: [
        'Publicly traded, enterprise-grade stability and polished UI',
        'Strong multi-person project collaboration',
      ],
      cons: [
        'Team-oriented & pricey for solo personal automation',
        'Zero desktop/web offline support; awkward overdue date shifting',
      ],
    },
    {
      id: 'google-tasks',
      name: 'Google Tasks',
      url: 'https://tasks.google.com',
      track: 'mainstream',
      rolloverType: 'manual',
      rolloverShort: 'Manual only — overdue stays past-dated & surfaces in Calendar pending banner',
      rolloverDetail:
        'Does not roll over or shift dates automatically. Overdue items remain stamped with past dates and collect in a Google Calendar pending backlog banner; rescheduling requires editing items one by one.',
      subtasksShort: 'Single-level only (no due dates; tasks with subtasks CANNOT recur)',
      subtasksDetail:
        'Very limited: single-level subtasks cannot hold independent due dates, and any parent task containing subtasks cannot be set to recur.',
      categoriesShort: 'Flat Lists only + Starred (NO folders, sections, or tags)',
      platformsShort: 'Web + Gmail/Cal sidebar; iOS & Android (NO native desktop app)',
      platformsDetail:
        'Web (`tasks.google.com` + Gmail/Calendar/Docs sidebars) and native iOS/Android. No native macOS or Windows app (Chrome/Edge PWA only); weak web offline support.',
      rating: 7.5,
      priceMonthly: 0,
      priceDisplay: '100% Free',
      priceDetail: 'Completely free for all consumer Google accounts and included across Google Workspace plans.',
      hasFree: true,
      nestedSubtasks: false,
      strongMobile: true,
      strongOffline: false,
      tags: ['free', 'google', 'gmail', 'calendar', 'simple'],
      pros: [
        '100% free, Google-grade reliability, seamless inside Gmail & Google Calendar',
        'Unified with Google Keep reminders',
      ],
      cons: [
        'No folders, sections, or tags; manual-only overdue rescheduling',
        'Subtasks cannot have dates or recur; no native desktop app',
      ],
    },
    {
      id: 'vikunja',
      name: 'Vikunja',
      url: 'https://vikunja.io',
      track: 'workspace-oss',
      rolloverType: 'manual',
      rolloverShort: 'No auto-rollover (overdue highlighted red; batch via Saved Filters)',
      rolloverDetail:
        'Overdue tasks stay flagged red across Lists, Kanban, and Saved Filters (`due < today`) for manual review and batch management.',
      subtasksShort: 'Nested subtasks + rich task relations (blocking, parent, related)',
      subtasksDetail:
        'Strong native nested subtasks and explicit dependency/blocking task relationships.',
      categoriesShort: 'Nested Projects, Labels, Saved Filters, List/Kanban/Gantt/Table',
      platformsShort: 'Web, macOS, Win, Linux; Android official (weak iOS & poor offline)',
      platformsDetail:
        'Clean Web app, official Electron desktop apps, and official Android app. iOS relies on PWA/CalDAV or 3rd-party apps (mDone/Viku); official clients lack true offline-first sync.',
      rating: 7.0,
      priceMonthly: 0,
      paidPriceMonthly: 4.3,
      priceDisplay: 'Free self-hosted / Cloud ~€4/mo',
      priceDetail: 'AGPLv3 open-source self-hosted is 100% free. Managed EU Vikunja Cloud: ~€4/mo (~€40/yr).',
      hasFree: true,
      nestedSubtasks: true,
      strongMobile: false,
      strongOffline: false,
      tags: ['open-source', 'self-hosted', 'kanban', 'gantt', 'caldav', 'linux', 'free'],
      pros: [
        'Open-source, self-hostable, clean web UI with Kanban, Gantt, and Table views',
        'Deep nested subtasks, task relations, and CalDAV support',
      ],
      cons: [
        'No automatic rollover; official clients lack true offline sync',
        'Weak native iOS app experience compared to web/desktop',
      ],
    },
  ];

  const EXCLUSIONS = [
    {
      name: 'Microsoft To Do',
      severity: 'Retiring June 30, 2027',
      reason:
        'Officially scheduled for retirement across Web, Windows, macOS, iOS, and Android on June 30, 2027. Personal Microsoft accounts will NOT receive Microsoft Planner and must migrate manually.',
    },
    {
      name: 'Things 3',
      severity: 'No Web App / Apple-Only',
      reason:
        'Beloved for automatic Today rollover and clean design, but has zero web browser app and no Windows, Android, or Linux support (strictly macOS/iOS/iPadOS).',
    },
    {
      name: 'OmniFocus',
      severity: 'Requires Apple Device',
      reason:
        'Offers "OmniFocus for the Web", but it is NOT standalone—you must own a Mac/iPhone/iPad to initialize your account, and there are no native Windows or Android apps.',
    },
    {
      name: 'Lunatask',
      severity: 'No Browser Web App',
      reason:
        'Excellent privacy-focused E2EE indie app ($6/mo annual) with strong desktop & mobile clients, but intentionally has NO web browser app and uses Markdown checklists instead of true subtasks.',
    },
    {
      name: 'Reclaim.ai (Dropbox)',
      severity: 'No Native Mobile App',
      reason:
        'Rock-solid AI calendar auto-rescheduler with a permanent free tier, but has NO native iOS/Android app (mobile browser only), no native subtasks, and assumes passed task blocks are "done" unless reconfigured.',
    },
  ];

  // State
  const isMobileViewport = () => window.matchMedia && window.matchMedia('(max-width: 768px)').matches;

  const state = {
    search: '',
    rollover: 'all',
    track: 'all',
    sort: 'recommended',
    view: isMobileViewport() ? 'cards' : 'table',
    toggles: {
      hasFree: false,
      nestedSubtasks: false,
      strongMobile: false,
      strongOffline: false,
    },
    compareIds: [],
    matcher: {
      rollover: 'auto',
      budget: 'any',
      priority: 'subtasks',
    },
  };

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function rolloverBadge(type) {
    const meta = ROLLOVER_META[type] || ROLLOVER_META.manual;
    return `<span class="badge ${meta.badgeClass}">${escapeHtml(meta.label)}</span>`;
  }

  // Theme management
  function initTheme() {
    const saved = localStorage.getItem('taskappindex-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeBtn(theme);

    $('#themeToggle').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('taskappindex-theme', next);
      updateThemeBtn(next);
    });
  }

  function updateThemeBtn(theme) {
    const label = $('#themeToggle .btn-label');
    if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
  }

  // Quick Matcher scoring
  function computeMatcherResults() {
    const { rollover, budget, priority } = state.matcher;

    const scored = APPS.map((app) => {
      let score = app.rating * 2;
      const reasons = [];

      // Rollover match
      if (rollover === 'auto') {
        if (app.rolloverType === 'auto') {
          score += 35;
          reasons.push('true native next-day auto-rollover');
        } else if (app.rolloverType === 'prompt') {
          score += 8;
        }
      } else if (rollover === 'oneclick') {
        if (app.rolloverType === 'prompt') {
          score += 32;
          reasons.push('fast 1-click / guided daily overdue triage');
        } else if (app.rolloverType === 'auto') {
          score += 14;
        }
      } else if (rollover === 'ai') {
        if (app.rolloverType === 'ai') {
          score += 36;
          reasons.push('automatic AI calendar slot rescheduling');
        } else if (app.id === 'morgen' || app.id === 'akiflow' || app.id === 'bydesign') {
          score += 24;
          reasons.push('AI-assisted calendar replanning');
        }
      }

      // Budget match
      if (budget === 'free') {
        if (app.hasFree) {
          score += 28;
          reasons.push(app.priceDisplay.includes('100% Free') || app.priceDisplay.includes('Free forever') ? 'strong free-forever plan' : 'free tier available');
        } else {
          score -= 40;
        }
      } else if (budget === 'mid') {
        const effectivePrice = app.hasFree ? (app.paidPriceMonthly || 0) : app.priceMonthly;
        if (effectivePrice <= 10) {
          score += 18;
          reasons.push('affordable pricing under $10/mo');
        } else {
          score -= 22;
        }
      }

      // Priority match
      if (priority === 'subtasks') {
        if (app.nestedSubtasks) {
          score += 22;
          reasons.push('deep multi-level sub-tasks & categories');
        } else if (app.id === 'sunsama' || app.id === 'super-productivity' || app.id === 'morgen') {
          score += 8;
        }
      } else if (priority === 'mobile') {
        if (app.strongMobile) {
          score += 18;
          reasons.push('strong native mobile apps');
        } else {
          score -= 12;
        }
        if (app.strongOffline) {
          score += 12;
          reasons.push('reliable offline support');
        }
      } else if (priority === 'simple') {
        if (['sunsama', 'twos', 'teuxdeux', 'todoist', 'ticktick', 'morgen'].includes(app.id)) {
          score += 18;
          reasons.push('clean, low-friction daily flow');
        }
        if (['clickup', 'notion', 'asana'].includes(app.id)) {
          score -= 12;
        }
      }

      return { app, score, reasons };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);

    const container = $('#matcherResults');
    container.innerHTML = `
      <div class="matcher-results-title">Top Recommended Matches</div>
      ${scored
        .map(({ app, reasons }, idx) => {
          const reasonText = reasons.length
            ? `Strong match for ${reasons.slice(0, 3).join(', ')}.`
            : app.rolloverShort + '.';
          return `
            <div class="match-card">
              <div class="match-card-head">
                <div>
                  <span class="badge ${idx === 0 ? 'badge-auto' : 'badge-subtle'}">${idx === 0 ? '#1 Best Fit' : '#2 Runner-Up'}</span>
                  <h3 style="margin-top:6px;">${escapeHtml(app.name)}</h3>
                </div>
                ${rolloverBadge(app.rolloverType)}
              </div>
              <p>${escapeHtml(reasonText)}</p>
              <div class="match-card-foot">
                <span class="price-mono">${escapeHtml(app.priceDisplay)}</span>
                <button type="button" class="btn btn-secondary btn-sm" data-open-detail="${app.id}">Inspect Specs →</button>
              </div>
            </div>
          `;
        })
        .join('')}
    `;
  }

  function initMatcher() {
    $$('.segmented').forEach((group) => {
      const key = group.getAttribute('data-matcher');
      group.addEventListener('click', (e) => {
        const btn = e.target.closest('.seg-btn');
        if (!btn) return;
        group.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.matcher[key] = btn.getAttribute('data-value');
        computeMatcherResults();
      });
    });
    computeMatcherResults();
  }

  // Top Picks Shortlist
  function renderTopPicks() {
    const picks = APPS.filter((a) => a.topPick);
    $('#topPicksGrid').innerHTML = picks
      .map((app) => {
        const inCompare = state.compareIds.includes(app.id);
        return `
          <article class="pick-card">
            <div class="pick-kicker">${escapeHtml(app.topPick.kicker)}</div>
            <div class="pick-head">
              <h3>${escapeHtml(app.name)}</h3>
              <span class="price-mono">${escapeHtml(app.priceDisplay.split('/')[0].trim())}</span>
            </div>
            <div>${rolloverBadge(app.rolloverType)} <span class="badge badge-subtle">${app.rating.toFixed(1)}/10</span></div>
            <p class="pick-why">${escapeHtml(app.topPick.why)}</p>
            <div class="pick-tradeoff"><strong>Trade-off:</strong> ${escapeHtml(app.topPick.tradeoff)}</div>
            <div class="pick-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-open-detail="${app.id}">Full Specs</button>
              <button type="button" class="btn btn-ghost btn-sm" data-toggle-compare="${app.id}">
                ${inCompare ? '✓ Comparing' : '+ Compare'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Filtering & Sorting
  function getFilteredApps() {
    const q = state.search.trim().toLowerCase();

    let list = APPS.filter((app) => {
      if (state.rollover !== 'all' && app.rolloverType !== state.rollover) return false;
      if (state.track !== 'all' && app.track !== state.track) return false;
      if (state.toggles.hasFree && !app.hasFree) return false;
      if (state.toggles.nestedSubtasks && !app.nestedSubtasks) return false;
      if (state.toggles.strongMobile && !app.strongMobile) return false;
      if (state.toggles.strongOffline && !app.strongOffline) return false;

      if (q) {
        const haystack = [
          app.name,
          app.rolloverShort,
          app.rolloverDetail,
          app.subtasksShort,
          app.categoriesShort,
          app.platformsShort,
          app.priceDisplay,
          TRACK_META[app.track],
          ROLLOVER_META[app.rolloverType].label,
          ...app.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    switch (state.sort) {
      case 'rating-desc':
        list = [...list].sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name));
        break;
      case 'price-asc':
        list = [...list].sort((a, b) => a.priceMonthly - b.priceMonthly || (a.paidPriceMonthly || 0) - (b.paidPriceMonthly || 0));
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => (b.paidPriceMonthly ?? b.priceMonthly) - (a.paidPriceMonthly ?? a.priceMonthly));
        break;
      case 'name-asc':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // Recommended order preserves curated dataset order
        break;
    }

    return list;
  }

  // Render Table & Card Views
  function renderMatrix() {
    const filtered = getFilteredApps();
    $('#resultsCount').textContent = `Showing ${filtered.length} of ${APPS.length} web apps`;

    const isEmpty = filtered.length === 0;
    $('#emptyState').classList.toggle('hidden', !isEmpty);
    $('#tableView').classList.toggle('hidden', isEmpty || state.view !== 'table');
    $('#cardsView').classList.toggle('hidden', isEmpty || state.view !== 'cards');

    if (isEmpty) return;

    // Table body
    $('#tableBody').innerHTML = filtered
      .map((app) => {
        const checked = state.compareIds.includes(app.id);
        const disabled = !checked && state.compareIds.length >= 4;
        return `
          <tr data-row-detail="${app.id}">
            <td class="col-compare" data-stop-row="true">
              <input
                type="checkbox"
                class="compare-checkbox"
                aria-label="Compare ${escapeHtml(app.name)}"
                data-compare-check="${app.id}"
                ${checked ? 'checked' : ''}
                ${disabled ? 'disabled' : ''}
              />
            </td>
            <td class="col-app">
              <span class="app-cell-name">${escapeHtml(app.name)}</span>
              <span class="app-cell-sub">${escapeHtml(TRACK_META[app.track])}</span>
            </td>
            <td class="col-rollover">
              ${rolloverBadge(app.rolloverType)}
              <div class="cell-note">${escapeHtml(app.rolloverShort)}</div>
            </td>
            <td class="col-subtasks">${escapeHtml(app.subtasksShort)}</td>
            <td class="col-categories">${escapeHtml(app.categoriesShort)}</td>
            <td class="col-platforms">${escapeHtml(app.platformsShort)}</td>
            <td class="col-rating">
              <span class="score-pill ${app.rating >= 9 ? 'score-high' : ''}">${app.rating.toFixed(1)}</span>
            </td>
            <td class="col-price">
              <span class="price-mono">${escapeHtml(app.priceDisplay)}</span>
            </td>
          </tr>
        `;
      })
      .join('');

    // Card view
    $('#cardsView').innerHTML = filtered
      .map((app) => {
        const checked = state.compareIds.includes(app.id);
        return `
          <article class="app-card">
            <div class="app-card-head">
              <div>
                <h3>${escapeHtml(app.name)}</h3>
                <span class="app-cell-sub">${escapeHtml(TRACK_META[app.track])}</span>
              </div>
              <span class="score-pill ${app.rating >= 9 ? 'score-high' : ''}">${app.rating.toFixed(1)}/10</span>
            </div>
            <div>
              ${rolloverBadge(app.rolloverType)}
              ${app.hasFree ? '<span class="badge badge-subtle">Free Tier</span>' : ''}
              ${app.strongOffline ? '<span class="badge badge-subtle">Strong Offline</span>' : ''}
            </div>
            <div class="spec-list">
              <div class="spec-item"><strong>Rollover:</strong> ${escapeHtml(app.rolloverShort)}</div>
              <div class="spec-item"><strong>Sub-Tasks:</strong> ${escapeHtml(app.subtasksShort)}</div>
              <div class="spec-item"><strong>Categories:</strong> ${escapeHtml(app.categoriesShort)}</div>
              <div class="spec-item"><strong>Platforms:</strong> ${escapeHtml(app.platformsShort)}</div>
              <div class="spec-item"><strong>Pricing:</strong> <span class="price-mono">${escapeHtml(app.priceDisplay)}</span></div>
            </div>
            <div class="app-card-foot">
              <button type="button" class="btn btn-secondary btn-sm" data-open-detail="${app.id}">Deep-Dive &amp; Pros/Cons</button>
              <button type="button" class="btn btn-ghost btn-sm" data-toggle-compare="${app.id}">
                ${checked ? '✓ In Compare' : '+ Compare'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Exclusions
  function renderExclusions() {
    $('#exclusionsGrid').innerHTML = EXCLUSIONS.map(
      (item) => `
        <article class="exclusion-card">
          <span class="badge badge-danger">${escapeHtml(item.severity)}</span>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.reason)}</p>
        </article>
      `
    ).join('');
  }

  // Compare Tray & Head-to-Head Modal
  function toggleCompare(id) {
    const idx = state.compareIds.indexOf(id);
    if (idx > -1) {
      state.compareIds.splice(idx, 1);
    } else if (state.compareIds.length < 4) {
      state.compareIds.push(id);
    }
    updateCompareTray();
    renderMatrix();
    renderTopPicks();
  }

  function updateCompareTray() {
    const tray = $('#compareTray');
    const itemsEl = $('#compareTrayItems');
    const openBtn = $('#openCompareModalBtn');

    if (state.compareIds.length === 0) {
      tray.classList.add('hidden');
      return;
    }

    tray.classList.remove('hidden');
    itemsEl.innerHTML = state.compareIds
      .map((id) => {
        const app = APPS.find((a) => a.id === id);
        if (!app) return '';
        return `
          <span class="tray-chip">
            ${escapeHtml(app.name)}
            <button type="button" data-remove-compare="${app.id}" aria-label="Remove ${escapeHtml(app.name)}">✕</button>
          </span>
        `;
      })
      .join('');

    openBtn.textContent = `Compare (${state.compareIds.length})`;
    openBtn.disabled = state.compareIds.length < 2;
  }

  function openCompareModal() {
    const selected = state.compareIds.map((id) => APPS.find((a) => a.id === id)).filter(Boolean);
    if (selected.length < 2) return;

    const rows = [
      {
        label: 'Rollover Model',
        render: (a) => `${rolloverBadge(a.rolloverType)}<div class="cell-note">${escapeHtml(a.rolloverDetail)}</div>`,
      },
      {
        label: 'Sub-Tasks',
        render: (a) => escapeHtml(a.subtasksDetail),
      },
      {
        label: 'Categories',
        render: (a) => escapeHtml(a.categoriesShort),
      },
      {
        label: 'Platforms & Offline',
        render: (a) => escapeHtml(a.platformsDetail),
      },
      {
        label: 'Reliability Score',
        render: (a) => `<span class="score-pill ${a.rating >= 9 ? 'score-high' : ''}">${a.rating.toFixed(1)} / 10</span>`,
      },
      {
        label: '2026 Pricing',
        render: (a) => `<strong>${escapeHtml(a.priceDisplay)}</strong><div class="cell-note">${escapeHtml(a.priceDetail)}</div>`,
      },
      {
        label: 'Key Pros',
        render: (a) => `<ul style="margin:0;padding-left:16px;">${a.pros.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>`,
      },
      {
        label: 'Key Cons',
        render: (a) => `<ul style="margin:0;padding-left:16px;">${a.cons.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>`,
      },
    ];

    $('#compareModalBody').innerHTML = `
      <div class="h2h-wrap">
        <table class="h2h-table">
          <thead>
            <tr>
              <th class="h2h-label">Specification</th>
              ${selected
                .map(
                  (a) =>
                    `<th>${escapeHtml(a.name)}<div class="app-cell-sub">${escapeHtml(TRACK_META[a.track])}</div></th>`
                )
                .join('')}
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (r) => `
                <tr>
                  <th class="h2h-label">${escapeHtml(r.label)}</th>
                  ${selected.map((a) => `<td>${r.render(a)}</td>`).join('')}
                </tr>
              `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    openModal('compareModal');
  }

  // Detail Modal
  function openDetailModal(id) {
    const app = APPS.find((a) => a.id === id);
    if (!app) return;

    $('#detailModalTitle').textContent = app.name;
    $('#detailModalBadges').innerHTML = `
      ${rolloverBadge(app.rolloverType)}
      <span class="badge badge-subtle">${escapeHtml(TRACK_META[app.track])}</span>
      <span class="badge ${app.rating >= 9 ? 'badge-auto' : 'badge-subtle'}">Score: ${app.rating.toFixed(1)} / 10</span>
    `;

    const inCompare = state.compareIds.includes(app.id);

    $('#detailModalBody').innerHTML = `
      <div class="detail-grid">
        <div class="detail-box">
          <h4>Next-Day Rollover Mechanics</h4>
          <p>${escapeHtml(app.rolloverDetail)}</p>
        </div>
        <div class="detail-box">
          <h4>Sub-Task Capabilities</h4>
          <p>${escapeHtml(app.subtasksDetail)}</p>
        </div>
        <div class="detail-box">
          <h4>Categories &amp; Organization</h4>
          <p>${escapeHtml(app.categoriesShort)}</p>
        </div>
        <div class="detail-box">
          <h4>Laptop, Mobile &amp; Offline Support</h4>
          <p>${escapeHtml(app.platformsDetail)}</p>
        </div>
      </div>

      <div class="detail-box">
        <h4>2025–2026 Pricing Breakdown</h4>
        <p><strong>${escapeHtml(app.priceDisplay)}</strong> — ${escapeHtml(app.priceDetail)}</p>
      </div>

      <div class="pros-cons">
        <div class="pros-box">
          <h4>Key Strengths</h4>
          <ul>${app.pros.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
        </div>
        <div class="cons-box">
          <h4>Watch-Outs &amp; Caveats</h4>
          <ul>${app.cons.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="detail-footer">
        <button type="button" class="btn btn-secondary" data-modal-compare="${app.id}">
          ${inCompare ? '✓ Added to Side-by-Side Compare' : '+ Add to Side-by-Side Compare'}
        </button>
        <a href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          Visit Official Site ↗
        </a>
      </div>
    `;

    openModal('detailModal');
  }

  function openModal(modalId) {
    const el = document.getElementById(modalId);
    if (!el) return;
    el.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (!el) return;
    el.classList.add('hidden');
    if ($$('.modal-backdrop:not(.hidden)').length === 0) {
      document.body.style.overflow = '';
    }
  }

  // Export CSV
  function exportFilteredCsv() {
    const apps = getFilteredApps();
    const headers = [
      'App',
      'Archetype',
      'Rollover Tier',
      'Rollover Details',
      'Sub-Tasks',
      'Categories',
      'Laptop/Mobile/Offline',
      'Reliability Score',
      '2026 Pricing',
      'Website',
    ];

    const csvEscape = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [
      headers.map(csvEscape).join(','),
      ...apps.map((a) =>
        [
          a.name,
          TRACK_META[a.track],
          ROLLOVER_META[a.rolloverType].label,
          a.rolloverShort,
          a.subtasksShort,
          a.categoriesShort,
          a.platformsShort,
          a.rating.toFixed(1),
          a.priceDisplay,
          a.url,
        ]
          .map(csvEscape)
          .join(',')
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'task-management-web-apps-2026.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function resetAllFilters() {
    state.search = '';
    state.rollover = 'all';
    state.track = 'all';
    state.sort = 'recommended';
    Object.keys(state.toggles).forEach((k) => {
      state.toggles[k] = false;
    });

    $('#searchInput').value = '';
    $('#rolloverFilter').value = 'all';
    $('#trackFilter').value = 'all';
    $('#sortSelect').value = 'recommended';
    $$('.filter-pill').forEach((p) => p.classList.remove('active'));
    renderMatrix();
  }

  // Bind Events
  function bindEvents() {
    $('#searchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderMatrix();
    });

    $('#rolloverFilter').addEventListener('change', (e) => {
      state.rollover = e.target.value;
      renderMatrix();
    });

    $('#trackFilter').addEventListener('change', (e) => {
      state.track = e.target.value;
      renderMatrix();
    });

    $('#sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderMatrix();
    });

    $$('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const key = pill.getAttribute('data-toggle');
        state.toggles[key] = !state.toggles[key];
        pill.classList.toggle('active', state.toggles[key]);
        renderMatrix();
      });
    });

    $('#resetFiltersBtn').addEventListener('click', resetAllFilters);
    $('#emptyResetBtn').addEventListener('click', resetAllFilters);

    $('#viewTableBtn').addEventListener('click', () => setView('table'));
    $('#viewCardsBtn').addEventListener('click', () => setView('cards'));

    $('#exportCsvBtn').addEventListener('click', exportFilteredCsv);

    // Table header quick-sort
    $$('#comparisonTable th.sortable').forEach((th) => {
      th.addEventListener('click', () => {
        const nextSort = th.getAttribute('data-sort');
        state.sort = nextSort;
        $('#sortSelect').value = nextSort;
        renderMatrix();
      });
    });

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const detailBtn = e.target.closest('[data-open-detail]');
      if (detailBtn) {
        openDetailModal(detailBtn.getAttribute('data-open-detail'));
        return;
      }

      const compareBtn = e.target.closest('[data-toggle-compare]');
      if (compareBtn) {
        toggleCompare(compareBtn.getAttribute('data-toggle-compare'));
        return;
      }

      const modalCompareBtn = e.target.closest('[data-modal-compare]');
      if (modalCompareBtn) {
        const id = modalCompareBtn.getAttribute('data-modal-compare');
        toggleCompare(id);
        const added = state.compareIds.includes(id);
        modalCompareBtn.textContent = added ? '✓ Added to Side-by-Side Compare' : '+ Add to Side-by-Side Compare';
        return;
      }

      const removeCompareBtn = e.target.closest('[data-remove-compare]');
      if (removeCompareBtn) {
        toggleCompare(removeCompareBtn.getAttribute('data-remove-compare'));
        return;
      }

      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.getAttribute('data-close-modal'));
        return;
      }

      if (e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target.id);
        return;
      }

      const stopCell = e.target.closest('[data-stop-row]');
      if (stopCell) return;

      const row = e.target.closest('tr[data-row-detail]');
      if (row) {
        openDetailModal(row.getAttribute('data-row-detail'));
      }
    });

    document.addEventListener('change', (e) => {
      const checkbox = e.target.closest('[data-compare-check]');
      if (checkbox) {
        toggleCompare(checkbox.getAttribute('data-compare-check'));
      }
    });

    $('#openCompareModalBtn').addEventListener('click', openCompareModal);
    $('#clearCompareBtn').addEventListener('click', () => {
      state.compareIds = [];
      updateCompareTray();
      renderMatrix();
      renderTopPicks();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('detailModal');
        closeModal('compareModal');
      }
    });
  }

  function syncViewButtons() {
    const isTable = state.view === 'table';
    $('#viewTableBtn').classList.toggle('active', isTable);
    $('#viewTableBtn').setAttribute('aria-pressed', String(isTable));
    $('#viewCardsBtn').classList.toggle('active', !isTable);
    $('#viewCardsBtn').setAttribute('aria-pressed', String(!isTable));
  }

  function setView(mode) {
    state.view = mode;
    syncViewButtons();
    renderMatrix();
  }

  // Initialize
  initTheme();
  initMatcher();
  syncViewButtons();
  renderTopPicks();
  renderMatrix();
  renderExclusions();
  updateCompareTray();
  bindEvents();
})();

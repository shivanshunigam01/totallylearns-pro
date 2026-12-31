/**
 * Page copy and curricula for the Agile & Scrum courses, keyed by course id.
 * Merged with course-copy.json / course-curricula.json in course-details.ts.
 */

export type AgileCourseContent = {
  excerpt: string;
  description: string[];
  learn: string[];
  outcomes: string[];
  audience: string[];
  prerequisites: string[];
  highlights: string[];
  practiceTests: string;
  /** Shown before the shared FAQs; replaces a shared FAQ that has the same question. */
  faqs: { q: string; a: string }[];
  sections: { title: string; lessons: string[] }[];
};

export const agileCourseContent: Record<string, AgileCourseContent> = {
  "agile-cspo": {
    excerpt:
      "Learn to set a product vision, order a backlog by value and work confidently with stakeholders as a Scrum Product Owner.",
    description: [
      "A Product Owner decides what a Scrum Team works on next, and why. This course covers that decision-making from end to end: shaping a product vision, turning it into a goal the team can act on, and keeping the Product Backlog focused on value.",
      "You will practise on a sample product throughout the two days, writing backlog items, slicing them into smaller pieces and explaining your priorities to stakeholders who each want something different.",
    ],
    learn: [
      "How the Product Owner works with the Scrum Master and Developers",
      "Writing a clear product vision and Product Goal",
      "Creating, splitting and ordering Product Backlog items",
      "Techniques for comparing value, cost and risk",
      "Handling competing stakeholder requests",
      "Using Sprint Review feedback to adjust the plan",
    ],
    outcomes: [
      "Run a Product Backlog that the whole team understands",
      "Explain and defend priority decisions",
      "Plan releases around outcomes rather than feature lists",
      "Step into a Product Owner role with a working toolkit",
    ],
    audience: [
      "New and aspiring Product Owners.",
      "Product managers and business analysts moving to Scrum.",
      "Scrum Masters who support a Product Owner.",
      "Founders and business leads who direct a product team.",
    ],
    prerequisites: [
      "No formal prerequisites",
      "Reading the Scrum Guide beforehand is helpful if you are new to Scrum",
    ],
    highlights: [
      "16 hours of live training across 2 days",
      "Hands-on backlog and prioritisation exercises",
      "One sample product carried through the whole course",
      "Course completion certificate included",
    ],
    practiceTests: "Hands-on exercises",
    faqs: [
      {
        q: "Is there an exam for the CSPO certification?",
        a: "Scrum Alliance does not currently require a test for CSPO. The certification is earned by completing a course taught by a Scrum Alliance certified trainer.",
      },
      {
        q: "Is the certificate included?",
        a: "You receive a Totally Learn course completion certificate. The CSPO certification itself is issued by Scrum Alliance; contact our team for details before you enroll.",
      },
      {
        q: "Do you provide exam voucher support?",
        a: "No voucher is needed because CSPO currently has no exam.",
      },
    ],
    sections: [
      {
        title: "Scrum Foundations",
        lessons: ["Why Agile works for uncertain products", "Scrum roles, events and artifacts", "Where the Product Owner fits"],
      },
      {
        title: "The Product Owner Role",
        lessons: ["Accountabilities and decision rights", "Working with the Scrum Master and Developers", "Common Product Owner mistakes"],
      },
      {
        title: "Vision and Product Goal",
        lessons: ["Understanding customers and their problems", "Writing a product vision", "Setting a Product Goal", "Exercise: vision for a sample product"],
      },
      {
        title: "Building the Product Backlog",
        lessons: ["User stories and acceptance criteria", "Splitting large items", "Backlog refinement", "Exercise: build a starter backlog"],
      },
      {
        title: "Prioritisation and Planning",
        lessons: ["Ordering by value, cost and risk", "Release planning and forecasting", "Exercise: order a backlog under constraints"],
      },
      {
        title: "Stakeholders and Feedback",
        lessons: ["Mapping stakeholders", "Saying no constructively", "Getting useful feedback from Sprint Reviews"],
      },
    ],
  },

  "agile-leading-safe": {
    excerpt:
      "Understand how SAFe® connects strategy, Agile Release Trains and teams, and prepare for the SAFe® Agilist certification exam.",
    description: [
      "Scrum works well for one team. Leading SAFe® looks at what changes when dozens of teams have to deliver together. You will learn the Lean-Agile mindset and principles behind the Scaled Agile Framework®, and how leaders put them into practice.",
      "The course follows work from portfolio strategy down to an Agile Release Train, with a simulated PI Planning event so you can see how teams align on shared objectives.",
    ],
    learn: [
      "The Lean-Agile mindset, values and SAFe® principles",
      "How Agile Release Trains organise work around value",
      "What happens before, during and after PI Planning",
      "Customer centricity and design thinking at scale",
      "The basics of Lean Portfolio Management",
      "A leader's part in guiding an Agile transformation",
    ],
    outcomes: [
      "Explain SAFe® in plain language to teams and executives",
      "Take part in PI Planning with confidence",
      "Spot where your organisation's flow of value gets stuck",
      "Be ready to sit the SAFe® Agilist exam",
    ],
    audience: [
      "Executives, directors and managers leading change.",
      "Programme and project managers.",
      "Product, engineering and portfolio leaders.",
      "Agile coaches and Scrum Masters new to SAFe®.",
    ],
    prerequisites: [
      "No mandatory prerequisites",
      "Experience in software, product or project work is recommended",
      "Familiarity with Scrum is helpful",
    ],
    highlights: [
      "16 hours of live training across 2 days",
      "Simulated PI Planning event",
      "Exam preparation and review questions",
      "Course completion certificate included",
    ],
    practiceTests: "Exam review questions",
    faqs: [],
    sections: [
      {
        title: "Why Scale Agile",
        lessons: ["Business agility explained", "Where single-team Agile reaches its limits", "Overview of the SAFe® framework"],
      },
      {
        title: "Lean-Agile Leadership",
        lessons: ["Lean-Agile mindset and core values", "SAFe® principles", "Leading by example"],
      },
      {
        title: "Teams and Release Trains",
        lessons: ["Cross-functional Agile Teams", "Organising around value", "Roles on an Agile Release Train"],
      },
      {
        title: "PI Planning",
        lessons: ["Inputs and preparation", "Draft plans, dependencies and risks", "PI Objectives and confidence vote", "Exercise: simulated PI Planning"],
      },
      {
        title: "Delivering Value",
        lessons: ["Customer centricity and design thinking", "Continuous Delivery Pipeline", "Inspect and Adapt"],
      },
      {
        title: "Portfolio and Transformation",
        lessons: ["Strategic themes and portfolio vision", "Lean budgets and portfolio Kanban", "Leading the change", "Exam review session"],
      },
    ],
  },

  "agile-safe-scrum-master": {
    excerpt:
      "Learn how a Scrum Master supports a team inside an Agile Release Train, and prepare for the SAFe® Scrum Master exam.",
    description: [
      "In a scaled organisation, a Scrum Master looks after a team and also helps that team fit into a larger train. This course covers both sides: running effective team events and preparing the team for PI Planning, ART-level syncs and Inspect and Adapt.",
      "Expect plenty of facilitation practice, along with coaching techniques for conflict, blockers and unhelpful team habits.",
    ],
    learn: [
      "Scrum and Kanban in a SAFe® environment",
      "Facilitating iteration planning, reviews and retrospectives",
      "Preparing a team for PI Planning",
      "Coaching with powerful questions",
      "Removing blockers and managing dependencies",
      "Measuring and improving team flow",
    ],
    outcomes: [
      "Facilitate team and train-level events",
      "Help a team plan and deliver a Planning Interval",
      "Coach a team towards higher performance",
      "Be ready to sit the SAFe® Scrum Master exam",
    ],
    audience: [
      "New and current Scrum Masters.",
      "Team leads joining an Agile Release Train.",
      "Project managers moving into Agile roles.",
      "Aspiring Release Train Engineers and Agile coaches.",
    ],
    prerequisites: [
      "No mandatory prerequisites",
      "Basic knowledge of Agile and Scrum is recommended",
    ],
    highlights: [
      "16 hours of live training across 2 days",
      "Facilitation and coaching role-plays",
      "Exam preparation and review questions",
      "Course completion certificate included",
    ],
    practiceTests: "Exam review questions",
    faqs: [
      {
        q: "How is this different from Certified ScrumMaster (CSM)?",
        a: "CSM, from Scrum Alliance, focuses on Scrum within a team. SAFe® Scrum Master, from Scaled Agile, adds the skills needed when several teams plan and deliver together on an Agile Release Train.",
      },
    ],
    sections: [
      {
        title: "Scrum in a Scaled Environment",
        lessons: ["Agile and Scrum refresher", "How teams fit into an Agile Release Train", "Built-in quality"],
      },
      {
        title: "The Scrum Master Role",
        lessons: ["Responsibilities at team and train level", "Traits of an effective Scrum Master", "Building high-performing teams"],
      },
      {
        title: "Facilitation and Coaching",
        lessons: ["Designing effective events", "Coaching with questions", "Resolving conflict", "Exercise: facilitation role-play"],
      },
      {
        title: "Supporting PI Planning",
        lessons: ["Preparing the team", "Capacity, risks and dependencies", "Writing team PI Objectives"],
      },
      {
        title: "Iteration Execution",
        lessons: ["Planning the iteration", "Tracking flow with Kanban", "Team sync, review and retrospective"],
      },
      {
        title: "Completing the PI",
        lessons: ["Innovation and Planning iteration", "Inspect and Adapt", "Exam review session"],
      },
    ],
  },

  "agile-safe-popm": {
    excerpt:
      "Connect product strategy to team backlogs in a SAFe® organisation, and prepare for the SAFe® POPM certification exam.",
    description: [
      "Product Managers and Product Owners share responsibility for value in SAFe®, but at different levels. This course explains how the two roles fit together and how ideas become features, stories and finally something customers can use.",
      "You will practise writing features, prioritising with WSJF and preparing for PI Planning using a worked example.",
    ],
    learn: [
      "How Product Owner and Product Manager roles divide and overlap",
      "Exploring customer needs and building a roadmap",
      "Writing features with benefit hypotheses",
      "Prioritising with Weighted Shortest Job First (WSJF)",
      "Turning features into well-sized stories",
      "Guiding a train through PI Planning and execution",
    ],
    outcomes: [
      "Prepare a feature backlog for PI Planning",
      "Make priority trade-offs using a shared method",
      "Keep strategy and team-level work connected",
      "Be ready to sit the SAFe® POPM exam",
    ],
    audience: [
      "Product Owners and Product Managers.",
      "Business analysts and business owners.",
      "Product line and solution managers.",
      "Teams adopting SAFe® product roles.",
    ],
    prerequisites: [
      "No mandatory prerequisites",
      "Attending Leading SAFe® first is recommended",
      "Experience with Agile product work is helpful",
    ],
    highlights: [
      "16 hours of live training across 2 days",
      "Feature writing and WSJF exercises",
      "Exam preparation and review questions",
      "Course completion certificate included",
    ],
    practiceTests: "Exam review questions",
    faqs: [
      {
        q: "Should I choose CSPO or SAFe® POPM?",
        a: "Choose CSPO if you work with one or a few Scrum Teams. Choose SAFe® POPM if your organisation uses SAFe® and several teams share one Agile Release Train.",
      },
    ],
    sections: [
      {
        title: "Product Roles in SAFe®",
        lessons: ["Product Management and Product Owner responsibilities", "Lean-Agile principles for product people", "Working with Lean Portfolio Management"],
      },
      {
        title: "Exploring Customer Needs",
        lessons: ["Market and user research", "Personas and journey maps", "Vision and roadmap"],
      },
      {
        title: "Features and Prioritisation",
        lessons: ["Writing features and benefit hypotheses", "Managing the ART Backlog", "Prioritising with WSJF", "Exercise: prioritise a feature set"],
      },
      {
        title: "PI Planning",
        lessons: ["Preparing content for the event", "Presenting the vision", "Agreeing PI Objectives"],
      },
      {
        title: "Iteration Execution",
        lessons: ["Splitting features into stories", "Refining the team backlog", "Accepting completed work"],
      },
      {
        title: "Learning and Improving",
        lessons: ["System Demo feedback", "Inspect and Adapt", "Exam review session"],
      },
    ],
  },

  "agile-safe-rte": {
    excerpt:
      "Build the facilitation and coaching skills to launch and run an Agile Release Train, and prepare for the SAFe® RTE exam.",
    description: [
      "The Release Train Engineer keeps an Agile Release Train moving. This three-day course focuses on what the role looks like in practice: planning with many teams at once, making problems visible early and helping leaders and Scrum Masters improve.",
      "You will plan and rehearse a PI Planning event, then work through situations that commonly come up once a train is running.",
    ],
    learn: [
      "The RTE's role as a servant leader and coach",
      "Preparing and facilitating PI Planning",
      "Running ART-level sync events",
      "Managing risks, dependencies and blockers across teams",
      "Using flow metrics to guide improvement",
      "Facilitating Inspect and Adapt workshops",
    ],
    outcomes: [
      "Plan and facilitate a full PI Planning event",
      "Keep a multi-team train aligned during execution",
      "Coach Scrum Masters, teams and leaders",
      "Be ready to sit the SAFe® RTE exam",
    ],
    audience: [
      "Current and future Release Train Engineers.",
      "Experienced Scrum Masters.",
      "Programme managers working with several Agile teams.",
      "Agile coaches and SAFe® Practice Consultants.",
    ],
    prerequisites: [
      "No mandatory prerequisites, but this is an advanced course",
      "Having taken part in at least one Agile Release Train or PI Planning event is recommended",
      "An existing SAFe® certification is recommended",
    ],
    highlights: [
      "24 hours of live training across 3 days",
      "PI Planning rehearsal",
      "Real-world train scenarios",
      "Course completion certificate included",
    ],
    practiceTests: "Exam review questions",
    faqs: [],
    sections: [
      {
        title: "The RTE Role",
        lessons: ["Responsibilities and day-to-day work", "Servant leadership", "Working with Product Management and System Architects"],
      },
      {
        title: "Applying SAFe® Principles",
        lessons: ["Systems thinking", "Managing queues and batch sizes", "Improving flow across the train"],
      },
      {
        title: "Organising the Train",
        lessons: ["Designing teams around value", "ART roles and events", "Building the planning calendar"],
      },
      {
        title: "Facilitating PI Planning",
        lessons: ["Readiness checklist", "Running the agenda", "Handling risks and dependencies", "Exercise: PI Planning rehearsal"],
      },
      {
        title: "Executing the PI",
        lessons: ["Coach Sync and PO Sync", "System Demos", "Tracking progress and flow metrics"],
      },
      {
        title: "Relentless Improvement",
        lessons: ["Inspect and Adapt workshop", "Root cause analysis", "Coaching teams and leaders", "Exam review session"],
      },
    ],
  },

  "agile-implementing-safe-spc": {
    excerpt:
      "Learn to plan, launch and support a SAFe® transformation, and prepare for the SAFe® Practice Consultant (SPC) exam.",
    description: [
      "Implementing SAFe® is for the people responsible for making a transformation happen. The first part builds a thorough understanding of the framework. The second part turns to implementation: identifying value streams, launching Agile Release Trains and training the people on them.",
      "Across four days you will build an outline implementation plan that you can adapt to your own organisation.",
    ],
    learn: [
      "The SAFe® framework, principles and implementation roadmap",
      "Making the case for change",
      "Identifying value streams and Agile Release Trains",
      "Planning and supporting an ART launch",
      "Coaching leaders, teams and trains",
      "Extending SAFe® to the portfolio",
    ],
    outcomes: [
      "Draft a realistic SAFe® implementation plan",
      "Support the launch of an Agile Release Train",
      "Advise leaders through each stage of change",
      "Be ready to sit the SPC exam",
    ],
    audience: [
      "Internal change agents and transformation leads.",
      "Agile coaches and consultants.",
      "Members of a Lean-Agile Center of Excellence.",
      "Senior managers sponsoring a SAFe® rollout.",
    ],
    prerequisites: [
      "No mandatory prerequisites, but this is an advanced course",
      "Several years of software, product or project experience is recommended",
      "Prior Agile experience and one or more Agile certifications are recommended",
    ],
    highlights: [
      "32 hours of live training across 4 days",
      "Value stream identification workshop",
      "Take-away implementation plan outline",
      "Course completion certificate included",
    ],
    practiceTests: "Exam review questions",
    faqs: [
      {
        q: "Does SPC certification allow me to teach SAFe® courses?",
        a: "SPC is the starting point for teaching SAFe®. Scaled Agile sets additional enablement and licensing requirements for each course, so check its current policy.",
      },
    ],
    sections: [
      {
        title: "Leading with SAFe®",
        lessons: ["Business agility and the framework", "Lean-Agile mindset and principles", "Agile Teams and Release Trains", "PI Planning walkthrough"],
      },
      {
        title: "Reaching the Tipping Point",
        lessons: ["Building the case for change", "Creating a guiding coalition", "Setting up a Center of Excellence"],
      },
      {
        title: "Designing the Implementation",
        lessons: ["Identifying operational and development value streams", "Defining Agile Release Trains", "Exercise: value stream workshop", "Creating the implementation plan"],
      },
      {
        title: "Launching an Agile Release Train",
        lessons: ["Preparing leaders and roles", "Training the teams", "Backlog and event readiness", "Supporting the first PI Planning"],
      },
      {
        title: "Coaching Execution",
        lessons: ["Coaching teams and trains", "Continuous Delivery Pipeline", "Inspect and Adapt in practice"],
      },
      {
        title: "Extending and Sustaining",
        lessons: ["Launching more trains", "Lean Portfolio Management", "Sustaining improvement", "Exam review session"],
      },
    ],
  },

  "agile-advanced-spc": {
    excerpt:
      "Go beyond the basics of SAFe® consulting: better OKRs, stronger implementation strategy, portfolio work and leader engagement.",
    description: [
      "Advanced SPC is designed for practising SPCs who already know the framework and want to become more effective at applying it. The emphasis is on skills rather than theory.",
      "You will work on writing effective OKRs, shaping an implementation strategy, supporting Lean Portfolio Management and engaging leaders, then bring everything together in a facilitated learning lab.",
    ],
    learn: [
      "Writing OKRs that guide real decisions",
      "Developing a tailored implementation strategy",
      "Helping organisations get more from Lean Portfolio Management",
      "Engaging and influencing leaders",
      "Applying these skills together in realistic scenarios",
    ],
    outcomes: [
      "Adapt an implementation strategy to its context",
      "Improve the quality of OKRs across a portfolio",
      "Hold more productive conversations with senior leaders",
      "Complete practical assignments towards the Advanced SPC path",
    ],
    audience: [
      "Practising SPCs.",
      "Senior Agile coaches and transformation consultants.",
      "Leads of a Lean-Agile Center of Excellence.",
    ],
    prerequisites: [
      "Current SPC certification is strongly recommended",
      "Practical experience supporting a SAFe® implementation",
    ],
    highlights: [
      "24 hours of live training across 3 days",
      "Practice-led modules with peer feedback",
      "Facilitated learning lab",
      "Course completion certificate included",
    ],
    practiceTests: "Practical learning lab",
    faqs: [
      {
        q: "Can I take this course if I am not an SPC?",
        a: "You can learn from the material, but it assumes SPC-level knowledge. We recommend completing Implementing SAFe® and earning your SPC first.",
      },
      {
        q: "Do you provide exam voucher support?",
        a: "Advanced SPC is assessed differently from the role-based SAFe® exams, with an emphasis on practical work. Contact our team for the current requirements.",
      },
    ],
    sections: [
      {
        title: "Writing Effective OKRs",
        lessons: ["What makes a useful objective", "Measurable key results", "Exercise: review and rewrite OKRs"],
      },
      {
        title: "Developing an Implementation Strategy",
        lessons: ["Assessing the starting point", "Choosing where to begin", "Handling resistance and setbacks", "Exercise: strategy canvas"],
      },
      {
        title: "Excelling with Lean Portfolio Management",
        lessons: ["Connecting strategy to funding", "Improving portfolio flow", "Governance that helps rather than slows"],
      },
      {
        title: "Engaging Leaders",
        lessons: ["Understanding what leaders need", "Coaching senior stakeholders", "Exercise: difficult conversations"],
      },
      {
        title: "Learning Lab",
        lessons: ["Scenario briefing", "Facilitated team practice", "Feedback and personal action plan"],
      },
    ],
  },
};

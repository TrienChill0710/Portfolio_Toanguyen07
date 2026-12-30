// Single source of truth for every project shown on the site.
// Content is copied from the Notion portfolio ("Home" → "All projects").
//
// v2: two kinds of project
//   featured: true  → deep case study, shown in "Selected work" on Home
//   featured: false → visual work, shown on /playground
//
// Each project's `sections` render top-to-bottom on /work/[slug].
// A section is either:
//   { title, blocks: [...] }            → two-column block (title left, content right)
//   { type: "preview", src, alt }       → full-width image break
//   { type: "flow", title, intro, steps }  → pinned step-by-step flow
//   { type: "decisions", title, items } → Key decisions, each one:
//        { id, title, tension, decision, why, principle, tradeoff, evidence }
//        (tension/decision/why/tradeoff are arrays of blocks; principle is text)
//
// Block types inside a section:
//   { type: "text", text }
//   { type: "heading", text }
//   { type: "list", items: [...] }
//   { type: "numbered", items: [{ title, text, src? }] }   → 01. 02. 03. cards
//   { type: "steps", items: [{ phase, title, text, with? }] } → My role process
//   { type: "image", src, alt, caption? }
//   { type: "sequence", images: [...] }                   → screens joined by arrows
//   { type: "gallery", images: [{ src, alt }, ...] }      → images in one row
//   { type: "quote", text, by }
//   { type: "table", columns: [...], rows: [[...], ...] }
//   { type: "todo", text }   → dashed "write this yourself" box (local draft only)
//   { type: "timeline", items: [{ phase, duration?, output? }] } → process phases on one rail
//   { type: "modules", items: [{ name, text?, label?, highlight?, src? }],
//     restTitle?, showImages? } → platform map (highlight = USP cards)

const img = (slug, file) => `/images/work/${slug}/${file}`;
const text = (t) => ({ type: "text", text: t });
const todo = (t) => ({ type: "todo", text: t });
const seq = (slug, files, label) => ({
  type: "sequence",
  images: files.map((file, i) => ({
    src: img(slug, file),
    alt: `${label} (${i + 1}/${files.length})`,
  })),
});

const PB = "printbase-pod-ai";
const TK = "tikop-goal-based-saving";

export const PROJECTS = [
  {
    slug: PB,
    featured: true,
    name: "PrintBase — POD AI",
    shortName: "PrintBase AI",
    year: 2026,
    period: "Feb 2026 — Apr 2026",
    role: "Product Designer",
    company: "OpenCommerce Group",
    industry: "E-commerce / Print-on-demand",
    liveUrl: "",
    tags: ["AI Product", "E-commerce", "SaaS"],
    tools: ["Figma", "Notion"],
    color: "var(--base-400)",
    cover: img(PB, "cover.jpg"),
    thumbnail: img(PB, "thumbnail.jpg"),
    hoverColor: "#1b1176",
    tagline:
      "Letting print-on-demand sellers launch and test an idea in under an hour.",
    summary:
      "An AI-powered campaign creation flow that lets print-on-demand sellers launch and test ideas in under an hour.",
    intro: [
      "Traditional print-on-demand design cycles take 5 to 7 days from concept to asset creation, making idea validation highly risky and resource-intensive for sellers. Print-on-Demand AI was created to let sellers launch and test campaign ideas in under an hour.",
      "As the Product Designer, I designed an intuitive, end-to-end experience that empowers sellers to generate assets and launch campaigns on their own.",
    ],
    sections: [
      {
        title: "Why It Needed A Rethink",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Validating an idea was slow and risky",
                text: "A traditional POD design cycle took 5 to 7 days from concept to asset, so every new idea cost sellers time and money before they knew if it would sell.",
              },
              {
                title: "The first AI flow wasn't landing",
                text: "Usability testing with 3 participants showed users failed to grasp the purpose of the AI flow, did not understand the steps they had to go through, and were confused about how to interact with the interface.",
              },
            ],
          },
          { type: "image", src: img(PB, "background.jpg"), alt: "PrintBase AI background" },
          { type: "heading", text: "The goal" },
          text("Make POD AI the first tool on the market to apply AI to the core problem sellers face, and educate the print-on-demand market on a new way of creating campaigns in place of the traditional design cycle."),
        ],
      },
      {
        title: "What Was Getting In The Way",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Steps without a visible purpose",
                text: "Users did not understand why they had to upload artwork at this step.",
                src: img(PB, "problem-1.jpg"),
              },
              {
                title: "Rules that didn't map to the storefront",
                text: "Character and pet settings felt abstract because users could not see how these rules turned into the buyer experience.",
                src: img(PB, "problem-2.jpg"),
              },
              {
                title: "Too many options, most irrelevant",
                text: "AI detected and generated too many attributes, most of which were irrelevant to what the seller wanted buyers to customize, and the option cards were hard to tell apart.",
                src: img(PB, "problem-3.jpg"),
              },
              {
                title: "Editing in the wrong place",
                text: "Users expected to click on the option cards to edit them, and expected to configure by prompt, but changes lived in a sidebar and the AI chat went unnoticed.",
                src: img(PB, "problem-4.jpg"),
              },
              {
                title: "A review step without a clear job",
                text: "Users could not tell what they were supposed to do on the 'Review layout' step.",
                src: img(PB, "problem-5.jpg"),
              },
            ],
          },
        ],
      },
      {
        title: "My Role",
        blocks: [
          text("I owned the end-to-end experience of the AI campaign creation flow, from defining the problem with product to final UI and implementation."),
          {
            type: "steps",
            items: [
              {
                phase: "Define",
                title: "Understand the problem",
                text: "Defined product solutions together with the Product Manager and the CEO.",
                with: ["PM", "CEO"],
              },
              {
                phase: "Define",
                title: "Gather user insight",
                text: "Partnered with Customer Success and Data Analysts to collect insights and run research.",
                with: ["CSM", "DA"],
              },
              {
                phase: "Design",
                title: "Flow, interaction & UI",
                text: "Turned the insights into the 5-step flow, live preview, inline editing and prompt-based editing.",
              },
              {
                phase: "Deliver",
                title: "Build with engineering",
                text: "Worked closely with the engineering team to deliver the complete, end-to-end product.",
                with: ["Engineers"],
              },
            ],
          },
        ],
      },
      {
        type: "flow",
        title: "Main Flow",
        intro: "From a single artwork to a live, personalizable campaign in five steps.",
        steps: [
          { src: img(PB, "flow-1.jpg"), label: "Upload artwork", text: "The seller uploads a design and AI scans it for parts buyers can personalize." },
          { src: img(PB, "flow-2.jpg"), label: "Describe idea", text: "The seller picks what buyers can change, such as who appears and how many." },
          { src: img(PB, "flow-3.jpg"), label: "Create options", text: "AI builds the option set, edited in a view that mirrors the storefront." },
          { src: img(PB, "flow-4.jpg"), label: "Review layout", text: "The seller checks the AI-generated layout for every buyer choice." },
          { src: img(PB, "flow-5.jpg"), label: "Select product", text: "The seller chooses products, variants and mockups, then launches." },
        ],
      },
      {
        type: "decisions",
        title: "Key Product Decisions",
        items: [
          {
            id: "decision-1",
            title: "Show the outcome of every step",
            tension: [
              text("Sellers were asked to upload artwork, set character rules and review layouts without seeing what any of it meant for their buyers. Each step felt like a form with no visible purpose."),
            ],
            decision: [
              text("I added a live preview that mimics the actual storefront, so sellers can switch to it at any step and see the direct outcome of their configuration."),
            ],
            why: [
              text("Answering 'How might we help users comprehend the meaning of each step?' by showing, not explaining: when sellers see the buyer view change, the purpose of the step explains itself."),
            ],
            principle: "Let sellers see what their buyers will see.",
            tradeoff: [
              text("Adding a live preview changed the original concept of the flow, which expanded scope and pushed the timeline. It also raised the bar on accuracy: if the preview didn't match the real storefront, sellers would stop trusting it. We accepted that cost because without seeing the outcome, sellers couldn't understand what each step was for, and no amount of helper text had fixed that in testing."),
            ],
            evidence: [
              { type: "heading", text: "Step 1: Upload artwork" },
              seq(PB, ["step-1-1.jpg", "step-1-2.jpg", "step-1-3.jpg"], "Step 1 — Upload artwork"),
              { type: "heading", text: "Step 2: Describe idea" },
              text("Each personalization choice instantly renders the matching storefront options (e.g. character count). Sellers pick 'Details only' or 'Count and details' and verify it in the preview."),
              seq(PB, ["step-2-1.jpg", "step-2-2.jpg", "step-2-3.jpg"], "Step 2 — Describe idea"),
              { type: "heading", text: "Step 4: Review layout" },
              text("An interactive simulation of the storefront shows how the customization rules relate to each AI-generated layout."),
              seq(PB, ["step-4-1.jpg", "step-4-2.jpg", "step-4-3.jpg"], "Step 4 — Review layout"),
            ],
          },
          {
            id: "decision-2",
            title: "Edit where sellers are already looking",
            tension: [
              text("AI generated many option cards, and users expected to edit them by clicking directly on the cards. Changes could only be made in a sidebar, so the layout felt overwhelming and the interaction surprising."),
            ],
            decision: [
              text("I displayed the settings list in a storefront format and made every element of an option card (title, value list, specific values, option type) editable in place."),
            ],
            why: [
              text("Answering 'How might we simplify configuration and align it with sellers' natural behavior?': editing in context matches their mental model, and the Preview tab lets them test the buyer experience in real time."),
            ],
            principle: "Keep the edit next to the thing being edited.",
            tradeoff: [
              text("Making every part of an option card editable in place multiplied interaction states (hover, focus, validation, empty, error) for both design and engineering, and made the cards harder to keep clean while still looking like the storefront. Inline editing also has a ceiling: complex or conditional options don't fit inside a card. I chose it anyway because it matched what users tried first in testing, and kept advanced settings out of the main path rather than forcing every edit through a sidebar."),
            ],
            evidence: [
              { type: "heading", text: "Step 3: Create options in storefront format" },
              seq(PB, ["step-3-1.jpg", "step-3-2.jpg"], "Step 3 — Create option"),
              { type: "heading", text: "Edit title" },
              seq(PB, ["edit-title-1.jpg", "edit-title-2.jpg", "edit-title-3.jpg"], "Edit option title inline"),
              { type: "heading", text: "Edit value list" },
              seq(PB, ["edit-values-1.jpg", "edit-values-2.jpg", "edit-values-3.jpg"], "Edit value list inline"),
            ],
          },
          {
            id: "decision-3",
            title: "Let sellers say what they want",
            tension: [
              text("Users expected an AI-powered tool to work by prompt, but they failed to notice or access the AI chat in the existing flow."),
            ],
            decision: [
              text("I integrated a prompt-based AI chat that lets sellers configure and edit options instantly through natural language, from changing an option type to editing the layout."),
            ],
            why: [
              text("Answering 'How might we leverage natural language to match users' expectations of an AI tool?': for many changes, describing the result is faster than finding the right control."),
            ],
            principle: "Match the interaction to what users expect from AI.",
            tradeoff: [
              text("A prompt is less predictable than a button: AI may misread intent, results are harder to trace, and many sellers face a blank box without knowing what to ask. It also gave sellers two ways to make the same change, which the system had to keep in sync. I treated the prompt as a shortcut, not a replacement, so inline editing stayed the precise path, and every AI change had to be visible in the preview and easy to undo."),
            ],
            evidence: [
              { type: "heading", text: "Change option type" },
              seq(PB, ["prompt-type-1.jpg", "prompt-type-2.jpg", "prompt-type-3.jpg", "prompt-type-4.jpg", "prompt-type-5.jpg"], "Change option type with a prompt"),
              { type: "heading", text: "Edit layout" },
              seq(PB, ["prompt-layout-1.jpg", "prompt-layout-2.jpg", "prompt-layout-3.jpg", "prompt-layout-4.jpg"], "Edit layout with a prompt"),
            ],
          },
        ],
      },
      {
        title: "Across The Flow",
        blocks: [
          { type: "heading", text: "Step 5: Select product" },
          text("Sellers configure product variants (colors, sizes), select print sides and order mockups with a simple drag-and-drop interface before launching."),
          seq(PB, ["step-5-1.jpg", "step-5-2.jpg"], "Step 5 — Select product"),
        ],
      },
      {
        title: "Current Status",
        blocks: [
          text("POD AI has launched to sellers as a trial. Feedback on the concept was positive: sellers felt it solved the right pain point and rated the flow easy to understand and easy to use."),
          text("The gap is in the core: the quality of AI-generated images is not yet good enough, so the output still falls short of what sellers expect."),
        ],
      },
      {
        title: "What PrintBase Taught Me",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Solve the right pain point, not just the screen",
                text: "A good product starts from the real problem and the user journey around it. Polished UI on top of the wrong flow would not have fixed what testing revealed.",
              },
              {
                title: "In AI products, the core sets the ceiling",
                text: "Design can make an AI flow clear and easy to use, but if the AI's output isn't good enough, the product still won't meet users' expectations.",
              },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: TK,
    featured: true,
    name: "Tikop — Goal Based Saving",
    shortName: "Tikop",
    year: 2025,
    period: "Apr 2025 — May 2025",
    role: "UX Designer, UI Designer",
    company: "UX Foundation · Psychology in UX Design",
    industry: "Fintech / Personal saving",
    liveUrl: "",
    tags: ["Finance", "Mobile App", "Case Study"],
    tools: ["Figma", "Notion", "Maze"],
    color: "var(--base-600)",
    cover: img(TK, "cover.jpg"),
    thumbnail: img(TK, "thumbnail.jpg"),
    hoverColor: "#037426",
    tagline:
      "Turning one-off saving into a habit, from a 50,000 VND challenge to personal goals.",
    summary:
      "Moving Tikop from traditional saving to goal-based saving, with challenges, streaks and rewards that build a saving habit.",
    intro: [
      "Tikop is a digital financial app launched in 2020, serving over 1.5 million users. It simplifies saving from just 50,000 VND, ideal for beginners building sustainable financial habits. The app offers four main products: Saving, Investment, Gold, and Insurance.",
      "Hypothetical brief: Tikop is shifting from Traditional Saving to a Goal-based Savings model, where users can set personalized goals, track progress, and stay motivated to save regularly. A team project of four designers at UX Foundation.",
    ],
    sections: [
      {
        title: "Who We Designed For",
        blocks: [
          { type: "image", src: img(TK, "persona.jpg"), alt: "Persona" },
        ],
      },
      {
        title: "What Was Getting In The Way",
        blocks: [
          text("We ran a Heuristic Evaluation, then Usability Testing with 5 real users over Google Meet (3 scenarios, one interviewer and one supporter per session). The insights were grouped into four types of issues:"),
          { type: "image", src: img(TK, "heuristic.jpg"), alt: "Heuristic evaluation" },
          {
            type: "numbered",
            items: [
              { title: "Discoverability", text: "The main saving feature was hard to see among many distracting things on Home; users couldn't find package details, transfer history or their total saving." },
              { title: "Comprehension", text: "Comparing packages meant calculating interest and fees by hand, and terms like 'tái tục' or 'tích lũy' were too technical or read with another meaning." },
              { title: "Orientation", text: "The position of contract signing in the flow was unclear, and users didn't know how to quit the top-up screen." },
              { title: "Learnability", text: "Would users know how to create a new saving after the first time, or calculate interest by themselves?" },
            ],
          },
          { type: "image", src: img(TK, "insights.jpg"), alt: "Insight grouping" },
        ],
      },
      {
        title: "My Role",
        blocks: [
          text("UX & UI Designer in a team of four designers, from research to tested prototype."),
          { type: "image", src: img(TK, "milestone.jpg"), alt: "Project milestones" },
          {
            type: "steps",
            items: [
              {
                phase: "Research",
                title: "Find what was getting in the way",
                text: "Ran the Heuristic Evaluation and the first round of usability testing, then grouped the findings into insights.",
                with: ["Team"],
              },
              {
                phase: "Define",
                title: "Shape the direction",
                text: "Turned the insights into 'How might we' questions and the solution direction for the product.",
                with: ["Team"],
              },
              {
                phase: "Design",
                title: "Own the Challenge flow",
                text: "Led the design of the 15-day saving challenge, the entry point that gets new users to their first saving.",
              },
              {
                phase: "Test",
                title: "Test the prototype",
                text: "Ran unmoderated usability tests on Maze and collected what still didn't work.",
                with: ["Team"],
              },
            ],
          },
        ],
      },
      {
        type: "decisions",
        title: "Key Product Decisions",
        items: [
          {
            id: "decision-1",
            title: "Make the first saving almost effortless",
            tension: [
              text("Our persona tends to spend all of their money and struggles to build assets. A savings product with unfamiliar terms and contracts asks for commitment before they have any reason to trust it."),
            ],
            decision: [
              text("Start with a small amount and a short-term goal: a 15-day challenge from 50,000 VND with a top-up every two days. Phases 1 to 3 teach users how Tikop and saving work, then gradually add longer timeframes and larger amounts."),
            ],
            why: [
              text("Answering 'How might we lower early barriers for users to begin saving easily?': a small, time-boxed challenge turns a financial decision into something users can just try."),
            ],
            principle: "Lower the cost of the first step, then raise the bar gradually.",
            tradeoff: [
              text("Starting small means low early saving amounts and little short-term business value, and it adds a layer (the challenge) before users reach the main product. We accepted that because for this persona, the biggest barrier was starting at all, not the amount."),
            ],
            evidence: [
              { type: "image", src: img(TK, "challenge.jpg"), alt: "15-day challenge" },
              { type: "quote", text: "The challenge only costs a small amount of money to start, and I found it quite easy to join.", by: "Tran Duc Huy, test participant" },
              { type: "quote", text: "I like the 14 day challenge for flexible withdrawals.", by: "Ngo Minh Tri, test participant" },
              { type: "image", src: img(TK, "good-1.png"), alt: "Challenge entry screen" },
            ],
          },
          {
            id: "decision-2",
            title: "Keep users coming back after day one",
            tension: [
              text("Users lacked the physical and mental motivation to keep saving, and had no easy way to record their results."),
            ],
            decision: [
              text("We built the feature on the Hook Model: rewards after each top-up, streaks with a restoration rule, badges at time milestones, and a filling water bottle that visualizes progress."),
              {
                type: "list",
                items: [
                  "Streak: 1 streak = all tasks of 1 day. The first miss can be restored for free; after that it costs 20 coins, which gives coins a clear purpose.",
                  "Gamification: a 2048-style puzzle while transactions process, a 'Pig Gift Box' after each top-up, and a daily 'Wheel of Fortune'.",
                  "Badges for beginner challenges, consecutive top-ups and loyal members.",
                ],
              },
            ],
            why: [
              text("Answering 'How might we strengthen motivation to keep consistent saving habits?': small, frequent rewards make the habit visible before the money is."),
            ],
            principle: "Reward the habit, not just the balance.",
            tradeoff: [
              text("Gamification in a finance app risks feeling unserious, and if rewards take over, users may top up for the streak rather than for their goal. We kept rewards small and tied directly to real saving actions, so saving progress always stayed the main information."),
            ],
            evidence: [
              { type: "image", src: img(TK, "hook.jpg"), alt: "Hook model" },
              { type: "image", src: img(TK, "game.jpg"), alt: "Gamification screens" },
              { type: "image", src: img(TK, "streak.jpg"), alt: "Streak" },
              { type: "image", src: img(TK, "badge.jpg"), alt: "Badges" },
              { type: "quote", text: "I'm interested in the badges, which is quite similar to Duolingo.", by: "Vo Kim Ngan, test participant" },
              { type: "quote", text: "I find the game 2048 very interesting, if only it could be swiped and played like the real thing.", by: "Ngo Minh Tri, test participant" },
            ],
          },
          {
            id: "decision-3",
            title: "Do the maths for the user",
            tension: [
              text("Complicated actions and financial terms overloaded users at decision time: they had to compute interest and fees themselves to compare options."),
            ],
            decision: [
              text("Goal-based saving unlocks after the 15-day challenge, with pre-designed saving journeys and a suggested saving plan calculated for the user's goal. Progress is shown as a clear accumulation journey."),
            ],
            why: [
              text("Answering 'How might we reduce cognitive overload during decision-making?': simplify the journey so users decide on a goal, not on a formula."),
            ],
            principle: "Users choose the goal; the product handles the calculation.",
            tradeoff: [
              text("A pre-calculated plan takes some control away from users who want to set their own numbers. We made the suggestion the default anyway, optimizing for the majority who were overloaded at decision time."),
            ],
            evidence: [
              { type: "heading", text: "How we calculate a suggested saving plan" },
              { type: "image", src: img(TK, "calc-1.jpg"), alt: "Saving plan calculation" },
              { type: "image", src: img(TK, "calc-2.jpg"), alt: "Saving plan calculation, continued" },
              { type: "image", src: img(TK, "goal.jpg"), alt: "Goal based saving" },
              { type: "image", src: img(TK, "tracking.jpg"), alt: "Tracking result" },
              { type: "quote", text: "The money jar is intuitive, I can see an overview of how much I have deposited and what the interest is, I am more interested in depositing money.", by: "Vo Kim Ngan, test participant" },
              { type: "quote", text: "Users rated the savings calculator as “good, necessary, useful”, “easy to understand, brainless, clearly argued”.", by: "4 of 5 test participants" },
            ],
          },
        ],
      },
      {
        title: "Across The Product",
        blocks: [
          { type: "heading", text: "User flows" },
          text("Two main flows plus reward activities: saving challenges for beginners, then short-term goal-based saving once users are ready to save independently."),
          { type: "image", src: img(TK, "flow-1.jpg"), alt: "User flow 1" },
          { type: "image", src: img(TK, "flow-2.jpg"), alt: "User flow 2" },
          { type: "image", src: img(TK, "flow-3.jpg"), alt: "User flow 3" },
          { type: "heading", text: "Saving challenges" },
          { type: "image", src: img(TK, "ui-challenge.jpg"), alt: "UI for saving challenges" },
          { type: "heading", text: "Short-term goal-based saving" },
          { type: "image", src: img(TK, "ui-goal.jpg"), alt: "UI for goal-based saving" },
          { type: "heading", text: "Wrap-up by period" },
          { type: "image", src: img(TK, "wrapup.jpg"), alt: "Wrap-up" },
          { type: "heading", text: "Feed & home widget" },
          { type: "image", src: img(TK, "feed.jpg"), alt: "Feed and home widget" },
        ],
      },
      {
        title: "Testing The Prototype",
        blocks: [
          text("We ran 5 unmoderated usability tests of the prototype on Maze, following the same process as the first round."),
          { type: "image", src: img(TK, "testing.png"), alt: "Maze testing" },
          { type: "image", src: img(TK, "good-2b.png"), alt: "Gamification screens" },
          { type: "image", src: img(TK, "good-3.png"), alt: "Saving journey screens" },
        ],
      },
      {
        title: "What I'd Do Differently",
        blocks: [
          { type: "heading", text: "1. Users overlooked the deposit frequency" },
          { type: "quote", text: "I thought if I recharge 50K per day, it should be 700K?", by: "Le Minh Quyen, test participant" },
          { type: "image", src: img(TK, "improve-1.png"), alt: "Deposit frequency screen" },
          { type: "heading", text: "2. Users thought they could edit the challenge length" },
          { type: "quote", text: "Can you make the challenge longer?", by: "Tran Thanh An, test participant" },
          {
            type: "list",
            items: [
              "The accumulated package is not mentioned before.",
              "Users don't expect badges to appear here.",
              "Selecting multiple deposit dates is confusing.",
            ],
          },
          {
            type: "gallery",
            images: [
              { src: img(TK, "improve-2.png"), alt: "Accumulated package not mentioned before" },
              { src: img(TK, "improve-3.png"), alt: "Unexpected badges" },
              { src: img(TK, "improve-4.png"), alt: "Selecting multiple deposit dates" },
            ],
          },
          { type: "heading", text: "What I'd do instead" },
          {
            type: "numbered",
            items: [
              { title: "Show the total, not just the amount", text: "Put the formula right next to the frequency choice, e.g. \"50,000 VND × 8 top-ups = 400,000 VND\", so users can't overlook how often they deposit." },
              { title: "Make the fixed length look fixed", text: "Show the challenge length as information, not as an editable field, with one line explaining why it is 15 days." },
              { title: "Introduce the accumulated package early", text: "Mention it at the start of the flow so it doesn't appear out of nowhere." },
              { title: "Move badges to where they're earned", text: "Show badges on the result screen after a top-up, where users expect a reward." },
              { title: "Replace date picking with presets", text: "Swap selecting multiple deposit dates for ready-made frequencies such as \"every 2 days\"." },
            ],
          },
        ],
      },
      {
        title: "What Tikop Taught Me",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "In finance, clarity comes before delight",
                text: "Gamification made users want to come back, but the issues we found on Maze came from somewhere else: users miscalculated their total because they overlooked the deposit frequency, and misread the challenge length. With money, users first need to know exactly what will happen; enjoyment comes after.",
              },
              {
                title: "Psychology is a tool, used responsibly",
                text: "The Hook Model is powerful for building habits, but in a finance app the goal is to help users save more, not to keep them in the app longer. Every reward has to be tied to a real saving action.",
              },
              {
                title: "Split the work, share the story",
                text: "Working with three other designers, each of us owned a different flow. The Challenge flow I led had to hand users over smoothly to goal-based saving, so aligning on the same insights, terms and patterns early mattered as much as designing my own screens.",
              },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "iko-technical-service-website",
    featured: false,
    name: "Redesign IKO Technical Service Website",
    shortName: "IKO Website",
    year: 2025,
    period: "Jun 2025 — Aug 2025",
    role: "UI Designer, UX Designer",
    company: "Vnext Software",
    tags: ["Website", "SaaS", "UI/UX"],
    tools: ["Figma", "Notion"],
    color: "var(--base-800)",
    cover: img("iko-technical-service-website", "cover.jpg"),
    thumbnail: img("iko-technical-service-website", "cover.jpg"),
    // Sampled from the cover; used as the hover fill on /work.
    hoverColor: "#1d7bbd",
    tagline:
      "Making engineering calculators and product data easier to find, scan and complete.",
    summary:
      "A redesign of IKO's technical service website, making engineering calculators and product data easier to find, scan and complete.",
    intro: [
      "IKO's technical service website helps engineers and technicians calculate load and service life, and download CAD data and product catalogs. It runs in four languages: English, Japanese, Chinese and Korean.",
      "As the only UI/UX designer on a team of 1 PM, 1 Bridge Software Engineer, 6 developers and 2 testers, I redesigned the site to make it more intuitive and easier to scan.",
    ],
    sections: [
      {
        title: "What Was Getting In The Way",
        blocks: [
          text("The same three problems showed up on every main screen of the existing site:"),
          {
            type: "numbered",
            items: [
              {
                title: "Too much text, too little guidance",
                text: "An outdated UI with dense text, small fonts and tight spacing made pages hard to scan, especially for older users. Heavy buttons and repeated information added to the cognitive load.",
              },
              {
                title: "Too many steps to get anywhere",
                text: "The information architecture wasn't optimized: a long menu of text links, a flat structure with no hierarchy or grouping, and every option shown on one screen without visual priority.",
              },
              {
                title: "No help at the moment of decision",
                text: "There were no tooltips, examples, progress bar or real-time validation, so users couldn't tell how many steps a calculation took, what each option meant, or which product to pick.",
              },
            ],
          },
          { type: "image", src: img("iko-technical-service-website", "problem.png"), alt: "Problems on the main screens of the old site" },
          { type: "heading", text: "Design challenges" },
          {
            type: "list",
            items: [
              "How might we enhance the overall user experience when interacting with the website?",
              "How might we redesign the UI to make it more intuitive and scannable, reducing text overload for faster understanding?",
            ],
          },
        ],
      },
      {
        title: "Design System",
        blocks: [
          { type: "heading", text: "Typography" },
          {
            type: "image",
            src: img("iko-technical-service-website", "typography.jpg"),
            alt: "Typography",
          },
          { type: "heading", text: "Color" },
          {
            type: "image",
            src: img("iko-technical-service-website", "color.jpg"),
            alt: "Color palette",
          },
          { type: "heading", text: "Grid" },
          {
            type: "image",
            src: img("iko-technical-service-website", "grid.png"),
            alt: "Grid system",
          },
          { type: "heading", text: "Icons" },
          {
            type: "image",
            src: img("iko-technical-service-website", "icon.jpg"),
            alt: "Icon set",
          },
          { type: "heading", text: "Components" },
          {
            type: "image",
            src: img("iko-technical-service-website", "components.jpg"),
            alt: "Components",
          },
        ],
      },
      {
        title: "What Changed",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Cards and grouped menus",
                text: "I replaced the long list of text links with cards grouped by task, added menu tabs, and paired each item with a relevant image, so users reach the right tool in fewer steps.",
              },
              {
                title: "A visible path through each calculation",
                text: "A progress bar shows the steps ahead, and products are chosen visually with the characteristics specific to each one, making accurate choices easier.",
              },
              {
                title: "Forms that guide instead of overwhelm",
                text: "Forms are split into three clear areas (input suggestions, data entry and navigation), validate in real time, and use checkboxes to reveal only the related inputs. The 'IKO Mechatronics Product Line Specs' button was redesigned and moved where users can see it.",
              },
              {
                title: "Ready for mobile",
                text: "A card-based catalog adapts to small screens, where the old tables did not.",
              },
              {
                title: "A face for the brand",
                text: "A mascot adds brand recognition and gives users more reason to register.",
              },
            ],
          },
          { type: "image", src: img("iko-technical-service-website", "final.png"), alt: "Final design of the main screens" },
        ],
      },
    ],
  },

  {
    slug: "redesign-techcombank-app",
    featured: false,
    name: "Redesign Techcombank App",
    shortName: "Techcombank",
    year: 2023,
    period: "Dec 2023",
    role: "UI Designer",
    company: "UX Foundation · User Interface Foundation",
    tags: ["Finance", "Mobile App", "UI Design"],
    tools: ["Figma", "Notion"],
    color: "var(--base-900)",
    cover: img("redesign-techcombank-app", "cover.jpg"),
    // Sampled from the cover; used as the hover fill on /work.
    hoverColor: "#dd4147",
    summary:
      "A redesign of a mobile banking app using Techcombank's brand elements.",
    intro: [
      "Our project focuses on redesigning a mobile banking app, using Techcombank's brand elements.",
    ],
    sections: [
      {
        title: "Goal",
        blocks: [
          {
            type: "text",
            text: "Create an intuitive, easy-to-use design while keeping the style and colors consistent with the brand, to give users a better, friendlier experience.",
          },
        ],
      },
      {
        title: "Design Showcase",
        blocks: [
          "slide-02.jpg",
          "slide-03.jpg",
          "slide-04.jpg",
          "slide-05.jpg",
          "slide-06.jpg",
          "slide-07.jpg",
          "slide-08.jpg",
          "slide-09.jpg",
          "slide-10.jpg",
          "slide-11.jpg",
          "slide-12.jpg",
          "slide-13.jpg",
          "slide-14.jpg",
          "slide-15.jpg",
          "slide-16.jpg",
          "slide-17.jpg",
          "slide-18.jpg",
          "slide-19.jpg",
          "slide-20.jpg",
          "slide-21.jpg",
          "slide-22.jpg",
          "slide-23.jpg",
          "slide-24.jpg",
          "slide-25.jpg",
          "slide-26.jpg",
        ].map((file) => ({
          type: "image",
          src: img("redesign-techcombank-app", file),
          alt: "Techcombank redesign showcase",
        })),
      },
    ],
  },
];

// The card image Notion shows in the "All projects" gallery is the cover.
for (const project of PROJECTS) project.thumbnail ||= project.cover;

// Deep case studies → "Selected work" on Home.
export const FEATURED = PROJECTS.filter((project) => project.featured);
// Visual work → /playground.
export const PLAYGROUND = PROJECTS.filter((project) => !project.featured);

// Extra shots on /playground that live elsewhere (Behance, Dribbble…).
// TODO(Toan): thêm shot thật, VD:
// { name: "Banking App UI", year: 2024, src: "/images/playground/x.jpg", href: "https://www.behance.net/..." }
export const PLAYGROUND_LINKS = [];

export function getProject(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}

// "See more" on a project page: every other project, starting with the
// one after `slug` (wrapping round).
export function getOtherProjects(slug) {
  const list = PROJECTS;
  const index = list.findIndex((project) => project.slug === slug);
  return list
    .map((_, i) => list[(index + 1 + i) % list.length])
    .filter((project) => project.slug !== slug)
    .map((project) => ({ ...project, no: list.indexOf(project) + 1 }));
}

export function getNextProject(slug) {
  return getOtherProjects(slug)[0];
}

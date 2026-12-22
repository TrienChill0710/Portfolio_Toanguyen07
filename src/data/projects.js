// Single source of truth for every project shown on the site.
// Content is copied from the Notion portfolio ("Home" → "All projects").
//
// Each project's `sections` render top-to-bottom on /work/[slug].
// A section is either:
//   { title, blocks: [...] }            → two-column block (title left, content right)
//   { type: "preview", src, alt }       → full-width image break
//
// Block types inside a section:
//   { type: "text", text }
//   { type: "heading", text }
//   { type: "list", items: [...] }
//   { type: "image", src, alt, caption? }
//   { type: "gallery", images: [{ src, alt }, ...] }  → images in one row
//   { type: "quote", text, by }
//   { type: "table", columns: [...], rows: [[...], ...] }

const img = (slug, file) => `/images/work/${slug}/${file}`;

export const PROJECTS = [
  {
    slug: "printbase-pod-ai",
    name: "PrintBase — POD AI",
    shortName: "PrintBase AI",
    year: 2026,
    period: "Feb 2026 — Apr 2026",
    role: "Product Designer",
    company: "OpenCommerce Group",
    tags: ["AI Product", "E-commerce", "SaaS"],
    tools: ["Figma", "Notion"],
    color: "var(--base-400)",
    cover: img("printbase-pod-ai", "cover.jpg"),
    // Shown on /work instead of the cover.
    thumbnail: img("printbase-pod-ai", "thumbnail.jpg"),
    // Sampled from the thumbnail; used as the hover fill on /work.
    hoverColor: "#1b1176",
    summary:
      "An AI-powered campaign creation flow that lets print-on-demand sellers launch and test ideas in under an hour.",
    intro: [
      "Traditional print-on-demand design cycles take 5 to 7 days from concept to asset creation, making idea validation highly risky and resource-intensive for sellers. To solve this, Print-on-Demand AI was created to revolutionize the industry, allowing sellers to launch and test campaign ideas in under an hour.",
      "As the Product Designer, I designed an intuitive, end-to-end experience that empowers users to easily generate assets and launch campaigns independently.",
    ],
    sections: [
      {
        title: "Background",
        blocks: [
          {
            type: "image",
            src: img("printbase-pod-ai", "background.jpg"),
            alt: "PrintBase AI background",
          },
          {
            type: "text",
            text: "Usability testing with 3 participants revealed that users failed to grasp the purpose of the AI flow, did not understand the meaning of the steps they had to go through, and were confused about how to interact with the interface.",
          },
        ],
      },
      {
        title: "Current Problems",
        blocks: [
          {
            type: "list",
            items: [
              "Users do not understand the meaning of uploading artwork at this step.",
            ],
          },
          {
            type: "image",
            src: img("printbase-pod-ai", "problem-1.jpg"),
            alt: "Upload artwork step",
          },
          {
            type: "list",
            items: [
              "Users do not understand the purpose of character and pet settings because they cannot see how these rules map to the storefront experience.",
            ],
          },
          {
            type: "image",
            src: img("printbase-pod-ai", "problem-2.jpg"),
            alt: "Character and pet settings",
          },
          {
            type: "list",
            items: [
              "Users struggle to understand the meaning and differences of the various generated option cards, making the layout feel overwhelming.",
              "The AI detects and generates too many attributes, most of which are irrelevant to what the seller actually wants their buyers to customize.",
            ],
          },
          {
            type: "image",
            src: img("printbase-pod-ai", "problem-3.jpg"),
            alt: "Generated option cards",
          },
          {
            type: "list",
            items: [
              "Users expect to edit details by clicking directly on the option cards, causing confusion when changes can only be made through the sidebar panel.",
              "Users expect a prompt-based interaction to configure settings but fail to notice or access the AI chat capability in the current flow.",
            ],
          },
          {
            type: "image",
            src: img("printbase-pod-ai", "problem-4.jpg"),
            alt: "Sidebar editing panel",
          },
          {
            type: "list",
            items: [
              "Users fail to understand the purpose of the 'Review layout' step, leaving them confused about what actions they are expected to take.",
            ],
          },
          {
            type: "image",
            src: img("printbase-pod-ai", "problem-5.jpg"),
            alt: "Review layout step",
          },
        ],
      },
      {
        title: "Design Challenge",
        blocks: [
          {
            type: "list",
            items: [
              "HMW help users comprehend the meaning of each step they go through during the campaign creation process?",
              "HMW simplify the configuration process for sellers and align it with their natural behavioral patterns?",
              "HMW leverage natural language prompting to align the configuration process with users' expectations of an AI-powered tool?",
            ],
          },
        ],
      },
      {
        // Overview of the whole flow before the step-by-step detail.
        type: "flow",
        title: "Main Flow",
        intro:
          "From a single artwork to a live, personalizable campaign in five steps.",
        steps: [
          {
            src: img("printbase-pod-ai", "flow-1.jpg"),
            label: "Upload artwork",
            text: "The seller uploads a design and AI scans it for parts buyers can personalize.",
          },
          {
            src: img("printbase-pod-ai", "flow-2.jpg"),
            label: "Describe idea",
            text: "The seller picks what buyers can change, such as who appears and how many.",
          },
          {
            src: img("printbase-pod-ai", "flow-3.jpg"),
            label: "Create options",
            text: "AI builds the option set, edited in a view that mirrors the storefront.",
          },
          {
            src: img("printbase-pod-ai", "flow-4.jpg"),
            label: "Review layout",
            text: "The seller checks the AI-generated layout for every buyer choice.",
          },
          {
            src: img("printbase-pod-ai", "flow-5.jpg"),
            label: "Select product",
            text: "The seller chooses products, variants and mockups, then launches.",
          },
        ],
      },
      {
        title: "Live Preview",
        blocks: [
          { type: "heading", text: "Step 1: Upload artwork" },
          {
            type: "text",
            text: "The split-screen layout features a left panel for configuration and a right live preview that mimics the actual storefront to show the direct outcome of every action.",
          },
          {
            type: "sequence",
            images: [
              { src: img("printbase-pod-ai", "step-1-1.jpg"), alt: "Step 1 — Upload artwork (1/3)" },
              { src: img("printbase-pod-ai", "step-1-2.jpg"), alt: "Step 1 — Upload artwork (2/3)" },
              { src: img("printbase-pod-ai", "step-1-3.jpg"), alt: "Step 1 — Upload artwork (3/3)" },
            ],
          },
          { type: "heading", text: "Step 2: Describe idea" },
          {
            type: "text",
            text: "Sellers select which AI-detected elements buyers can personalize, with each choice instantly rendering the corresponding storefront options (e.g., character counts) on the preview panel.",
          },
          {
            type: "text",
            text: "Sellers choose between 'Details only' and 'Count and details' to match their intent for buyer options, verified instantly through the storefront preview.",
          },
          {
            type: "sequence",
            images: [
              { src: img("printbase-pod-ai", "step-2-1.jpg"), alt: "Step 2 — Describe idea (1/3)" },
              { src: img("printbase-pod-ai", "step-2-2.jpg"), alt: "Step 2 — Describe idea (2/3)" },
              { src: img("printbase-pod-ai", "step-2-3.jpg"), alt: "Step 2 — Describe idea (3/3)" },
            ],
          },
          { type: "heading", text: "Step 3: Create option" },
          {
            type: "text",
            text: "Displaying the settings list in a storefront format allows sellers to edit options in context, simplifying the setup flow and matching their natural mental model.",
          },
          {
            type: "text",
            text: "Sellers can switch to the Preview tab to test the buyer experience in real time, making it easy to verify settings and finalize campaigns faster.",
          },
          {
            type: "sequence",
            images: [
              { src: img("printbase-pod-ai", "step-3-1.jpg"), alt: "Step 3 — Create option (1/2)" },
              { src: img("printbase-pod-ai", "step-3-2.jpg"), alt: "Step 3 — Create option (2/2)" },
            ],
          },
          { type: "heading", text: "Step 4: Review layout" },
          {
            type: "text",
            text: "This interactive simulation replicates the storefront, helping sellers easily understand the relationship between their customization rules and the various AI-generated layouts.",
          },
          {
            type: "sequence",
            images: [
              { src: img("printbase-pod-ai", "step-4-1.jpg"), alt: "Step 4 — Review layout (1/3)" },
              { src: img("printbase-pod-ai", "step-4-2.jpg"), alt: "Step 4 — Review layout (2/3)" },
              { src: img("printbase-pod-ai", "step-4-3.jpg"), alt: "Step 4 — Review layout (3/3)" },
            ],
          },
          { type: "heading", text: "Step 5: Select product" },
          {
            type: "text",
            text: "Sellers can easily configure product variants (colors, sizes), select print sides, and organize mockup display orders using a simple drag-and-drop interface.",
          },
          {
            type: "sequence",
            images: [
              { src: img("printbase-pod-ai", "step-5-1.jpg"), alt: "Step 5 — Select product (1/2)" },
              { src: img("printbase-pod-ai", "step-5-2.jpg"), alt: "Step 5 — Select product (2/2)" },
            ],
          },
        ],
      },
      {
        title: "Edit In Place",
        blocks: [
          {
            type: "text",
            text: "Sellers can edit any element on the option card, such as the option title, value list, specific values, or option types, by clicking directly on it.",
          },
          { type: "heading", text: "Edit title" },
          {
            type: "sequence",
            images: [
              { src: img("printbase-pod-ai", "edit-title-1.jpg"), alt: "Edit option title inline (1/3)" },
              { src: img("printbase-pod-ai", "edit-title-2.jpg"), alt: "Edit option title inline (2/3)" },
              { src: img("printbase-pod-ai", "edit-title-3.jpg"), alt: "Edit option title inline (3/3)" },
            ],
          },
          { type: "heading", text: "Edit value list" },
          {
            type: "sequence",
            images: [
              { src: img("printbase-pod-ai", "edit-values-1.jpg"), alt: "Edit value list inline (1/3)" },
              { src: img("printbase-pod-ai", "edit-values-2.jpg"), alt: "Edit value list inline (2/3)" },
              { src: img("printbase-pod-ai", "edit-values-3.jpg"), alt: "Edit value list inline (3/3)" },
            ],
          },
        ],
      },
      {
        title: "Edit By Prompt",
        blocks: [
          {
            type: "text",
            text: "Integrate a prompt-based AI chat that allows sellers to configure and edit options instantly through natural language commands.",
          },
          { type: "heading", text: "Change option type" },
          {
            type: "sequence",
            images: [
              { src: img("printbase-pod-ai", "prompt-type-1.jpg"), alt: "Change option type with a prompt (1/5)" },
              { src: img("printbase-pod-ai", "prompt-type-2.jpg"), alt: "Change option type with a prompt (2/5)" },
              { src: img("printbase-pod-ai", "prompt-type-3.jpg"), alt: "Change option type with a prompt (3/5)" },
              { src: img("printbase-pod-ai", "prompt-type-4.jpg"), alt: "Change option type with a prompt (4/5)" },
              { src: img("printbase-pod-ai", "prompt-type-5.jpg"), alt: "Change option type with a prompt (5/5)" },
            ],
          },
          { type: "heading", text: "Edit layout" },
          {
            type: "sequence",
            images: [
              { src: img("printbase-pod-ai", "prompt-layout-1.jpg"), alt: "Edit layout with a prompt (1/4)" },
              { src: img("printbase-pod-ai", "prompt-layout-2.jpg"), alt: "Edit layout with a prompt (2/4)" },
              { src: img("printbase-pod-ai", "prompt-layout-3.jpg"), alt: "Edit layout with a prompt (3/4)" },
              { src: img("printbase-pod-ai", "prompt-layout-4.jpg"), alt: "Edit layout with a prompt (4/4)" },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "tikop-goal-based-saving",
    name: "Tikop — Goal Based Saving",
    shortName: "Tikop",
    year: 2025,
    period: "Apr 2025 — May 2025",
    role: "UX Designer, UI Designer",
    company: "UX Foundation · Psychology in UX Design",
    tags: ["Finance", "Mobile App", "Case Study"],
    tools: ["Figma", "Notion", "Maze"],
    color: "var(--base-600)",
    cover: img("tikop-goal-based-saving", "cover.jpg"),
    // Shown on /work instead of the cover.
    thumbnail: img("tikop-goal-based-saving", "thumbnail.jpg"),
    // Sampled from the thumbnail's dark green circle; used as the hover fill on /work.
    hoverColor: "#037426",
    summary:
      "Moving Tikop from traditional saving to goal-based saving, with challenges, streaks and rewards that build a saving habit.",
    intro: [
      "Tikop is a digital financial app launched in 2020, serving over 1.5 million users. It simplifies saving from just 50,000 VND — ideal for beginners building sustainable financial habits. The app offers four main products: Saving, Investment, Gold, and Insurance.",
      "Hypothetical brief: Tikop is shifting from Traditional Saving to a Goal-based Savings model, where users can set personalized goals, track progress, and stay motivated to save regularly. A team project of four designers at UX Foundation.",
    ],
    sections: [
      {
        title: "Persona",
        blocks: [
          {
            type: "image",
            src: img("tikop-goal-based-saving", "persona.jpg"),
            alt: "Persona",
          },
        ],
      },
      {
        title: "Problem — Solution",
        blocks: [
          {
            type: "text",
            text: "Each row connects a specific user pain point with a “How might we” question and an actionable idea to address it. The goal is to guide product direction and improve the user's saving experience through clear, targeted interventions.",
          },
          {
            type: "table",
            columns: ["Problem", "Goal", "Solution"],
            rows: [
              [
                "Consumerism customers frequently spend all of their money and struggle to build assets",
                "How might we lower early barriers for users to begin saving easily?",
                "Start with small amount, short-term goals to make saving easier.",
              ],
              [
                "Insufficient trust in the new application",
                "How might we boost product credibility and financial transparency?",
                "Highlight security measures and financial transparency to strengthen Tikop's credibility.",
              ],
              [
                "Complication in action and the financial terms",
                "How might we reduce cognitive overload during user decision-making?",
                "Simplify the journey to ease decisions.",
              ],
              [
                "Lack of physical & mental motivation to save; difficulty in recording results",
                "How might we strengthen motivation to keep consistent saving habits?",
                "Revamp notifications, events, rewards to boost motivation & to build saving habits.",
              ],
            ],
          },
        ],
      },
      {
        title: "Milestone",
        blocks: [
          {
            type: "image",
            src: img("tikop-goal-based-saving", "milestone.jpg"),
            alt: "Project milestones",
          },
        ],
      },
      {
        title: "Research",
        blocks: [
          {
            type: "text",
            text: "We conducted a Heuristic Evaluation (HE) to identify usability issues in the Tikop app, such as:",
          },
          {
            type: "list",
            items: [
              "Can users discover the saving feature in Tikop mobile app?",
              "Do they understand how it works?",
              "Is it easy enough for them to start?",
              "Do they find the interest calculation helpful?",
              "Is the top-up process clear and comfortable for them?",
            ],
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "heuristic.jpg"),
            alt: "Heuristic evaluation",
          },
          {
            type: "text",
            text: "We also conducted Usability Testing (UT) with 5 real users via Google Meet to evaluate the actual user experience in the real world. To prepare, we recruited participants who match the persona, scheduled each interview with at least one main interviewer and one supporter, and wrote a script with 3 scenarios and a list of follow-up questions.",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "usability.jpg"),
            alt: "Usability testing",
          },
          {
            type: "text",
            text: "The insights collected were analyzed and grouped to propose solutions.",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "insights.jpg"),
            alt: "Insight grouping",
          },
          {
            type: "table",
            columns: ["Type", "Main issues found"],
            rows: [
              [
                "Discoverability",
                "Hard to see the main saving feature due to many distracting things on the home screen · Don't know how to see the detail of a saving package · Can't find the option to change settlement method · Some didn't know about the interest calculator · Some cannot find the transfer history · Hard to find my saving and total amount",
              ],
              [
                "Comprehension",
                "It takes time to scan and compare saving packages: hard to calculate the interest and fee of each · Some words are too technical or read with another meaning (tái tục, tích lũy…) · Don't know how to continue with the package they tried in the interest calculator · Cannot see the current package while entering the amount or confirming payment · Top-up is inconvenient: hard to select a bank",
              ],
              [
                "Orientation",
                "The position of contract signing in the flow is unclear (select a package ⇒ sign contract? ⇒ enter amount) · Don't know how to quit the top-up screen",
              ],
              [
                "Learnability",
                "Do they know how to create a new saving after the first time? · Can they calculate the interest by themselves?",
              ],
            ],
          },
        ],
      },
      {
        title: "Hook & Logic",
        blocks: [
          {
            type: "text",
            text: "We built a new feature based on the Hook Model to increase user engagement and motivate consistent short-term investments.",
          },
          {
            type: "list",
            items: [
              "Phase 1–3, for starters: challenges start by teaching users how Tikop works and how to save, then gradually add harder conditions (longer timeframes, larger amounts). This encourages users to invest both time and attention in Tikop and its saving features.",
              "Phase 4–5, for current users: once users understand how Tikop works, they save independently with personalized goals.",
              "Each phase is wrapped up in a small story that recognises what users have done on their financial freedom journey.",
            ],
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "hook.jpg"),
            alt: "Hook model",
          },
          { type: "heading", text: "How do we calculate a suggested saving plan?" },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "calc-1.jpg"),
            alt: "Saving plan calculation",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "calc-2.jpg"),
            alt: "Saving plan calculation, continued",
          },
        ],
      },
      {
        title: "User Flow",
        blocks: [
          {
            type: "text",
            text: "We developed the user flow based on the Hook Model and by researching savings flows from other applications. The result is two main feature flows plus other reward activities:",
          },
          {
            type: "list",
            items: [
              "Saving challenges, designed for beginners who haven't developed saving habits yet.",
              "Short-term goal-based saving, the second step, once users understand how Tikop works and are ready to save independently.",
            ],
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "flow-1.jpg"),
            alt: "User flow 1",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "flow-2.jpg"),
            alt: "User flow 2",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "flow-3.jpg"),
            alt: "User flow 3",
          },
        ],
      },
      {
        title: "Design",
        blocks: [
          { type: "heading", text: "UI for saving challenges" },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "ui-challenge.jpg"),
            alt: "UI for saving challenges",
          },
          { type: "heading", text: "UI for short-term goal-based saving" },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "ui-goal.jpg"),
            alt: "UI for goal-based saving",
          },
        ],
      },
      {
        type: "preview",
        src: img("tikop-goal-based-saving", "challenge.jpg"),
        alt: "15-day challenge",
      },
      {
        title: "Key Features",
        blocks: [
          { type: "heading", text: "15-day challenge" },
          {
            type: "list",
            items: [
              "With just 50,000 VND and a top-up every two days, users can easily kick off their consistent saving journey.",
              "Helped users form a consistent saving habit by participating in a 15-day challenge.",
            ],
          },
          { type: "heading", text: "Gamification" },
          {
            type: "list",
            items: [
              "A 2048-style number puzzle game users can play while waiting for transactions to process.",
              "A “Pig Gift Box” where users collect rewards after each successful top-up.",
              "A “Wheel of Fortune” offering prizes and points, played once daily or once monthly during the salary day event.",
              "A congratulations screen for the biggest prize — 1 chi of gold (9999) — and many other gifts to discover.",
            ],
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "game.jpg"),
            alt: "Gamification screens",
          },
          { type: "heading", text: "Tracking result" },
          {
            type: "list",
            items: [
              "A filling water bottle visualizes the saving process and motivates users with each top-up.",
              "A clear accumulation journey helps users see their own progress, increasing motivation and commitment to a consistent saving habit.",
            ],
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "tracking.jpg"),
            alt: "Tracking result",
          },
          { type: "heading", text: "Goal based saving" },
          {
            type: "list",
            items: [
              "Unlocked after users complete the 15-day challenge, allowing them to create personalized saving plans for their individual goals.",
              "A variety of pre-designed saving journeys and goals, optimized to maximize returns and stay flexible to each user's financial needs.",
            ],
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "goal.jpg"),
            alt: "Goal based saving",
          },
          { type: "heading", text: "Streak" },
          {
            type: "list",
            items: [
              "1 streak = completing all tasks of 1 day. Missing a day breaks the streak. Special days hide gift boxes.",
              "First miss: one free restoration by returning to the missed day and completing the task again.",
              "After that: spend 20 coins to buy a restoration, which gives coins a clear purpose and encourages users to play games to earn more.",
            ],
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "streak.jpg"),
            alt: "Streak",
          },
          { type: "heading", text: "Badges" },
          {
            type: "list",
            items: [
              "Badges acknowledge the accumulation process at 3 time milestones.",
              "New participants earn badges for completing the beginner challenges; there are also badges for consecutive top-ups (streak) and loyal members.",
            ],
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "badge.jpg"),
            alt: "Badges",
          },
          { type: "heading", text: "Wrap-up by period" },
          {
            type: "text",
            text: "Helps users reflect on their savings journey, fostering a sense of achievement and motivation to maintain long-term saving habits.",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "wrapup.jpg"),
            alt: "Wrap-up",
          },
          { type: "heading", text: "Feed & home widget" },
          {
            type: "list",
            items: [
              "The Feed showcases achievements and milestones, offering a quick overview and easy connection with friends.",
              "The home widget tracks saving progress at a glance — no need to open the app.",
            ],
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "feed.jpg"),
            alt: "Feed and home widget",
          },
        ],
      },
      {
        title: "Testing",
        blocks: [
          {
            type: "text",
            text: "We used the prototype on Maze to run 5 unmoderated online usability testing sessions, following the same process as before.",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "testing.png"),
            alt: "Maze testing",
          },
          { type: "heading", text: "Key goals" },
          {
            type: "list",
            items: [
              "Ensure Tikop's reputation with new users",
              "Help them understand the meaning of saving and saving with a goal",
              "Reduce friction when creating accumulation (signing contracts, depositing money, waiting for results)",
              "Guide users to create their first savings",
              "Promote short-term savings habits",
            ],
          },
        ],
      },
      {
        title: "What's Good",
        blocks: [
          { type: "heading", text: "1. They found it easy to start" },
          {
            type: "quote",
            text: "I like the 14 day challenge for flexible withdrawals.",
            by: "Ngo Minh Tri",
          },
          {
            type: "quote",
            text: "The challenge only costs a small amount of money to start, and I found it quite easy to join.",
            by: "Tran Duc Huy",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "good-1.png"),
            alt: "Challenge entry screen",
          },
          {
            type: "heading",
            text: "2. The gamification is fun and the rewards are good to have",
          },
          {
            type: "quote",
            text: "I find the game 2048 very interesting, if only it could be swiped and played like the real thing.",
            by: "Ngo Minh Tri",
          },
          {
            type: "quote",
            text: "The game Smashing Pigs is also good, in general, there are gifts, free is good.",
            by: "Ngo Minh Tri",
          },
          {
            type: "quote",
            text: "I'm interested in the badges, which is quite similar to Duolingo.",
            by: "Vo Kim Ngan",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "good-2a.jpg"),
            alt: "Gamification feedback",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "good-2b.png"),
            alt: "Gamification screens",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "good-2c.png"),
            alt: "Badge screens",
          },
          {
            type: "heading",
            text: "3. The personalized saving journey is helpful",
          },
          {
            type: "quote",
            text: "The money jar is intuitive, I can see an overview of how much I have deposited and what the interest is, I am more interested in depositing money.",
            by: "Vo Kim Ngan",
          },
          {
            type: "quote",
            text: "Users rated the savings calculator as “good, necessary, useful”, “easy to understand, brainless, clearly argued”.",
            by: "Vo Kim Ngan, Le Minh Quyen, Ngo Duc Huy, Tran Thanh An",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "good-3.png"),
            alt: "Saving journey screens",
          },
        ],
      },
      {
        title: "To Improve",
        blocks: [
          {
            type: "heading",
            text: "1. Users confuse the amount received because they overlook the deposit frequency",
          },
          {
            type: "quote",
            text: "I thought if I recharge 50K per day, it should be 700K?",
            by: "Le Minh Quyen",
          },
          {
            type: "image",
            src: img("tikop-goal-based-saving", "improve-1.png"),
            alt: "Deposit frequency screen",
          },
          {
            type: "heading",
            text: "2. Users mistakenly believe they can edit the number of days of the challenge",
          },
          {
            type: "quote",
            text: "Can you make the challenge longer?",
            by: "Tran Thanh An",
          },
          {
            type: "list",
            items: [
              "The accumulated package is not mentioned before.",
              "Users don't expect badges to appear here.",
              "Selecting multiple deposit dates is confusing.",
            ],
          },
          {
            // Phone screens side by side instead of stacked.
            type: "gallery",
            images: [
              {
                src: img("tikop-goal-based-saving", "improve-2.png"),
                alt: "Accumulated package not mentioned before",
              },
              {
                src: img("tikop-goal-based-saving", "improve-3.png"),
                alt: "Unexpected badges",
              },
              {
                src: img("tikop-goal-based-saving", "improve-4.png"),
                alt: "Selecting multiple deposit dates",
              },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "iko-technical-service-website",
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
    // Sampled from the cover; used as the hover fill on /work.
    hoverColor: "#1d7bbd",
    summary:
      "A redesign of the IKO technical service website, from design system to final screens.",
    intro: [
      "A redesign of the IKO technical service website, covering the design system (typography, color, grid, icons and components), the problem statement, the design challenge and the final design.",
    ],
    sections: [
      {
        title: "Overview",
        blocks: [
          {
            type: "image",
            src: img("iko-technical-service-website", "overview.jpg"),
            alt: "IKO overview",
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
        title: "Problem Statement",
        blocks: [
          {
            type: "image",
            src: img("iko-technical-service-website", "problem.png"),
            alt: "Problem statement",
          },
        ],
      },
      {
        title: "Design Challenge",
        blocks: [
          {
            type: "image",
            src: img("iko-technical-service-website", "challenge.jpg"),
            alt: "Design challenge",
          },
        ],
      },
      {
        title: "Final Design",
        blocks: [
          {
            type: "image",
            src: img("iko-technical-service-website", "final.png"),
            alt: "Final design",
          },
        ],
      },
    ],
  },

  {
    slug: "redesign-techcombank-app",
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

export function getProject(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}

// Every other project, starting with the one after `slug` (wrapping round).
export function getOtherProjects(slug) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return PROJECTS.map((_, i) => PROJECTS[(index + 1 + i) % PROJECTS.length])
    .slice(0, PROJECTS.length - 1)
    .map((project) => ({
      ...project,
      no: PROJECTS.indexOf(project) + 1,
    }));
}

export function getNextProject(slug) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return PROJECTS[(index + 1) % PROJECTS.length];
}

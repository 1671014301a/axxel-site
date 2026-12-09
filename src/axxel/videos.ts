// Curated free videos for student founders: the library on the Education page (?p=education)
// and the founder interviews on /interview.
// Every link was checked when the list was put together (Dec 2026). Descriptions are our own.

export type Topic = "mindset" | "ideas" | "customers" | "build" | "pitch" | "courses";
export type Lang = "EN" | "KO";
/** What an interview is mostly about (Interview page filters). */
export type Theme = "school" | "failure" | "vision";
export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Video = {
  id: string;
  title: string;
  /** Who is speaking or teaching. */
  speaker: string;
  /** Where it is published. */
  source: string;
  /** Length or size, e.g. "17 min" or "20 lectures". */
  length: string;
  topic: Topic;
  level: Level;
  description: string;
  url: string;
  /** Spoken language. Omitted means English. */
  lang?: Lang;
  /** Audio-only (podcast) rather than video. */
  audio?: boolean;
  /** Founder started their first company as a teenager. */
  teen?: boolean;
  /** Interview themes, used by the Interview page filters. */
  themes?: Theme[];
};

export const TOPICS: { key: Topic; label: string; blurb: string }[] = [
  {
    key: "mindset",
    label: "Founder Mindset",
    blurb: "Why young people make good founders, how to take small risks, and how to keep going.",
  },
  {
    key: "ideas",
    label: "Finding Ideas",
    blurb: "Where good startup ideas come from and how to tell a real problem from a fake one.",
  },
  {
    key: "customers",
    label: "Users & Customers",
    blurb: "Talking to users, testing demand, and winning your first ten customers.",
  },
  {
    key: "build",
    label: "Building & Business Model",
    blurb: "MVPs, the Business Model Canvas, and the money basics every founder needs.",
  },
  {
    key: "pitch",
    label: "Pitching & Funding",
    blurb: "Explaining your idea in one sentence and getting ready to talk to investors.",
  },
  {
    key: "courses",
    label: "Full Courses",
    blurb: "Free multi-lecture courses from Stanford, MIT, Y Combinator and more.",
  },
];

export const VIDEOS: Video[] = [
  // ---- Founder mindset ----
  {
    id: "raise-kids-entrepreneurs",
    title: "Let's Raise Kids to Be Entrepreneurs",
    speaker: "Cameron Herold",
    source: "TEDxEdmonton",
    length: "19 min",
    topic: "mindset",
    level: "Beginner",
    description:
      "A serial founder who started selling as a child argues that traits schools often punish — restlessness, selling, bouncing back from failure — are exactly what founders need.",
    url: "https://www.ted.com/talks/cameron_herold_let_s_raise_kids_to_be_entrepreneurs",
  },
  {
    id: "kids-take-charge",
    title: "Kids, Take Charge",
    speaker: "Kiran Bir Sethi",
    source: "TEDIndia",
    length: "TED Talk",
    topic: "mindset",
    level: "Beginner",
    description:
      "Students at a school in India tackle real problems in their own city. A short, powerful case that you don't have to wait until you're older to change something.",
    url: "https://www.ted.com/talks/kiran_sethi_kids_take_charge",
  },
  {
    id: "increase-your-luck",
    title: "The Little Risks You Can Take to Increase Your Luck",
    speaker: "Tina Seelig, Stanford",
    source: "TED",
    length: "TED Talk",
    topic: "mindset",
    level: "Beginner",
    description:
      "Stanford's entrepreneurship professor on making your own luck: take small risks outside your comfort zone, thank people, and look at ideas differently.",
    url: "https://www.ted.com/talks/tina_seelig_the_little_risks_you_can_take_to_increase_your_luck",
  },
  {
    id: "grit",
    title: "Grit: The Power of Passion and Perseverance",
    speaker: "Angela Lee Duckworth",
    source: "TED Talks Education",
    length: "6 min",
    topic: "mindset",
    level: "Beginner",
    description:
      "A former middle-school math teacher explains why sticking with long-term goals predicts success better than talent. Short and worth rewatching when things get hard.",
    url: "https://www.ted.com/talks/angela_lee_duckworth_grit_the_power_of_passion_and_perseverance",
  },
  {
    id: "should-you-start",
    title: "Should You Start a Startup?",
    speaker: "Harj Taggar, Y Combinator",
    source: "YC Startup School",
    length: "17 min",
    topic: "mindset",
    level: "Beginner",
    description:
      "Who makes a good founder (hint: resilience beats grades) and what you can do now — side projects, working at a startup, finding a co-founder — to get ready.",
    url: "https://www.youtube.com/watch?v=BUE-icVYRFU",
  },
  {
    id: "why-great-leaders",
    title: "How Great Leaders Inspire Action",
    speaker: "Simon Sinek",
    source: "TEDxPuget Sound",
    length: "TED Talk",
    topic: "mindset",
    level: "Beginner",
    description:
      "The 'Start with Why' talk. Useful when you write your mission, your pitch, or try to recruit friends to your team.",
    url: "https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action",
  },

  // ---- Finding ideas ----
  {
    id: "before-the-startup",
    title: "Before the Startup",
    speaker: "Paul Graham, Y Combinator",
    source: "Stanford CS183B, Lecture 3",
    length: "48 min",
    topic: "ideas",
    level: "Beginner",
    description:
      "Given to a room of Stanford students: why 'gaming the system' stops working in startups, and why the best thing to do while in school is learn deeply about things you care about.",
    url: "https://www.youtube.com/watch?v=ii1jcLg-eIQ",
  },
  {
    id: "get-evaluate-ideas",
    title: "How to Get and Evaluate Startup Ideas",
    speaker: "Jared Friedman, Y Combinator",
    source: "YC Startup School",
    length: "32 min",
    topic: "ideas",
    level: "Beginner",
    description:
      "The four most common idea mistakes, ten questions to test any idea, and seven practical recipes for finding new ones. Watch with a notebook open.",
    url: "https://www.youtube.com/watch?v=Th8JoIan4dg",
  },
  {
    id: "biggest-reason",
    title: "The Single Biggest Reason Why Start-ups Succeed",
    speaker: "Bill Gross",
    source: "TED2015",
    length: "TED Talk",
    topic: "ideas",
    level: "Beginner",
    description:
      "An incubator founder scores hundreds of companies on five factors — idea, team, business model, funding and timing — and finds one that matters most.",
    url: "https://www.ted.com/talks/bill_gross_the_single_biggest_reason_why_startups_succeed",
  },

  // ---- Users & customers ----
  {
    id: "talk-to-users",
    title: "How to Talk to Users",
    speaker: "Gustaf Alströmer, Y Combinator",
    source: "YC Startup School",
    length: "18 min",
    topic: "customers",
    level: "Beginner",
    description:
      "How to run a user interview that tells you the truth: ask about problems and past behaviour, not about your solution. The skill behind every other video here.",
    url: "https://www.youtube.com/watch?v=z1iF1c8w5Lg",
  },
  {
    id: "first-customers",
    title: "How to Get Your First Customers",
    speaker: "Gustaf Alströmer, Y Combinator",
    source: "YC Startup School",
    length: "23 min",
    topic: "customers",
    level: "Intermediate",
    description:
      "Do things that don't scale: find people with the problem, message them, demo, and ask them to pay. Includes real outreach examples you can adapt.",
    url: "https://www.youtube.com/watch?v=hyYCn_kAngI",
  },
  {
    id: "udacity-build-startup",
    title: "How to Build a Startup (Lean LaunchPad)",
    speaker: "Steve Blank",
    source: "Udacity · free course",
    length: "14 lessons",
    topic: "customers",
    level: "Intermediate",
    description:
      "The father of 'customer development' teaches you to get out of the building and test each part of your business model with real people. Short lessons with quizzes.",
    url: "https://www.udacity.com/course/how-to-build-a-startup--ep245",
  },

  // ---- Building & business model ----
  {
    id: "build-mvp",
    title: "How to Build an MVP",
    speaker: "Michael Seibel, Y Combinator",
    source: "YC Startup Library",
    length: "17 min",
    topic: "build",
    level: "Beginner",
    description:
      "Your first version should be embarrassingly simple. How to pick the smallest feature set, build it in weeks, and use it to learn — with examples from Airbnb, Twitch and Stripe.",
    url: "https://www.ycombinator.com/library/Io-how-to-build-an-mvp",
  },
  {
    id: "bmc-osterwalder",
    title: "The Business Model Canvas",
    speaker: "Alexander Osterwalder",
    source: "Stanford eCorner",
    length: "Short clip",
    topic: "build",
    level: "Beginner",
    description:
      "The creator of the canvas explains how its nine boxes fit together, so you can map your whole business on one page.",
    url: "https://stvp.stanford.edu/clips/the-business-model-canvas",
  },
  {
    id: "bmc-kauffman",
    title: "Business Model Canvas Learning Path",
    speaker: "Kauffman Foundation × Strategyzer",
    source: "Entrepreneurship.org",
    length: "Video series",
    topic: "build",
    level: "Beginner",
    description:
      "Short animated videos that walk through each block of the canvas one at a time. A good follow-up once you've seen the overview.",
    url: "https://www.entrepreneurship.org/learning-paths/business-model-canvas",
  },
  {
    id: "khan-financial-literacy",
    title: "Financial Literacy",
    speaker: "Khan Academy",
    source: "Free course",
    length: "Full course",
    topic: "build",
    level: "Beginner",
    description:
      "Budgets, saving, credit, taxes and investing explained for high schoolers. If you're going to handle a company's money, start with your own.",
    url: "https://www.khanacademy.org/college-careers-more/financial-literacy",
  },

  // ---- Pitching & funding ----
  {
    id: "pitch-your-startup",
    title: "How to Pitch Your Startup",
    speaker: "Kevin Hale, Y Combinator",
    source: "YC Startup School",
    length: "28 min",
    topic: "pitch",
    level: "Intermediate",
    description:
      "Be clear, then be concise. How to explain what you do so your mom gets it, when 'X for Y' works, and real pitches taken apart line by line.",
    url: "https://www.youtube.com/watch?v=17XZGUX_9iM",
  },
  {
    id: "cs183b-raise-money",
    title: "How to Raise Money",
    speaker: "Marc Andreessen, Ron Conway, Parker Conrad",
    source: "Stanford CS183B, Lecture 9",
    length: "50 min",
    topic: "pitch",
    level: "Advanced",
    description:
      "Investors and a founder on when to raise, how investors decide, and what to say in the room. Watch after you have users, not before.",
    url: "https://www.youtube.com/watch?v=uFX95HahaUs",
  },

  // ---- Full courses ----
  {
    id: "startup-school-future",
    title: "Startup School for Aspiring Founders",
    speaker: "Y Combinator",
    source: "startupschool.org · free",
    length: "6-week course",
    topic: "courses",
    level: "Beginner",
    description:
      "YC's free online course for people who aren't ready to start yet. Curated lessons plus weekly video chats with other aspiring founders. The best structured next step.",
    url: "https://www.startupschool.org/future-founders",
  },
  {
    id: "cs183b",
    title: "How to Start a Startup (Stanford CS183B)",
    speaker: "Sam Altman, Paul Graham, Peter Thiel and others",
    source: "Y Combinator × Stanford",
    length: "20 lectures",
    topic: "courses",
    level: "Intermediate",
    description:
      "The classic one-class business course from 2014: ideas, product, team, growth, fundraising, legal basics and culture, taught by people who built Facebook, Stripe and Pinterest.",
    url: "https://www.youtube.com/playlist?list=PL5q_lef6zVkaTY_cT1k7qFNF2TidHCe-1",
  },
  {
    id: "mit-new-enterprises",
    title: "New Enterprises (MIT 15.390)",
    speaker: "Bill Aulet, MIT",
    source: "MIT OpenCourseWare",
    length: "12 lectures",
    topic: "courses",
    level: "Advanced",
    description:
      "MIT's 'Disciplined Entrepreneurship' approach: six myths of entrepreneurship, market segmentation, and choosing a beachhead market. Graduate-level, but very clear.",
    url: "https://ocw.mit.edu/courses/15-390-new-enterprises-spring-2013/video_galleries/video-tutorials/",
  },
  {
    id: "khan-interviews",
    title: "Interviews with Entrepreneurs",
    speaker: "Kauffman Foundation × Khan Academy",
    source: "Khan Academy",
    length: "Interview series",
    topic: "courses",
    level: "Beginner",
    description:
      "Founders talk about how they started, what went wrong, and what they'd tell their younger selves. Easy to watch one at a time.",
    url: "https://www.khanacademy.org/college-careers-more/entrepreneurship2/interviews-entrepreneurs",
  },
  {
    id: "stanford-etl",
    title: "Entrepreneurial Thought Leaders",
    speaker: "Stanford eCorner",
    source: "Stanford Technology Ventures Program",
    length: "Weekly talks",
    topic: "courses",
    level: "Intermediate",
    description:
      "Stanford's weekly speaker series, plus thousands of short clips you can search by topic. Great for a five-minute answer to a specific question.",
    url: "https://stvp.stanford.edu/ecorner",
  },
];

/** Suggested watch order by stage. Items are video ids. */
export const PATHS: { level: Level; name: string; summary: string; ids: string[] }[] = [
  {
    level: "Beginner",
    name: "Start here",
    summary:
      "No idea yet? That's fine. Get the mindset, learn where ideas come from, and practise talking to people about their problems.",
    ids: ["raise-kids-entrepreneurs", "should-you-start", "get-evaluate-ideas", "talk-to-users"],
  },
  {
    level: "Intermediate",
    name: "Build it",
    summary:
      "You have a problem worth solving. Map the business on one page, ship a tiny first version, and get your first real users.",
    ids: ["bmc-osterwalder", "build-mvp", "first-customers", "udacity-build-startup"],
  },
  {
    level: "Advanced",
    name: "Get funded",
    summary:
      "People use what you made. Learn to tell the story in one sentence, then go deep before you apply to AXXEL or anyone else.",
    ids: ["pitch-your-startup", "cs183b-raise-money", "cs183b", "mit-new-enterprises"],
  },
];

/** YouTube thumbnail for a video link, or undefined for other hosts. */
export function thumbnailFor(url: string): string | undefined {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);
  return m ? `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` : undefined;
}

/** Founder interviews, shown on /interview. */
export const INTERVIEWS: Video[] = [
  {
    id: "ko-gong-heejun",
    themes: ["school"],
    teen: true,
    title: "17살에 창업해 연 5억 버는 02년생 CEO",
    speaker: "공희준 (Gong Hee-jun)",
    source: "연고티비 YouTube",
    length: "Interview",
    topic: "mindset",
    level: "Beginner",
    lang: "KO",
    description:
      "A founder who started an insect business in his first year of high school talks about juggling school and a company — and his honest advice to students torn between studying and starting.",
    url: "https://www.youtube.com/watch?v=P2v_JShRwAA",
  },
  {
    id: "ko-ahn-seohyung",
    themes: ["school"],
    teen: true,
    title: "고등학생 때 창업해서 100만 사용자를 모으기까지",
    speaker: "안서형 (Ahn Seo-hyung)",
    source: "미래수다 강연",
    length: "Talk",
    topic: "mindset",
    level: "Beginner",
    lang: "KO",
    description:
      "A middle schooler who wanted to build apps chose an IT high school, started a company as a student, and grew it to a million users. The full story, from the founder herself.",
    url: "https://www.youtube.com/watch?v=72WOyk69dJU",
  },
  {
    id: "ko-toss-lee",
    themes: ["failure"],
    title: "토스 이승건 대표가 말하는 리얼 창업 현실",
    speaker: "이승건, Toss",
    source: "아산나눔재단 · 정주영 창업경진대회 키노트",
    length: "Keynote",
    topic: "mindset",
    level: "Intermediate",
    lang: "KO",
    description:
      "Toss's founder failed with eight products over six years before the ninth worked. A frank keynote on why he kept going and what finally made the difference.",
    url: "https://youtu.be/GZv6NwaEIxU",
  },
  {
    id: "ko-eo-kim",
    themes: ["vision"],
    title: "내가 만난 성공한 혁신가들의 공통점",
    speaker: "김태용, EO",
    source: "세바시",
    length: "Talk",
    topic: "mindset",
    level: "Beginner",
    lang: "KO",
    description:
      "The founder of EO — Korea's best-known startup interview channel — shares the patterns he noticed after interviewing founders around the world. A good gateway to the EO channel.",
    url: "https://www.youtube.com/watch?v=DafmZ6i09ck",
  },
  {
    id: "en-vasavada",
    themes: ["school", "failure"],
    teen: true,
    title: "From Teenage Founder to Tech CEO",
    speaker: "Samir Vasavada, Vise",
    source: "Stanford eCorner",
    length: "52 min",
    topic: "mindset",
    level: "Intermediate",
    description:
      "He co-founded Vise at 16 and led it to a billion-dollar valuation by 20. What it was like to build a company before finishing high school — and what he'd do differently.",
    url: "https://stvp.stanford.edu/av/samir-vasavada-vise-teenage-founder-tech-ceo",
  },
  {
    id: "en-collison",
    themes: ["school"],
    teen: true,
    title: "Patrick Collison of Stripe, Six Months In",
    speaker: "Patrick Collison, Stripe",
    source: "Startup Grind",
    length: "Interview",
    topic: "mindset",
    level: "Intermediate",
    description:
      "He started programming at 13 and sold his first company with his brother before turning 20. An early interview, recorded just as Stripe was taking off.",
    url: "https://www.youtube.com/watch?v=MZIgVdw58UA",
  },
  {
    id: "en-perkins",
    themes: ["school", "failure"],
    teen: true,
    title: "From a College Startup to Canva",
    speaker: "Melanie Perkins, Canva",
    source: "This Week in Startups",
    length: "65 min",
    topic: "mindset",
    level: "Beginner",
    description:
      "At 19 she started with school yearbooks, then turned the same idea into Canva. On starting small, breaking into Silicon Valley from Australia, and being rejected by investors many times.",
    url: "https://www.youtube.com/watch?v=8TBSg79Gf0M",
  },
  {
    id: "en-musk-khan",
    themes: ["vision"],
    title: "Elon Musk in Conversation with Sal Khan",
    speaker: "Elon Musk & Sal Khan",
    source: "Khan Academy",
    length: "49 min",
    topic: "mindset",
    level: "Beginner",
    description:
      "Why he picked the internet, clean energy and space, how SpaceX started, and why running a company means something is always going wrong.",
    url: "https://www.youtube.com/watch?v=vDwzmJpI4io",
  },
  {
    id: "en-blakely",
    themes: ["vision"],
    title: "How I Built This: Spanx",
    speaker: "Sara Blakely",
    source: "NPR How I Built This (podcast)",
    length: "27 min audio",
    topic: "mindset",
    level: "Beginner",
    audio: true,
    description:
      "No business classes, no fashion contacts — just a fax-machine saleswoman with an idea. A funny, honest story about selling before you feel ready. Great for a commute.",
    url: "https://www.npr.org/2017/06/07/493169696/spanx-sara-blakely",
  },
  {
    id: "ko-shin-juwon",
    themes: ["school"],
    teen: true,
    title: "10대는 왜 학교를 자퇴하고 창업했을까?",
    speaker: "신주원 (Shin Ju-won)",
    source: "AI Community Bloom",
    length: "Talk",
    topic: "mindset",
    level: "Beginner",
    lang: "KO",
    description:
      "A teenage CTO who left school to build apps explains how he weighed the 25-year 'safe route' against building a product with a million users — and what growing up with AI changes.",
    url: "https://www.youtube.com/watch?v=MMRPNFbrf8I",
  },
  {
    id: "ko-lee-hangyu",
    themes: ["school"],
    teen: true,
    title: "겁 없는 10대 창업가 이한규",
    speaker: "이한규 (Lee Han-gyu)",
    source: "YTN 청년창업 Runway",
    length: "Interview",
    topic: "mindset",
    level: "Beginner",
    lang: "KO",
    description:
      "A short TV profile of a teenager who put university prep on hold to start a company. An older video, but a clear look at what deciding to start young actually involves.",
    url: "https://www.youtube.com/watch?v=Gqf7yxke98U",
  },
  {
    id: "ko-eo-toss",
    themes: ["failure"],
    title: "1000만 명이 쓰는 간편 송금 앱 토스, 창업부터 지금까지",
    speaker: "이승건, Toss",
    source: "EO",
    length: "Interview",
    topic: "mindset",
    level: "Intermediate",
    lang: "KO",
    description:
      "EO's long-form interview on how Toss started: a small team spreading out across Seoul to watch what frustrated people, then meeting every few days to compare notes. Pairs well with his keynote.",
    url: "https://www.youtube.com/watch?v=uPhHPO98M84",
  },
  {
    id: "ko-eo-failure",
    themes: ["failure"],
    title: "사업 실패 후 20대 청년이 실리콘밸리에서 찾은 창업 아이템",
    speaker: "김태용, EO",
    source: "EO",
    length: "Interview",
    topic: "mindset",
    level: "Beginner",
    lang: "KO",
    description:
      "Before EO, its founder started and shut down several businesses. Here he talks about what failing taught him — that a failed business is the market choosing not to pick your idea.",
    url: "https://www.youtube.com/watch?v=PUWxjZLpCeY",
  },
  {
    id: "en-zuckerberg",
    themes: ["school"],
    teen: true,
    title: "Mark Zuckerberg at Startup School",
    speaker: "Mark Zuckerberg & Jessica Livingston",
    source: "Y Combinator · Startup School 2013",
    length: "Interview",
    topic: "mindset",
    level: "Beginner",
    description:
      "Facebook's founder looks back at the very early days — from side projects at Harvard to the first version of Facebook — and what he learned building it as a student.",
    url: "https://www.youtube.com/watch?v=MGsalg2f9js",
  },
  {
    id: "en-wang",
    themes: ["school", "failure"],
    teen: true,
    title: "This Is a Once-in-a-Civilization Opportunity",
    speaker: "Alexandr Wang & Garry Tan",
    source: "Y Combinator · Startup School 2026",
    length: "33 min",
    topic: "mindset",
    level: "Intermediate",
    description:
      "He started Scale AI at 19 after leaving MIT — with a first idea that was badly timed. How a math kid from Los Alamos found the real problem, and why he thinks now is the best time to start.",
    url: "https://www.youtube.com/watch?v=sJ4VJWycX9M",
  },
  {
    id: "en-francis",
    themes: ["school"],
    teen: true,
    title: "How I Built a $1.5 Billion Business at 19",
    speaker: "Ben Francis, Gymshark",
    source: "The Diary of a CEO",
    length: "1 hr 36 min",
    topic: "mindset",
    level: "Beginner",
    description:
      "He was a university student delivering pizza at night when he started Gymshark with friends, using the design and web skills he'd learned in school. Long, honest and very relatable.",
    url: "https://www.youtube.com/watch?v=K8UgjzJTdHw",
  },
  {
    id: "en-ulmer",
    themes: ["school"],
    teen: true,
    title: "Teen CEO Runs a Multi-Million Dollar Business",
    speaker: "Mikaila Ulmer, Me & the Bees",
    source: "ABC News",
    length: "Short video",
    topic: "mindset",
    level: "Beginner",
    description:
      "She started a lemonade stand at four for a kids' business fair and turned it into a brand sold nationwide. A short, upbeat profile of a founder who grew up running her company.",
    url: "https://abc.com/shows/all-good/video/vdka19142069",
  },
  {
    id: "en-chesky",
    themes: ["failure"],
    title: "Managing Through Crisis and Uncertainty",
    speaker: "Brian Chesky, Airbnb",
    source: "Stanford GSB · View From The Top (podcast)",
    length: "Podcast",
    topic: "mindset",
    level: "Intermediate",
    audio: true,
    description:
      "Rejected by investor after investor, the Airbnb founders sold novelty cereal boxes to stay alive — which is what finally convinced Y Combinator. The founding story, then how he led through 2020.",
    url: "https://www.gsb.stanford.edu/insights/brian-chesky-managing-through-crisis-uncertainty",
  },
  {
    id: "en-sal-khan",
    themes: ["vision"],
    title: "How I Built This: Khan Academy",
    speaker: "Sal Khan",
    source: "NPR How I Built This (podcast)",
    length: "Podcast",
    topic: "mindset",
    level: "Beginner",
    audio: true,
    description:
      "He left a well-paid job to build something with no way of making money: free lessons for anyone. How tutoring a cousin turned into one of the world's biggest classrooms.",
    url: "https://www.npr.org/2020/09/18/914394221/khan-academy-sal-khan",
  },
];

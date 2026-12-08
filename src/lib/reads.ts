// The Reads page: one line per kind of reading. Text may use [links](...).
export const readCategories: { title: string; href?: string; description: string }[] = [
  {
    title: "STEM",
    href: "/reads/stem",
    description: "courses and lectures, from learning to code to distributed systems and AI safety.",
  },
  {
    title: "Papers",
    href: "/literature-reviews",
    description: "literature reviews of research papers, with notes from implementing them.",
  },
  {
    title: "Books",
    href: "/reads/books",
    description: "technology, startups, wealth, the mind, and fiction.",
  },
  {
    title: "Videos",
    href: "/reads/videos",
    description: "a catalogue of talks and interviews worth watching.",
  },
  {
    title: "Thoughts",
    description:
      "essays worth rereading, by [Paul Graham](https://paulgraham.com/articles.html) and [Sam Altman](https://blog.samaltman.com/).",
  },
];

export type ShelfItem = {
  title: string;
  // Author, speaker or source, shown after the title.
  by: string;
  href?: string;
};

export type ShelfSection = {
  title: string;
  description: string;
  items: ShelfItem[];
};

// A reading list page at /reads/<slug>.
export type Shelf = {
  slug: string;
  title: string;
  lede: string;
  // Used for search results and link previews.
  description: string;
  sections: ShelfSection[];
};

export const shelves: Shelf[] = [
  {
    slug: "stem",
    title: "STEM",
    lede: "Courses, curricula and lecture series I've learned from, from first lines of code to AI safety.",
    description:
      "Courses, curricula and lecture series, from learning to code to distributed systems and AI safety.",
    sections: [
      {
        title: "Getting started",
        description: "Where to start with programming.",
        items: [
          {
            title: "CS50x",
            by: "Harvard's introduction to computer science",
            href: "https://cs50.harvard.edu/x/",
          },
        ],
      },
      {
        title: "Machine Learning",
        description: "Lecture series on neural networks and language models.",
        items: [
          {
            title: "Neural Networks: Zero to Hero",
            by: "Andrej Karpathy",
            href: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ",
          },
          {
            title: "Neural Networks",
            by: "3Blue1Brown",
            href: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
          },
          {
            title: "CS336: Language Modeling from Scratch",
            by: "Stanford, Spring 2026",
            href: "https://www.youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV",
          },
        ],
      },
      {
        title: "AI Safety",
        description: "Courses on understanding and reducing risks from advanced AI.",
        items: [
          {
            title: "BlueDot Impact",
            by: "AI safety courses on alignment and governance",
            href: "https://bluedot.org/",
          },
          {
            title: "ARENA",
            by: "hands-on ML for alignment: transformers, interpretability, reinforcement learning and evals",
            href: "https://github.com/callummcdougall/ARENA_3.0",
          },
        ],
      },
      {
        title: "Distributed Systems",
        description: "Lectures on building systems that run across many machines.",
        items: [
          {
            title: "6.824: Distributed Systems",
            by: "MIT, Spring 2020",
            href: "https://www.youtube.com/playlist?list=PLrw6a1wE39_tb2fErI4-WkMbsvGQk9_UB",
          },
        ],
      },
      {
        title: "Quantum Computing",
        description: "An introduction to quantum computing and the hardware behind it.",
        items: [
          {
            title: "Introduction to Quantum Computing and Quantum Hardware",
            by: "Qiskit",
            href: "https://www.youtube.com/playlist?list=PLOFEBzvs-VvrXTMy5Y2IqmSaUjfnhvBHR",
          },
        ],
      },
    ],
  },
  {
    slug: "books",
    title: "Books",
    lede: "Reads on technology, startups, wealth, the mind, and fiction.",
    description: "Kartik Angiras's reading list: technology, startups, wealth, the mind, and fiction.",
    sections: [
      {
        title: "Technology",
        description: "Books on building systems, from data infrastructure to AI.",
        items: [
          { title: "Designing Data-Intensive Applications", by: "Martin Kleppmann and Chris Riccomini" },
          { title: "Inference Engineering", by: "Philip Kiely" },
          { title: "Grokking Bitcoin", by: "Kalle Rosenbaum" },
          { title: "The Alignment Problem", by: "Brian Christian" },
        ],
      },
      {
        title: "Startups and Founders",
        description: "Books on building companies and the people who build them.",
        items: [
          { title: "Zero to One", by: "Peter Thiel" },
          { title: "The Contrarian", by: "Max Chafkin" },
          { title: "Elon Musk", by: "Walter Isaacson" },
          { title: "The Book of Elon", by: "Eric Jorgenson" },
          { title: "The Innovators", by: "Walter Isaacson" },
          { title: "Insanely Simple", by: "Ken Segall" },
          { title: "The Almanack of Naval Ravikant", by: "Eric Jorgenson" },
        ],
      },
      {
        title: "Wealth",
        description: "Books on money and how to think about it.",
        items: [
          { title: "Rich Dad Poor Dad", by: "Robert T. Kiyosaki" },
          { title: "Think and Grow Rich", by: "Napoleon Hill" },
          { title: "How to Be Rich", by: "J. Paul Getty" },
          { title: "38 Letters from J.D. Rockefeller to His Son", by: "John D. Rockefeller" },
        ],
      },
      {
        title: "Mind and Meaning",
        description: "Books on how we think, cope and live.",
        items: [
          { title: "Man's Search for Meaning", by: "Viktor E. Frankl" },
          { title: "Antifragile", by: "Nassim Nicholas Taleb" },
          { title: "The Power of Your Subconscious Mind", by: "Joseph Murphy" },
          { title: "Why We Sleep", by: "Matthew Walker" },
          { title: "Wise and Otherwise", by: "Sudha Murty" },
        ],
      },
      {
        title: "Fiction",
        description: "Stories, from fables to dystopias.",
        items: [
          { title: "The Alchemist", by: "Paulo Coelho" },
          { title: "The Archer", by: "Paulo Coelho" },
          { title: "A Man Called Ove", by: "Fredrik Backman" },
          { title: "The Book Thief", by: "Markus Zusak" },
          { title: "Brave New World", by: "Aldous Huxley" },
          { title: "I Have No Mouth, and I Must Scream", by: "Harlan Ellison" },
          { title: "Inferno", by: "Dan Brown" },
          { title: "Robin Hood", by: "Henry Gilbert" },
        ],
      },
    ],
  },
  {
    slug: "videos",
    title: "Videos",
    lede: "A catalogue of talks and interviews worth watching.",
    description: "A catalogue of talks and interviews worth watching.",
    sections: [
      {
        title: "Startups",
        description: "Founders and investors on building companies.",
        items: [
          {
            title: "You Are Not a Lottery Ticket",
            by: "Peter Thiel, SXSW 2013",
            href: "https://www.youtube.com/watch?v=iZM_JmZdqCw",
          },
          {
            title: "Entrepreneurial Thought Leaders Lecture",
            by: "Elon Musk, Stanford 2003",
            href: "https://youtu.be/afZTrfvB2AQ",
          },
          {
            title: "Google Tips for the Entrepreneur",
            by: "Larry Page and Eric Schmidt",
            href: "https://youtu.be/yQbCq2tvayU",
          },
          {
            title: "Startup School 2013",
            by: "Y Combinator",
            href: "https://www.youtube.com/playlist?list=PLQ-uHSnFig5PZH_UEL0JalZ2edVGsO2R8",
          },
        ],
      },
      {
        title: "AI",
        description: "How today's AI systems are built, and what it's like to work on them.",
        items: [
          { title: "AlphaGo", by: "Google DeepMind documentary", href: "https://youtu.be/WXuK6gekU1Y" },
          {
            title: "How We Scaled Kimi K2.5",
            by: "Zhilin Yang, GTC 2026 keynote",
            href: "https://youtu.be/CwePo4847ho",
          },
          {
            title: "Neel Nanda on Working at an AI Company",
            by: "80,000 Hours, Part 2",
            href: "https://youtu.be/MfMq4sVJSFc",
          },
        ],
      },
      {
        title: "Engineering",
        description: "Talks on building systems that hold up.",
        items: [
          {
            title: "Scaling 7M+ Postgres Tables",
            by: "Kailash Nadh, CTO of Zerodha",
            href: "https://youtu.be/4TE1xErXwGc",
          },
          { title: "How NASA Writes Space-Proof Code", by: "Low Level", href: "https://youtu.be/GWYhtksrmhE" },
        ],
      },
      {
        title: "Society and Economics",
        description: "On markets, institutions and how power works.",
        items: [
          {
            title: "On Markets, Technology and Education",
            by: "Peter Thiel, Hoover Institution",
            href: "https://youtu.be/3EJHMoh3Q1k",
          },
          {
            title: "Center on Capitalism and Society Conference",
            by: "Peter Thiel, 2015",
            href: "https://youtu.be/Y11uX8X6iz4",
          },
          { title: "The “Deep State” Explained", by: "Johnny Harris", href: "https://youtu.be/tWxh2oS7Ays" },
        ],
      },
      {
        title: "Mindset",
        description: "On learning, motivation and doing good work.",
        items: [
          { title: "2005 Stanford Commencement Address", by: "Steve Jobs", href: "https://youtu.be/UF8uR6Z6KLc" },
          { title: "The Psychology of Winning", by: "Denis Waitley, 1986", href: "https://youtu.be/dimkoLjH4FU" },
          { title: "Study Less, Study Smart", by: "Marty Lobdell", href: "https://youtu.be/IlU-zDU6aQ0" },
        ],
      },
      {
        title: "Philosophy",
        description: "On the deeper questions.",
        items: [
          {
            title: "“Who Am I?” According to the Mandukya Upanishad, Part 1",
            by: "Swami Sarvapriyananda at IIT Kanpur",
            href: "https://youtu.be/eGKFTUuJppU",
          },
        ],
      },
    ],
  },
];

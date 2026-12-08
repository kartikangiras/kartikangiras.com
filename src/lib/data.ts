export const profile = {
  name: "Kartik Angiras",
  url: "https://kartikangiras.com",
  description:
    "Kartik Angiras: AI & ML undergrad, Google Summer of Code 2026 @ JBoss (Red Hat), open source contributor to Debezium, Prometheus Operator and Gemini CLI. Distributed systems, applied AI and AI safety.",
  location: "IN",
  socials: {
    twitter: "https://x.com/kartikangiras",
    twitterHandle: "@kartikangiras",
    github: "https://github.com/kartikangiras",
    linkedin: "https://www.linkedin.com/in/kartikangiras/",
    email: "angiraskartik@gmail.com",
    calendar: "https://cal.com/kangiras/15min",
    orcid: "https://orcid.org/0009-0007-8669-8006",
  },
};

export const landing = {
  // Bullets under the name. Text may use [links](https://...).
  bullets: [
    "Google Summer of Code 2026 @ JBoss (Red Hat)",
    "2x Hackathon Winner",
    "Distributed Systems OSS @ [Debezium](https://github.com/debezium/debezium/pulls?q=is%3Apr+state%3Aclosed+author%3Akartikangiras)",
    "AI Agents OSS @ [Gemini CLI](https://github.com/google-gemini/gemini-cli/pulls?q=is%3Apr+state%3Aclosed+author%3Akartikangiras)",
    "Observability OSS @ [Prometheus Operator](https://github.com/prometheus-operator/prometheus-operator/pulls?q=is%3Apr+state%3Aclosed+author%3Akartikangiras)",
    "Cloud Native Security OSS @ [Kyverno](https://github.com/kyverno/kyverno/pulls?q=is%3Apr+state%3Aclosed+author%3Akartikangiras)",
  ],
  about:
    "I like getting deep into how systems actually work, like why a stream drops events or how an agent could be talked into the wrong action. Away from code, I'm usually reading about how founders think.",
};

// A card in the Work grid on the home page or on the Projects page.
export type Card = {
  title: string;
  date: string;
  category: string;
  // A path on this site ("/writing/...") or a full URL, which opens in a new tab.
  href: string;
  // Path under public/, cropped to 16:10. Without one the card shows a blank tile.
  image?: string;
  description: string;
};

export const work: Card[] = [
  {
    title: "Debezium Milvus Source Connector (GSoC 2026)",
    date: "Jun 2026",
    category: "Distributed Systems",
    href: "https://github.com/debezium/debezium-connector-milvus",
    image: "/work/milvus-gsoc.jpg",
    description:
      "Built change data capture for the Milvus vector database. Tails Milvus's internal Kafka log, anchors snapshots to etcd checkpoints, and orders events across channels with a timetick watermark.",
  },
  {
    title: "Milvus Source Connector for Debezium",
    date: "Nov 2026",
    category: "Writing",
    href: "https://debezium.io/blog/2026/11/02/milvus-source-connector-for-debezium/",
    image: "/work/milvus-pipeline.jpg",
    description:
      "Introduced the connector on the official Debezium blog: how it reads Milvus's internal message queue, and how to keep a pgvector copy in Postgres in sync.",
  },
  {
    title: "Protobuf in Kafka Connect: Building a Converter for Apicurio Registry",
    date: "Oct 2026",
    category: "Writing",
    href: "https://www.apicur.io/blog/2026/10/31/kafka-connect-protobuf-converter",
    image: "/work/apicurio-registry.jpg",
    description:
      "Wrote the launch post on the Apicurio blog: how the converter maps Kafka Connect schemas to Protobuf and back, where it falls short, and how to set it up with Debezium.",
  },
  {
    title: "Adding JetBrains' Junie to Switch as an Agent Provider",
    date: "Dec 2026",
    category: "Writing",
    href: "/writing/switch-junie",
    image: "/work/junie.jpg",
    description:
      "Brought Junie into Switch: mapped its brave mode to Switch's permission levels, kept its Always allow out of chat, and built a sign-in check that tells signed in from usable.",
  },
];

// Newest first.
export const projects: Card[] = [
  {
    title: "Sindarin: Finance Agents That Can't Touch the Money",
    date: "Nov 2026",
    category: "Applied AI",
    href: "https://sindarin-nu.vercel.app/",
    image: "/projects/sindarin.jpg",
    description:
      "AI agents draft a finance team's plans, payment runs and closing entries in chat. Model-free executors check who approved, from which room, and whether the ledger changed before anything moves.",
  },
  {
    title: "DeVries: Injection Path Audits for AI Agents",
    date: "Oct 2026",
    category: "AI Safety",
    href: "https://devries-falkor.vercel.app/",
    image: "/projects/devries.jpg",
    description:
      "Models a multi-agent system as a graph and finds every path where untrusted text can reach a high-impact action, then finds the smallest fix and verifies it on a sandboxed copy before a human approves it.",
  },
  {
    title: "Mordor: Stubble-Smoke Forecasting",
    date: "Oct 2026",
    category: "Environmental Forecasting",
    href: "https://d3mp6hbfwg9kx1.cloudfront.net/",
    image: "/projects/mordor.jpg",
    description:
      "A 5 km, 48-hour PM2.5 forecast of crop-fire smoke, turned into action cards for schools and hospitals. Beat the CAMS baseline on hourly error across 97 stations in a hindcast.",
  },
  {
    title: "Tripwire: Provenance Monitor for Agent Swarms",
    date: "Oct 2026",
    category: "AI Safety",
    href: "https://github.com/kartikangiras/tripwire",
    image: "/projects/tripwire.jpg",
    description:
      "Flags claims that lose their context as they spread between agents. On a 194K-record log from 46 agents, it caught a wrong figure that circulated for 12 days and was later certified by an agent.",
  },
];

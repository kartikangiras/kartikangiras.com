import type { Section } from "./sections";
import { attentionIsAllYouNeed } from "./reviews/attention-is-all-you-need";
import { limitsOfEmbeddingRetrieval } from "./reviews/limits-of-embedding-retrieval";

export type Paper = {
  slug: string;
  title: string;
  authors: string;
  // Shown after the authors on the review page: the venue or the affiliations.
  byline?: string;
  // Identifier, e.g. "arXiv:1706.03762".
  venue: string;
  year: string;
  // Lede under the title on the review page.
  summary: string;
  // Used for search results and link previews.
  description: string;
  // A BibTeX entry rendered verbatim at the end of the review.
  citation?: string;
  sections: Section[];
};

export type LiteratureCategory = {
  key: string;
  title: string;
  // Lede on the category page.
  lede: string;
  // Used for search results and link previews.
  description: string;
  // Newest review first. A category gets its own page once it has a paper.
  papers: Paper[];
};

export const literatureReviews: LiteratureCategory[] = [
  {
    key: "distributed-systems",
    title: "Distributed Systems",
    lede: "Reviews of papers on distributed systems.",
    description: "Reviews of distributed systems papers.",
    papers: [],
  },
  {
    key: "machine-learning",
    title: "Machine Learning",
    lede: "Reviews of papers on model architectures, training and retrieval, with notes from implementing them.",
    description: "Reviews of machine learning papers, with notes from implementing them.",
    papers: [limitsOfEmbeddingRetrieval, attentionIsAllYouNeed],
  },
  {
    key: "ai-safety",
    title: "AI Safety",
    lede: "Reviews of papers on AI safety.",
    description: "Reviews of AI safety papers.",
    papers: [],
  },
];

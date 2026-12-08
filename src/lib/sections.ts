// One block of long-form content: an optional heading, then paragraphs, a
// bulleted list and a preformatted block, in that order. Text may use the
// inline markup that RichText renders: **bold**, *italic*, `code` and
// [links](https://...).
export type Section = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  code?: string;
};

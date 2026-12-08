import type { ReactNode } from "react";
import SmartLink from "./SmartLink";

// [text](href), `code`, **bold** and *italic*, matched left to right. Markup
// does not nest, and text inside backticks is left as it is.
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`|\*\*(.+?)\*\*|\*(.+?)\*/g;

export default function RichText({
  children,
  linkClassName,
  codeClassName,
}: {
  children: string;
  linkClassName?: string;
  codeClassName?: string;
}) {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of children.matchAll(TOKEN)) {
    const [whole, linkText, href, code, bold, italic] = match;
    if (match.index > last) nodes.push(children.slice(last, match.index));
    const key = match.index;
    if (linkText !== undefined)
      nodes.push(
        <SmartLink key={key} href={href} className={linkClassName}>
          {linkText}
        </SmartLink>,
      );
    else if (code !== undefined)
      nodes.push(
        <code key={key} className={codeClassName}>
          {code}
        </code>,
      );
    else if (bold !== undefined) nodes.push(<strong key={key}>{bold}</strong>);
    else nodes.push(<em key={key}>{italic}</em>);
    last = match.index + whole.length;
  }
  if (last < children.length) nodes.push(children.slice(last));
  return <>{nodes}</>;
}

import Link from "next/link";
import type { ComponentProps } from "react";

// A path on this site navigates with next/link; anything else opens in a new tab.
export default function SmartLink({
  href,
  ...props
}: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} target="_blank" rel="noopener" {...props} />;
}

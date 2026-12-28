import { siteUrl } from "@/data/site";

/** Links auf andere Websites öffnen in einem neuen Tab, alle anderen bleiben im selben. */
export function externalProps(href: string) {
  const external = /^https?:\/\//i.test(href) && !(href === siteUrl || href.startsWith(`${siteUrl}/`));
  return external ? { target: "_blank", rel: "noopener" } : {};
}

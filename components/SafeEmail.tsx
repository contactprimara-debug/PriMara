/**
 * Renders a mailto link wrapped in Cloudflare's <!--email_off--> markers.
 *
 * WHY (card #968/#869, 2026-12-02): primara365.com is served through Cloudflare,
 * whose email obfuscation rewrites every address into /cdn-cgi/l/email-protection
 * and injects email-decode.min.js, a 136 ms long task on the main thread that
 * pushed desktop TBT from 0 to 210 ms (perf 100 -> 90) in some runs. The markers
 * make Cloudflare leave the link alone, so no decode script is added and the
 * real mailto: link works without JavaScript.
 */
export default function SafeEmail({
  address,
  style,
}: {
  address: string;
  style: string;
}) {
  const html =
    "<!--email_off--><a href=\"mailto:" + address + "\" style=\"" + style + "\">" + address + "</a><!--/email_off-->";
  return <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />;
}

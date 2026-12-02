/**
 * MyKavo's official logo (yellow mark on a black rounded tile), served from
 * /brand. Rendered as an image so it always matches MyKavo's own artwork.
 */
export function MyKavoMark({ size = 28, className }: { size?: number; className?: string; color?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/mykavo-logo.png"
      width={size}
      height={size}
      alt=""
      aria-hidden
      className={className}
      style={{ display: "block", borderRadius: "22%" }}
    />
  );
}

/** Partner links carry UTM tags so MyKavo can measure what ShrinkTo sends. */
export function mykavoUrl(path = "/", content = "spotlight") {
  const u = new URL(path, "https://mykavo.app");
  u.searchParams.set("utm_source", "shrinkto");
  u.searchParams.set("utm_medium", "partner");
  u.searchParams.set("utm_campaign", "shrinkto_x_mykavo");
  u.searchParams.set("utm_content", content);
  return u.toString();
}

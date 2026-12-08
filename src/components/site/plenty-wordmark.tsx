import { cn } from "@/lib/utils";

/*
  The brush-script wordmark in brand blue. The artwork ships as a single-colour
  RGBA cut (576×278), so rather than a third PNG it is used as a mask over the
  brand fill — the shape is the asset, the colour is the token. Callers set the
  size; keep the artwork's 2.07 width-to-height ratio, shown ~2× down for sharp
  edges on retina.
*/
const WORDMARK = "url(/assets/plenty-wordmark-ink.png) center / contain no-repeat";

export function PlentyWordmark({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Plenty"
      className={cn("block bg-brand", className)}
      style={{ WebkitMask: WORDMARK, mask: WORDMARK }}
    />
  );
}

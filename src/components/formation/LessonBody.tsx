import { Lightbulb, Info } from "lucide-react";
import type { LessonBlock } from "@/lib/content";

/**
 * Rend le support de cours écrit d'une leçon (blocs typés venant de content.ts).
 * Style cohérent avec le reste du site (BD / bulles, accents dorés).
 */
export function LessonBody({ blocks }: { blocks: readonly LessonBlock[] }) {
  return (
    <div className="mt-6 space-y-4">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "p":
            return (
              <p key={i} className="text-sm leading-relaxed text-ink/80">
                {block.text}
              </p>
            );

          case "h":
            return (
              <h3
                key={i}
                className="pt-2 font-[family-name:var(--font-display)] text-xl text-aura-700"
              >
                {block.text}
              </h3>
            );

          case "list":
            return (
              <ul key={i} className="space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2 text-sm leading-relaxed text-ink/80">
                    <span aria-hidden className="mt-0.5 text-aura-500">
                      ●
                    </span>
                    <span>
                      {item.label && <strong className="font-bold">{item.label} : </strong>}
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            );

          case "steps":
            return (
              <ol key={i} className="space-y-2">
                {block.items.map((step, j) => (
                  <li key={j} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                    <span
                      aria-hidden
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-200 text-xs font-bold text-ink"
                    >
                      {j + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            );

          case "quote":
            return (
              <blockquote
                key={i}
                className="rounded-2xl bg-gold-50 px-5 py-4 text-sm italic leading-relaxed text-ink/80 comic-border"
              >
                « {block.text} »
              </blockquote>
            );

          case "callout": {
            const isTip = block.tone === "tip";
            const Icon = isTip ? Lightbulb : Info;
            return (
              <div
                key={i}
                className={`flex gap-3 rounded-2xl px-4 py-3 comic-border ${
                  isTip ? "bg-gold-100" : "bg-aura-50"
                }`}
              >
                <Icon
                  className={`mt-0.5 h-5 w-5 shrink-0 ${isTip ? "text-gold-600" : "text-aura-600"}`}
                />
                <div>
                  <p className="text-sm font-bold">{block.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink/80">{block.text}</p>
                </div>
              </div>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}

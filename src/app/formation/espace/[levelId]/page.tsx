import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { FileText, Download } from "lucide-react";
import { requireSession } from "@/lib/auth";
import { formations } from "@/lib/content";
import { Bubble } from "@/components/ui/Bubble";
import { FormationPlayer } from "@/components/formation/FormationPlayer";

export const metadata = {
  title: "Niveau de formation",
  robots: { index: false, follow: false },
};

export default async function LevelPage({
  params,
}: {
  params: Promise<{ levelId: string }>;
}) {
  const { levelId } = await params;
  const session = await requireSession(`/formation/espace/${levelId}`);

  const level = formations.find((f) => f.id === levelId);
  if (!level) notFound();

  // Accès réservé au niveau dont l'élève a le mot de passe.
  if (!session.levels.includes(level.id)) redirect("/formation/espace");

  return (
    <div className="px-4 py-12 md:px-6">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/formation/espace"
          className="text-sm font-bold text-aura-600 hover:underline"
        >
          ← Retour à l&apos;espace
        </Link>

        <Bubble variant="gold" className="mt-6" tail="none" animate={false}>
          <h1 className="font-[family-name:var(--font-display)] text-3xl">
            {level.emoji} {level.title}
          </h1>
          <p className="mt-1 text-sm text-ink/70">
            {level.tagline} · {level.duration}
          </p>
        </Bubble>

        {level.supportDoc && (
          <div className="mt-8 flex flex-wrap items-start justify-between gap-4 rounded-2xl bg-white/70 p-5 comic-border">
            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-6 w-6 shrink-0 text-aura-600" />
              <div>
                <h2 className="font-bold">{level.supportDoc.title}</h2>
                <p className="mt-1 max-w-md text-sm text-ink/70">
                  {level.supportDoc.description}
                </p>
              </div>
            </div>
            <a
              href={`/api/formation/${level.id}/support`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-aura-500 px-4 py-2 text-sm font-bold text-white comic-border hover:bg-aura-400"
            >
              <Download className="h-4 w-4" />
              Ouvrir le PDF
            </a>
          </div>
        )}

        <div className="mt-8">
          <FormationPlayer lessons={level.lessons} />
        </div>
      </div>
    </div>
  );
}

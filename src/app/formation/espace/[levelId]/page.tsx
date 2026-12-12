import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { requireSession } from "@/lib/auth";
import { formations } from "@/lib/content";
import { Bubble } from "@/components/ui/Bubble";
import { FormationPlayer } from "@/components/formation/FormationPlayer";
import { Download, FileText } from "lucide-react";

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

        {level.support && (
          <Bubble variant="white" className="mt-6" tail="none" animate={false}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-outline bg-gold-100 text-gold-700">
                <FileText className="h-6 w-6" aria-hidden />
              </span>
              <div className="flex-1">
                <h2 className="font-[family-name:var(--font-display)] text-xl">
                  {level.support.label}
                </h2>
                <p className="text-sm text-ink/70">{level.support.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`/formation/espace/${level.id}/support`}
                  target="_blank"
                  rel="noopener"
                  className="rounded-full border-2 border-outline bg-gold-300 px-4 py-2 text-sm font-bold hover:bg-gold-200"
                >
                  Ouvrir
                </a>
                <a
                  href={`/formation/espace/${level.id}/support?telecharger`}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-outline bg-white px-4 py-2 text-sm font-bold hover:bg-panel"
                >
                  <Download className="h-4 w-4" aria-hidden /> Télécharger
                </a>
              </div>
            </div>
          </Bubble>
        )}

        <div className="mt-8">
          <FormationPlayer lessons={level.lessons} />
        </div>
      </div>
    </div>
  );
}

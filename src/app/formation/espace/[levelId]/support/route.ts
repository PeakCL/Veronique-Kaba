import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";
import { getFormationSession } from "@/lib/auth";
import { formations } from "@/lib/content";

/**
 * Sert le support de cours PDF d'un niveau, uniquement aux élèves connectés
 * qui ont accès à ce niveau. Le fichier vit dans private/formation/ (jamais
 * exposé en statique) : voir outputFileTracingIncludes dans next.config.ts.
 */
export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ levelId: string }> },
) {
  const { levelId } = await params;
  const level = formations.find((f) => f.id === levelId);
  if (!level?.support) return new NextResponse("Introuvable", { status: 404 });

  const session = await getFormationSession();
  if (!session) {
    const next = `/formation/espace/${levelId}`;
    return NextResponse.redirect(new URL(`/connexion?next=${encodeURIComponent(next)}`, request.url));
  }
  if (!session.levels.includes(level.id)) {
    return NextResponse.redirect(new URL("/formation/espace", request.url));
  }

  const pdf = await readFile(join(process.cwd(), "private", "formation", level.support.file));
  const download = new URL(request.url).searchParams.has("telecharger");

  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${level.support.downloadName}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

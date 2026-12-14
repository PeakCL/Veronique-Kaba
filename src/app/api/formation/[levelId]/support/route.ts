import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getFormationSession } from "@/lib/auth";
import { formations } from "@/lib/content";

/**
 * Sert le support de cours (PDF) d'un niveau de formation.
 *
 * Le fichier vit dans `private/` (hors de `public/`) : il n'est donc JAMAIS
 * accessible par une URL directe. Seul cet endpoint le renvoie, et uniquement
 * si la session (cookie signé) donne accès au niveau demandé. Sans mot de
 * passe valide, l'élève reçoit un 404 (on ne révèle même pas l'existence).
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ levelId: string }> },
) {
  const { levelId } = await params;

  const level = formations.find((f) => f.id === levelId);
  if (!level || !level.supportDoc) {
    return new NextResponse("Introuvable", { status: 404 });
  }

  // Accès réservé aux élèves dont le mot de passe ouvre ce niveau.
  const session = await getFormationSession();
  if (!session || !session.levels.includes(level.id)) {
    return new NextResponse("Introuvable", { status: 404 });
  }

  const filePath = path.join(process.cwd(), "private", "formation", level.supportDoc.filename);

  let data: Buffer;
  try {
    data = await readFile(filePath);
  } catch {
    return new NextResponse("Introuvable", { status: 404 });
  }

  return new NextResponse(new Uint8Array(data), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      // Ouverture dans l'onglet (consultation) ; le navigateur permet aussi
      // le téléchargement. Nom de fichier lisible pour l'élève.
      "Content-Disposition": `inline; filename="magnetisme-niveau-1.pdf"`,
      // Document privé : ni CDN ni cache partagé.
      "Cache-Control": "private, no-store",
    },
  });
}

import { devRouteBlocked } from "@/lib/dev-guard";
import { NextResponse } from "next/server";
import path from "node:path";
import { getPayloadClient } from "@/lib/payload";

/** GET /dev/set-post-covers — מעלה את scripts/assets/post-covers/<slug>.png ומציב כ-coverImage של המאמר עם אותו slug. פיתוח בלבד. */
export async function GET() {
  const blocked = devRouteBlocked();
  if (blocked) return blocked;
  try {
    const payload = await getPayloadClient();
    const posts = await payload.find({ collection: "posts", limit: 100, depth: 0 });
    const done: string[] = [];
    const skipped: string[] = [];
    for (const post of posts.docs) {
      const file = path.join(process.cwd(), "scripts/assets/post-covers", `${post.slug}.png`);
      try {
        const media = await payload.create({
          collection: "media",
          data: { alt: post.title },
          filePath: file,
        });
        await payload.update({ collection: "posts", id: post.id, data: { coverImage: media.id } });
        done.push(post.slug);
      } catch {
        skipped.push(post.slug);
      }
    }
    return NextResponse.json({ ok: true, done, skipped });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}

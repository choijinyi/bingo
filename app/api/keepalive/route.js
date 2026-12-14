import { supabase } from "../../../lib/supabase";

// Vercel 크론이 매일 호출해 Supabase 무료 프로젝트의 미사용 절전(pause)을 방지한다.
export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await supabase.from("bingo_games").select("code").limit(1);
  return Response.json({ ok: !error, at: new Date().toISOString() });
}

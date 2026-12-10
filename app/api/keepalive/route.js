// प्रकृति पथ — Supabase को जगाए रखने वाला छोटा रास्ता
// Vercel रोज़ एक बार इसे अपने-आप खोलता है (vercel.json में समय लिखा है)।
// Browser में /api/keepalive खोलकर भी जाँच सकते हैं — "ok": true आना चाहिए।

export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return Response.json({ ok: false, error: "supabase_not_configured" }, { status: 500 });
  try {
    const res = await fetch(`${url}/rest/v1/rpc/pp_ping`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: "{}",
      cache: "no-store",
    });
    const text = await res.text();
    return Response.json({ ok: res.ok, status: res.status, at: res.ok ? JSON.parse(text) : text.slice(0, 200) }, { status: res.ok ? 200 : 502 });
  } catch (e) {
    return Response.json({ ok: false, error: String(e?.message || e) }, { status: 502 });
  }
}

// app/api/beatapi/route.ts — trusted server callers only.
import { text } from "./beatapi";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const token = process.env.APP_SERVICE_TOKEN;
  const model = process.env.BEATAPI_TEXT_MODEL;
  if (!token || !model || !process.env.BEATAPI_API_KEY)
    return new Response(null, { status: 503 });
  if (request.headers.get("authorization") !== `Bearer ${token}`)
    return new Response(null, { status: 401 });

  const body = await request.json().catch(() => null);
  if (body?.approveSpend !== true || typeof body.prompt !== "string" ||
      !body.prompt.trim() || body.prompt.length > 2000)
    return new Response(null, { status: 400 });

  // The trusted caller enforces user approval and quota before dispatch.
  try {
    const content = await text(model, body.prompt);
    return Response.json({ content }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Text request failed" }, { status: 502 });
  }
}

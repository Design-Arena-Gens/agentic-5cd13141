export async function GET() {
  return Response.json({ ok: true, name: 'ChatPT Atlas', timestamp: Date.now() });
}

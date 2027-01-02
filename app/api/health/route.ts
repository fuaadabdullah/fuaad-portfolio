export function GET(): Response {
  return new Response(JSON.stringify({ status: "ok" }), { status: 200 });
}
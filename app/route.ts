// The static assets handler serves index.html in production. Keep / identical
// when the framework handles the root path in development or inside a Worker.
declare const __ATLAS_HOME__: string;

export function GET() {
  return new Response(__ATLAS_HOME__, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

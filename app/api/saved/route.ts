import { env } from "cloudflare:workers";
import { getChatGPTUser } from "../../chatgpt-auth";
import { savedRequest } from "../../saved-techniques";

declare const __ATLAS_TECHNIQUES__: string[];
declare global {
  namespace Cloudflare {
    interface Env { DB: D1Database }
  }
}

export const dynamic = "force-dynamic";
const catalogue = new Set(__ATLAS_TECHNIQUES__);

async function handle(request: Request) {
  return savedRequest(request, await getChatGPTUser(), env.DB, catalogue);
}

export { handle as GET, handle as POST };

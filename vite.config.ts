import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import vinext from "vinext";
import { defineConfig } from "vite";
import { readExecutionProfile } from "./scripts/execution-profile.mjs";
import { configureToolEnvironment } from "./scripts/tool-environment.mjs";
import { localAuth } from "./scripts/vite/local-auth";
import { sites } from "./scripts/vite/sites-vite-plugin";

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";
const managedLinux = readExecutionProfile() === "managed-linux";

// Derive the server allowlist from the same catalogue and slugs as the wheel.
function techniqueIds() {
  const window: { techniques: { name: string }[] } = { techniques: [] };
  for (const file of ["data", "catalog-act", "catalog-cbt", "catalog-dbt", "catalog-rel", "mindfulness"]) {
    runInNewContext(readFileSync(`public/${file}.js`, "utf8"), { window });
  }
  const ids = window.techniques.map(({ name }) =>
    name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  );
  if (!ids.length || ids.includes("") || new Set(ids).size !== ids.length) {
    throw new Error("The Atlas catalogue needs unique technique IDs.");
  }
  return ids;
}

export default defineConfig(async () => {
  configureToolEnvironment(process.cwd());

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import("@cloudflare/vite-plugin");

  return {
    define: {
      __ATLAS_TECHNIQUES__: JSON.stringify(techniqueIds()),
      __ATLAS_HOME__: JSON.stringify(readFileSync("public/index.html", "utf8")),
    },
    server: {
      host: managedLinux ? "0.0.0.0" : "127.0.0.1",
      ...(managedLinux ? { allowedHosts: ["terminal.local"] } : {}),
      strictPort: true,
      fs: {
        deny: [
          ".env",
          ".env.*",
          "*.{crt,pem}",
          "**/.git/**",
          "**/.sites-runtime/**",
        ],
      },
      watch: {
        ignored: ["**/.sites-runtime/**"],
        ...(isCodexSeatbeltSandbox
          ? { useFsEvents: false, usePolling: true }
          : {}),
      },
    },
    plugins: [
      vinext(),
      sites({ portable: !managedLinux }),
      !managedLinux && localAuth(),
      cloudflare({
        viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
        inspectorPort: false,
        config: {
          main: "./worker/index.ts",
          d1_databases: [
            { binding: "DB", database_name: "local", database_id: "00000000-0000-4000-8000-000000000000" },
          ],
          compatibility_flags: ["nodejs_compat"],
        },
      }),
    ],
  };
});

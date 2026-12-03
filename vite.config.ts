import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { ConfigEnv } from "vite";

/**
 * GitHub Pages build: relative assets by default, so the site works at the root
 * of a custom domain. For a project page (username.github.io/repo-name) build
 * with VITE_BASE_PATH=/repo-name/ so assets and router links stay under the
 * sub-path. The dev server keeps the absolute "/" base and no SPA shell.
 */
export default (env: ConfigEnv) => {
  const isBuild = env.command === "build";
  const base = isBuild ? process.env["VITE_BASE_PATH"] || "./" : "/";
  const basepath = base === "./" ? "/" : base.replace(/\/+$/, "");

  return defineConfig({
    vite: { base },
    ...(isBuild
      ? {
          nitro: {
            // Publish the static site into dist/ — what the Pages workflow uploads.
            output: { publicDir: "dist", serverDir: ".output/server" },
          },
          tanstackStart: {
            // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
            // nitro/vite builds from this
            server: { entry: "server" },
            router: { basepath },
            // Prerender one HTML shell; TanStack Router takes over on the client, so
            // the static build needs no Node server on GitHub Pages.
            spa: { enabled: true, prerender: { outputPath: "/index.html" } },
          },
        }
      : {
          tanstackStart: {
            server: { entry: "server" },
          },
        }),
  })(env);
};

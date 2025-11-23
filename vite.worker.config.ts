import { defineConfig } from "vite";
import { VitePluginNode } from "vite-plugin-node";

export default defineConfig({
  server: {
    middlewareMode: true,
  },
  plugins: [
    ...VitePluginNode({
      adapter: "nest",
      appPath: "./src/index-worker.ts",
      exportName: "viteNodeWorker",
      tsCompiler: "swc",
      swcOptions: {
        jsc: {
          parser: { syntax: "typescript", decorators: true },
          transform: { legacyDecorator: true, decoratorMetadata: true },
        },
      },
    }),
  ],
  optimizeDeps: {
    // exclude: [
    //   '@nestjs/microservices',
    //   '@nestjs/websockets',
    //   'cache-manager',
    //   'class-transformer',
    //   'class-validator',
    //   'fastify-swagger',
    // ],
  },
});

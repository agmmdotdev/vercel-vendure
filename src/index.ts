import { bootstrap, runMigrations } from "@vendure/core";
import { config } from "./vendure-config";

const bootstrapVendureServer = async () => {
  await runMigrations(config);
  return bootstrap(config);
};

export const viteNodeApp = bootstrapVendureServer();

viteNodeApp.catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

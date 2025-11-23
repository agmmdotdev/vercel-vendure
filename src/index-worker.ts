import { bootstrapWorker } from "@vendure/core";
import { config } from "./vendure-config";

const bootstrapVendureWorker = async () => {
  const worker = await bootstrapWorker(config);
  await worker.startJobQueue();
  return worker;
};

export const viteNodeWorker = bootstrapVendureWorker();

viteNodeWorker.catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

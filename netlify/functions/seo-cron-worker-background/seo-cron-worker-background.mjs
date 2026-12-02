import { runSeoCronWorker } from "../../../lib/seo/cron-worker.mjs";

export default async (req, context) => {
  return runSeoCronWorker(req, context);
};

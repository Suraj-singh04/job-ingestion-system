import { fetchJobicyJobs } from "../sources/jobicy.js";
import { jobSchema } from "../models/jobSchema.js";

export async function runIngestion() {
  console.log("Starting ingestion...");

  const rawJobs = await fetchJobicyJobs();

  console.log(`Fetched ${rawJobs.length} jobs`);

  const validJobs = [];

  for (const job of rawJobs) {
    const result = jobSchema.safeParse(job);

    if (result.success) {
      validJobs.push(result.data);
    } else {
      console.warn("Invalid job skipped:", result.error.issues);
    }
  }

  console.log(`Valid jobs: ${validJobs.length}`);

  return validJobs;
}

import { runIngestion } from "./ingestion/ingestionService.js";

async function main() {
  try {
    const jobs = await runIngestion();

    console.log("\nFirst 5 valid jobs:");
    console.log(jobs.slice(0, 5));
  } catch (error) {
    console.error("Ingestion failed:", error);
  }
}

main();

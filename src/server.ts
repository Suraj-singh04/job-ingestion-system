import express from "express";
import { env } from "./config";
import { ingestJobs } from "./ingestion/ingestJobs";

const app = express();

app.use(express.json());

app.get("/health", (_request, response) => {
  response.json({ status: "ok", environment: env.nodeEnv });
});

app.post("/ingest", async (_request, response) => {
  try {
    const jobs = await ingestJobs();
    response.json({ count: jobs.length, jobs });
  } catch (error) {
    response.status(500).json({
      message: "Failed to ingest jobs",
    });
  }
});

app.listen(env.port, () => {
  console.log(`Server listening on port ${env.port}`);
});

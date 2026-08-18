import type { Job } from "../models/jobSchema.js";
import { fetchWithRetry } from "../utils/fetchWithRetry.js";

const JOBICY_API_URL = "https://jobicy.com/api/v2/remote-jobs?count=100";

interface JobicyJob {
  id?: string;
  jobTitle?: string;
  companyName?: string;
  jobGeo?: string;
  url?: string;
  pubDate?: string;
}

interface JobicyResponse {
  jobs?: JobicyJob[];
}

export async function fetchJobicyJobs(): Promise<Job[]> {
  const response = await fetchWithRetry(JOBICY_API_URL);

  const data = (await response.json()) as JobicyResponse;

  if (!Array.isArray(data.jobs)) {
    throw new Error("Invalid Jobicy API response");
  }

  return data.jobs.map((item) => ({
    title: item.jobTitle ?? "",
    company: item.companyName ?? "",
    location: item.jobGeo ?? "",
    url: item.url ?? "",
    postedAt: item.pubDate ?? "",
  }));
}

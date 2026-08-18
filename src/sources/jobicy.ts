import Parser from "rss-parser";
import type { Job } from "../models/job.js";

const parser = new Parser();

export async function fetchJobicyJobs(): Promise<Job[]> {
  const feed = await parser.parseURL("https://jobicy.com/?feed=job_feed");

  return feed.items.map((item) => ({
    title: item.title ?? "Unknown title",
    company: item.creator ?? "Unknown company",
    location: "Remote",
    url: item.link ?? "",
    postedAt: item.pubDate ?? "",
  }));
}

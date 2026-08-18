export async function fetchWithRetry(
  url: string,
  maxRetries = 3,
  baseDelay = 1000,
): Promise<Response> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Fetching source (attempt ${attempt + 1})...`);

      const response = await fetch(url);

      if (response.ok) {
        return response;
      }

      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      const delay = baseDelay * Math.pow(2, attempt);

      console.warn(`Request failed. Retrying in ${delay}ms...`);

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new Error("Unexpected fetch failure");
}

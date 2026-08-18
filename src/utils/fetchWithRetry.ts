export async function fetchWithRetry(
  url: string,
  maxRetries = 3,
  timeoutMs = 5000,
  baseDelay = 1000,
): Promise<Response> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, timeoutMs);

    try {
      console.log(
        `Fetching source (attempt ${attempt + 1}/${maxRetries + 1})...`,
      );

      const response = await fetch(url, {
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (response.ok) {
        return response;
      }

      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    } catch (error) {
      clearTimeout(timeout);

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

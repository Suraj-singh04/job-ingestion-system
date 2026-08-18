function isRetryableStatus(status: number): boolean {
  return (
    status === 408 ||
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504
  );
}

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

      if (!isRetryableStatus(response.status)) {
        throw new Error(
          `Non-retryable HTTP error: ${response.status} ${response.statusText}`,
        );
      }

      throw new Error(
        `Retryable HTTP error: ${response.status} ${response.statusText}`,
      );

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

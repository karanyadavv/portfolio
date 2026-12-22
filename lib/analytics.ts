type PostHogClient = typeof import("posthog-js")["default"];

type EventProperties = Record<string, unknown>;

type QueuedItem =
  | { type: "capture"; event: string; properties?: EventProperties }
  | { type: "exception"; error: unknown };

let posthogInstance: PostHogClient | null = null;
let initPromise: Promise<PostHogClient | null> | null = null;
const queue: QueuedItem[] = [];

function getConfig() {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

  return token && host ? { token, host } : null;
}

function flushQueue(posthog: PostHogClient) {
  while (queue.length > 0) {
    const item = queue.shift();

    if (!item) continue;

    try {
      if (item.type === "capture") {
        posthog.capture(item.event, item.properties);
      } else {
        posthog.captureException(item.error);
      }
    } catch {
      // Swallow analytics errors so they never affect the UI.
    }
  }
}

export function captureEvent(event: string, properties?: EventProperties) {
  if (!getConfig()) return;

  if (posthogInstance) {
    posthogInstance.capture(event, properties);
  } else {
    queue.push({ type: "capture", event, properties });
  }
}

export function captureException(error: unknown) {
  if (!getConfig()) return;

  if (posthogInstance) {
    posthogInstance.captureException(error);
  } else {
    queue.push({ type: "exception", error });
  }
}

export function initAnalytics(): Promise<PostHogClient | null> {
  if (posthogInstance) return Promise.resolve(posthogInstance);
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const config = getConfig();

    if (!config) {
      if (process.env.NODE_ENV === "development") {
        const missingVariable = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN
          ? "NEXT_PUBLIC_POSTHOG_HOST"
          : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";

        console.error(
          `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
        );
      }

      return null;
    }

    const mod = await import("posthog-js");
    const posthog = (mod.default ?? mod) as unknown as PostHogClient;

    posthog.init(config.token, {
      api_host: config.host,
      capture_exceptions: true,
      defaults: "2025-05-24",
      debug: process.env.NODE_ENV === "development",
    });

    posthogInstance = posthog;
    flushQueue(posthog);

    return posthog;
  })().catch((error) => {
    initPromise = null;

    if (process.env.NODE_ENV === "development") {
      console.error("Failed to initialize PostHog analytics", error);
    }

    return null;
  });

  return initPromise;
}

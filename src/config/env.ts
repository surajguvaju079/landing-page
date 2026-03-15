const requiredEnvVars = {
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
} as const;

function validateEnv() {
  const missing: string[] = [];

  for (const [key, value] of Object.entries(requiredEnvVars)) {
    if (!value || value.trim() === "") {
      missing.push(key);
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables:\n${missing.map((k) => `  - ${k}`).join("\n")}\n\nCheck your .env.local file.`,
    );
  }

  const siteUrl = requiredEnvVars.NEXT_PUBLIC_SITE_URL!;

  try {
    new URL(siteUrl);
  } catch {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL is not a valid URL: "${siteUrl}"\nExpected format: https://example.com`,
    );
  }

  if (siteUrl.endsWith("/")) {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL must not have a trailing slash: "${siteUrl}"`,
    );
  }
}

validateEnv();

export const env = {
  siteUrl: requiredEnvVars.NEXT_PUBLIC_SITE_URL!,
} as const;

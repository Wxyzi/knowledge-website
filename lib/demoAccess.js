import { publicArticleSlugs } from "../data/openLearning/catalog.js";

const readOnlyPaths = new Set(["/", "/articles", "/paths", "/terms", "/methods", "/tools", "/search", "/help", "/privacy", "/practice"]);
const publicArticlePaths = new Set(publicArticleSlugs.map(slug => `/articles/${slug}`));

export function isDemoRequestAllowed(pathname, method, env = process.env) {
  return env.DEMO_MODE === "true"
    && !env.NEXT_PUBLIC_SUPABASE_URL && !env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    && ["GET", "HEAD"].includes(method)
    && (readOnlyPaths.has(pathname) || publicArticlePaths.has(pathname));
}

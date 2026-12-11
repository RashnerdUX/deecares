import { type RouteConfig, index, route } from "@react-router/dev/routes";

// Pages linked from the site that aren't built yet. Each shares the
// coming-soon screen until it gets its own route module.
const comingSoonPaths = [
    "/donate",
    "/volunteer",
    "/resources",
    "/blog",
    "/gallery",
    "/programs/preventive-health",
    "/programs/wellness-socialization",
    "/programs/home-visit-care",
    "/programs/advocacy-rights",
    "/privacy",
    "/terms",
];

export default [
    index("routes/home.tsx"),
    route("/programs","routes/our-programs.tsx"),
    route("/about-us", "routes/about-us.tsx"),
    route("/impact", "routes/impact.tsx"),
    ...comingSoonPaths.map((path) =>
        route(path, "routes/coming-soon.tsx", { id: `coming-soon${path.replaceAll("/", "-")}` })
    ),
] satisfies RouteConfig;

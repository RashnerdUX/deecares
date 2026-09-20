import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("/programs","routes/our-programs.tsx"),
    route("/about-us", "routes/about-us.tsx"),
    route("/impact", "routes/impact.tsx"),
] satisfies RouteConfig;

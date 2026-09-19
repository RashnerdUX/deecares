import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("/programs","routes/our-programs.tsx"),

] satisfies RouteConfig;

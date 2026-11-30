// landing's own svg drawings and styling, so diagrams can import from "@/lib/svg".
// the geometry (layouts, math, paths) lives in @a2zb/svg.
// files inside lib/svg import each other with relative paths (e.g. "../style")
// instead of this file, so nothing imports itself in a loop
export * from "./style";
export * from "./styles";
export * from "./components";

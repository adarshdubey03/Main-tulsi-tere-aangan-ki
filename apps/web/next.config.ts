import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  output: "standalone",
  serverExternalPackages: ["pg"],
};
export default config;

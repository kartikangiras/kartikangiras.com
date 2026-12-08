import type { NextConfig } from "next";

const SWITCHAI_ON_MEDIUM =
  "https://medium.com/@kartikangiras/how-i-built-a-corporate-finance-teams-production-workflow-into-chat-with-switchai-77ed1fd05ad0";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The SwitchAI post is no longer hosted here; old links go to its copy on Medium.
      {
        source: "/writing/switchai-finance.html",
        destination: SWITCHAI_ON_MEDIUM,
        permanent: true,
      },
      {
        source: "/writing/switchai-finance",
        destination: SWITCHAI_ON_MEDIUM,
        permanent: true,
      },
      // Links from when the site was plain HTML files: /projects.html -> /projects.
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:path(.*)\\.html",
        destination: "/:path",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://recap.uni-trier.de",
  redirects: {
    "/2022-tmg-workshop": "/workshops/tmg-2022/",
    "/workshops/2022/tmg": "/workshops/tmg-2022/",
  },
  integrations: [
    starlight({
      title: "ReCAP",
      description:
        "Research project at Trier University that is funded by DFG and concerned with building an argumentation machine.",
      logo: {
        src: "@/assets/logo.png",
        alt: "ReCAP Logo",
      },
      routeMiddleware: "./src/routeData.ts",
      head: [
        {
          tag: "meta",
          attrs: {
            name: "google-site-verification",
            content: "5J3ie7V600FTqQeFo9o6zKgcTMvNXkctPhKiABIdjzE",
          },
        },
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/recap-utr",
        },
      ],
      tableOfContents: false,
      pagefind: false,
      pagination: false,
      markdown: {
        headingLinks: false,
      },
      sidebar: [
        {
          label: "Home",
          link: "/",
        },
        {
          label: "Publications",
          link: "/publications/",
        },
        {
          label: "GitHub",
          link: "https://github.com/recap-utr",
          attrs: { target: "_blank" },
        },
        {
          label: "Workshops",
          items: [{ autogenerate: { directory: "workshops" } }],
        },
        {
          label: "Legal",
          items: ["imprint", "privacy-policy"],
        },
      ],
    }),
  ],
  build: {
    assets: "assets",
  },
});

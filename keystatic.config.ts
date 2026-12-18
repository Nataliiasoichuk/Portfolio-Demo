import { collection, config, fields } from "@keystatic/core";

// Where the cases are saved:
// - on the live site (production build): GitHub, straight into main, no extra branches;
// - on this computer: local files in the project (default);
// - on this computer in GitHub mode, only to create the GitHub App from the local admin:
//   start the dev server once with NEXT_PUBLIC_KEYSTATIC_GITHUB=1.
export const githubRepo = { owner: "Nataliiasoichuk", name: "Portfolio-Demo" } as const;

const useGitHub = process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: githubRepo }
    : { kind: "local" },
  ui: { brand: { name: "Portfolio" } },
  collections: {
    work: collection({
      label: "Work",
      path: "content/work/*",
      slugField: "slug",
      format: { contentField: "content" },
      entryLayout: "content",
      // "Preview" button in the admin: opens the case on the site, drafts included.
      previewUrl: "/api/preview/start?to=/work/{slug}",
      columns: ["order", "draft"],
      schema: {
        name: fields.text({
          label: "Name",
          description:
            "The title of the case. Shown on the project card and at the top of the page. Example: Me&Meal — Personalized meal planning",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "The last part of the page address. Small Latin letters, numbers and hyphens only, no spaces. Example: personalized-meal-planning-app gives /work/personalized-meal-planning-app. Choose it once and do not change it later.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only small Latin letters (a-z), numbers and hyphens (-). No spaces or capital letters.",
            },
          },
        }),
        role: fields.text({
          label: "Your role",
          description: "What you did in this project. Example: UX/UI Designer",
        }),
        year: fields.integer({
          label: "Year",
          description: "Four digits. Example: 2026",
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description:
            "Platform and industry, one tag at a time, 2–3 tags in total. Shown on the card. Example: Mobile, E-commerce",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short description",
          description:
            "One or two sentences for the project card. Search engines and messengers show it under the title. Example: A personalized menu that respects allergies and diet, with a shopping list.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          description:
            "The picture on the project card. WebP, proportion 5:6 (example size 1616×1939). A wide picture needs extra background above and below it, otherwise it will be cut.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        coverAlt: fields.text({
          label: "Cover image description (alt)",
          description:
            "One short phrase about what is in the picture. Read aloud for people who cannot see it. Example: Two phone screens of the Me&Meal app on a green background",
        }),
        shareImage: fields.image({
          label: "Share image (OG)",
          description:
            "The picture shown when the link is shared in a messenger or social network. JPG or PNG, 1200×630. If empty, the shared site picture is used.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        order: fields.integer({
          label: "Order",
          description:
            "Position in the list of works. 1 goes first. Every case has its own number. Example: 1",
          validation: { isRequired: true },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "On: hidden from the site. Off: published.",
          defaultValue: false,
        }),
        content: fields.markdoc({
          label: "Case text",
          description:
            "The main text of the case page. Headings, lists and pictures go in the order you write them. Pictures inside the text: WebP. Example structure: Problem, Process, Solution, Result.",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
      },
    }),
  },
});

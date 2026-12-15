import { collection, config, fields } from "@keystatic/core";

// Local mode for now: entries are saved as files in this project.
// GitHub storage will be connected later.
export default config({
  storage: { kind: "local" },
  ui: { brand: { name: "Portfolio" } },
  collections: {
    work: collection({
      label: "Work",
      path: "content/work/*",
      slugField: "slug",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["order", "draft"],
      schema: {
        name: fields.text({
          label: "Name",
          description: "The title of the case. Shown on the project card and at the top of the case page.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Slug (page address)",
          description:
            "The last part of the page address, for example personalized-meal-planning-app gives /work/personalized-meal-planning-app. Use only small Latin letters, numbers and hyphens. No spaces. Choose it once and do not change it later.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only small Latin letters (a-z), numbers and hyphens (-). No spaces or capital letters.",
            },
          },
        }),
        role: fields.text({
          label: "Role",
          description: "What exactly you did in this project, for example Product designer.",
        }),
        year: fields.integer({
          label: "Year",
          description: "The year the project was done, for example 2026.",
        }),
        order: fields.integer({
          label: "Order",
          description:
            "Position of the case in the list of works. 1 goes first. Give every case its own number, no repeats.",
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description: "Platform and industry, for example Mobile or E-commerce. These are shown on the card. Add one tag at a time.",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short description",
          description: "Text for the project card. Search engines also show it under the page title.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The picture on the project card.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        coverAlt: fields.text({
          label: "Cover image description (alt)",
          description:
            "Describe what is in the picture in one short phrase. It is read aloud for people who cannot see the image and shown if the image does not load.",
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Switch on to keep this case hidden from the site. Switch off to show it.",
          defaultValue: false,
        }),
        shareImage: fields.image({
          label: "Share image (OG)",
          description: "The picture people see when you share the link in a messenger or social network.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        content: fields.markdoc({
          label: "Case text",
          description:
            "The main content of the case page. Write the task, process, decision and result. You can add headings, lists and pictures between paragraphs.",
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

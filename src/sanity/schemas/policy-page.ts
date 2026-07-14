import { defineField, defineType } from "@/sanity/schema-helpers";

export const policyPage = defineType({
  name: "policyPage",
  title: "Policy Page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "seoTitle", title: "SEO title", type: "string" }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 3 }),
    defineField({
      name: "indexStatus",
      title: "Search indexing",
      type: "string",
      options: {
        list: [
          { title: "Index", value: "index" },
          { title: "No index", value: "noindex" }
        ]
      },
      initialValue: "index"
    }),
    defineField({ name: "body", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "lastUpdated", type: "date" }),
    defineField({ name: "version", type: "string" })
  ]
});

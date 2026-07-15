import { defineField, defineType } from "@/sanity/schema-helpers";

export const guideArticle = defineType({
  name: "guideArticle",
  title: "Guide Article",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "excerpt", type: "text", validation: (Rule) => Rule.required() }),
    defineField({
      name: "body",
      title: "Article body",
      type: "array",
      of: [
        {
          type: "block",
          marks: {
            annotations: [
              {
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "URL or internal path",
                    type: "string",
                    validation: (Rule) => Rule.required()
                  })
                ]
              }
            ]
          }
        },
        {
          type: "image",
          title: "Article image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alternative text",
              type: "string",
              description: "Describe the image for accessibility and search engines."
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string"
            })
          ]
        }
      ]
    }),
    defineField({ name: "primaryKeyword", type: "string" }),
    defineField({ name: "author", type: "string", initialValue: "ITShop Team" }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({
      name: "relatedPages",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "href", type: "string" })
          ]
        }
      ]
    }),
    defineField({
      name: "faqs",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "question", type: "string" }),
            defineField({ name: "answer", type: "text" })
          ]
        }
      ]
    })
  ]
});

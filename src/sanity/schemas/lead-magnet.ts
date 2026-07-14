import { defineField, defineType } from "@/sanity/schema-helpers";

export const leadMagnet = defineType({
  name: "leadMagnet",
  title: "Lead Magnet",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Popup title",
      type: "string",
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "subtitle",
      title: "Popup description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "buttonText",
      title: "Button text",
      type: "string",
      initialValue: "Send Me the Guide"
    }),
    defineField({
      name: "successTitle",
      title: "Success title",
      type: "string",
      initialValue: "Check your email"
    }),
    defineField({
      name: "successMessage",
      title: "Success message",
      type: "text",
      rows: 2,
      initialValue: "We sent the download link to your inbox."
    }),
    defineField({
      name: "emailSubject",
      title: "Email subject",
      type: "string",
      initialValue: "Your ITShop laptop rental guide"
    }),
    defineField({
      name: "emailPreview",
      title: "Email preview text",
      type: "string",
      initialValue: "Your ITShop guide is ready to download."
    }),
    defineField({
      name: "pdfFile",
      title: "PDF file",
      type: "file",
      options: {
        accept: "application/pdf"
      },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "delayHours",
      title: "Show again after hours",
      type: "number",
      initialValue: 2,
      validation: (Rule) => Rule.min(1).max(168)
    }),
    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      initialValue: true
    })
  ]
});

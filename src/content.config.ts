import { readFile } from "node:fs/promises";
import { docsLoader, i18nLoader } from "@astrojs/starlight/loaders";
import { docsSchema, i18nSchema } from "@astrojs/starlight/schema";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { BibLatexExporter, BibLatexParser, CSLExporter } from "bibliojson";

const person = z.object({
  given: z.string().optional(),
  family: z.string().optional(),
});

// CSLExporter emits inline HTML (e.g. <span class="nocase">) and non-breaking spaces (from `~`),
// so both are stripped to let long titles wrap naturally.
function cleanFields(entry: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(entry).map(([key, value]) => [
      key,
      typeof value === "string" ? value.replace(/<[^>]+>/g, "").replace(/ /g, " ") : value,
    ]),
  );
}

// Parsing the .bib in a loader keeps it in the build process, so pages only see serializable data.
const publications = defineCollection({
  loader: {
    name: "publications-bibtex",
    async load({ store }) {
      const bib = await readFile(new URL("./assets/publications.bib", import.meta.url), "utf-8");
      const { entries } = new BibLatexParser(bib).parse();
      // CSLExporter mutates its input and sentence-cases English titles,
      // so it gets a clone without `langid` to render titles as authored.
      // CSL has no mapping for `annotation` (e.g. awards), so it is routed through `note`.
      const cslSource = structuredClone(entries);

      for (const entry of Object.values(cslSource)) {
        delete entry.fields.langid;

        if (entry.fields.annotation) {
          entry.fields.note = entry.fields.annotation;
        }
      }

      const csl = new CSLExporter(cslSource, false, {
        useEntryKeys: true,
        language: "none",
      }).parse();

      store.clear();

      for (const [pk, entry] of Object.entries(entries)) {
        const bibtex = new BibLatexExporter(entries, [pk], { traditionalNames: true })
          .parse()
          .trim();
        store.set({
          id: entry.entry_key,
          data: { ...cleanFields(csl[entry.entry_key]), bibtex },
        });
      }
    },
  },
  schema: z.object({
    title: z.string(),
    author: z.array(person).optional(),
    DOI: z.string().optional(),
    URL: z.string().optional(),
    "container-title": z.string().optional(),
    "collection-title": z.string().optional(),
    volume: z.string().optional(),
    page: z.string().optional(),
    publisher: z.string().optional(),
    abstract: z.string().optional(),
    note: z.string().optional(),
    issued: z.object({ "date-parts": z.array(z.array(z.number())) }),
    bibtex: z.string(),
  }),
});

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  publications,
};

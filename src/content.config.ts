import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		// Transform string to Date object
		// pubDate: z.coerce.date(),
		date: z.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
		// AT-URI of this post's site.standard.document record, once published
		documentUri: z
			.string()
			.regex(/^at:\/\/did:[a-z]+:[^/\s]+\/site\.standard\.document\/[^/\s]+$/)
			.optional(),
	}),
});

export const collections = { blog };

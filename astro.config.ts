import { defineConfig } from 'astro/config'
import node from '@astrojs/node'
import tailwind from '@astrojs/tailwind'
import remarkToc from 'remark-toc'
import rehypeSlug from 'rehype-slug'

export default defineConfig({
	image: {
		// No Astro <Image>; avoid sharp native build requirement
		service: { entrypoint: 'astro/assets/services/noop' }
	},
	output: 'server',
	adapter: node({ mode: 'standalone' }),
	integrations: [tailwind({ applyBaseStyles: false })],
	markdown: {
		remarkPlugins: [remarkToc],
		rehypePlugins: [rehypeSlug],
		shikiConfig: {
			theme: 'nord',
			wrap: false
		}
	}
})

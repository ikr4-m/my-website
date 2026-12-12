import { defineConfig } from 'astro/config'
import node from '@astrojs/node'
import vercel from '@astrojs/vercel'
import { unified } from '@astrojs/markdown-remark'
import tailwindcss from '@tailwindcss/vite'
import remarkToc from 'remark-toc'
import rehypeSlug from 'rehype-slug'

// Vercel sets VERCEL=1 during build; manual/VPS keeps Node standalone.
const adapter = process.env.VERCEL
	? vercel()
	: node({ mode: 'standalone' })

export default defineConfig({
	image: {
		// No Astro <Image>; avoid sharp native build requirement
		service: { entrypoint: 'astro/assets/services/noop' }
	},
	output: 'server',
	adapter,
	vite: {
		plugins: [tailwindcss()]
	},
	markdown: {
		processor: unified({
			remarkPlugins: [remarkToc],
			rehypePlugins: [rehypeSlug]
		}),
		shikiConfig: {
			theme: 'nord',
			wrap: false
		}
	}
})

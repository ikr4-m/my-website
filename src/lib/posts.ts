import type { PostFrontmatter, PostMeta } from './types'

type MdModule = {
	frontmatter: PostFrontmatter
	default: unknown
	Content?: unknown
}

const modules = import.meta.glob<MdModule>('../posts/*.md', { eager: true })

const RESERVED_SLUGS: Record<string, true> = { page: true, categories: true }

export const PAGE_SIZE = 20

function slugFromPath(path: string): string {
	const base = path.split('/').pop() ?? path
	return base.replace(/\.md$/i, '')
}

// TODO: This shit will be exploded later if my post is above 500-ish.
// Will fix this later, too lazy lah.
export function listPosts(limit: number = 0): PostMeta[] {
	const posts: PostMeta[] = []
  let count = 1;
	for (const [path, mod] of Object.entries(modules)) {
		const fm = mod.frontmatter

		if (!fm?.published) continue
		posts.push({ ...fm, slug: slugFromPath(path) })

    if (limit !== 0 && count >= limit) break
    count++
	}
	return posts.sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
	)
}

export function getPost(slug: string): {
	meta: PostMeta
	Content: unknown
} | null {
	if (RESERVED_SLUGS[slug]) return null

	const entry = Object.entries(modules).find(
		([path]) => slugFromPath(path) === slug
	)
	if (!entry) return null

	const [, mod] = entry
	if (!mod.frontmatter?.published) return null

	const Content = mod.Content ?? mod.default
	return {
		meta: { ...mod.frontmatter, slug },
		Content
	}
}

export function listCategories(): string[] {
	const cats = new Set<string>()
	for (const post of listPosts()) {
		for (const c of post.categories) cats.add(c)
	}
	return [...cats]
}

export function postsByCategory(category: string): PostMeta[] {
	return listPosts().filter((p) => p.categories.includes(category))
}

export function paginate<T>(
	items: T[],
	pageSize = PAGE_SIZE
): { pages: T[][]; totalPages: number } {
	if (items.length === 0) {
		return { pages: [[]], totalPages: 1 }
	}
	const pages: T[][] = []
	for (let i = 0; i < items.length; i += pageSize) {
		pages.push(items.slice(i, i + pageSize))
	}
	return { pages, totalPages: pages.length }
}

export function parsePageParam(raw: string | undefined): number | null {
	if (raw === undefined) return null
	if (!/^\d+$/.test(raw)) return null
	const n = Number(raw)
	if (!Number.isInteger(n) || n < 1) return null
	return n
}

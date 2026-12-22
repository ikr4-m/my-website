export interface PostFrontmatter {
	title: string
	description: string
	date: string
	last_updated?: string
	categories: string[]
	published: boolean
	thumbnail?: string
}

export interface PostMeta extends PostFrontmatter {
	slug: string
}

export type WebsiteNavigator = 
  'lost'
  | 'index'
  | 'blog'
  | 'categories'
  | 'services'
  | 'til'
  | 'about'
  | 'lab'

export interface HeaderFooterMenu {
	name: string
	link: string
	location?: WebsiteNavigator
}

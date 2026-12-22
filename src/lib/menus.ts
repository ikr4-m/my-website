import type { HeaderFooterMenu } from './types'

export const headerMenu: HeaderFooterMenu[] = [
	{ name: '~', link: '/', location: 'index' },
	{ name: 'about', link: '/about', location: 'about' },
	{ name: 'blog', link: '/blog', location: 'blog' },
	{ name: 'til', link: '/til', location: 'til' },
	{ name: 'lab', link: '/lab', location: 'lab' },
]

export const footerMenu: HeaderFooterMenu[] = [
  { name: 'GH', link: 'https://github.com/ikr4-m' },
	{ name: 'LI', link: 'https://www.linkedin.com/in/ikramullah-ikram/' },
	{ name: 'GPG', link: 'https://github.com/ikr4-m.gpg' },
	{ name: 'MAIL', link: 'mailto:hi@munn.sh' }
]

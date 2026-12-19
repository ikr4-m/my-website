import type { HeaderFooterMenu } from './types'

export const headerMenu: HeaderFooterMenu[] = [
	{ name: '~', link: '/', location: 'index' },
	{ name: 'work', link: '/work', location: 'services' },
	{ name: 'blog', link: '/blog', location: 'blog' },
	{ name: 'til', link: '/til', location: 'til' },
	{ name: 'about', link: '/about', location: 'about' },
]

export const footerMenu: HeaderFooterMenu[] = [
	{ name: 'FB', link: 'https://fb.me/ikram.sekai' },
	{ name: 'X', link: 'https://x.com/d04_1bu' },
	{ name: 'IG', link: 'https://www.instagram.com/ikr.4m_/' },
	{ name: 'LI', link: 'https://www.linkedin.com/in/ikramullah-ikram/' },
	{ name: 'GPG', link: 'https://github.com/ikr4-m.gpg' },
	{ name: '📧', link: 'mailto:hi@munn.sh' }
]

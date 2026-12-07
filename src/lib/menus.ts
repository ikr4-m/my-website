import type { HeaderFooterMenu } from './types'

export const headerMenu: HeaderFooterMenu[] = [
	{ name: '~', link: '/', location: 'index' },
	{ name: 'Blog', link: '/blog', location: 'blog' },
	{ name: 'Explore', link: '/blog/categories', location: 'categories' },
	{
		name: 'Resume',
		link: 'https://drive.google.com/file/d/1btt2qcbwPxdBY39zpBrnQuctTijZgs5s/view?usp=sharing'
	}
]

export const footerMenu: HeaderFooterMenu[] = [
	{ name: 'FB', link: 'https://fb.me/ikram.sekai' },
	{ name: 'X', link: 'https://x.com/d04_1bu' },
	{ name: 'IG', link: 'https://www.instagram.com/ikr.4m_/' },
	{ name: 'GPG', link: 'https://github.com/ikr4-m.gpg' },
	{ name: 'Mail', link: 'mailto:contact@ikr4m.my.id' }
]

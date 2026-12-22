import { createMarkdownProcessor } from '@astrojs/markdown-remark'

export interface TilEntry {
	date: Date
	body: string
}

const HEADING_DATE_RE = /^#\s+(\d{4}-\d{2}-\d{2}(?:T\S+)?)\s*$/
const YEAR_FILE_RE = /\/(\d{4})\.md$/

const rawFiles = import.meta.glob<string>('../til/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const processorPromise = createMarkdownProcessor({
	shikiConfig: { theme: 'nord', wrap: false }
})

export const parseTilFile = (raw: string): TilEntry[] => {
	const lines = raw.replace(/\r\n/g, '\n').split('\n')
	const entries: TilEntry[] = []

	let inFence = false
	let currentDate: Date | null = null
	let buffer: string[] = []

	for (const line of lines) {
		const trimmed = line.trim()

    // Test the markdown
		if (/^(`{3,}|~{3,})/.test(trimmed)) inFence = !inFence

		if (!inFence) {
			const match = trimmed.match(HEADING_DATE_RE)
			if (match) {
				const parsedDate = new Date(match[1])
				if (!Number.isNaN(parsedDate.getTime())) {
					if (currentDate) {
						entries.push({ date: currentDate, body: buffer.join('\n').trim() })
					}
					currentDate = parsedDate
					buffer = []
					continue
				}
			}
		}

		if (currentDate) {
			buffer.push(line)
		}
	}

	if (currentDate) {
		entries.push({ date: currentDate, body: buffer.join('\n').trim() })
	}

	return entries
}

// Initialize entries by year 
const entriesByYear = new Map<number, TilEntry[]>()
for (const [path, raw] of Object.entries(rawFiles)) {
	const match = path.match(YEAR_FILE_RE)
	if (!match) continue

	const year = Number(match[1])
	const entries = parseTilFile(raw).sort(
		(a, b) => b.date.getTime() - a.date.getTime()
	)

	entriesByYear.set(year, entries)
}

export const listTilYears = (): number[] => {
	return [...entriesByYear.keys()].sort((a, b) => b - a)
}

export const getTilByYear = (year: number): TilEntry[] => {
	return entriesByYear.get(year) ?? []
}

export const listAllTils = (): TilEntry[] => {
	return listTilYears().flatMap((year) => getTilByYear(year))
}

export const getLatestTil = (): TilEntry[] => {
	const currentYear = new Date().getFullYear()
	const candidates = listTilYears().filter((year) => year <= currentYear)

	for (const year of candidates) {
		const entries = getTilByYear(year)
		if (entries.length === 0) continue

		const latestTime = entries[0].date.getTime()
		return entries.filter((e) => e.date.getTime() === latestTime)
	}

	return []
}

export const renderTilBody = async (markdown: string): Promise<string> => {
	const processor = await processorPromise
	const { code } = await processor.render(markdown)
	return code
}

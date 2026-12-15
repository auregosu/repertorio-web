// The query string of the current page with some fields changed (null removes one), for links that keep the filters
export function withParams(url: { search: string }, changes: Record<string, string | number | null>) {
	const params = new URLSearchParams(url.search)
	for (const [key, value] of Object.entries(changes)) {
		if (value === null) params.delete(key)
		else params.set(key, String(value))
	}
	return `?${params}`
}

export const years = ({ born, died }: { born: number | null; died: number | null }) =>
	born || died ? `${born ?? '?'} – ${died ?? '?'}` : ''

// The works open in a table (their movements are shown) are in the URL: ?open=3,7
type Url = { search: string; searchParams: { get(name: string): string | null } }
export const openIds = (url: Pick<Url, 'searchParams'>) =>
	(url.searchParams.get('open') ?? '').split(',').map(Number)

// The link to open a work, or to close it if it is open
export function toggleOpen(url: Url, id: number) {
	const open = openIds(url)
	const others = open.filter((other) => other && other !== id)
	return withParams(url, { open: (open.includes(id) ? others : [...others, id]).join(',') || null })
}

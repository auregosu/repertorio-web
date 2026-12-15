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

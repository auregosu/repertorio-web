import { error } from '@sveltejs/kit'
import { API_URL } from '$app/env/private'
import type { ComposerWork } from '#lib/types.ts'
import { openIds } from '#lib/util.ts'

// Calls the API with the user's token, if there is one
export function api(fetch: typeof globalThis.fetch, token?: string) {
	const call = (path: string, init: RequestInit = {}) =>
		fetch(`${API_URL}${path}`, {
			...init,
			headers: { ...(token && { Authorization: `Bearer ${token}` }), ...init.headers },
		})

	// For page loads: the JSON, or the error page
	const json = async <T>(path: string): Promise<T> => {
		const res = await call(path)
		if (!res.ok) error(res.status, 'Could not load this page')
		return res.json()
	}

	return { call, json }
}

// The query string of the page without its empty fields (an unset filter of a GET form), to pass on to the API
export function query(url: URL) {
	const params = new URLSearchParams([...url.searchParams].filter(([, value]) => value))
	return params.size ? `?${params}` : ''
}

// The message of a failed API response, for the forms
export async function errorMessage(res: Response) {
	const { error } = await res.json()
	if (typeof error === 'string')
		return error
	const issue = JSON.parse(error.message)[0]
	return `${issue.path[0]}: ${issue.message}`
}

// The movements of the works that are open in the URL (?open=3,7), by work id. Only the works on the page are fetched.
export async function openMovements(
	json: <T>(path: string) => Promise<T>,
	works: { id: number; movementCount: number }[],
	url: URL,
	catalogue = '',
) {
	const open = openIds(url)
	const entries = await Promise.all(
		works
			.filter((work) => work.movementCount && open.includes(work.id))
			.map(async (work) => [work.id, await json<ComposerWork[]>(`/works/${work.id}/movements${catalogue}`)] as const),
	)
	return Object.fromEntries(entries)
}

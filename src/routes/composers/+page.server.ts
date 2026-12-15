import type { PageServerLoad } from './$types'
import { api, query } from '#lib/api.ts'
import type { ComposerSummary, Page, Tag } from '#lib/types.ts'

export const load: PageServerLoad = async ({ url, fetch }) => {
	const { json } = api(fetch)
	const [composers, eras] = await Promise.all([
		json<Page<ComposerSummary>>(`/composers${query(url)}`),
		json<Tag[]>('/composer-tags?kind=era'),
	])
	return { composers, eras }
}

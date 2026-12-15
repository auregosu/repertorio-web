import type { PageServerLoad } from './$types'
import { api, query } from '#lib/api.ts'
import type { Page, Tag, WorkSummary } from '#lib/types.ts'

export const load: PageServerLoad = async ({ url, fetch }) => {
	const { json } = api(fetch)
	const [works, tags] = await Promise.all([
		json<Page<WorkSummary>>(`/works${query(url)}`),
		json<Tag[]>('/tags?kind=form'),
	])
	return { works, tags }
}

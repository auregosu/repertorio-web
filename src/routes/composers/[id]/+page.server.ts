import { fail } from '@sveltejs/kit'
import type { Actions, PageServerLoad } from './$types'
import { api, openMovements, query } from '#lib/api.ts'
import type { ComposerDetail, ComposerWork, List, Page } from '#lib/types.ts'

export const load: PageServerLoad = async ({ params, url, fetch, cookies }) => {
	const token = cookies.get('token')
	const { call, json } = api(fetch, token)
	const [composer, works, lists] = await Promise.all([
		json<ComposerDetail>(`/composers/${params.id}`),
		json<Page<ComposerWork>>(`/composers/${params.id}/works${query(url)}`),
		// Only the buttons need the lists, an expired token just hides them (they are all custom lists)
		token ? call('/user/lists').then((res) => (res.ok ? (res.json() as Promise<List[]>) : null)) : null,
	])

	// The numbers of the movements come from the same catalogue as the table
	const catalogue = Number(url.searchParams.get('catalogue'))
	const movements = await openMovements(json, works.items, url, catalogue ? `?catalogue=${catalogue}` : '')

	return { composer, works, movements, lists }
}

export const actions = {
	// Sets one of the flags (liked, heard or pending) of a work. Marking it heard also clears pending, in the API.
	mark: async ({ request, fetch, cookies }) => {
		const form = await request.formData()
		const flag = String(form.get('flag'))
		if (!['liked', 'heard', 'pending'].includes(flag)) return fail(400, { error: 'Unknown flag' })

		const res = await api(fetch, cookies.get('token')).call(`/user/works/${form.get('workId')}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ [flag]: form.get('value') === 'true' }),
		})
		if (!res.ok) return fail(res.status, { error: 'Could not update the work' })
	},

	// Adds a work to one of the user's lists, or removes it if `remove` is set
	list: async ({ request, fetch, cookies }) => {
		const form = await request.formData()
		const res = await api(fetch, cookies.get('token')).call(
			`/user/lists/${form.get('listId')}/works/${form.get('workId')}`,
			{ method: form.has('remove') ? 'DELETE' : 'PUT' },
		)
		if (!res.ok) return fail(res.status, { error: 'Could not update the list' })
	},

	// Logging a work also marks it as heard
	log: async ({ request, fetch, cookies }) => {
		const form = await request.formData()
		const res = await api(fetch, cookies.get('token')).call('/user/diary', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ workId: Number(form.get('workId')) }),
		})
		if (!res.ok) return fail(res.status, { error: 'Could not log the work' })
	},
} satisfies Actions

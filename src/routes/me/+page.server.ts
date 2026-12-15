import { fail, redirect } from '@sveltejs/kit'
import type { Actions, PageServerLoad } from './$types'
import { api, errorMessage } from '#lib/api.ts'

export const load: PageServerLoad = async ({ fetch, cookies }) => {
	const token = cookies.get('token')
	if (!token) return { lists: null }

	const res = await api(fetch, token).call('/user/lists')
	return { lists: res.ok ? await res.json() : null }
}

export const actions = {
	default: async ({ request, fetch, cookies }) => {
		const form = await request.formData()

		const res = await api(fetch, cookies.get('token')).call('/user/lists', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ name: form.get('listName') }),
		})

		if (!res.ok) return fail(res.status, { error: await errorMessage(res) })

		redirect(303, '/me')
	},
} satisfies Actions

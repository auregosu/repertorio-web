import { fail, redirect } from '@sveltejs/kit'
import type { Actions } from './$types'
import { api, errorMessage } from '#lib/api.ts'

export const actions = {
	default: async ({ request, fetch }) => {
		const form = await request.formData()

		const res = await api(fetch).call('/auth/signup', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				username: form.get('username'),
				email: form.get('email'),
				password: form.get('password'),
			}),
		})

		if (!res.ok) return fail(res.status, { error: await errorMessage(res) })

		redirect(303, '/')
	},
} satisfies Actions

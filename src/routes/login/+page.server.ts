import { fail, redirect } from '@sveltejs/kit'
import type { Actions } from './$types'
import { api } from '#lib/api.ts'

export const actions = {
	default: async ({ request, fetch, cookies }) => {
		const data = await request.formData()

		const res = await api(fetch).call('/auth/login', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ login: data.get('username'), password: data.get('password') }),
		})

		if (!res.ok) {
			return fail(res.status, {
				error: res.status === 401 ? 'Wrong username/email or password' : 'Could not log in',
			})
		}

		const { token, maxAge } = await res.json()
		cookies.set('token', token, { path: '/', maxAge: parseInt(maxAge) })

		redirect(303, '/')
	},
} satisfies Actions

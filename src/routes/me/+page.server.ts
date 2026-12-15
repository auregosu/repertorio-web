import { fail, redirect } from '@sveltejs/kit'
import type { Actions, PageServerLoad } from './$types'
import { api, errorMessage, openMovements } from '#lib/api.ts'
import type { Favorite, Page, WorkSummary } from '#lib/types.ts'

export const load: PageServerLoad = async ({ url, fetch, cookies }) => {
	const token = cookies.get('token')
	if (!token) return { lists: null, favorites: [], picker: null }

	const { call, json } = api(fetch, token)
	// The browse window is open when the URL has a slot: /me?slot=2&q=bach
	const slot = url.searchParams.get('slot')
	const search = new URLSearchParams({ q: url.searchParams.get('q') ?? '', page: url.searchParams.get('page') ?? '1', limit: '8' })

	const [lists, favorites, picker] = await Promise.all([
		call('/user/lists').then((res) => (res.ok ? res.json() : null)),
		call('/user/favorites/works').then((res) => (res.ok ? (res.json() as Promise<Favorite[]>) : [])),
		slot ? json<Page<WorkSummary>>(`/works?${search}`) : null,
	])
	// A movement can be a favorite too, so the open works of the window show theirs
	const movements = picker ? await openMovements(json, picker.items, url) : {}
	return { lists, favorites, picker: picker && { slot: Number(slot), works: picker, movements } }
}

export const actions = {
	createList: async ({ request, fetch, cookies }) => {
		const form = await request.formData()

		const res = await api(fetch, cookies.get('token')).call('/user/lists', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ name: form.get('listName') }),
		})

		if (!res.ok) return fail(res.status, { error: await errorMessage(res) })

		redirect(303, '/me')
	},

	// Puts a work in a favorite slot (replacing what was there) and closes the browse window
	setFavorite: async ({ request, fetch, cookies }) => {
		const form = await request.formData()

		const res = await api(fetch, cookies.get('token')).call(`/user/favorites/works/${form.get('slot')}`, {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ workId: Number(form.get('workId')) }),
		})

		if (!res.ok) return fail(res.status, { error: 'Could not set the favorite' })

		redirect(303, '/me')
	},

	// Empties a slot, the other slots stay where they are
	removeFavorite: async ({ request, fetch, cookies }) => {
		const form = await request.formData()

		const res = await api(fetch, cookies.get('token')).call(`/user/favorites/works/${form.get('slot')}`, {
			method: 'DELETE',
		})

		if (!res.ok) return fail(res.status, { error: 'Could not remove the favorite' })
	},
} satisfies Actions

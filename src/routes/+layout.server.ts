import type { LayoutServerLoad } from './$types'
import { api } from '#lib/api.ts'

export const load: LayoutServerLoad = async ({ cookies, fetch }) => {
	const token = cookies.get('token')
	if (!token) return { user: undefined }

	const res = await api(fetch, token).call('/user/me')
	return { user: res.ok ? await res.json() : undefined }
}

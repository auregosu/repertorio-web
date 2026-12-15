import { redirect } from '@sveltejs/kit'

// There is no home page yet
export const load = () => redirect(307, '/me')

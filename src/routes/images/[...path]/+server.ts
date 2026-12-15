import type { RequestHandler } from './$types'
import { API_URL } from '$app/env/private'

// Portraits and avatars live in the API, this lets the browser load them from the site itself
export const GET: RequestHandler = ({ params, fetch }) => fetch(`${API_URL}/images/${params.path}`)

// The shapes the API returns (see repertorio-api/API-CHANGES.md)

export type Page<T> = { items: T[]; page: number; limit: number; total: number }

export type User = { username: string; avatarUrl: string | null }
export type List = { id: number; name: string }
export type Tag = { id: number; kind: string; name: string }

export type ComposerSummary = {
	id: number
	shortName: string
	born: number | null
	died: number | null
	tags: Tag[]
	portraitUrl: string | null
}

export type ComposerDetail = {
	id: number
	name: string
	born: number | null
	died: number | null
	bio: { text: string; sourceUrl: string | null; license: string | null } | null
	portrait: {
		url: string
		author: string | null
		license: string | null
		licenseUrl: string | null
		sourceUrl: string | null
	} | null
	catalogues: { id: number; name: string }[]
	primaryCatalogueId: number | null
	formTags: Tag[]
	totalWorks: number
	heardCount: number | null // null when logged out
}

// pending, liked, heard, listIds and logCount are null when logged out
export type ComposerWork = {
	id: number
	number: string | null
	title: string
	nickname: string | null
	tag: string | null
	year: number | null
	movementCount: number // the movements are loaded by GET /works/{id}/movements
	pending: boolean | null
	liked: boolean | null
	heard: boolean | null
	listIds: number[] | null // ids of the user's lists that contain the work
	logCount: number | null
}

export type WorkSummary = {
	id: number
	title: string
	nickname: string | null
	year: number | null
	tag: string | null
	number: string | null // with the catalogue name, "BWV 1046"
	movementCount: number
	composer: { id: number; shortName: string }
}

// A favorite work is in a slot from 1 to 4. Empty slots are not returned.
export type Favorite = { position: number; work: Omit<WorkSummary, 'year' | 'tag' | 'movementCount'> }

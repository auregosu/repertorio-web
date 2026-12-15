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

// heard, listed and logCount are null when logged out
export type ComposerWork = {
	id: number
	number: string | null
	title: string
	nickname: string | null
	tag: string | null
	year: number | null
	pending: boolean | null
	liked: boolean | null
	heard: boolean | null
	listed: boolean | null
	logCount: number | null
}

export type WorkSummary = {
	id: number
	title: string
	year: number | null
	tag: string | null
	number: string | null // with the catalogue name, "BWV 1046"
	composer: { id: number; shortName: string }
}

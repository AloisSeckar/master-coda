// SEO META TAGS

export type MetaDef = {
  type?: 'website' | 'article'
  url?: string
  title?: string
  dscr?: string
}

// ARTICLES

export type Article = {
  file: string
  cat: string
  title: string
  dscr: string
  tags: string[]
  created: string
  edited?: string
  english?: string
  wip?: boolean
  unchecked?: boolean
  hidden?: boolean
}

export type ArticleLink = {
  date: string
  link: string
  title: string
  dscr: string
}

export type ArticleSeries = {
  title: string
  dscr: string
  linkTitle: string
  linkURL: string
  match: string
}

// FUN IMAGES

export type Fun = {
  id: string
  title: string
  explain?: string
  added: string
}

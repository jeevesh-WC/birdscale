/* Which environment this instance is.
 *
 * A staging deploy carries placeholder figures, holding legal pages and no real
 * imagery. If Google indexes that, Birdscale's first search result is a page
 * saying "[X] days" with a privacy policy that admits it does not exist yet, and
 * it will sit in the index long after the real site launches.
 *
 * So staging is noindexed at three levels: robots.txt, a meta tag on every page,
 * and a visible band so nobody mistakes it for the live site.
 */
export type SiteEnv = 'production' | 'staging'

export const siteEnv: SiteEnv =
  process.env.NEXT_PUBLIC_SITE_ENV === 'production' ? 'production' : 'staging'

/* Defaults to staging on purpose. Forgetting to set the variable gives you a
   site that is not indexed, which is the recoverable mistake; the other way
   round is not. */
export const isStaging = siteEnv !== 'production'

/* Next merges metadata field by field, and an explicit `undefined` from a page
   overrides whatever the layout set. So every page asks for its robots value
   here rather than deciding for itself: staging always wins, and a page can
   still opt itself out on a live site. */
export const robotsFor = (pageNoIndex?: boolean | null) =>
  isStaging || pageNoIndex ? { index: false, follow: false, nocache: true } : undefined

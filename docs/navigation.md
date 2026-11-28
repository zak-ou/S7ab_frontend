# Navigation

The root layout hosts separate public and account route groups. Public pages share a footer and navigation. The six member sections share the account layout and have no access guard. About links to the dashboard. Profile and Messages link to local demo resources.

Navigation definitions live in `src/constants/navigation.ts`. The shared Navbar uses `usePathname` to mark the exact page or its active parent section, and closes its mobile disclosure on selection or Escape. Internal destinations use Next.js Link for client navigation and standard browser history.

On listings, `useSearchParams` provides the current query. The filter form copies it into URLSearchParams, updates the submitted fields and calls `useRouter().push` for programmatic navigation. Reset removes filter keys. The server parses city, inclusive budget bounds, listingType and availableFrom. The legacy type key is accepted. A date selects listings available on or before the desired move-in day. Detail and return links retain the query. Back and Forward restore URL-based state.

Dynamic listing IDs resolve through the server-only listing data layer. Public user profiles and member conversations use typed App Router params and recognize the local demo ID. Unknown resources use notFound(). Loading boundaries provide feedback during server navigation.

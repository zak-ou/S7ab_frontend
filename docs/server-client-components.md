# Server and Client Components in S7hab.ma

App Router pages and layouts are Server Components by default. They can read server-side modules and render data. Static routes can be prerendered at build time. The listing routes render on demand because they read query parameters or a dynamic listing ID.

The `"use client"` directive marks an entry into the browser module graph. Use it for state, events or browser APIs. Next.js can still render the initial HTML for Client Components before React hydrates them.

## Data and boundaries

- `/listings` and `/listings/[id]` use the server-only functions `getListings` and `getListingById` in `features/listings/services/listing-data.ts`. The current source is `demo-listings.ts`. A future REST adapter can replace it without changing the UI. Keep any private environment variables in server modules.
- The list reads city, inclusive budget bounds and listing intent from the URL. Intent (`OFFER` or `LOOKING_FOR_ROOMMATE`) is independent of accommodation type. The detail route calls `notFound()` for unknown or unavailable records. Reserved records are visible.
- The layout, list, cards, image, price and badges render on the server. Components pass serializable data to interactive children. The loading segment provides a fallback while the route is pending. Empty results use `EmptyState`. The client error boundary renders `ErrorState` and offers a retry.

## Browser interactions

- `ListingFilterPanel` opens the modal and checks the budget range. Submitting the form navigates to a shareable URL. The server applies the filters and passes back the active values. Reset returns to `/listings`.
- `FavoriteButton` uses `FavoritesProvider` to share in-memory state by listing ID. The server layout passes its rendered children through the provider. Reloading or leaving the listings layout clears the state.
- `PublicNavbar` tracks the current path and the mobile menu. `Modal` synchronizes its `open` prop with the native dialog API for focus and Escape handling.
- Generic UI primitives can be imported by either kind of component. A primitive imported by a Client Component participates in the client bundle.

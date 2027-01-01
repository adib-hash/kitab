## v3.1.0 — 2027-01-01

### Added
- **Kitab Wrapped.** Your year in books as a full-screen story you tap through: your shelf, pages, best month, genres, the places and times your books took you, the author you read most, where your ratings split from Goodreads, and lines from your own reviews and highlights. Pick your book of the year, then share a card with your totals. Everything is worked out live from your library, so a book added late still counts, and a screen is left out when the year doesn't have enough books to support it. Open it from Home in December and January, or any time from Stats by choosing the year. It starts with 2026 and needs ten finished books.

## v3.0.9 — 2026-11-26

### Changed
- **Discover recommendations come from Gemini 4 Argon.** In a blinded bake-off on nine of your real Discover requests, Argon's lists scored 8.0 out of 10 against 5.8 for Gemini 3.8 Flash. It wrote the best list for 6 of the 9 requests, while Flash never did; factual accuracy rose from 5.6 to 8.0. Fewer picks are thrown away for being books you already have or were shown before (7 against 13 of 72), so more of each list reaches you. The trade-off is time: a list takes about 15 seconds instead of 9. Two Gemini 4 Hydrogen settings were also tested: Hydrogen at low thinking scored 7.3, and at medium thinking 7.9 but took 30 seconds.
- **Gemini spending has a monthly ceiling.** The Google project behind Discover now has a monthly spend cap. If it is ever reached, Discover keeps working and answers with the Claude backup instead.

## v3.0.8 — 2026-09-27

### Changed
- **Discover now reads your reviews and highlights.** Until now the prompt carried only the first 100 characters of 3 of your 19 reviews, and none of your Kindle highlights. It now includes every review (up to about 1,500 characters each) and every highlight, so recommendations can follow what you actually praised, criticised and marked while reading. In a bake-off of six prompt versions on your real requests, two blinded judges scored this version 7.5 out of 10 against 6.1 for the old prompt, and 7.8 against 5.6 on how well the picks understand you. It answers just as fast, in about 4 seconds. As your reviews and highlights grow, the prompt keeps within a size budget by favouring your highest-rated and most recent books and spreading passages across each book.
- **Reasons describe your taste honestly.** The model is now told to match your actual rating when it describes how you felt about a book, not to imply you've read something that's only on your want-to-read list, and to say "you highlighted" only for highlights.
- **Recommendations are checked against Kitab's own book search first.** Each pick used to be looked up directly on Google Books, whose daily query limit is shared with the rest of the app. Picks are now matched through Kitab's search service, which uses Hardcover and caches results, and Google Books is only asked when that finds nothing. In testing, the new check confirmed 153 of 156 real books and rejected all 27 invented or misattributed ones without a single Google lookup. It also now matches hyphenated surnames like Brodesser-Akner and names like Sigurðardóttir.

## v3.0.7 — 2026-09-27

### Changed
- **A stronger backup for Discover.** When Gemini is busy or returns something unusable, Discover now asks Claude Opus 5.5 instead of Claude Haiku 4.5. In the bake-off, Haiku came last: 11 invented or misattributed books and 10 books you already owned across 18 requests. Opus 5.5 made none and wrote some of the best lists. It takes about 10 seconds instead of 3, but it only runs when Gemini can't answer.

### Fixed
- **Real books no longer disappear from your recommendations.** Every pick is checked against Google Books before you see it, and that check threw away many real books: ones with subtitles ("Range: Why Generalists Triumph…"), co-authors ("Douglas Preston and Lincoln Child"), or a lookup that simply came back empty. When the precise lookup finds nothing, Discover now tries a looser search that still requires the title and an author's surname to match. Tested on the bake-off's picks: 33 of 36 real books that used to vanish now come through, all 27 invented or misattributed books are still rejected, and all 200 books that passed before still pass. The check also no longer counts words like "the" as a title match, which had let "The Secrets of the Dead" pass as "The Silence of the Sea".
- **No more repeats.** Books already recommended in an earlier Discover session are now filtered out, as well as books already in your library. Titles are compared with and without subtitles, so "The Wager" is recognised as your "The Wager: A Tale of Shipwreck, Mutiny and Murder".
- **Fewer "couldn't read the response" errors.** Gemini is now required to answer in the exact format the app expects, and answers from either model are cleaned up before they reach the app. All four answers that failed to parse in the bake-off now come through.
- **Regenerate now tells you when it fails,** instead of silently doing nothing.

## v3.0.6 — 2026-09-27

### Changed
- **Better Discover recommendations.** Discover now asks Gemini 3.8 Flash, with a little thinking time, instead of Gemini 3.5 Flash. In a bake-off of ten models on nine of your real Discover requests, two blinded judges rated its lists clearly better (6.9 against 5.3 out of 10), and it invented or misattributed 1 book in 144 picks instead of 3. It answers just as fast, in about 3 seconds, at under half the cost per request. The Claude Haiku fallback for when Gemini is busy is unchanged.

## v3.0.5 — 2026-09-27

### Added
- **Tap the reading goal on Home to open this year's stats.** The card now has a chevron and opens Stats, which starts on the current year.

### Fixed
- **Holding a long-press no longer starts selecting text.** The quick-actions sheet opens while your finger is still down; holding a moment longer made iOS start selecting the sheet's title and author, which stuttered. On phones, interface text (titles, labels, buttons) is no longer selectable, the way a native app behaves, and any selection is cleared the instant the sheet opens. Reading text (highlight passages, notes, reviews, book descriptions) can still be selected and copied.
- **Long book titles no longer push the Highlights page down.** The heading above the book shelf sits on one fixed-height line: longer titles step down in size, and very long ones end in an ellipsis, so picking a book never shifts the shelf or pages.

## v3.0.4 — 2026-09-27

### Changed
- **Highlights read like a book.** The flashcard deck (with its "1 of 104" counter, progress bar, arrows and Shuffle button) is replaced by book pages: warm paper with a spine shadow and page edges, the book's title as a small-caps running head, the passage set in EB Garamond, the author beneath it, and the Kindle location at the foot where a page number would be. Your notes appear as marginalia. Swipe to turn the page, or tap the left or right edge like an e-reader. "All books" opens in a fresh random order every time the app launches; a single book pages through in reading order. Copy, Open book and Delete are in the "⋯" menu at the top of each page.
- **Faster sheets, modals and search.** Search now opens in 0.16 s with the keyboard up immediately (it waited 80 ms before focusing, which can stop iOS showing the keyboard, and slid in on a spring). Modals and the long-press sheet use short, iOS-style timing instead of springs, the long-press sheet opens after 0.38 s instead of 0.5 s, and the status and rating sub-menus open instantly instead of animating their height. The blur behind modals, search and the sticky header, the most expensive effect in iOS web views and barely visible, is gone.

### Fixed
- **Recommendation covers no longer turn into "image not available".** The Discover detail view asked Google Books for a larger scan than the strip does, and for many books Google has no larger scan: it returns its own "image not available" picture with a success status, so the app couldn't tell. Covers that come back as that placeholder now fall back to the thumbnail that does exist, everywhere covers are shown.
- **The status menu in the long-press sheet no longer looks like overlapping boxes.** The Status row and its options now form one panel, with a checkmark on the current status. Hover highlights also no longer stick to the last thing you tapped on iPhone.

## v3.0.3 — 2026-09-26

### Changed
- **Every modal opens at the same height.** Modals used to centre themselves between the header and the bottom bar, so where one appeared depended on how much was in it: tall ones like Edit Book sat just under the header, while short ones (Add a Book, Add to your journal, Remove book?, the review prompt, the share preview, the TBR shuffle pick) floated mid-screen. Add a Book was the worst case: it opened with the keyboard covering its lower third, then jumped up the screen as search results arrived. All of them now open with their top edge on the same line just under the header and grow downward, so nothing moves while you type. Measured at iPhone size: nine modals whose tops ranged from 72 to 287 pixels now all start at 72.
- The share preview and the TBR shuffle pick now use the app's standard modal instead of their own copies, so they get the same backdrop, close button and scroll behaviour as the rest.

## v3.0.2 — 2026-09-26

### Fixed
- **Toasts no longer get stuck on iPhone.** The toast library pauses a toast's countdown while a mouse pointer is over it and resumes when it leaves. On iPhone, tapping a toast sends the "enter" but never the "leave", so a tapped toast (for example "Book removed from library" after deleting from TBR) paused and stayed on screen. Any toast still showing 1.5 seconds past its normal lifetime is now dismissed, and tapping a toast dismisses it straight away. Buttons inside a toast, like "Edit" after adding a book, still work.

## v3.0.1 — 2026-09-26

### Changed
- **Text and controls are back to their earlier size.** v2.12 raised every small label in the app from 12px to 14px (137 places, plus the shared styles for section labels, tags, status pills, small buttons and stat captions). On the phone that made the whole interface feel oversized. Those changes are reversed. The screens added since then (Highlights, the Journal, the Rank card, the year filter) were built at the larger size and have been brought down one step to match. The Library header's four controls are back to 32px.
- **The bottom bar sits where iOS puts it.** Its content is now 49 points tall with 11px labels, the same proportions as a native tab bar, so the icons and labels no longer float above the bottom edge. It had grown to 60 points when the labels went to 14px.

### Fixed
- **Version numbers match everywhere.** The app, `package.json`, the README, the project notes and the iOS app now all say 3.0.1 (the iOS app said 1.0 until today).

## v3.0.0 — 2026-09-26

The Commonplace Book. Each book now holds what it meant to you, not just that you read it.

### Added
- **A journal on every book page.** Write a note, or save a passage, right on the book. Everything about the book then sits in one timeline, newest first: your notes, passages you typed, your Kindle highlights (grouped by the day they synced and ordered by where they appear in the book, three at a time with "Show all"), your review, and when you finished it.
- **Typed highlights for paper books.** Switch the composer to "Passage", paste or type it (on iPhone, Live Text copies text straight off a printed page), and add a page number if you like. Typed passages are real highlights: they show on the Highlights page and in the deck, are searchable, and join the daily highlight rotation, the widget and the notification.
- **Notes on highlights.** Tap the note button on any highlight, Kindle or typed, to attach a thought to it. Notes sit under the highlight they belong to, and can be edited or deleted.
- **Journal view on the Highlights tab.** A Highlights / Journal switch at the top. Journal shows every note, passage and Kindle sync across all your books, newest first, grouped by month, and follows the book shelf filter.
- **Add from anywhere.** The plus button on the Highlights tab opens a composer with a book picker, defaulting to what you're currently reading.
- **Works offline.** A note or passage saved with no connection appears straight away, marked "Waiting to sync", and is sent automatically, in order, when you're back online, including after the app has been closed. It keeps the time you wrote it, not the time it synced.

### Changed
- The Highlights section on the book page (a collapsed accordion) is replaced by the journal. The review keeps its own card at the top of the page and also appears in the timeline.

### Technical
- New `book_notes` table with row-level security (own rows only; inserts also require the book to be yours), and `source` and `page` columns on `highlights`. Additive: all 105 existing highlights are marked as Kindle and nothing else changed. Migration in `supabase/migrations/20260926_commonplace_book.sql`.
- New `src/lib/outbox.js` (client-generated ids, ordered replay, five attempts before giving up with an error), `src/hooks/useNotes.js`, and `src/components/journal/Journal.jsx`.
- Verified with a render harness against a fake database: book journal, journal feed and Highlights page render with no errors, and saving a note, a passage, and a note offline each appear, with the offline one queued.

## v2.14.0 — 2026-09-26

### Changed
- **Adding a book is one tap.** Tap a search result (or scan a barcode) and it's saved to the bottom of your TBR straight away, with an "Edit" button in the confirmation if you want to change anything. Previously it opened a two-tab form that had to be filled in and saved first. Books already in your library are recognised and not added twice.
- **Highlights has its own tab.** The fifth slot in the bottom bar is now Highlights. Rank moved to a card at the top of the Stats page (still in the desktop sidebar too).
- **One set of status names and colours.** Currently Reading (teal), To Be Read (amber), Read (emerald), Did Not Finish (rose), everywhere: pills, card dots, the quick-actions sheet, filters, the share sheet and Settings. Before, the same status was "Finished" in one place and "Read" in another, TBR was blue on cards but amber on pills, and Reading was a blue pill with a teal dot.

## v2.13.0 — 2026-09-26

### Added
- **Year finished is automatic.** The Library filter panel has a "Year finished" row built from each book's finish date, so a book counts toward its year the moment you mark it finished, with no tag to remember. The four-digit year tags ("2024", "2025", "2026") used for backfill are now hidden from tag lists, filters, the tag chart, Rank and Discover. They are still in the database and can be deleted whenever you like. (Stats were already counting by finish date; every year-tagged book in the library already had a matching finish date, so no numbers change.)
- **Average length.** A new "Avg Length" stat, in pages per book, on Stats (for the selected year) and on the Dashboard (for this year). For 2026 it is 363 pages.
- **Native barcode scanner on iOS.** Tapping the barcode icon now opens a full-screen native camera scanner instead of a camera feed inside the web view.

### Changed
- **Highlights, redesigned.** Instead of one long scrolling list, the page opens on today's highlight, then a shelf of the books you've highlighted (with counts), then a swipeable deck that shows one passage at a time in large type sized to its length, with position, shuffle, copy and delete. A list view is one tap away, and searching switches to it automatically with matches marked.
- **One "highlight of the day" everywhere.** The Dashboard, the Highlights page, the widget and the notification now all show the same quote on the same day. Only highlights short enough to read in full (180 characters or fewer, 54 of your 105) are used for the daily pick.

### Fixed
- **Widgets were empty.** Capacitor 8 only loads native plugins listed in a config file that `cap sync` regenerates from npm packages, so the two plugins written directly in the iOS project were never loaded. Every call to save widget data failed silently. They are now registered at startup by a small custom bridge view controller.
- **Automatic Kindle sync never ran.** Same cause: the plugin behind v2.11.0's nightly sync was never loaded, so only the manual Sync button worked. It is registered now too.
- **Daily highlight notifications were truncated and repeated.** They were one repeating notification with the text fixed when it was scheduled, so the same quote arrived every morning until you next opened the app, and long passages were cut mid-sentence. Now the next seven days are scheduled individually, each with that day's short highlight, and the schedule rolls forward every time the app opens.
- **The widget quote now changes at midnight** on its own, fits without an ellipsis, and uses larger type.
- **Barcode scanning didn't work.** The old scanner read a low-resolution feed from the main camera, which on recent Pro iPhones can't focus closer than about 20 cm, so a book held at a normal distance never decoded. The native scanner uses the multi-lens camera that switches to macro automatically and the hardware barcode detector, prefers the ISBN when a price barcode is also in view, and explains how to allow camera access if it's off. The web scanner also asks for an HD feed and decodes harder.
- **Tapping a widget now opens the right screen.** Widgets link to a book or to your stats, but the app only handled share-extension links, so a tap just opened the app wherever it was.

## v2.12.0 — 2026-09-25

A cleanup release: no new features, but a long list of small fixes, performance work, and dead-code removal across the app. Grouped by kind below.

### Changed
- **The web app now installs properly.** The PWA manifest was the build tool's default: named "kitab" in lowercase, a green theme colour from a Vue template, and no icons at all, so "Add to Home Screen" gave a blank tile. It now has the Kitab name, the dark ink theme colour, and 192/512/180 px icons generated from the same teal lettermark the iOS app uses. The browser favicon is that lettermark too, replacing an emoji.
- **No more emoji or arrow glyphs in the interface.** The sign-in page's book emoji is a Lucide icon; the "→" in Settings help text and the "★" after average ratings are words ("4.2 / 5").
- **Every label is at least 14px.** 143 `text-xs` (12px) sites and 11 arbitrary 9–11px sizes across 31 files, plus the shared section-label, tag-pill, status-pill, small-button and stat-caption styles, the bottom-nav labels, chart axis labels and the splash tagline, are now 14px or larger. Empty-state descriptions are 16px. Count badges grew to fit.

### Fixed
- **Recommendations now require you to be signed in.** `/api/recommend` spends Gemini and Anthropic credit on every call and, like every file in `api/`, is a public URL. It now checks the caller's Supabase session (the app sends its access token) and rejects anything else with 401. It also refuses prompts over 20,000 characters. This is the same class of exposure v2.11.1 closed for the old endpoint, applied to the live one.
- **The share-link resolver is no longer an open proxy.** `/api/resolve-url` would fetch any URL it was given, with no timeout and no size limit. It now accepts only Amazon short links, Amazon store domains, and Goodreads (checked again after redirects), gives up after 8 seconds, and reads at most 500 KB of the page.
- **Sharing an Amazon short link or a Goodreads ID link to Kitab on iOS now finds the book.** The share preview called `/api/resolve-url` with a relative path, which on iOS resolves against `capacitor://localhost` and 404s, so every `a.co` / `amzn.to` share fell through to manual search. It now uses the same `https://kitab.ihsan.build` base as the rest of the API calls.
- **A failed Kindle import no longer hides those highlights for a month.** The manual sync recorded every visited book as "already scraped" *before* saving its highlights to Supabase, and the save step ignored per-book errors. So if the upload failed (offline, a permissions error), the toast said "0 new highlights", the books were marked done, and the incremental sync skipped them until the next monthly full sweep. Now the save happens first, any book whose highlights fail to save is left out of the scraped map (so it's retried next run), and a second toast tells you how many books were affected. The automatic nightly path gets the same per-book exclusion.
- **Signing out now clears the cached library.** Cache keys aren't per-user, so on a shared device the next account to sign in could see the previous account's books, highlights and goal for up to fifteen minutes. Sign-out now wipes both the in-memory and the persisted cache.
- **Editing a book's tags can no longer silently wipe them.** The tag save deleted the old links and inserted the new ones without checking either result; if the insert failed, the book lost its tags and the form still reported success. Both writes are now checked and a failure shows an error.
- **Reordering your TBR now reports failures, and a book added after a drag shows up.** The reorder ignored per-row errors (Supabase returns them rather than throwing) and kept a private copy of the order that was never refreshed, so a book added to TBR after any drag didn't appear until you left the page. Also fixed the Shuffle button passing its click event as the book to exclude.
- **Rank could overwrite a saved score with a stale one.** The next matchup was built from the ELO values captured when you tapped, not the latest saved ones, so ranking quickly could clobber a book's score from a pick or two earlier. The next pair now reads from the up-to-date cache.
- **Highlights search is actually debounced now.** The page's homegrown debounce used `useState` where it meant `useEffect`, so it never debounced and leaked a timer per keystroke. It now shares the working hook from Add Book.
- **Highlight notes and locations now show on the Highlights page, and are searchable.** The page rendered and searched `note` and `location`, but its query never fetched those columns.
- **Deleting or linking a highlight now updates the Highlights page and the daily highlight immediately** instead of after the fifteen-minute cache window.
- **Goodreads import stores dates correctly, skips books you already have, and reports failures.** Goodreads exports dates as `YYYY/MM/DD`; they were saved verbatim, breaking every year-based stat for those books. Re-importing the same file doubled the library. Per-row failures were swallowed and the toast still said "Imported N". A malformed file left the button stuck on "Importing…". All four fixed; CSV export also escapes spreadsheet formulas.
- **Renaming or deleting a tag, or saving a reading goal, now shows an error if it fails.** Those three mutations had no error handler, so a failure was silent and the UI carried on as if it had worked.
- **Book search can no longer show results for a query you've already replaced.** A slow response for "harry" could arrive after "harry potter" and overwrite it.
- **Closing a share-sheet preview mid-lookup no longer pops the search modal open afterwards**, and the modal now shares the app's scroll-lock hook instead of its own copy.
- **Sidebar tag shortcuts now take you to the Library.** They set the filter but didn't navigate, so clicking one from another page did nothing visible.
- **"On this day" is now "This month in past years", and works.** Finish dates are stored to the month, so the day-of-month match only ever fired on the 1st (and in UTC, so a day early in US time zones). It now matches the month in local time, the same way notifications already did.
- **Low-contrast text in both themes.** Win/loss counts and the "VS" divider on Rank were near-invisible on light backgrounds; the version line, last-sync line, section labels and several muted icons were too dim in dark mode; the Library header's hover states turned light in dark mode; Book Detail's loading skeleton was bright in dark mode. All adjusted to the palette's readable steps.
- **Mobile pages clear the bottom bar.** Content padding under the bottom navigation now accounts for the home-indicator safe area, so the last row is never tucked behind it. The four Library header controls (filters, sort, view toggle, add) are the same height. Tapping the cover-URL field in Add Book and the Library sort menu no longer zooms the page on iOS. The sign-in page's Supabase note is legible and ends with a period. The collapsed sidebar logo links home.
- **iOS: a nightly Kindle scrape is no longer discarded if the import fails on launch.** The native side deleted the parked highlights the moment it handed them to the app, so if saving them to Supabase then failed (for example, opening the app offline) they were gone. The app now acknowledges the import after it succeeds, and only then is the file cleared. Requires the new iOS build.

### Performance
- **The offline cache is written at most once a second instead of on every change.** React Query's persister was serialising the entire cache (every book with its description and review, every highlight, every recommendation session) to localStorage on every cache event, which on a page load is dozens of main-thread writes. Writes now coalesce into one per second, with a flush when the app goes to the background.
- **The app downloads far less before it can show the Dashboard.** Every page used to ship in one 1.7 MB JavaScript file. Pages other than the Dashboard now load on first visit, so the charting library (Stats), Markdown renderer (Book Detail), drag-and-drop (TBR), barcode scanner (Add Book) and CSV parser (Settings) are only fetched when you actually open them. The sidebar and bottom nav stay in place while a page loads; only the content area shows a brief spinner.
- **Ratings, status changes and ranking votes now apply instantly.** Every edit used to trigger a refetch of the entire library (with its tags join) and the screen waited on the network before changing. The book is now updated in the local cache first and the change is rolled back if the save fails. Ranking a pair no longer causes two full library refetches per matchup.
- **Library grids are much lighter.** Every book card used to carry a hidden quick-actions sheet and a hidden edit form (each with its own mutation hooks, effects, and a subscription to the whole UI store), so a 300-book grid mounted 600 invisible components and re-rendered all of them on every keystroke in the search box. Cards now mount those only while they're open, and every screen subscribes to just the store fields it reads.
- **Opening a book from the Library no longer shows a skeleton.** The row is already in the library cache, so Book Detail renders it immediately while the fresh fetch runs.

### Removed
- **Dead code and unused dependencies.** An unreachable earlier Discover feed implementation (`useDiscover.js`, `DiscoverSection`, `RecommendationCard`, `RecBookCard`, `BookPreviewModal`), a 1,348-line stylesheet that nothing imported (`src/styles/index.css`), the unused Open Library subject-search and award-winner helpers, an unused Google Books `fetchBookById`, an offline write queue that nothing ever wrote to, a v1.6.8 one-off deploy script, and three npm packages with zero imports (`@uiw/react-md-editor`, `@resvg/resvg-js`, `idb-keyval`). Fifteen unused imports and two stray `console.log` calls also went.
- **The "Avg Days to Finish" stat.** Finish dates are stored to the month and nothing in the app ever records a start date, so the number was meaningless (often 0 or clamped from a negative).

### Technical
- **Docs match the code again.** `CLAUDE.md`, `README.md`, and `.env.example` now describe the real API routes (`book-search`, `recommend`, `resolve-url`), the Gemini-first recommendation model, the Hardcover-first book search, and the server-side env vars (`GEMINI_API_KEY`, `HARDCOVER_API_TOKEN`, `GOOGLE_BOOKS_API_KEY`). Stale references to Readwise and to files that no longer exist were removed.
- The three copies of the Kindle title `normalize()` function now handle `null` identically (the scraper's copy already did).
- `API_BASE` is exported from `src/lib/bookSearch.js` and shared by book search, recommendations, and share-link resolution instead of being duplicated per file. `/api/book-search` caps the query at 200 characters.
- In-memory cache lifetime (`gcTime`) now matches the persisted cache lifetime (7 days). It was 24 h, which the persister docs warn silently caps the on-disk cache at 24 h for anything not on screen.
- Dashboard's widget/notification sync effect fired on every render while highlights were loading (a fresh `[]` default each time); it now runs once the library has loaded and only when the data changes.
- Stats keeps a valid year pill active when the current year has no finished books (e.g. every January). "Add manually" after a prefilled search starts with a clean form. Discover strips, Highlights groups and Rank results use stable keys; Rank's reveal stagger is capped so long lists don't take twelve seconds to appear. A rejected `getSession()` at startup resolves to signed-out immediately instead of waiting out the 5-second fallback.
- Icon-only buttons (search, close, clear, sort, view toggle, sidebar toggles, theme, tag edit/delete, drag handle, highlight copy/delete) have `aria-label`s. `index.html` puts `<meta charset>` first and declares `theme-color`.
- A one-off ESLint pass (no-undef, jsx-no-undef, rules-of-hooks, no-unused-vars) over `src/` and `api/` reports zero errors; the six unused locals it flagged are removed, and a failed Google sign-in on iOS now shows its error instead of being swallowed.


## v2.11.1 — 2026-08-28

### Removed
- **A second, unused recommendations endpoint that was still live on the internet.** `api/recommendations.js` and the `src/pages/Recommendations.jsx` page it served were left over from the original build and had been unreachable from the app since the Discover rewrite — no route, no import, no link anywhere in the UI. Because Vercel publishes every file in `api/` as a public route, the endpoint stayed deployed regardless, and would spend `ANTHROPIC_API_KEY` on any unauthenticated POST: no auth check, no rate limit, no origin restriction. It called `claude-sonnet-4-6` and had not been touched since the initial commit. Discovery is unaffected — it runs through `/api/recommend`, a different file.

## v2.11.0 — 2026-08-01

### Added
- **Kindle highlights now sync by themselves, once a day, with no browser takeover.** Previously the only way to import highlights was to tap Sync and watch a full-screen Amazon browser click through every book in your notebook for several minutes. Now a background task runs overnight while the phone is charging, scrapes your notebook in an offscreen webview, and parks the results for Kitab to import the next time you open it. If iOS skips the night — it schedules background work at its own discretion — the same scrape runs invisibly when you next open the app instead. Either way there is nothing to tap and nothing to look at. It stays quiet unless it actually imported something, or your Amazon sign-in has expired and needs a real login.
- **Settings: an auto-sync toggle, a "Sync now" button, and a "Full re-sync" button.** Sync now is the manual override and the place to re-authenticate with Amazon. Full re-sync re-opens every book in the notebook, which is the slow path, kept available but no longer the default.

### Changed
- **The scrape is incremental.** It used to open every book on every run, at roughly six seconds per book plus two seconds per page of highlights — minutes of work to find the two highlights you added yesterday. It now opens only books it has never scraped and books marked as `reading` in your library, which is where new highlights actually appear. A normal run touches a handful of books instead of all of them. Every 30 days it does a full sweep anyway, to catch highlights added to a book that isn't marked as currently reading.
- **The scraper moved to `public/kindle-scraper.js`.** It was a template literal inside `useHighlights.js`; the native background task needs to inject the same code with no JS app running, so both callers now read one file from the app bundle.

### Technical
- New `KindleSyncPlugin.swift`: an offscreen `WKWebView` built with a default `WKWebViewConfiguration`, which means it shares `WKWebsiteDataStore.default()` with `@capgo/inappbrowser` and inherits the Amazon session already established there. No second login, and no Amazon credentials stored anywhere.
- Background work uses `BGProcessingTask`, not `BGAppRefreshTask` — app refresh caps out near 30 seconds, which is not enough to load Amazon and walk even a couple of books. Requires network and external power, so it lands overnight on a charger.
- Scraped highlights go into the App Group container, not Supabase. The app drains them on launch and runs the existing upsert, so Supabase auth never has to be duplicated into Swift.
- New `src/lib/kindleSyncState.js` tracks which books have been scraped and how many highlights each had. Mirrored into shared `UserDefaults` so the background task can build the same scraper config without a JS context.
- `Info.plist` gains `UIBackgroundModes: processing` and a `BGTaskSchedulerPermittedIdentifiers` entry; `AppDelegate` registers the task handler before launch completes, as `BGTaskScheduler` requires.

## v2.10.1 — 2026-07-20

### Fixed
- **Discovery recommendations no longer break during a Gemini demand spike.** The `/api/recommend` endpoint now falls back to Claude Haiku whenever Gemini errors at runtime (e.g. an upstream "this model is experiencing high demand" response), not only when `GEMINI_API_KEY` is unset. Previously a Gemini overload made "Find my next read" fail outright instead of quietly using the fallback model.

## v2.10.0 — 2026-07-20

### Changed
- **Book search now runs Hardcover-first.** Adding a book — by title, by barcode/ISBN, or from a shared link — now searches Hardcover first. In a measured bake-off across 138 of your own titles plus curated edge cases, Hardcover returned the least junk (13% of top results vs Google's 23%), the best cover coverage (96%), and clearly better results for Islamic, Arabic, and other niche titles where Google often returned a coverless or wrong item. Google Books stays an automatic fallback: if Hardcover has no result, errors, or its token is unset, search silently uses Google, so it can never go dark. Search now runs through a server-side proxy (`/api/book-search`) that keeps provider credentials off the client. The Discover feed and metadata enrichment are unchanged. Coverless results are gap-filled with a lightweight Open Library cover when an ISBN is available.

## v2.9.0 — 2026-07-20

### Performance
- **Faster, lighter book covers.** Covers are now right-sized to their display slot at render time instead of always downloading Google's full-resolution image, so a small list thumbnail no longer pulls a ~575px file. This applies to every cover already in your library — no re-import needed. Alongside it: the cover render sites that were loading eagerly now lazy-load and decode off the main thread, the app preconnects to the cover image hosts, and a service-worker cache keeps covers instant on repeat views and across sessions. Grounded in a measured bake-off of Google Books vs Open Library vs Hardcover, which found Open Library covers ~5× lighter than Google's at the same display size.

## v2.8.1 — 2026-07-19

### Changed
- **Discovery recommendations now run on Gemini 3.5 Flash**: The `/api/recommend` endpoint that powers "Find my next read" was switched from Claude Haiku 4.5 to Google's Gemini 3.5 Flash (free tier). In a same-prompt bakeoff against the live library, Haiku was the weakest of four models tested — it misattributed authors, fabricated a title, and recommended books already on the shelf or previously suggested. Gemini returned zero of those errors, ran ~2× faster (~3s vs ~6s), and costs nothing. The prompt, Google Books verification, and dedup pipeline are unchanged; only the upstream model changed. Haiku remains a built-in fallback that engages automatically if `GEMINI_API_KEY` is ever unset, so the feature can't go dark during an env-var rollout.

## v2.8.0 — 2026-07-07

### Added
- **Highlights page**: New `/highlights` page with search, a per-book filter, and a grouped-by-book view for browsing all saved Kindle highlights in one place. Reachable from a new Quote icon in the sidebar and a "View all →" link on the Dashboard's daily highlight card.
- **Rank tag/genre filters**: Filter chips on the Rank page now scope both the battle pool and the leaderboard to a chosen tag or genre.

## v2.7.0 — 2026-07-07

### Added
- **Stats year selector**: A dynamic pill row on Stats switches between individual years and an "All time" mode.
- **New stat cards**: Average days to finish a book, and top author.
- **TBR notes**: A `tbr_note` field in the book form, surfaced in the TBR list and the Shuffle modal.
- **Anniversary card**: An "On this day" card on the Dashboard surfacing books finished on this date in prior years.
- **Inline Library sort**: The sort selector moved into the Library header.

### Changed
- **Wikipedia caching**: Book Detail now caches `wiki_url` after the first Wikipedia lookup, so repeat visits skip the API call.

### Database
- Supabase migration: added `tbr_note TEXT` and `wiki_url TEXT` columns to `books`.

## v2.6.0 — 2026-07-07

### Added
- **Rating filter pills**: Any / 3+ / 4+ / 4.5+ pills wired into the Library filter logic.
- **BookCard status dot**: A small status indicator on cards for reading / TBR / DNF books.
- **Date-seeded Dashboard highlight**: The featured quote now stays the same for the whole day.

### Changed
- Extracted a reusable `useBodyScrollLock` hook, applied to Modal, QuickActionsSheet, and GlobalSearch.
- Replaced the `window.confirm` delete prompt in Book Detail with a styled confirmation modal.
- Dropped the `isDark`/MutationObserver dark-mode plumbing from Book Detail and Dashboard in favor of Tailwind `dark:` classes.
- Rewrote CLAUDE.md to reflect the actual v2.8.0 codebase.

## v2.5.5 — 2026-07-03

### Fixed
- **Discover book preview unscrollable on iOS**: The "center modal card vertically" change nested a `flex-1 min-h-0` scroll region inside a `max-height`-clamped (not `height`-clamped) flex item — a combination that never actually bounds the child's height in any browser, so tall content (like a book with a long description) just got visually clipped at the bottom instead of scrolling, leaving "Add to TBR" unreachable. Fixed by making the card itself the scrollable element (`overflow-y-auto` directly on the sized element) instead of relying on a nested flex-grow child. Header, close button, and the bottom scroll-fade now use `position: sticky` so they stay pinned correctly while scrolling. Applies to all modals (Discover preview, Add/Edit Book, Review, Book Search), not just Discover.

## v2.5.4 — 2026-06-04

### Fixed
- **Kindle sync (IHS-5)**: Amazon changed their notebook URL from `/kp/notebook` to `/notebook`. Updated the InAppBrowser target URL so the sync flow no longer lands on Amazon's "Something went wrong" error page.
- **Persistent Kindle sync reminder (IHS-6)**: The "It's been a week since your last Kindle sync" notification was firing every time the app opened once 7+ days had elapsed. Now tracks `kindle_sync_reminder_sent_at` in localStorage — reminder fires at most once per 7-day window. Resets when a sync completes.
- **Edit review modal spacing (IHS-7)**: Book title and author line had no top padding, sitting flush against the modal header separator. Added `pt-3` for breathing room.
- **Highlight notifications (IHS-8)**: Removed the 200-character truncation limit so the full quote appears in the notification. Tapping a highlight-of-the-day notification now navigates directly to that book's detail page with the Kindle Highlights section pre-opened.

## v2.5.3 — 2026-05-08

### Fixed
- **iOS barcode scanner**: Added the missing `NSCameraUsageDescription` key to `Info.plist`. Without it, iOS silently denied camera access in the WKWebView, so the ISBN scanner jumped straight to "permission denied" without ever prompting. Scanner now works on the iOS app the same way it does on the web.

## v2.5.2 — 2026-04-03

### Improved
- **Close button on all modals**: Discover preview modals now always show an X button in the top-right corner, even when there's no title bar.
- **Scroll fade indicator**: Modals with overflowing content show a bottom fade gradient that signals there's more content below. Fades out when the user scrolls to the end.

## v2.5.1 — 2026-04-03

### Fixed
- **Preview modal clipped by bottom nav**: Used `top` + `bottom` fixed positioning instead of unreliable `maxHeight` viewport calculations. Also fixed z-index layering (`z-50` → `z-[260]`).

## v2.5.0 — 2026-04-03

### Improved
- **Smarter AI recommendations**: Prompt now sends review snippets, tags, and genre categories to Claude for much better taste matching. Asks for 8 recs (up from 5) so after Google Books verification there are reliably 5+ results. Enforces genre diversity (at least 3 genres, max 2 per genre). Excludes books from past recommendation sessions to avoid repeats.
- **Simplified Discover flow**: Replaced the 4-mode wizard (vibe / author / fresh / favorites) with a single prompt box and tappable suggestion chips. Same power, fewer steps.
- **Horizontal cover strip**: Replaced the clunky one-at-a-time carousel with a horizontal scrolling row of cover thumbnails. All recommendations visible at a glance — tap any cover for details.
- **Regenerate button**: Each recommendation session now has a refresh button to get fresh picks with the same prompt.
- **Genre badges**: Each recommendation now shows a genre hint on the cover thumbnail.
- **Loading skeleton**: New sessions show a pulsing skeleton card instead of a centered spinner.

### Technical
- Numeric-only tags (e.g. "2026") are excluded from the AI prompt to avoid confusing the model.
- Extracted `generateRecommendations()` as a shared utility for reuse by the regenerate button.
- Bumped Claude API max_tokens from 1000 to 1500 to accommodate 8-book responses.
- Added `.scrollbar-hide` CSS utility for clean horizontal scroll strips.

## v2.4.4 — 2026-04-02

### Fixed
- **iOS Google auth auto-selecting wrong account**: The in-app browser cached credentials and skipped the Google account picker on re-login, causing users to silently sign into the wrong account (empty library). Added `prompt=select_account` to the OAuth URL so Google always shows the account chooser.

## v2.4.3 — 2026-04-01

### Improved
- **Google sign-in reassurance**: Added a subtle note below the "Continue with Google" button explaining that sign-in is secured by Supabase, so users aren't surprised by the unfamiliar Supabase URL during the OAuth redirect.

## v2.4.2 — 2026-04-01

### Fixed
- **iOS Discover — "Load failed" error**: The `/api/recommend` Vercel serverless function was missing CORS headers. iOS Capacitor runs from `capacitor://localhost`, making the API call cross-origin. Added `Access-Control-Allow-Origin` and OPTIONS preflight handling.

## v2.4.1 — 2026-04-01

### Fixed
- **Highlight of the day — expand/collapse**: Long Kindle highlights on the Home page are now clamped to 4 lines with a "Read more" / "Show less" toggle, keeping the dashboard compact. Resets to collapsed when shuffling to a new highlight.
- **iOS Discover — "string did not match expected pattern" error**: The AI recommendation API call used a relative URL (`/api/recommend`) which fails on Capacitor's native webview. Now uses the absolute Vercel URL when running on iOS.

## v2.4.0 — 2026-03-29

### Added
- **Delete a Kindle highlight**: Each highlight card in a book's detail page now has a small trash icon. Tap to permanently remove that highlight from your library.
- **Highlight of the day on Home**: A randomly-selected Kindle highlight is displayed at the top of the Home page (below the reading goal), shown in serif italic with the book title as a tappable link. A shuffle button lets you cycle to another highlight. Only shown when you have highlights synced.
- **Kindle sync on Home page (iOS)**: A "Kindle Highlights" section at the bottom of the Home page lets you sync without digging into Settings. Shows last sync time and a progress indicator while syncing.
- **7-day sync reminder (iOS)**: If it's been a week or more since your last Kindle sync (or you've never synced), an amber reminder banner appears above the sync button on the Home page.
- **Last sync time tracking**: After each successful sync, the timestamp is saved to localStorage. The Home page shows "Last synced today / yesterday / N days ago" so you always know where you stand.

### Changed
- Kindle sync logic extracted into a shared `useKindleSyncFlow` hook used by both Settings and Home — no duplicated code.

## v2.3.2 — 2026-03-29

### Fixed
- **Kindle sync — scraper hangs requiring manual book tap**: The scraper was calling `bookEl.click()` directly on the row container div. Amazon's Kindle notebook page is a React SPA — programmatic `.click()` on a container element doesn't reliably fire React's synthetic event handlers, so the annotations panel would sometimes never appear. The scraper now: (1) scrolls each book into view before clicking, (2) dispatches a full `mousedown` → `mouseup` → `click` event sequence on the most specific clickable child element (a link or the title), which correctly bubbles through React's event system, and (3) retries once on the row itself with a 4s wait if the first attempt gets no response. Total patience before skipping a book: 10 seconds.

## v2.3.1 — 2026-03-29

### Fixed
- **Unmatched book queue — dismiss button**: Added a trash icon button on each unmatched entry to permanently delete those highlights from Supabase. Useful for Kindle books you don't have in your library and don't want cluttering the queue.
- **Unmatched book queue — "Currently Reading" books missing from search**: The manual link combobox was filtered to `status === 'read'` only, so books marked "Currently Reading" never appeared as options and couldn't be linked. Now includes both `read` and `reading` books.
- **"Currently Reading" Kindle highlights not syncing**: Root cause of the above — if auto-matching failed for a currently-reading book and the manual link dropdown excluded it, there was no path to link the highlights. Both the auto-match (which already used all books) and the manual combobox now correctly surface currently-reading books.

## v2.3.0 — 2026-03-29

### Added
- **Settings — version at top**: Version string moved from the bottom of the Settings page to directly under the "Settings" heading. Makes it easy to spot-check that the latest deployment is live without scrolling.
- **Settings — collapsible Manage Tags**: Tags section is now collapsed by default. Tap the header to expand. The header shows the tag count `(N)` when collapsed so you know what's inside without opening it.
- **Kindle Highlights — redesigned unmatched book matching**: Replaced the blind native dropdown (which showed book titles with no context) with an inline searchable combobox. Each unmatched entry now shows the full Kindle title, author, highlight count, and a snippet of the first highlight. Type 2+ characters in the search box to filter your library by title or author and tap a result to link it.

### Fixed
- **Kindle Highlights Sync — incomplete scroll on large libraries**: The scraper previously scrolled a fixed `30 × 400px`, which wasn't enough to reveal all books in large Kindle notebooks. It now scrolls in a loop and stops only when the book list count has been stable for 3 consecutive checks (capped at 30s). Libraries of any size are now fully loaded before scraping begins.
- **Kindle Highlights Sync — pagination wait too short**: Increased the wait after clicking "next page" within a book's annotations from 1.2s to 2.0s, giving Amazon's panel more time to fully render before the scraper reads the next batch.
- **Kindle Highlights Sync — scraper banner**: Banner now updates after scroll to show the number of books found: "Kitab found N books — syncing highlights…", giving better visibility into progress.
- **Kindle Highlights Sync — title/author selector resilience**: Added fallback DOM selectors for book title and author in case Amazon updates their class names.

## v2.2.0 — 2026-03-28
### Fixed
- **Kindle Highlights Sync — new highlights not picked up**: The scraper previously used a fixed 2.5s delay before checking for the book list DOM. Amazon renders the notebook page asynchronously, so fast loads or slow connections could both miss the ready state. The scraper now polls for `#kp-notebook-library` every 500ms for up to 15s, ensuring it always waits for the page to be fully rendered before scraping.
- **Kindle Highlights Sync — books not in DOM**: Before iterating books, the scraper now scrolls the page to the bottom in steps to trigger any lazy-loaded / infinite-scroll book rows, then re-queries the book list. Books that were below the fold are now captured.
- **Kindle Highlights Sync — pagination reliability**: Instead of a fixed 1.5s wait for annotations to appear, the scraper polls for `#kp-notebook-annotations` per-book (up to 6s). Pagination now includes a stale-detection guard (stops if row count doesn't change) and a fallback selector for the "next" button.
- **Kindle Highlights Sync — inflated import count**: `upsertHighlights` now uses `.select('id')` on the Supabase upsert to count only the rows that were *actually inserted* (not duplicates silently skipped by `ON CONFLICT DO NOTHING`). The toast and status card now show accurate new-highlight counts.

### Changed
- **Kindle Highlights Sync — UX**: Added an instructional tip beneath the section description: "The browser closes automatically when done — you don't need to do anything after logging in." The webview injection delay reduced from 2.5s to 0.8s (scraper handles its own timing internally).
- **Kindle Highlights Sync — in-browser banner**: The injected scraper now adds a sticky teal banner inside the Amazon webview: "Kitab is syncing your highlights — please wait. This window will close automatically."
- **Kindle Highlights Sync — persistent status card**: Replaced the single-line progress text with a persistent status card (spinner → checkmark on success, red on error) that stays visible after the browser closes and shows the final result for 5s.
- **Kindle Highlights Sync — cancel feedback**: Closing the browser before sync completes now shows a toast "Sync cancelled — tap Sync to try again" instead of silently resetting the UI.

### Removed
- **Physical Kindle (My Clippings.txt) sync**: Removed the file-upload option entirely. The unmatched review queue (for books that couldn't be auto-matched) has been moved into the main Kindle Highlights Sync card and now applies to online sync results only.

## v2.1.5 — 2026-03-27
### Known Issue
- **Share Extension — native app book identification**: Attempted fix via `api/resolve-url.js` (server-side redirect resolution + `og:title` extraction) did not resolve the issue. Books shared from the Amazon and Goodreads iOS apps still cannot be identified. To be revisited.

## v2.1.4 — 2026-03-27
### Fixed
- **Share Extension modal**: Centred vertically on screen instead of sliding up from the bottom.
- **Share Extension — native app support**: Kitab now appears in the share sheet of the Amazon and Goodreads iOS apps (not just Safari). Activation rule broadened to match plain-text shares; `ShareViewController` extracts Amazon/Goodreads URLs from shared text using `NSDataDetector`, preferring those domains over any other URLs in the text.

## v2.1.3 — 2026-03-27
### Added
- **Share Extension — Smart Book Preview**: Replaced the manual search flow with an instant auto-lookup. Sharing an Amazon or Goodreads page now opens a pre-populated book card (cover, title, author, year, page count, description) via Google Books API. One tap to add to library with status selection (Want to Read / Reading / Read). "Edit details" opens the full form; "Not the right book?" falls back to manual search.

## v2.1.2 — 2026-03-27
### Fixed
- **Kindle Highlights Sync**: Fixed scraper's `postMessage` calls to wrap data in `{ detail: { ... } }` as required by the `@capgo/inappbrowser` Capacitor bridge. Without this, `event.detail` was `undefined` in the listener and all messages were silently dropped.

## v2.1.1 — 2026-03-27
### Fixed
- **Kindle Highlights Sync**: Fixed "Sync Failed" error on Amazon login. Switched from `InAppBrowser.open()` (SFSafariViewController — no JS injection) to `openWebView()` (WKWebView — JS-injectable). Replaced broken `executeScript()` polling (returns `void`, not values) with `addListener('messageFromWebview')` to receive progress and results from the injected scraper via `window.mobileApp.postMessage()`. Login redirects handled gracefully — scraper re-injects on every page load; `window.__kitabRunning` guard prevents double execution.

## v2.1.0 — 2026-03-27
### Added
- **Kindle Highlights Sync (iOS)**: One-tap sync of all Kindle highlights via `read.amazon.com/kp/notebook`. Opens an in-app browser, injects a scraper, extracts highlights across all books, fuzzy-matches to your library, and stores in Supabase. Sign in to Amazon once; session persists for future syncs. Accessible from Settings (iOS only).
- **iOS Share Extension**: Share any Goodreads or Amazon book page from Safari → Kitab appears in the share sheet → Add Book modal opens with the book title pre-filled from the URL.
- **`kitab://` URL scheme**: Registered in Info.plist to support deep links from the Share Extension.

### Changed
- **Offline mode**: Added `networkMode: 'offlineFirst'` to React Query — cached library data now loads immediately when the app is opened offline instead of showing a loading spinner.
- **Offline mode**: Added 5-second timeout on `getSession()` — app no longer hangs indefinitely on initial load when there's no network connection.
- **Offline mode**: Added `startQueueReplay()` — when the device reconnects, all active queries are invalidated and refreshed.
- **Offline mode (web)**: Added `vite-plugin-pwa` for service worker caching of the web app shell — the web app now loads offline.
- **Kindle Highlights**: Updated Settings description to be iOS-friendly (AirDrop flow for physical Kindle users).

### Removed
- **Biometric login**: Removed Face ID / Touch ID unlock entirely. `@aparajita/capacitor-biometric-auth` dependency removed. `NSFaceIDUsageDescription` removed from Info.plist.

## v2.0.4 — 2026-03-25
### Fixed
- **GlobalSearch scroll conflict**: Opening the search overlay now locks the background page using `position: fixed` + scroll position save/restore. Scrolling within search results no longer scrolls the background page on iOS or web.

## v2.0.3 — 2026-03-25
### Fixed
- **Header blocking overlays**: GlobalSearch raised from z-50 to z-[510] and repositioned to `calc(env(safe-area-inset-top) + 72px)` so it always appears below the header, never behind it.
- **Toast notifications blocked**: Toaster now has `containerStyle` with `top: calc(env(safe-area-inset-top) + 72px)` and `zIndex: 9999` — toasts clear the sticky header on all iOS devices including notched models.
- **Modal z-index and positioning**: Modal backdrop raised to z-[250], content to z-[260]. Hardcoded `top: 72px` replaced with `calc(env(safe-area-inset-top) + 72px)` and `maxHeight` updated to account for safe area.
- **Offline banner z-index**: Raised to z-[9990] to guarantee it sits above all other overlays.

### Performance
- **Book card scroll jank**: Removed framer-motion entrance animations (`opacity + y` stagger) from BookCard — 60+ concurrent animations on large libraries were causing frame drops during scroll. Cards now render instantly.
- **React.memo on BookCard, BookRow, BookCover**: Prevents unnecessary re-renders when filters/search change but individual book data hasn't.
- **Dashboard memoization**: `currentlyReading`, `recentlyRead`, `yearBooks`, and `computeStats` all wrapped in `useMemo` — avoids recomputing derived data on every render.
- **BookCover flicker eliminated**: Cover now initializes with the remote URL immediately; native filesystem cache upgrades it in the background only if a cached version exists.
- **React Query gcTime**: Reduced from 7 days to 24 hours — sufficient for offline use, avoids unnecessary memory growth on large libraries.
- **Vite build**: Added `target: 'esnext'` and explicit `minify: 'esbuild'` for faster, smaller builds.

## v2.0.2 — 2026-03-25
### Fixed
- **Haptic feedback (again)**: replaced lazy dynamic-import pattern with direct static imports. The async module caching in the Vite production build was silently failing on device, keeping all plugin references null. Static imports are the correct pattern for Capacitor plugins.

## v2.0.1 — 2026-03-25
### Fixed
- **Haptic feedback**: all haptics were silently broken due to a typo — `@capacitor/haptics` exports `NotificationType`, not `NotificationStyle`. Every success/warning/error notification haptic was a no-op.
- **Star rating haptic**: replaced `selectionChanged()` with `impactLight()` — `selectionChanged` requires a preceding `selectionStart()` call and is designed for continuous scroll interactions, not discrete taps.

## v2.0.0 — 2026-03-25
### iOS Native Overhaul
- **Safe area fix**: header no longer overlaps the iOS status bar — `env(safe-area-inset-top)` applied to the mobile sticky header in Layout.jsx.
- **Scroll polish**: added `-webkit-overflow-scrolling: touch` and `overscroll-behavior-y: contain` for native momentum scrolling; `-webkit-tap-highlight-color: transparent` on all interactive elements; `-webkit-touch-callout: none` on images to suppress long-press context menus.
- **Capacitor config**: `limitsNavigationsToAppBoundDomains: true` prevents accidental navigation to Safari; display name updated to "Kitab".
- **Haptic feedback**: native haptic engine wired to nav taps (light), star ratings (selection), QuickActionsSheet open (medium), add/edit book confirmation (success), DNF/delete actions (warning), TBR drag start (medium). Implemented via `@capacitor/haptics`, no-ops on web.
- **Native cover caching**: book covers fetched and stored to iOS Cache directory via `@capacitor/filesystem`. Library loads instantly with covers even in airplane mode after first load. Web falls back to browser HTTP cache.
- **App icon**: new 1024x1024 icon — teal gradient background, white geometric K lettermark, amber accent dot. Full iOS icon set generated via `@capacitor/assets`.
- **Biometric authentication**: optional Face ID / Touch ID lock via `@aparajita/capacitor-biometric-auth`. Toggle in Settings → Security. Biometrics gates an existing valid Supabase session on cold app open; failed auth signs the user out. Hidden on web.
- **Offline mode**: React Query cache persisted to localStorage (7-day TTL) — library, stats, and dashboard are readable after connectivity drops. `@capacitor/network` monitors real connectivity on device. Offline banner shown across the top of the app. Web app benefits equally from the offline cache.

## v1.9.1 — 2026-03-16
### Fixed
- **Amazon link**: switched from direct `/dp/ISBN10` to ISBN search (`?k=ISBN&i=stripbooks`). ISBN search never 404s — Amazon surfaces the product reliably even for delisted or regional editions. Books without an ISBN fall back to title + author search (unchanged). Removed `toIsbn10()` helper and its IIFE wrapper.
- **Wikipedia fallback**: added a second API tier (fulltext `list=search`) before giving up on obscure titles. Tier 1 still tries an exact title match; Tier 2 runs Wikipedia's fulltext search API; Tier 3 falls back to the `w/index.php?search=` page — so the link is never a dead end.
- **External links spacing**: removed `flex-wrap` and increased gap from `gap-2` to `gap-3` — the three buttons (Amazon, Wikipedia, Check Libby) now stay on one consistent row with even spacing.

## v1.9.0 — 2026-03-16
### Changed
- **Amazon link**: upgraded from ISBN search URL to direct product page. ISBN-13 starting with `978` is algorithmically converted to ISBN-10 and linked as `amazon.com/dp/ISBN10`. ISBN-13 starting with `979` (no ISBN-10 equivalent) and books with no ISBN fall back to title+author search.
- **Wikipedia link**: replaced unreliable `opensearch` API with `action=query` direct title lookup. Searches by book title only (author in the query broke matches), validates `pageid > 0` before upgrading the URL, and falls back to a title-only search URL if no article is found.
- **Google Books link**: removed from external links row (low utility).

## v1.8.9 — 2026-03-16
### Changed
- **BookDetail external links**: Replaced Goodreads link with Amazon and Wikipedia links. Amazon uses ISBN when available (`?k=ISBN&i=stripbooks`) or falls back to title + author search. Wikipedia uses the MediaWiki opensearch API to resolve a direct article URL on load, with a search-results fallback if no article is found.

## v1.8.8 — 2026-03-16
### Added
- **Open Library cover fallback in Enrich Library**: When Google Books returns no cover (or no result at all), the enrichment loop now tries Open Library's search API as a second source — first by ISBN, then by title + author. Open Library has a far larger cover database and requires no API key.
- **Per-book selection in Enrich Library**: Results now show a checkbox per book (checked by default for any book with updates). The "Apply All Updates" button is replaced by "Apply X Selected" showing the live count of selected books. A "Select all / Deselect all" toggle sits next to the results count. Books with no data found have a disabled checkbox and a "No data found" label.

## v1.8.7 — 2026-03-16
### Fixed
- **QuickActionsSheet date picker spacing**: Bottom padding increased to 80px when the "When did you finish?" picker is active, lifting the Confirm button well clear of the bottom nav bar
- **"Add a Book" modal clipped by sticky header**: Modal z-index raised above the mobile top bar (z-210 vs z-150), and top offset changed from 5vh (~42px) to 72px so the modal always clears the sticky "Kitab" header cleanly

## v1.8.6 — 2026-03-16
### Changed
- **Global search now offers "Add to library" on empty results**: The search icon (top bar, all pages) already searched your existing library — it now also shows an "Add it to your library" button when nothing is found, pre-filling the Google Books search with your query. Works identically on Home, Library, TBR, Discover, and Rank.
- **Reverted v1.8.5 Dashboard-specific search**: The per-page search sheet was redundant — the Layout's top-bar search icon already covers all pages globally.

## v1.8.5 — 2026-03-16
### Added
- **Library search from Dashboard**: The search icon in the Dashboard header now searches your existing library (by title, author, or tag) in real-time. If the book isn't found, an "Add it to your library" button opens the Google Books search pre-filled with your query. The Plus icon in the header still opens the Add Book flow directly.

## v1.8.4 — 2026-03-16
### Added
- **Barcode scanning to add books**: Tap the barcode icon in the search input to open a fullscreen camera overlay. Scan the ISBN on a book's back cover — if Google Books returns a single match, BookForm opens pre-filled. Multiple editions are shown in the search list; zero results surface the "Add manually" CTA. Uses `@zxing/browser` for reliable EAN-13/EAN-8 decoding on iOS Safari. Consecutive-read confidence gate (2 identical reads) prevents false triggers.

## v1.8.3 — 2026-03-16
### Fixed
- **Library search empty state**: When a search query returns no results, the library now shows `"[query]" isn't in your library.` with an "Add it to your Library" button that opens the Add Book modal — replaces the previous dead-end generic message

## v1.8.2 — 2026-03-16
### Fixed
- **QuickActionsSheet — date picker cut off**: Sheet container now has `maxHeight: 90vh` and `overflowY: auto`, so the Confirm button is always visible on small screens
- **QuickActionsSheet — iOS scroll lock**: Replaced `overflow: hidden` body lock with the `position: fixed` + scroll-position-save/restore approach that works reliably on iOS Safari
- **TBR swipe/scroll conflict**: Inner card defaults to `touch-action: pan-y`; switches to `touch-action: none` the moment a horizontal axis is confirmed, preventing the list from scrolling while a swipe is in progress; restored on touch end
- **BookSearch empty state**: Zero-results state now shows "Book not in Google Books? Add it manually" button, surfacing the manual-add flow instead of a dead-end message

## v1.8.1 — 2026-03-16
### Added
- **AI Recommendations context badge**: A small info line ("X reviews · Y highlights used for context") now appears above the card stack after recommendations load, confirming which personal data was included in the prompt. Hidden if neither reviews nor highlights were available.

## v1.8.0 — 2026-03-16
### Added
- **AI Recommendations**: Prompt now includes user's review excerpts (4-star+ books) and up to 12 Kindle highlights, giving Claude richer context for personalised picks
- **Reading goal gradient bar**: Progress bar on Dashboard and Stats now uses a warm amber gradient (light → deep) to convey heating-up momentum
- **Finish date prompt**: Marking a book as Finished now shows a month/year picker in the Quick Actions sheet before saving; user can skip to omit the date
- **Logout button**: Settings → Account section with a "Log out" button that ends the session and redirects to login
- **Back button in Settings**: Chevron-left button in the Settings header to navigate back to the previous screen

### Changed
- **Enhanced toasts**: Status-change toasts are now context-specific ("Now reading…", "Finished…!", "Added to TBR", "Did not finish") rather than generic
- **Recommendations toast**: Accepting a rec now toasts ""Title" added to your TBR" (deduped against the library add toast via shared id)
- **Pie chart**: Removed clipped inline slice labels; tooltip now shows white text on dark background with book count formatting

## v1.7.0 — 2026-03-16
### Fixed
- `QuickActionsSheet`: date_finished was stored as YYYY-MM-DD instead of YYYY-MM-01 when marking a book as Read via Quick Actions — now uses correct month+year-only format per schema spec
- `ReviewModal`: dead ternary `setText(hasDraft ? dbReview : dbReview)` simplified to `setText(dbReview)`

### Changed
- `StatCard` icons (Dashboard, Stats): replaced all emoji strings (📚 📄 ⭐ 🔖 📏 📌 🔍 📭) with Lucide SVG icons
- `EmptyState` default icon: replaced `'📚'` fallback with `<BookOpen size={48} />` SVG
- Dashboard: "🎉 Goal achieved!" → CheckCircle SVG + text; "Start a book →" arrow → SVG ArrowRight
- Stats: "🎉 Goal achieved!" → CheckCircle SVG + text; EmptyState icon (📊) → BarChart2 SVG
- Rank: winner overlay `✓` → CheckCircle SVG; `⚔️` home screen → Swords SVG; medal emojis 🥇🥈🥉 → CSS-styled numbered badges
- TBR: "View in library →" arrow → SVG ArrowRight; swipe action emoji icons (📖 🗑) → BookOpen/Trash2 SVGs; empty state (📋) → Bookmark SVG
- BookForm: "Edit/Write Review →" arrow → SVG ArrowRight
- BookSearch: "Can't find it? Add manually →" arrow → SVG ArrowRight
- Recommendations: `← Skip  Add to TBR →` → ChevronLeft/ChevronRight SVGs; "✨" EmptyState → Sparkles SVG; "🎉" done state → CheckCircle SVG
- `StatusBadge`: Unicode dot characters (● ○ ◑ ✕) → CSS-styled colored circles using inline styles
- Settings tag deletion: confirm dialog now includes affected book count (e.g. `Delete "Fiction"? This will remove it from 7 books.`)

## v1.6.14 — 2026-03-12
### Added
- `ReviewModal`: dedicated full-screen review editor with tall textarea, word count, spoiler toggle
- Auto-save to localStorage: debounced 500ms, draft survives app reload with a "restore draft?" banner
- Post-read prompt: after marking a book as Finished (via QuickActionsSheet), a modal prompts to write a review (only if no review exists yet)
- BookDetail: "Write Review" / "Edit Review" button in actions row; "Write a Review" empty state when no review exists; inline "Edit" link in review card header
- BookForm: "Write/Edit Review →" callout in the details tab (replaces the removed review tab)

### Changed
- BookForm: removed the "review" tab — review editing now lives in the dedicated ReviewModal
- QuickActionsSheet: "Write/Edit Review" action opens ReviewModal directly instead of BookForm review tab

## v1.6.13 — 2026-03-12
### Changed
- Replaced Readwise sync with direct `My Clippings.txt` import — free, no token required, fully client-side
- Removed `api/readwise-sync.js` serverless function (no longer needed)
- Added `parseClippings` parser and `clippingHash` dedup for Kindle clippings format
- Settings: `ReadwiseSection` replaced with `ClippingsSection` (file upload UI)
- Supabase: `readwise_id` made nullable, `clipping_hash` column added with unique partial index

## v1.6.12 — 2026-03-12
### Fixed
- Settings: version string was rendering inside `TagRow` (once per tag) and `EnrichLibrary` — moved to single canonical location at bottom of Settings
- Stats: `isThisYear()` used `new Date().getFullYear()` which misclassifies January books in US timezones — now uses `parseInt(dateStr.slice(0, 4))`
- utils: same timezone-unsafe date pattern in `computeStats.booksThisYear` — fixed
- Dashboard: removed redundant `computeStats(books)` call on full unfiltered library
- BookDetail: `HighlightsSection` was declared inside `BookDetail`'s function body via hoisting — caused component remount on every parent re-render, resetting the highlights open/close state. Extracted to module level, `isDark` passed as prop
- BookDetail: duplicate `dark:text-ink-300` in metadata grid classNames
- Discover: removed duplicate local `timeAgo()` function, now imports from utils
- Rank: raw Supabase reset didn't invalidate React Query cache — rankings showed stale data after reset. Added `qc.invalidateQueries`
- Settings: `exportCSV` / `exportJSON` created object URLs without revoking — minor memory leak. Added `URL.revokeObjectURL` after download

## v1.6.11 — 2026-03-12
### Fixed
- Kindle Highlights: replaced `dark:bg-ink-800 / dark:text-ink-100` Tailwind variants with inline styles driven by reactive `isDark` state — fixes invisible highlight text in dark mode

## v1.6.11 — 2026-03-12
### Fixed
- Kindle Highlights: replaced one-shot `isDark` with reactive `useState` + `useEffect` / `MutationObserver` so dark-mode state is accurate and updates on theme change
- Kindle Highlights: switched highlight card colors to inline styles so Tailwind purging cannot strip dark-mode values

## v1.6.9 — 2026-03-08
- Fix: BookDetail Highlights section was missing (v1.6.8 component injection
  had a silent failure) — now correctly appended
- Fix: Highlight quote cards had invisible text in dark mode
  (dark:bg-ink-800 + dark:text-ink-100 mismatch) — changed card background
  to dark:bg-teal-900/20 and text to dark:text-paper-100 for legibility

## v1.6.8 — 2026-03-08
- Hotfix: Dashboard.jsx had invalid `require` call from v1.6.7 that broke
  the Vite/ESM build — caused all book detail modals to stop opening
- Feature: Readwise Highlights Sync
  — /api/readwise-sync.js: Vercel serverless proxy for Readwise v2 API
  — src/hooks/useHighlights.js: Supabase queries + sync orchestration + fuzzy matching
  — Settings: Readwise card with token input, Sync button, last-sync time,
    and unmatched-book review queue with manual link-to-book selector
  — BookDetail: collapsible Kindle Highlights section (hidden if 0 highlights)
  — Sync is idempotent (readwise_id unique key) — safe to re-run anytime
  — Token stored in localStorage only; never written to Supabase

## v1.6.8 — 2026-03-07
- Feature: Readwise Highlights Sync
  — New /api/readwise-sync.js Vercel route proxies Readwise v2 API
  — New src/hooks/useHighlights.js with full sync orchestration + fuzzy matching
  — Settings: Readwise card with token input, Sync button, last-sync timestamp,
    and unmatched-book review queue with manual link-to-book selector
  — BookDetail: new Highlights tab showing all Kindle highlights as styled
    quote cards with inline notes and location numbers
  — Sync is idempotent (readwise_id unique key) — safe to run repeatedly
  — Token stored in localStorage only; never written to Supabase

## v1.6.11 — 2026-03-07
- Fix: TBR drag-to-reorder now works on iOS
  — Replaced PointerSensor with MouseSensor (PointerSensor fires on iOS touch,
    racing with TouchSensor and preventing drag activation)
  — Removed touchAction:pan-y from inner card (parent touch-action was overriding
    touch-none on the drag handle child, blocking dnd-kit from receiving events)

## v1.6.10 — 2026-03-07
- Fix: Scroll lock now works on iOS Safari
  — overflow:hidden replaced with position:fixed + scroll position save/restore
  — Applies to all modals (BookForm, BookSearch, etc.) via Modal component
- Fix: TBR drag-to-reorder restored on iOS
  — Removed touch-pan-y from outer sortable container (was blocking dnd-kit TouchSensor)
  — touch-action:pan-y moved to inner card only, so page scroll still works
  — Drag handle retains touch-none so dnd-kit owns those touch events

## v1.6.8 — 2026-03-07
- Fix: Stats page year filter now timezone-safe (Jan books no longer dropped)
  — isThisYear() replaced new Date().getFullYear() with parseInt(dateStr.slice(0,4))
  — Books Read + Pages Read on Statistics page now match Home Dashboard
- Fix: Modal scroll lock added centrally to Modal component in index.jsx
  — Background page no longer scrollable while any modal is open
- Fix: Duplicate "Shuffle Again" button removed from TBR shuffle modal
- Fix: TBR drag-to-reorder restored on iOS
  — PointerSensor now requires 8px movement before activating (prevents swipe conflict)
  — TouchSensor added with 200ms delay + 8px tolerance for reliable touch drag

## v1.6.7 — 2026-03-07
- Change: Dashboard "At a Glance" now shows current-year (2026) stats only
  — Books Read, Pages Read, Avg Rating all scoped to 2026
  — year badge next to "At a Glance" heading
- Fix: Stats page spacing — consistent gap-4 between cards, pb-8 so last
  section has breathing room above nav bar
- Change: Genre stats replaced with Tag stats everywhere
  — Stats page: pie chart + breakdown now show books per tag for 2026
  — Only tags with ≥1 book in current year are shown
  — computeStats now returns tagBreakdown instead of genreBreakdown
- Change: Date collection simplified — removed "Date Started" entirely
  — "Date Finished" replaced with Month + Year dropdown selects
  — Stored as YYYY-MM-01 in existing date_finished column (no migration needed)
  — All downstream stats (booksPerMonth chart, year filter) still work
  — No more day-level precision; pace stats removed

## v1.6.6 — 2026-03-07
- Feature: Loading screen redesigned — stacked book spines (CSS, no images), Playfair
  wordmark, "your reading life" tagline, animated teal ink-dot pulse
- Feature: Statistics page now scoped to current year (2026) only
  — all stats (books, pages, rating, pace, genres, chart) reflect books finished in 2026
  — year badge next to "Statistics" heading
  — empty state message when no books finished yet this year
  — goal progress now uses year-scoped book count (was already year-scoped)
  — replaced "All time" labels with current year labels throughout

## v1.6.5 — 2026-03-07
- Fix: Discover book covers restored — SessionCard rewritten with proper carousel
  (v1.6.4 regex introduced JSX syntax error that broke cover rendering)
  - New carousel: swipe or tap arrows/dots to navigate between picks
  - Robust image fallback: shows title initials if cover URL fails
  - touch-action: pan-y so page scrolling never conflicts with card swipe
  - "Older Recommendations" collapsible for sessions beyond the top 2
- Fix: Shuffle Again button now uses teal background + white text (legible in dark mode)
  — replaced emoji-only button with icon (Shuffle) + "Shuffle Again" label
- Fix: Global double-tap zoom removed via maximum-scale=1 in viewport meta
- Fix: Global 300ms tap delay removed via touch-action: manipulation on all interactive elements

## v1.6.5 — 2026-03-07
- Fix: Discover book covers restored — SessionCard rewritten with proper carousel
  (v1.6.4 regex introduced JSX syntax error that broke cover rendering)
  - New carousel: swipe or tap arrows/dots to navigate between picks
  - Robust image fallback: shows title initials if cover URL fails
  - touch-action: pan-y so page scrolling never conflicts with card swipe
  - "Older Recommendations" collapsible for sessions beyond the top 2
- Fix: Shuffle Again button now uses teal background + white text (legible in dark mode)
  — replaced emoji-only button with icon (Shuffle) + "Shuffle Again" label
- Fix: Global double-tap zoom removed via maximum-scale=1 in viewport meta
- Fix: Global 300ms tap delay removed via touch-action: manipulation on all interactive elements

## v1.6.4 — 2026-03-07
- Feature: Shuffle modal now has "Shuffle Again" button (picks a different book each time)
- Fix: New TBR books are added to the end of the list, not the top
- Fix: Discover carousel swipe no longer fights with page scroll (touch-action: pan-y)
- Perf: Nav bar tap is now instant on iOS (touch-action: manipulation removes 300ms delay)
- Perf: Book grid animations 2x faster (stagger 0.03→0.01, duration 0.3→0.15)
- Perf: React Query staleTime 10min, gcTime 30min — pages load from cache instantly

## v1.6.4 — 2026-03-07
- Feature: Shuffle modal now has "Shuffle Again" button (picks a different book each time)
- Fix: New TBR books are added to the end of the list, not the top
- Fix: Discover carousel swipe no longer fights with page scroll (touch-action: pan-y)
- Perf: Nav bar tap is now instant on iOS (touch-action: manipulation removes 300ms delay)
- Perf: Book grid animations 2x faster (stagger 0.03→0.01, duration 0.3→0.15)
- Perf: React Query staleTime 10min, gcTime 30min — pages load from cache instantly

## v1.6.3 — 2026-03-07
- Change: TBR left swipe now removes book from library entirely (was: mark as done)
  — confirm banner says "Remove from library entirely?" before firing
  — uses useDeleteBook (permanent delete, not status change)
- Feature: Quick Actions now shows full status picker from any context
  — "Status: Currently Reading" row expands to show all 4 statuses
  — auto-sets date_finished when changing to Finished
  — current status marked, can't be re-selected

## v1.6.2 — 2026-03-07
- Fix: Auto-zoom on Discover textarea (iOS zooms inputs <16px font-size; set explicit 16px)
- Fix: Quick Actions menu item text was invisible (now wrapped in explicit <span> with concrete color)
- Fix: Swipe visual feedback not showing (inner card ref now separate from outer container ref)
- Fix: Swipe now shows confirm banner before executing — tap Confirm or Cancel

## v1.6.1 — 2026-03-07
- Fix: Shuffle modal now centered on screen (was rendering too low)
- Fix: Swipe animation no longer janky — swipe offset now written directly to DOM via ref instead of React state, eliminating per-pixel re-renders
- Swipe background tint/label animates smoothly at threshold

# Kitab — Changelog

All changes since inception, in reverse chronological order.

---

## v1.6.0 — March 2026
*Quick Actions via long press*

- **Long press any book** — hold a book card (Library grid or TBR list) 500ms to open a Quick Actions bottom sheet
- **Quick Actions**: Add/Edit Tags, Write/Edit Review, Rate (inline star picker), Move to Currently Reading / TBR
- **iOS context menu suppressed** — `onContextMenu` + `WebkitTouchCallout: none` block the system "Open in New Tab" popup
- **Swipe + long press coexist on TBR** — 8px movement threshold cancels long-press timer; swipe gestures are unaffected

---


## v1.6.0 — March 2026
*Quick Actions via long press*

- **Long press any book** — hold a book card (Library grid or TBR list) 500ms to open a Quick Actions bottom sheet
- **Quick Actions**: Add/Edit Tags, Write/Edit Review, Rate (inline star picker), Move to Currently Reading / TBR
- **iOS context menu suppressed** — `onContextMenu` + `WebkitTouchCallout: none` block the system "Open in New Tab" popup
- **Swipe + long press coexist on TBR** — 8px movement threshold cancels long-press timer; swipe gestures are unaffected

---


## v1.6.0 — March 2026
*Quick Actions via long press*

- **Long press any book** — hold a book card (Library grid or TBR list) 500ms to open a Quick Actions bottom sheet
- **Quick Actions**: Add/Edit Tags, Write/Edit Review, Rate (inline star picker), Move to Currently Reading / TBR
- **iOS "Open in New Tab" suppressed** — `onContextMenu` prevention + `WebkitTouchCallout: none` block the system context menu
- **Swipe + long press coexist on TBR** — 8px movement threshold cancels long-press so swipe gestures are unaffected
- **Bug fix**: reverted broken v1.6.0 attempt that had invalid duplicate import syntax

---


## v1.5.4 — March 2026
*Discover scroll conflict fix*

- **Discover: swipe vs. scroll conflict resolved** — card deck now uses `touch-action: pan-y` so the browser owns vertical scrolling natively; horizontal swipe axis is locked only after 8px of movement confirms the gesture is lateral, preventing accidental card swipes while scrolling the page

---


## v1.5.3 — March 2026
*Discover layout fixes*

- **Card perfectly centered** — book cover card is now explicitly centered at fixed width, fully decoupled from the session card padding
- **"Why you'll love it" full width** — reason box now spans the full session card width for a more comfortable reading layout
- **Bottom spacing** — added consistent padding below the session list so the last recommendation clears the nav bar

---


## v1.5.2 — March 2026
*Discover and Rank UI fixes*

- **Discover: modal scroll** — book detail modal now has a fixed height cap; expanding the description scrolls within the modal rather than growing it; X button always accessible
- **Discover: card centered** — recommendation card art properly centered on screen
- **Rank: bottom gap** — added padding below the Rankings list so the Keep Ranking button clears the nav bar

---


## v1.5.1 — March 2026
*Polish pass on v1.5.0 features*

- **Shuffle Pick: Pick Again** — modal now has a "Pick Again" button to reshuffle without closing
- **Rank: Back button** — "Back" link at the top of the Rankings view returns to the main Rank page
- **Discover: recent vs. older split** — sessions from the last 48 hours are expanded by default; older sessions are collapsed under an "Older Recommendations" toggle
- **Discover: expand/collapse icon** — chevron icon on each session header makes expand/collapse behavior explicit
- **Discover: centered card** — recommendation card art is now centered on screen

---


## v1.5.0 — March 2026
*TBR shuffle, Discover card deck, Rank animation*

### New Features
- **Shuffle Pick (TBR)** — new button at the top of TBR randomly surfaces one book from your list in a popup; great for when you can't decide what to read next
- **Discover swipeable card deck** — each recommendation session now displays as an interactive card stack instead of a scrollable list; swipe left/right (or use arrow buttons) to flip through picks; dot indicators show position in the deck
- **Discover card actions** — X button (top-left of card) removes the recommendation with a confirm prompt; checkmark (top-right) adds to TBR with a confirm prompt; tapping the cover opens the full book detail modal
- **Rank reveal animation** — rankings list now builds from the bottom up with a staggered slide-in animation each time results are shown

### Changes
- **TBR buttons removed** — "Reading" and "Done" action buttons removed from TBR rows; swipe gestures are now the primary interaction (swipe right = start reading, swipe left = remove)
- **Discover "Why it's recommended"** — reason text now lives below the active card and animates in/out as you swipe between picks

---

## v1.4.0 — March 2026 (Current)
*Mobile polish, performance, and UX refinement sprint*

### New Features
- **TBR swipe gestures** — swipe right to move to Currently Reading, swipe left to remove from TBR; both directions show a confirmation prompt
- **Tap nav icon to scroll to top** — tapping the active nav icon from any page smoothly scrolls back to the top
- **Collapsible tags in Library filters** — tags are hidden behind a collapsible toggle to prevent the filter panel from growing unwieldy as tag count increases; shows active tag count badge when collapsed
- **Discover: Recent vs. Older sessions** — recommendations split into "recent" (past 48 hours, shown by default) and "older" (collapsed behind a toggle) to declutter the Discover page
- **App version number** — displayed at the bottom of Settings (v1.4.0)

### Fixes & Improvements
- **Mobile auto-zoom disabled** — all inputs, selects, and textareas set to `font-size: 16px` to prevent iOS auto-zoom on focus; applied globally in CSS and patched individually in GlobalSearch, TagInput, BookForm, and BookSearch
- **Edit Book modal layout** — cover column narrowed, Year/Pages fields given compact fixed widths, everything fits without horizontal scrolling on mobile
- **Review tab** — replaced MDEditor (desktop-optimized rich text editor) with a simple `<textarea>` that is much easier to type in on mobile
- **Library overview bottom gap** — added padding below the Library Overview card in Settings so it clears the nav bar properly
- **TBR bottom gap** — added padding below the last TBR item for visual consistency with gaps between items
- **Nav bar z-index** — raised BottomNav to `z-[200]` and added `isolation: isolate` to the scroll container to prevent Framer Motion animated elements from bleeding over the nav bar during scroll
- **BookCard performance** — wrapped in `React.memo`, animation stagger capped at 9 items, entry duration reduced to 0.2s
- **BookCover lazy loading** — added `loading="lazy"` and `decoding="async"` to all cover images

---

## v1.3.0 — March 2026
*AI-powered Discover rebuild*

### New Features
- **LLM-powered recommendations** — Discover feature completely rebuilt from scratch; Claude Haiku generates 5 personalized book recommendations per session
- **Four recommendation modes** — Vibe (✨ mood/atmosphere match), Author (✍️ similar authors), Fresh (🌍 outside usual genres), Favorites (⭐ based on top-rated books)
- **Google Books verification** — every AI recommendation is verified against Google Books before being shown; hallucinated or unverifiable titles are filtered out automatically
- **Session history** — all recommendation sessions saved to Supabase and displayed as collapsible cards on the Discover page
- **Per-book delete** — individual books can be removed from a session without deleting the whole session; deleting the last book removes the session
- **Vercel API proxy** — serverless function at `/api/recommend` holds the Anthropic API key server-side so it is never exposed to the client
- **Desktop two-column layout** — sticky query panel on the left, session history on the right; single-column on mobile with inline query flow

### Fixes
- Kitab logo in header and sidebar converted to home links
- Mobile modal centering fixed (iOS scroll lock, safe-area padding, `position: fixed` scroll restore)
- Duplicate panel bug on mobile fixed

---

## v1.2.0 — March 2026
*Discover v1 (algorithm-based), Libby integration, and UI polish*

### New Features
- **Discover feature (v1)** — three-section recommendation engine: books by similar authors, genre-matched suggestions, and stretch picks outside usual genres; powered by Google Books and Open Library APIs
- **Book preview modal** — tapping a recommendation shows cover, description, author, and publication year before adding to TBR
- **Check Libby button** — available on every book detail and recommendation; links directly to the book's availability on OverDrive/Libby using a configurable library slug in Settings
- **Discover quality improvements** — genre detection, deduplication across sections, quality filtering (excludes study guides/omnibus editions), manual refresh button

---

## v1.1.0 — March 2026
*Dark mode, global search, ELO persistence, and library polish*

### New Features
- **Dark mode** — set as the default theme; toggle available in Settings
- **Global search** — magnifying glass icon in the header opens a full-screen search overlay; searches across titles, authors, tags, and ISBNs across the entire library
- **ELO rankings synced to Supabase** — Rank battle results now persist across devices and sessions
- **Library scope change** — TBR books removed from the main Library view and managed exclusively through the TBR page

### Fixes & Improvements
- Invisible text bugs fixed (white text on white background in light mode)
- General UI polish across cards, spacing, and typography
- Discover banner removed from the Home/Dashboard page

---

## v1.0.0 — March 2026
*Initial launch*

### Core Features
- **Authentication** — email/password sign-in and sign-up via Supabase Auth
- **Library management** — add, edit, and delete books; track status (Read, Currently Reading, TBR, Did Not Finish)
- **Book search** — search Google Books by title, author, or ISBN to add books with cover art and metadata auto-filled
- **Manual book entry** — add books not found in Google Books with custom cover colour presets
- **Google Books enrichment** — batch-enrich existing library entries missing covers, page counts, or descriptions
- **Star ratings** — 0.5-step ratings (0–5) on every book
- **Reviews and notes** — rich text review field with optional spoiler flag
- **Reading dates** — log date started, date finished, and current page for in-progress books
- **Tags** — create and manage a custom tag taxonomy; tag any book; filter library by tags
- **TBR list** — dedicated To Be Read page with drag-and-drop reordering to prioritize your queue
- **Rank (ELO)** — head-to-head pairwise battle system to rank your read books; ELO scores calculated and persisted
- **Reading statistics** — dashboard with pages read, books per year, genre distribution, rating breakdown, and reading pace
- **Home dashboard** — currently reading shelf, recent activity, quick-add prompt
- **Goodreads export** — export your full library as a Goodreads-compatible CSV
- **CSV import** — import books from a CSV file
- **Settings** — Libby slug configuration, tag management, enrichment tool, import/export, library overview stats
- **Mobile-first design** — bottom navigation, responsive grid/list views, iOS momentum scrolling
- **Responsive layout** — collapsible sidebar on desktop, bottom nav on mobile
- **Grid and list views** — toggle between grid (cover art) and list (compact rows) in the Library
- **Library filters** — filter by status, tags, and sort by date read, date added, title, author, rating, or page count

---

*Built with React + Vite, Tailwind CSS, Framer Motion, Supabase (Postgres + Auth + RLS), Claude Haiku, Google Books API, Vercel.*

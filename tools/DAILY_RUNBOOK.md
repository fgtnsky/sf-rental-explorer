# Daily rental news: runbook

Run every morning by the scheduled task "sf-rental-daily-news". Repo: `~/Downloads/sf-rental-explorer`
(public GitHub Pages site https://fgtnsky.github.io/sf-rental-explorer/). Today's date comes from the system clock.

## Ground rules
- Browse only with Claude in Chrome (the user's Chrome). Zillow blocks other browsers. Open your own tab, close it at the end.
- Read listing pages only. Never contact landlords, apply, sign in, save searches or fill forms. Decline optional cookies.
- If Zillow shows a "press & hold" / human check, or Chrome is not connected: stop, change nothing, and say so in the summary.
- Only edit `data/news.js` (daily) and `data/offzillow.js` (Mondays). Commit and push only those files.

## The user's requirements
Hard: 750+ sq ft · $5,000–$12,000/mo · in-unit washer/dryer · parking · available on or before Jan 7 2027
(after that date, use "within 4 weeks of today") · condo, townhouse or house (not units in big rental buildings) ·
in a neighborhood scoring 62+ by default weights:
`potrero_n bernal innerrich telegraph duboce noe castro missiondolores mbay dogpatch cole glenpark chinatown pacheights presheights alamo lonemtn doloresheights valencia`.
Interior must not look old; good light, layout, ceilings (judge from photos).
Preferences: good view, decent size, quality finishes, good neighbors, plus the site's criteria.

## A. Daily news (every day)
1. In Chrome, open this search (Days on Zillow = 1, all filters) and wait ~4 s:
   run in the tab:
   ```js
   const v=x=>({value:x});const q={pagination:{},isMapVisible:true,isListVisible:true,usersSearchTerm:'San Francisco, CA',regionSelection:[{regionId:20330,regionType:6}],filterState:{fr:v(true),fsba:v(false),fsbo:v(false),nc:v(false),auc:v(false),fore:v(false),lau:v(true),parka:v(true),mp:{min:5000,max:12000},sqft:{min:750},apa:v(false),mf:v(false),manu:v(false),land:v(false),doz:v('1')}};location.href='https://www.zillow.com/san-francisco-ca/rentals/?searchQueryState='+encodeURIComponent(JSON.stringify(q))
   ```
2. Read results: `JSON.parse(document.getElementById('__NEXT_DATA__').textContent).props.pageProps.searchPageState.cat1.searchResults.listResults`
   (fields: zpid, detailUrl, unformattedPrice, area, address, latLong, hdpData.homeInfo.homeType). Count = `scanned`.
3. Drop: building listings (detailUrl contains `/apartments/` or `/b/`, or the address starts with a building name before the street number),
   zpids already in `data/listings.js` (match by URL) or in `data/news.js`.
4. Find each remaining listing's neighborhood: save `[{"id":zpid,"lat":..,"lng":..}]` to a scratch file and run
   `python3 tools/which_area.py <file>`; keep only ids it marks `KEEP`.
5. For each kept listing open its page and read
   `gdpClientCache` → `property` (price, bedrooms, bathrooms, livingArea, resoFacts.atAGlanceFacts for Date available /
   Parking / Laundry, description). Check every hard requirement; drop failures (e.g. "no parking", shared laundry, late date).
6. Look at the first 12 photos: replace the page body with a 4-column grid of
   `property.responsivePhotos[i].mixedSources.jpeg` (≈576px) images, wait 2.5 s, screenshot. Judge light, ceilings, layout, finish age, view.
7. Score **fit** 0–100: finish quality & interior age 30 · light & ceilings 20 · size (750→15 pts at 1,500+) 15 · view 15 ·
   value vs. area rent 10 · extras (pets, AC, outdoor space, private garage) 10. Keep items with fit ≥ 60.
8. Update `data/news.js`: move the old `latest.items` into the front of `recent` (each with `label` = old latest label),
   drop `recent` entries older than 14 days, then write the new `latest` {date, label "Mon D, YYYY", window "posted <yesterday>–<today>",
   scanned, inAreas, note, items:[{z, area, t, u, p, s, a, pk, fit, f:[features], why, con}]}. Write plain, specific "why" and "con".
   If nothing qualifies, `items: []` and a one-line note saying why (e.g. "3 new homes, all outside your neighborhoods").

## B. Beyond Zillow (Mondays only)
1. `python3 tools/offzillow_scan.py > <scratch>/pm.json` (property managers; keep only in-unit laundry that pass).
2. Zumper in Chrome: `https://www.zumper.com/condos-for-rent/san-francisco-ca?min-square-feet=750` and
   `/houses-for-rent/...` (+ `&page=2`). Read `window.__PRELOADED_STATE__.currentSearch.listables.listables[i]._data`
   (address, lat, lng, min_price, min_square_feet, date_available, url). Keep $5k–12k.
3. Apartments.com in Chrome: `https://www.apartments.com/houses-townhomes/san-francisco-ca/5000-to-12000/` (scroll to load).
   Address = each card's link slug. Geocode addresses with `python3 tools/which_area.py --geocode <file>`.
4. Keep only 62+ neighborhoods. For each, check Zillow: open `https://www.zillow.com/homes/<address>_rb/` and read
   `property.homeStatus`; drop anything `FOR_RENT` on Zillow.
5. Open each remaining listing, check requirements, look at photos, score fit as above. Unknown laundry/parking/date → keep with a `flag`.
6. Rewrite `data/offzillow.js` (checked date, scanned summary, items, notes). Remove homes no longer listed.

## C. Publish
```
cd ~/Downloads/sf-rental-explorer && node -e 'for(const f of ["data/news.js","data/offzillow.js"])new Function(require("fs").readFileSync(f,"utf8"))'
git add data/news.js data/offzillow.js && git commit -m "Daily rental news <date>" && git push
```
(The node check must pass before committing. End the commit message with the Co-Authored-By line used in this repo's history.)
Close your Chrome tab. Summary: date, scanned count, picks with fit scores, anything skipped and why.

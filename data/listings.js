/* Hand-picked Zillow rentals, checked 2026-12-08 in a browser.
   Hard filters: 750+ sq ft, $5,000-$12,000/mo, in-unit washer/dryer, parking, available by Jan 7 2027.
   Then ranked by photos (light, ceilings, layout, how new the interior looks), views, size and quality.
   Items with `flag` miss one requirement and are shown last. Listings change fast: re-check before acting. */
const LISTINGS = {
  checked: "Dec 8, 2026",
  areas: {
    noe: [
      {t:"541 Duncan St", u:"https://www.zillow.com/homedetails/541-Duncan-St-San-Francisco-CA-94131/15182758_zpid/",
       p:"$11,500", s:"House · 3 bd / 2 ba · 1,687 sq ft", a:"Dec 17", pk:"Garage + driveway",
       n:"Hilltop on a quiet dead-end street with panoramic bay and skyline views; very bright. Furnished. Kitchen is clean but 2000s maple/granite. No pets."}
    ],
    potrero_n: [
      {t:"Sage at Potrero · PH #728", u:"https://www.zillow.com/apartments/san-francisco-ca/sage-at-potrero/CjxJwW/",
       p:"$7,894", s:"Apartment · 2 bd / 2 ba · 1,089 sq ft", a:"Now", pk:"Building garage (confirm cost)",
       n:"New building, floor-to-ceiling windows, quartz and wood-tone finishes, roof decks and gym. Also #501 (979 sq ft, $6,724, now) and #532 (957 sq ft, $7,334)."},
      {t:"210 Arkansas St #350", u:"https://www.zillow.com/homedetails/210-Arkansas-St-350-San-Francisco-CA-94107/466537288_zpid/",
       p:"$8,200", s:"Apartment · 2 bd / 2 ba · 1,064 sq ft", a:"Dec 21", pk:"Attached garage",
       n:"New luxury building: floor-to-ceiling windows, Bosch kitchen, central AC, walk-in closet. Views over the courtyard, not the city. Dogs OK."},
      {t:"2240 20th St", u:"https://www.zillow.com/homedetails/2240-20th-St-San-Francisco-CA-94107/15149954_zpid/",
       p:"$9,000", s:"House · 3 bd / 1.5 ba · 1,795 sq ft", a:"Now", pk:"Attached garage",
       n:"Freshly renovated: gray shaker kitchen with subway tile, fireplace, wood floors, shutters. Bright, normal ceilings. No pets."},
      {t:"451 Kansas St #566", u:"https://www.zillow.com/homedetails/451-Kansas-St-UNIT-566-San-Francisco-CA-94107/89239015_zpid/",
       p:"$5,950", s:"Condo · 2 bd / 2 ba · 932 sq ft", a:"Dec 15", pk:"Attached garage",
       n:"Top floor, clean modern finishes, dark wood floors, above Whole Foods. Smallest of the picks but best value. No pets."}
    ],
    bernal: [
      {t:"115 Ripley St", u:"https://www.zillow.com/homedetails/115-Ripley-St-115-San-Francisco-CA-94110/466834500_zpid/",
       p:"$9,800", s:"Home · 4 bd / 4 ba + office · 2,875 sq ft", a:"Dec 15", pk:"Attached garage",
       n:"Huge; wall of windows, views, deck, fireplace, updated kitchen. Baths are updated but plain. Cats and small dogs OK."},
      {t:"220 Kingston St", u:"https://www.zillow.com/homedetails/220-Kingston-St-San-Francisco-CA-94110/2104126840_zpid/",
       p:"$5,600", s:"Apartment · 2 bd / 2 ba · 1,252 sq ft", a:"Now", pk:"Garage",
       n:"Top floor with a balcony and big downtown/bay views. Interior is darker and older: cherry cabinets, gray walls."},
      {t:"199 Tiffany Ave #402", u:"https://www.zillow.com/homedetails/199-Tiffany-Ave-APT-402-San-Francisco-CA-94110/79844711_zpid/",
       p:"$6,200", s:"Condo · 2 bd / 2 ba · 1,118 sq ft", a:"Jan 12 (flexible)", pk:"Garage", flag:"Available Jan 12, after your Jan 7 cutoff (owner says flexible)",
       n:"Sunny top floor, Twin Peaks views, gas fireplace, updated kitchen. Pets OK."},
      {t:"3606 Folsom St", u:"https://www.zillow.com/homedetails/3606-Folsom-St-San-Francisco-CA-94110/15161970_zpid/",
       p:"$8,950", s:"House · 3 bd / 2 ba · 1,810 sq ft", a:"Jan 10", pk:"Attached garage", flag:"Available Jan 10, after your Jan 7 cutoff",
       n:"Fully remodeled modern interior with skylights, private primary suite, small yard. Small dogs OK."}
    ],
    innerrich: [
      {t:"578 18th Ave", u:"https://www.zillow.com/homedetails/578-18th-Ave-San-Francisco-CA-94121/15095207_zpid/",
       p:"$11,500", s:"Flat · 4 bd / 2.5 ba · 2,100 sq ft", a:"Dec 26", pk:"Attached garage",
       n:"Very bright Edwardian: high ceilings, arched windows, hardwood, sunroom onto a private deck. Newly remodeled kitchen and baths."},
      {t:"4918 California St #1", u:"https://www.zillow.com/homedetails/4918-California-St-APT-1-San-Francisco-CA-94118/2108900372_zpid/",
       p:"$5,950", s:"Apartment · 2 bd / 1 ba · 800 sq ft", a:"Now", pk:"Attached garage",
       n:"Nicely remodeled, bright bay window, shaker kitchen. Only one bath and just over 750 sq ft. Cats and small dogs OK."}
    ],
    dogpatch: [
      {t:"2002 3rd St #202", u:"https://www.zillow.com/homedetails/2002-3rd-St-APT-202-San-Francisco-CA-94107/80734871_zpid/",
       p:"$7,975", s:"Condo · 2 bd / 2 ba · 1,396 sq ft", a:"Now", pk:"1 garage space",
       n:"Architect-designed tri-level corner loft (2002): soaring barrel ceilings, polished concrete with radiant heat, two decks. Furnished."},
      {t:"Brick + Iron Lofts · #E502", u:"https://www.zillow.com/apartments/san-francisco-ca/brick-+-iron-lofts-at-dogpatch/CkBCWK/",
       p:"$7,776", s:"Loft · 2 bd / 2 ba · 984 sq ft", a:"Dec 27", pk:"Building garage (confirm cost)",
       n:"Industrial lofts with big windows and modern kitchens; rooftop deck with bay views. Also #W103 (989 sq ft, $7,834, now, ground floor)."},
      {t:"901 Tennessee St · #102", u:"https://www.zillow.com/b/901-tennessee-san-francisco-ca-CmPfF4/",
       p:"$6,195", s:"Apartment · 2 bd / 2 ba · 980 sq ft", a:"Now", pk:"Building parking (confirm)",
       n:"Brand-new building, bright with light oak floors. Also #405 (887 sq ft, Dec 15) and #301 (869 sq ft) at $6,200. Few photos so far."},
      {t:"Windsor at Dogpatch · #412", u:"https://www.zillow.com/apartments/san-francisco-ca/windsor-at-dogpatch/Ck44Pk/",
       p:"$5,765", s:"Loft · 2 bd / 1 ba · 1,110 sq ft", a:"Jan 4", pk:"Building garage (confirm cost)",
       n:"Double-height lofts with tall windows. Some units have older-looking cabinets. Also #118 (2/2, 1,027 sq ft, $6,400, now)."},
      {t:"1280 Minnesota St #103", u:"https://www.zillow.com/homedetails/1280-Minnesota-St-APT-103-San-Francisco-CA-94107/119584682_zpid/",
       p:"$6,200", s:"Condo · 2 bd / 2 ba · 1,125 sq ft", a:"Dec 15", pk:"Garage, 2 cars",
       n:"Modern and bright with a chef's kitchen and private patio. Ground floor, so no view. No pets."}
    ],
    pacheights: [
      {t:"1770 Broadway #402", u:"https://www.zillow.com/apartments/san-francisco-ca/broadway-crown-towers-apartments/Cgw6f9/",
       p:"$6,995", s:"Apartment · 1 bd / 1 ba · 900 sq ft", a:"Now", pk:"Building parking (confirm)",
       n:"Remodeled corner unit with bay and Alcatraz views, hardwood, marble kitchen. Some photos look virtually staged."},
      {t:"1700 California St · #0806", u:"https://www.zillow.com/apartments/san-francisco-ca/1700-california-street/CjjXmJ/",
       p:"$7,439", s:"Apartment · 2 bd / 2.5 ba · 1,195 sq ft", a:"Dec 21", pk:"Building parking (confirm)",
       n:"Renovated high-rise units with city views and new gray/white kitchens. On the Van Ness edge of Pac Heights. Also #0907 (1 bd, 753 sq ft, $6,464, now)."}
    ]
    ,
    mbay: [
      {t:"Madrone #1002 (420 Mission Bay Blvd N)", u:"https://www.zillow.com/homedetails/420-Mission-Bay-Blvd-N-UNIT-1002-San-Francisco-CA-94158/116089720_zpid/",
       p:"$10,500", s:"Condo · 2 bd / 2 ba · 1,492 sq ft", a:"Now", pk:"Attached garage",
       n:"10th floor with sweeping bay views, floor-to-ceiling windows, central AC, balcony. Modern, if a bit dark-toned. No pets."},
      {t:"Azure · #T-1501", u:"https://www.zillow.com/apartments/san-francisco-ca/azure/65Xp8V/",
       p:"$7,190", s:"Apartment · 2 bd / 2 ba · 1,037 sq ft", a:"Dec 15", pk:"Building garage (confirm cost)",
       n:"Waterfront high-rise, 15th floor, floor-to-ceiling windows and balcony. Also #T-0409 (1,154 sq ft, $6,571, Dec 14) and lower floors from $6,116."},
      {t:"480 Mission Bay Blvd N · #534", u:"https://www.zillow.com/b/480-mission-bay-blvd-n-san-francisco-ca-ChKzCP/",
       p:"$8,500", s:"Condo · 2 bd · 1,250 sq ft", a:"Now", pk:"Building garage (confirm)",
       n:"Modern condo building, big windows, gray-and-white finishes. Also #639 (1,593 sq ft, $11,500, now) and #203 (1,200 sq ft, $8,000, Dec 19)."},
      {t:"Channel Mission Bay · #305", u:"https://www.zillow.com/apartments/san-francisco-ca/channel-mission-bay/5XjKrx/",
       p:"$6,648", s:"Apartment · 2 bd / 2 ba · 963 sq ft", a:"Now", pk:"Building garage (confirm cost)",
       n:"Bright modern units with big windows and dark-wood kitchens. Also #458 (985 sq ft, $6,515, Dec 12)."},
      {t:"Venue · #310 (1155 4th St)", u:"https://www.zillow.com/apartments/san-francisco-ca/venue-apartments/5XjKYs/",
       p:"$6,893", s:"Apartment · 2 bd / 2 ba · 1,047 sq ft", a:"Jan 1", pk:"Building garage (confirm cost)",
       n:"Clean but ~2010 finishes; some units have small patios. Strata next door is similar (#322, 1,113 sq ft, $7,179, now)."},
      {t:"Mission Bay by Windsor · #324", u:"https://www.zillow.com/apartments/san-francisco-ca/mission-bay-by-windsor/CmPfSc/",
       p:"$7,158", s:"Apartment · 2 bd / 2 ba · 994 sq ft", a:"Jan 7", pk:"Building garage (confirm cost)", flag:"Available Jan 7 exactly, not before",
       n:"Bright modern units with light wood and quartz."}
    ],
    telegraph: [
      {t:"101 Lombard St · #119", u:"https://www.zillow.com/b/101-lombard-st-san-francisco-ca-Cm38m8/",
       p:"$5,500", s:"Condo · 1 bd · 1,056 sq ft", a:"Now", pk:"Building garage (confirm)",
       n:"Renovated units with bay and Coit Tower views, balconies, building pool. A 3 bd / 1,790 sq ft unit is also listed at $11,950, available now."}
    ],
    duboce: [
      {t:"2247 15th St", u:"https://www.zillow.com/homedetails/2247-15th-St-San-Francisco-CA-94114/15143668_zpid/",
       p:"$9,750", s:"Condo · 3 bd / 2 ba · 1,455 sq ft", a:"Now", pk:"1 open parking space",
       n:"Grand remodeled Edwardian: soaring ceilings, tall windows, fireplace, refinished hardwood. Laundry is listed as both in-unit and in-basement, so confirm. Some photos virtually staged."},
      {t:"400 Duboce Ave · #219", u:"https://www.zillow.com/apartments/san-francisco-ca/400-duboce-avenue/5XjKzX/",
       p:"$6,590", s:"Apartment · 2 bd / 1 ba · 821 sq ft", a:"Now", pk:"Building parking (confirm)",
       n:"Classic building, freshly refreshed: bright rooms, hardwood, new white kitchen. Pet-friendly."}
    ],
    castro: [
      {t:"37 Grand View Ter", u:"https://www.zillow.com/homedetails/37-Grand-View-Ter-San-Francisco-CA-94114/61288403_zpid/",
       p:"$7,000", s:"Condo · 2 bd / 2 ba · 1,127 sq ft", a:"Now", pk:"Attached garage",
       n:"Top floor on a quiet cul-de-sac overlooking Kite Hill. Freshly remodeled kitchen and baths, gas fireplace. Cats and small dogs OK."},
      {t:"4351 17th St", u:"https://www.zillow.com/homedetails/4351-17th-St-San-Francisco-CA-94114/15128345_zpid/",
       p:"$6,500", s:"Condo · 2 bd / 1 ba + bonus room · 1,230 sq ft", a:"Now", pk:"Garage",
       n:"Full-floor Edwardian in Corona Heights with Twin Peaks views, lots of light, updated kitchen and bath. Cats OK."},
      {t:"4332 20th St", u:"https://www.zillow.com/homedetails/4332-20th-St-San-Francisco-CA-94114/2081279000_zpid/",
       p:"$8,100", s:"Flat · 2 bd / 1 ba · 1,000 sq ft", a:"Jan 17", pk:"Off-street", flag:"Available Jan 17, after your Jan 7 cutoff",
       n:"Furnished Victorian flat with views, modern kitchen, backyard with hot tub. Flexible lease."}
    ],
    lonemtn: [
      {t:"43 Barcelona Ave", u:"https://www.zillow.com/homedetails/43-Barcelona-Ave-San-Francisco-CA-94115/2053863065_zpid/",
       p:"$8,995", s:"Flat · 3 bd / 2 ba · 1,800 sq ft", a:"Now", pk:"1 garage space",
       n:"Renovated top floor with sweeping views from Sutro Tower to the Golden Gate Bridge and ocean. Very bright, hardwood, gas fireplace."},
      {t:"704 Arguello Blvd", u:"https://www.zillow.com/homedetails/704-Arguello-Blvd-704-San-Francisco-CA-94118/466528550_zpid/",
       p:"$6,697", s:"Flat · 2 bd / 1 ba · 1,325 sq ft", a:"Now", pk:"Garage with EV charging",
       n:"Renovated: gray shaker kitchen, glass-shower bath, hardwood, sunny living room with fireplace. Pets OK."},
      {t:"16 Loyola Ter", u:"https://www.zillow.com/homedetails/16-Loyola-Ter-San-Francisco-CA-94117/2071206704_zpid/",
       p:"$8,380", s:"Flat · 3 bd / 2 ba · 1,275 sq ft", a:"Now", pk:"Attached garage",
       n:"Renovated first-floor flat with built-ins and fireplace. Some rooms look dim in photos. No pets."}
    ],
    valencia: [
      {t:"555 Bartlett St #310", u:"https://www.zillow.com/homedetails/555-Bartlett-St-APT-310-San-Francisco-CA-94110/111927370_zpid/",
       p:"$5,000", s:"Condo · 2 bd / 2 ba · 885 sq ft", a:"Now", pk:"Attached garage",
       n:"Modern 2000s building, bright and clean, city views from the roof. Furnished or unfurnished. No pets."},
      {t:"341 Bartlett St", u:"https://www.zillow.com/homedetails/341-Bartlett-St-San-Francisco-CA-94110/2098709454_zpid/",
       p:"$7,000", s:"Flat · 2 bd / 1 ba · 1,768 sq ft", a:"Now", pk:"Attached garage",
       n:"Big upper railroad flat with bay windows and refinished hardwood. Fresh paint, but finishes are older. Pets OK."}
    ],
    glenpark: [
      {t:"931 Bosworth St #A", u:"https://www.zillow.com/homedetails/931-Bosworth-St-APT-A-San-Francisco-CA-94131/15185700_zpid/",
       p:"$5,500", s:"Condo · 2 bd / 2 ba · 1,194 sq ft", a:"Dec 15", pk:"Attached garage",
       n:"Newly painted with an updated white kitchen and small deck, near BART. 1980s condo; photos are a bit dim. No pets."}
    ],
    presheights: [
      {t:"3401 Clay St · #301", u:"https://www.zillow.com/apartments/san-francisco-ca/3401-clay-street-apartments/5j4BkB/",
       p:"$6,975", s:"Apartment · 2 bd / 1 ba · 825 sq ft", a:"Now", pk:"Building parking (confirm)",
       n:"Art deco building at Clay & Walnut; units being updated with new floors and appliances. Only exterior photos posted, so see it first."}
    ],
    doloresheights: [
      {t:"390 Liberty St · #01", u:"https://www.zillow.com/apartments/san-francisco-ca/390-liberty/9NKmCp/",
       p:"$6,845", s:"Apartment · 2 bd / 2 ba · 952 sq ft", a:"Now", pk:"Building parking (confirm)",
       n:"Classic building near Dolores Park. Only exterior and lobby photos posted, so interior quality is unknown."}
    ],
    cole: [
      {t:"301 Crestmont Dr", u:"https://www.zillow.com/homedetails/301-Crestmont-Dr-San-Francisco-CA-94131/15127999_zpid/",
       p:"$8,900", s:"Condo · 3 bd / 3 ba · 2,300 sq ft", a:"Not listed", pk:"Attached garage", flag:"No move-in date listed: ask before planning around Jan 7",
       n:"Huge, with treetop views and a partial ocean view, remodeled marble baths. Photos show it furnished by current occupants. No pets."}
    ],
    missiondolores: [], chinatown: [], alamo: []
  }
};

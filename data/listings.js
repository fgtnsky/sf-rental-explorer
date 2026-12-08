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
  }
};

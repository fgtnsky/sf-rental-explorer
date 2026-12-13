/* Daily "new on Zillow" picks. Written by the daily task (see tools/DAILY_RUNBOOK.md).
   latest: the most recent run. recent: earlier runs' items, newest first, kept for 14 days.
   fit: 0-100 listing score (rubric in the runbook). area: neighborhood id from data/areas.js. */
const NEWS = {
  latest: {
    date: "2026-12-13", label: "Dec 13, 2026", window: "posted Dec 12-13",
    scanned: 10, inAreas: 2,
    note: "10 new listings: 3 were units in big rental buildings, 5 were outside your 62+ neighborhoods, a Pacific Heights unit is in a rent-controlled apartment building, and a Duboce Triangle flat is furnished-only and not available until Feb 1. No new picks today.",
    items: []
  },
  recent: [
      {label:"Dec 12, 2026", z:"53734694", area:"noe", t:"1348 Noe St", u:"https://www.zillow.com/homedetails/1348-Noe-St-San-Francisco-CA-94131/53734694_zpid/",
       p:"$12,000", s:"Home · 4 bd / 2 full + 2 half ba · 1,924 sq ft", a:"Now", pk:"1-car garage (EV wiring)", fit:78,
       f:["In-unit W/D","Pets considered","Garage parking","Skyline views","2 gas fireplaces","Private courtyard"],
       why:"Tall, narrow multi-level home in upper Noe Valley, a block from Noe Cafe and the Sanchez Slow Street. Walls of windows on every level make it very bright, and the open living, dining and kitchen floor has high ceilings over a wooded garden. The top-floor corner room has sweeping downtown skyline views. Two en-suite bedrooms, light hardwood floors and a modern stair rail.",
       con:"At the very top of your budget with an $18,000 deposit. Kitchen is clean but 2000s-style (white cabinets, busy granite). Bedrooms are carpeted and have shades, and the main floor looks into trees rather than out at the city. Zillow lists it as an apartment, so confirm it is the whole building. No AC."},
      {label:"Dec 11, 2026", z:"15183202", area:"noe", t:"422 29th St", u:"https://www.zillow.com/homedetails/422-29th-St-San-Francisco-CA-94131/15183202_zpid/",
       p:"$9,350", s:"House · 3 bd / 2 ba · 1,700 sq ft", a:"Now", pk:"1-car garage + EV charger", fit:69,
       f:["In-unit W/D","Pets OK","Garage parking","EV charger","Large garden","Private deck","Solar"],
       why:"Detached Noe Valley house half a block from Church St and the J line. Very sunny: bay windows with arched transoms in the living room, and skylights in the dining room and kitchen. Freshly refinished hardwood floors, new quartz counters and a Bertazzoni range, a primary bedroom opening to a deck over a big landscaped garden, and a large garage with EV charging.",
       con:"Period style rather than modern: maple kitchen cabinets and textured ceilings at standard height. Garden view only, no city view. Third bedroom and bonus room are carpeted on the lower level. No AC, $14,025 deposit, and the tenant maintains the landscaping."},
      {label:"Dec 10, 2026", z:"15161609", area:"bernal", t:"350 Mayflower St", u:"https://www.zillow.com/homedetails/350-Mayflower-St-San-Francisco-CA-94110/15161609_zpid/",
       p:"$12,000", s:"House · 3 bd / 3 ba · 2,203 sq ft", a:"Not stated", pk:"Attached garage", fit:74,
       f:["In-unit W/D","Dogs OK","Garage parking","Yard","Fireplace","City views"],
       why:"Detached, remodeled house on the sunny side of Bernal Heights. The main level is one big open living, dining and kitchen space with new light hardwood floors and walls of windows looking out over the city. Kitchen has granite counters and stainless appliances.",
       con:"At the very top of your budget, with an $18,000 deposit. Ceilings look standard height and the dark wood cabinets are plain. Available date not listed, so confirm it is by Jan 7."},
      {label:"Dec 10, 2026", z:"467012277", area:"mbay", t:"480 Mission Bay Blvd #813", u:"https://www.zillow.com/homedetails/480-Mission-Bay-Blvd-813-San-Francisco-CA-94158/467012277_zpid/",
       p:"$5,950", s:"Condo · 1 bd / 2 ba · 1,047 sq ft", a:"Not stated", pk:"1 garage space + storage", fit:69,
       f:["In-unit W/D","Garage parking","Balcony","Bay Bridge view","Building pool & gym"],
       why:"8th-floor unit at the Madrone condos with a full wall of floor-to-ceiling windows, downtown and partial Bay Bridge views, and a balcony. Modern kitchen with Caesarstone counters and Bosch appliances, wood floors, and a large living room with a den nook. Good value for the size.",
       con:"Only one bedroom. No pets. It is in a large condo tower, so expect a high-rise feel. Available date not listed, so confirm it is by Jan 7."},
      {label:"Dec 9, 2026", z:"116156082", area:"mbay", t:"435 China Basin St #639", u:"https://www.zillow.com/homedetails/435-China-Basin-St-UNIT-639-San-Francisco-CA-94158/116156082_zpid/",
       p:"$11,500", s:"Townhome · 2 bd + den / 2.5 ba · 1,593 sq ft", a:"Not stated", pk:"1 garage space", fit:78,
       f:["In-unit W/D","Central AC","Private roof deck","Garage parking","Furnished"],
       why:"Two-level loft townhome at the Madrone condos with double-height living room and floor-to-ceiling windows, so it is very bright. Modern kitchen with quartz counters and stainless appliances; private roof deck with Bay Bridge and waterfront views.",
       con:"At the top of your budget and rented furnished. No pets. Available date not listed, so confirm it is by Jan 7. Living-room windows mostly face neighboring buildings."},
      {label:"Dec 8, 2026", z:"325645742", area:"innerrich", t:"5305-5307 California St", u:"https://www.zillow.com/homedetails/5305-5307-California-St-San-Francisco-CA-94118/325645742_zpid/",
       p:"$5,200", s:"Flat · 2 bd / 1 ba · 960 sq ft", a:"Now", pk:"Private garage", fit:63,
       f:["In-unit W/D","Central AC","Pets OK","Private garage","Backyard"],
       why:"Rare value for the Inner Richmond: detached on the sunny south side of California St with extra west windows, so it is very bright. Two-unit building.",
       con:"Kitchen and bath are older oak and granite; photos show it occupied. One bathroom."}
  ]
};

/* Daily "new on Zillow" picks. Written by the daily task (see tools/DAILY_RUNBOOK.md).
   latest: the most recent run. recent: earlier runs' items, newest first, kept for 14 days.
   fit: 0-100 listing score (rubric in the runbook). area: neighborhood id from data/areas.js. */
const NEWS = {
  latest: {
    date: "2026-12-10", label: "Dec 10, 2026", window: "posted Dec 9-10",
    scanned: 15, inAreas: 4,
    note: "15 new listings: 5 were units in big rental buildings, 6 were outside your 62+ neighborhoods, 1 was already on the site, and a dated Potrero Hill condo scored under 60. Two new picks.",
    items: [
      {z:"15161609", area:"bernal", t:"350 Mayflower St", u:"https://www.zillow.com/homedetails/350-Mayflower-St-San-Francisco-CA-94110/15161609_zpid/",
       p:"$12,000", s:"House · 3 bd / 3 ba · 2,203 sq ft", a:"Not stated", pk:"Attached garage", fit:74,
       f:["In-unit W/D","Dogs OK","Garage parking","Yard","Fireplace","City views"],
       why:"Detached, remodeled house on the sunny side of Bernal Heights. The main level is one big open living, dining and kitchen space with new light hardwood floors and walls of windows looking out over the city. Kitchen has granite counters and stainless appliances.",
       con:"At the very top of your budget, with an $18,000 deposit. Ceilings look standard height and the dark wood cabinets are plain. Available date not listed, so confirm it is by Jan 7."},
      {z:"467012277", area:"mbay", t:"480 Mission Bay Blvd #813", u:"https://www.zillow.com/homedetails/480-Mission-Bay-Blvd-813-San-Francisco-CA-94158/467012277_zpid/",
       p:"$5,950", s:"Condo · 1 bd / 2 ba · 1,047 sq ft", a:"Not stated", pk:"1 garage space + storage", fit:69,
       f:["In-unit W/D","Garage parking","Balcony","Bay Bridge view","Building pool & gym"],
       why:"8th-floor unit at the Madrone condos with a full wall of floor-to-ceiling windows, downtown and partial Bay Bridge views, and a balcony. Modern kitchen with Caesarstone counters and Bosch appliances, wood floors, and a large living room with a den nook. Good value for the size.",
       con:"Only one bedroom. No pets. It is in a large condo tower, so expect a high-rise feel. Available date not listed, so confirm it is by Jan 7."}
    ]
  },
  recent: [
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

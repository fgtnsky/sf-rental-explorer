/* Daily "new on Zillow" picks. Written by the daily task (see tools/DAILY_RUNBOOK.md).
   latest: the most recent run. recent: earlier runs' items, newest first, kept for 14 days.
   fit: 0-100 listing score (rubric in the runbook). area: neighborhood id from data/areas.js. */
const NEWS = {
  latest: {
    date: "2026-12-09", label: "Dec 9, 2026", window: "posted Dec 8-9",
    scanned: 13, inAreas: 1,
    note: "13 new listings: 3 were units in big rental buildings, 5 were outside your 62+ neighborhoods, and 4 were already on the site. One new pick.",
    items: [
      {z:"116156082", area:"mbay", t:"435 China Basin St #639", u:"https://www.zillow.com/homedetails/435-China-Basin-St-UNIT-639-San-Francisco-CA-94158/116156082_zpid/",
       p:"$11,500", s:"Townhome · 2 bd + den / 2.5 ba · 1,593 sq ft", a:"Not stated", pk:"1 garage space", fit:78,
       f:["In-unit W/D","Central AC","Private roof deck","Garage parking","Furnished"],
       why:"Two-level loft townhome at the Madrone condos with double-height living room and floor-to-ceiling windows, so it is very bright. Modern kitchen with quartz counters and stainless appliances; private roof deck with Bay Bridge and waterfront views.",
       con:"At the top of your budget and rented furnished. No pets. Available date not listed, so confirm it is by Jan 7. Living-room windows mostly face neighboring buildings."}
    ]
  },
  recent: [
      {label:"Dec 8, 2026", z:"325645742", area:"innerrich", t:"5305-5307 California St", u:"https://www.zillow.com/homedetails/5305-5307-California-St-San-Francisco-CA-94118/325645742_zpid/",
       p:"$5,200", s:"Flat · 2 bd / 1 ba · 960 sq ft", a:"Now", pk:"Private garage", fit:63,
       f:["In-unit W/D","Central AC","Pets OK","Private garage","Backyard"],
       why:"Rare value for the Inner Richmond: detached on the sunny south side of California St with extra west windows, so it is very bright. Two-unit building.",
       con:"Kitchen and bath are older oak and granite; photos show it occupied. One bathroom."}
  ]
};

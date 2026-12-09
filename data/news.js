/* Daily "new on Zillow" picks. Written by the daily task (see tools/DAILY_RUNBOOK.md).
   latest: the most recent run. recent: earlier runs' items, newest first, kept for 14 days.
   fit: 0-100 listing score (rubric in the runbook). area: neighborhood id from data/areas.js. */
const NEWS = {
  latest: {
    date: "2026-12-08", label: "Dec 8, 2026", window: "posted Dec 7-8",
    scanned: 12, inAreas: 1,
    note: "Most of today's new listings were units in big rental buildings (left out) or outside your 62+ neighborhoods.",
    items: [
      {z:"325645742", area:"innerrich", t:"5305-5307 California St", u:"https://www.zillow.com/homedetails/5305-5307-California-St-San-Francisco-CA-94118/325645742_zpid/",
       p:"$5,200", s:"Flat · 2 bd / 1 ba · 960 sq ft", a:"Now", pk:"Private garage", fit:63,
       f:["In-unit W/D","Central AC","Pets OK","Private garage","Backyard"],
       why:"Rare value for the Inner Richmond: detached on the sunny south side of California St with extra west windows, so it is very bright. Two-unit building.",
       con:"Kitchen and bath are older oak and granite; photos show it occupied. One bathroom."}
    ]
  },
  recent: []
};

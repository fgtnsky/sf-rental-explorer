/* Homes in the 62+ neighborhoods that are NOT listed for rent on Zillow (checked on Zillow by address).
   Sources: Apartments.com, Zumper, and property managers' own sites (tools/offzillow_scan.py).
   flag: a requirement that is missing or not stated. Refreshed weekly by the daily task. */
const OFFZILLOW = {
  checked: "Dec 8, 2026",
  scanned: "47 property-manager listings, 53 Zumper and 47 Apartments.com homes",
  items: [
    {area:"bernal", src:"Apartments.com (Brown & Patki)", t:"201 Montcalm St", u:"https://www.apartments.com/201-montcalm-st-san-francisco-ca/t1dv769/",
     p:"$10,950", s:"House · 5 bd / 3 ba · 3,000 sq ft", a:"Now", pk:"1-car garage", fit:78,
     f:["In-unit W/D","Decks","Views","Dogs & cats OK"],
     why:"Large, bright single-family home with an open modern kitchen, multiple decks and city views, blocks from Precita Park and Bernal Hill."},
    {area:"cole", src:"Apartments.com", t:"2 Hill Point Ave", u:"https://www.apartments.com/2-hill-point-ave-san-francisco-ca/zmx0evw/",
     p:"$9,550", s:"House · 4 bd / 4 ba · 2,665 sq ft", a:"Jan 1, 2027", pk:"Not stated", fit:62,
     f:["Ashbury Heights","Views toward the Presidio"],
     why:"Classic Edwardian on a quiet Ashbury Heights block with a big view over the city. Huge for the price.",
     flag:"Only 2 photos, laundry and parking not stated: ask before visiting"},
    {area:"dogpatch", src:"Zumper (Compass)", t:"815 Tennessee St #111", u:"https://www.zumper.com/address/815-tennessee-st-san-francisco-ca-94107-usa",
     p:"$6,800", s:"Condo · 2 bd / 2 ba · 825 sq ft", a:"Not stated", pk:"Not stated", fit:64,
     f:["In-unit W/D","Private balcony","Concierge","Near Caltrain"],
     why:"Modern condos in a converted brick warehouse with spa-style baths.",
     flag:"Parking and move-in date not stated"},
    {area:"bernal", src:"Apartments.com", t:"3631 Cesar Chavez St", u:"https://www.apartments.com/3631-cesar-chavez-st-san-francisco-ca/bvhkhyc/",
     p:"$8,000", s:"Flat · 2 bd / 2 ba · size not listed", a:"Now", pk:"Not stated", fit:60,
     f:["Furnished","Skylight","Updated"],
     why:"Bright furnished flat with skylights and a modern kitchen on the Bernal/Noe border.",
     flag:"Laundry, parking and size not stated"},
    {area:"pacheights", src:"Zumper (Mazal55 Properties)", t:"2200 Pacific Ave #7D", u:"https://www.zumper.com/address/2200-pacific-ave-san-francisco-ca-94115-usa",
     p:"$9,500", s:"Condo · 2 bd / 2 ba · 1,850 sq ft", a:"Ask", pk:"Not stated", fit:58,
     f:["In-unit laundry","Updated baths","Doorman building","Pets OK"],
     why:"Very large unit in a well-known mid-century Pacific Heights building.",
     flag:"Only an exterior photo, parking not stated"}
  ],
  notes: [
    "707 Noe St and 2050 Divisadero St #3 turned up on Zumper/Apartments.com but are also on Zillow; Zillow's laundry/parking filters missed them.",
    "Property managers' own sites (Gaetani, Trinity, Bay Property Group, Chandler, Skyline) had nothing matching all requirements in these neighborhoods; two units were close but have shared laundry."
  ]
};

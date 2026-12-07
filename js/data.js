/* =========================================================================
   TOUR PACKAGES
   Prices are in INR per person. Set price: null to show "Price on request".
   ========================================================================= */
window.PACKAGES = [
  /* ------------------------------------------------------------------ */
  {
    id: "panch-kedar",
    featured: true,
    title: "Panch Kedar Complete Yatra",
    subtitle: "All five abodes of Lord Shiva on foot",
    cats: ["pilgrimage", "trek"],
    region: "Uttarakhand",
    duration: "11N / 12D",
    route: "Rishikesh → Kalpeshwar → Rudranath → Tungnath → Madhmaheshwar → Kedarnath → Rishikesh",
    price: 39999,
    art: "trek",
    facts: {
      "Best season": "June, September – October",
      "Trek distance": "100+ km",
      "Max altitude": "3,700 m (Chandrashila)",
      "Difficulty": "Moderate to Difficult",
      "Pickup": "Rishikesh"
    },
    highlights: ["All 5 Kedar temples", "Chandrashila 360° summit", "Bugyal meadow camping", "Kedarnath evening aarti"],
    days: [
      { t: "Rishikesh to Pipalkoti", m: "215 km · 8–9 hrs · 1,340 m", p: ["Drive along the Alaknanda via Devprayag, Rudraprayag and Karnaprayag", "Views of the sacred Prayag confluences", "Evening rest and acclimatisation; overnight in guesthouse/hotel"] },
      { t: "Pipalkoti – Kalpeshwar – Pipalkoti", m: "70 km round trip · 2,100 m", p: ["Drive to Helang and short village trek to Kalpeshwar — the only Kedar open all year", "Ancient cave temple where Shiva is worshipped in Jata form", "Walk through the beautiful Urgam Valley; return to Pipalkoti"] },
      { t: "Pipalkoti – Sagar Village – Lyuti Bugyal", m: "30 km drive · 8 km trek · 3,000 m", p: ["Drive to Sagar, base of the Rudranath trek", "Trek through dense oak and rhododendron forest", "Sunset over the meadow; overnight camping at Lyuti Bugyal"] },
      { t: "Lyuti Bugyal – Rudranath – Lyuti Bugyal", m: "18 km trek · 10–12 hrs · 3,550 m", p: ["Early start for Rudranath, where Shiva's face is worshipped", "Sacred Surya Kund and Chandra Kund", "Return to camp at Lyuti Bugyal"] },
      { t: "Lyuti Bugyal – Sagar – Chopta", m: "8 km trek · 35 km drive · 2,900 m", p: ["Descend to Sagar village", "Drive to Chopta, the 'Mini Switzerland of India'", "Overnight in camps/guesthouse"] },
      { t: "Chopta – Tungnath – Chandrashila – Chopta", m: "8–9 km trek · 3,700 m", p: ["Trek to Tungnath, the highest Shiva temple in the world", "Continue to Chandrashila peak for a 360° Himalayan panorama", "See Nanda Devi, Chaukhamba, Trishul and Kedar Dome; return to Chopta"] },
      { t: "Chopta – Ransi – Gaundhar", m: "52 km drive · 6 km trek · 1,800 m", p: ["Drive to Ransi, base of the Madhmaheshwar trek", "Scenic riverside trail to Gaundhar", "Overnight in homestay/lodge"] },
      { t: "Gaundhar – Madhmaheshwar", m: "10 km trek · 3,200 m", p: ["Steady ascent to the temple where Shiva's navel is worshipped", "Alpine meadows with views of the Chaukhamba massif", "Overnight at the temple guesthouse"] },
      { t: "Madhmaheshwar – Ransi – Guptakashi", m: "16 km trek · 45 km drive", p: ["Descend to Ransi", "Drive to Guptakashi / Phata; overnight in guesthouse"] },
      { t: "Guptakashi – Gaurikund – Kedarnath", m: "35 km drive · 16 km trek · 3,600 m", p: ["Drive to Gaurikund and trek to Kedarnath, one of the 12 Jyotirlingas", "Evening aarti at the temple", "Overnight in guesthouse/dharamshala"] },
      { t: "Kedarnath – Gaurikund – Guptakashi", m: "16 km trek · 35 km drive", p: ["Morning darshan", "Descend to Gaurikund and drive back to Guptakashi"] },
      { t: "Guptakashi – Rishikesh", m: "180 km · 7–8 hrs", p: ["Drive back to Rishikesh, completing the sacred Panch Kedar Yatra"] }
    ],
    inc: ["Transport Rishikesh to Rishikesh", "All accommodation — hotels, guesthouses and camps", "Breakfast and dinner throughout", "Experienced trek leader and local guide", "Basic first-aid and medical kit", "Experienced mountain driver"],
    exc: ["Lunch during the trip", "Pony / palki charges", "Helicopter tickets for Kedarnath", "Permits and forest entry fees", "Travel insurance and emergency evacuation", "Personal expenses and anything not listed in inclusions"],
    notes: ["Seat reservation: ₹1,000 per person; balance payable before the trip begins.", "Rental gear available: jacket ₹500, shoes ₹500, walking pole ₹300, head torch ₹300, woollen cap ₹250, woollen socks ₹250, poncho ₹300 (for the full trek)."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "char-dham",
    featured: true,
    title: "Char Dham Yatra by Road",
    subtitle: "Yamunotri · Gangotri · Kedarnath · Badrinath",
    cats: ["pilgrimage"],
    region: "Uttarakhand",
    duration: "11N / 12D",
    route: "Delhi → Haridwar → Barkot → Uttarkashi → Guptkashi → Badrinath → Rishikesh → Delhi",
    price: null,
    art: "temple",
    facts: { "Total distance": "~1,800 – 2,000 km", "Start / End": "Delhi", "Treks": "Yamunotri 6 km, Kedarnath 16–18 km", "Helicopter": "Phata / Sersi (pre-booking needed)" },
    highlights: ["All four Dhams", "Har Ki Pauri Ganga Aarti", "Mana — last village of India", "Tapt Kund at Badrinath"],
    days: [
      { t: "Delhi to Haridwar", m: "~220 km · 5–6 hrs", p: ["Drive to Haridwar and check in", "Evening Ganga Aarti at Har Ki Pauri"] },
      { t: "Haridwar to Barkot", m: "~180 km · 7–8 hrs", p: ["Scenic drive via Rishikesh and Mussoorie", "Overnight at Barkot"] },
      { t: "Barkot – Yamunotri – Barkot", m: "~90 km drive + 6 km trek (one way)", p: ["Drive to Janki Chatti and trek to Yamunotri", "Darshan and return to Barkot"] },
      { t: "Barkot to Uttarkashi", m: "~100 km · 4–5 hrs", p: ["Drive to Uttarkashi", "Visit the Kashi Vishwanath Temple"] },
      { t: "Uttarkashi – Gangotri – Uttarkashi", m: "~100 km each way", p: ["Scenic drive along the Bhagirathi river", "Darshan at Gangotri; return to Uttarkashi"] },
      { t: "Uttarkashi to Guptkashi", m: "~210 km · 8–9 hrs", p: ["Long mountain drive to Guptkashi"] },
      { t: "Guptkashi to Kedarnath", m: "30 km drive + 16–18 km trek", p: ["Drive to Gaurikund and trek to Kedarnath", "Helicopter option from Phata/Sersi (advance booking)"] },
      { t: "Kedarnath to Guptkashi", m: "Trek down + drive", p: ["Morning darshan, trek back and return to Guptkashi"] },
      { t: "Guptkashi to Badrinath", m: "~190 km · 8–9 hrs", p: ["Drive to Badrinath", "Visit Mana Village and Tapt Kund"] },
      { t: "Badrinath – Joshimath – Rudraprayag", m: "~160 km · 6–7 hrs", p: ["Visit Narsingh Temple at Joshimath", "Overnight at Rudraprayag"] },
      { t: "Rudraprayag to Rishikesh", m: "~140 km · 5–6 hrs", p: ["Laxman Jhula and evening Ganga Aarti"] },
      { t: "Rishikesh to Delhi", m: "~240 km · 6–7 hrs", p: ["Return drive to Delhi — end of Yatra"] }
    ],
    inc: ["Hotel accommodation as per package (same or similar)", "Breakfast and dinner", "Transfers and sightseeing by private vehicle", "Toll tax, parking, fuel and driver allowances", "All applicable hotel and transport taxes"],
    exc: ["GST @ 5%", "Lunch", "Porter, pony, horse, palki, cable car and helicopter tickets", "Entry fees not mentioned in inclusions", "Medical and travel insurance", "Tips, laundry, phone, mineral water and personal expenses", "Train and air tickets", "AC will not run in hilly areas"],
    notes: ["Booking: minimum 30% of package cost to confirm; balance at least 7 days before departure.", "Helicopter tickets subject to availability and advance booking."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "amarnath-kashmir",
    title: "Kashmir & Amarnath Yatra",
    subtitle: "Holy cave darshan with Pahalgam, Sonamarg & Gulmarg",
    cats: ["pilgrimage", "kashmir", "trek"],
    region: "Jammu & Kashmir",
    duration: "8N / 9D",
    route: "Delhi ✈ Srinagar → Pahalgam → Sheshnag → Panchtarni → Amarnath → Sonamarg → Gulmarg → Srinagar ✈ Delhi",
    price: null,
    art: "kashmir",
    facts: { "Start / End": "Delhi (by flight)", "Trek": "Chandanwari – Sheshnag – Panchtarni – Cave", "Highest point": "Mahagunas Pass, 4,267 m", "Return": "Helicopter Panchtarni → Baltal" },
    highlights: ["Amarnath cave darshan", "Mahagunas Pass", "Aru, Betaab & Baisaran valleys", "Gulmarg Gondola"],
    days: [
      { t: "Delhi to Srinagar", m: "Flight", p: ["Early flight to Srinagar; hotel/houseboat check-in", "Shikara ride on Dal Lake and Mughal Gardens — Nishat & Shalimar Bagh", "Evening stroll at Lal Chowk market"] },
      { t: "Srinagar to Pahalgam", m: "3.5–4 hrs drive", p: ["Early start; explore Baisaran Valley", "Aru Valley and Betaab Valley", "Overnight at Pahalgam"] },
      { t: "Pahalgam – Chandanwari – Sheshnag", m: "16 km drive · 12 km trek", p: ["Drive to Chandanwari and trek to Sheshnag (6–8 hrs)", "Overnight camp at Sheshnag"] },
      { t: "Sheshnag to Panchtarni", m: "13 km trek · 7–9 hrs", p: ["Cross Mahagunas Pass (4,267 m)", "Overnight camp at Panchtarni"] },
      { t: "Panchtarni – Amarnath Cave – Sonamarg", m: "6 km trek + helicopter", p: ["Early trek to the Holy Cave for darshan", "Return to Panchtarni; helicopter to Baltal", "Drive to Sonamarg (2 hrs)"] },
      { t: "Sonamarg exploration", m: "", p: ["Thajiwas Glacier by pony or on foot", "Relax by the Sindh river and local markets"] },
      { t: "Sonamarg to Gulmarg", m: "~5 hrs", p: ["Drive to Gulmarg; pony rides and meadow walks"] },
      { t: "Gulmarg full day", m: "", p: ["Gondola ride to Apharwat Peak (weather permitting)", "Meadows, photography and light treks"] },
      { t: "Gulmarg – Srinagar – Delhi", m: "2.5 hrs + flight", p: ["Drive to Srinagar airport and fly back to Delhi"] }
    ],
    inc: ["Hotel / houseboat / camp accommodation as per itinerary", "Breakfast and dinner", "All transfers and sightseeing by private vehicle", "Yatra assistance and trip coordinator", "Driver allowance, toll and parking"],
    exc: ["Air fare Delhi – Srinagar – Delhi", "Helicopter tickets (Panchtarni – Baltal)", "Yatra registration and medical certificate", "Gondola, pony, palki and porter charges", "Lunch and personal expenses", "GST @ 5%"],
    notes: ["Amarnath Yatra registration and compulsory health certificate must be obtained before travel.", "Yatra dates are announced each year by the Shri Amarnathji Shrine Board."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "kashmir-group",
    featured: true,
    title: "Kashmir Group Trip",
    subtitle: "Heaven on Earth — Gulmarg, Sonamarg, Pahalgam & houseboat",
    cats: ["kashmir", "hills"],
    region: "Jammu & Kashmir",
    duration: "5N / 6D",
    route: "Jammu → Srinagar → Gulmarg → Sonamarg → Pahalgam → Srinagar → Jammu",
    price: 17000,
    priceNote: "Jammu to Jammu · triple sharing",
    art: "kashmir",
    facts: { "Trip type": "Group departure / private", "Who can join": "Solo, couples, friends, families", "Boarding": "Delhi / Jammu / Srinagar", "Transport": "Train / Volvo & Tempo Traveller" },
    highlights: ["Houseboat night on Dal Lake", "Shikara ride", "Thajiwas Glacier", "Betaab Valley"],
    days: [
      { t: "Delhi to Jammu (optional)", m: "Overnight journey · ~8 PM departure", p: ["Start the journey to 'Heaven on Earth' from Delhi", "Dinner stop at a roadside restaurant"] },
      { t: "Jammu to Srinagar", m: "", p: ["Arrive in Jammu and transfer to Srinagar", "Check in, dinner and rest"] },
      { t: "Srinagar – Gulmarg – Srinagar", m: "Meadow of Flowers", p: ["Gulmarg — famous ski resort and one of the world's highest golf courses", "Optional Gondola to Khilanmarg; views of Nanga Parbat on clear days", "Optional pony ride to Seven Springs and Alpather Lake"] },
      { t: "Srinagar – Sonamarg – Srinagar", m: "Meadow of Gold", p: ["Drive up the Sindh valley through pine forests", "Optional pony ride to Thajiwas Glacier, with snow all year round"] },
      { t: "Srinagar to Pahalgam", m: "", p: ["Drive via Pampore saffron fields, Avantipura and Bijbehara", "Betaab Valley and Chandanwari; optional horse ride to Baisaran", "Dinner and overnight at Pahalgam"] },
      { t: "Srinagar sightseeing & houseboat", m: "", p: ["Chashme Shahi, Nishat and Shalimar gardens, Shankaracharya temple", "Hazratbal shrine", "Evening Shikara ride; overnight on a houseboat"] },
      { t: "Srinagar to Jammu", m: "", p: ["Drive back to Jammu and board the bus to Delhi"] }
    ],
    inc: ["Sleeper AC bus Delhi – Jammu – Delhi (Delhi option)", "Sightseeing by Tempo Traveller / cab as per group size", "Airport pickup and drop", "5 nights in 3-star properties, double/triple sharing", "10 meals — 5 breakfasts and 5 dinners", "1-hour Shikara ride"],
    exc: ["GST @ 5%", "Lunch", "Gondola ride (we assist with booking)", "Sonamarg Zero Point cab and snow-chain SUVs", "Pony rides and other activities", "Personal expenses, tips, entry tickets", "Costs from landslides, roadblocks or natural calamities"],
    notes: ["Advance of ₹8,000 per person confirms your seat; balance due 24 hours before departure."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "ladakh-7d",
    featured: true,
    title: "Leh Ladakh with Turtuk",
    subtitle: "Khardung La, Nubra, Turtuk & Pangong — by SUV or bike",
    cats: ["ladakh"],
    region: "Ladakh",
    duration: "6N / 7D",
    route: "Leh → Khardung La → Nubra → Turtuk → Shyok → Pangong → Chang La → Leh",
    price: 19999,
    priceNote: "Self-ride, dual-ride and SUV options",
    art: "ladakh",
    facts: { "Season": "April – October (bikes from 30 April)", "Stay": "Hotels, camps and homestays", "Meals": "MAPAI — 12 meals", "Age (group)": "16 – 48 yrs; private trips for all ages" },
    highlights: ["Khardung La top", "Bactrian camel ride, Hunder", "Turtuk — India's last village", "Sunrise at Pangong Tso"],
    days: [
      { t: "Arrival in Leh · Acclimatisation", m: "Pickups 9 AM – 12 PM", p: ["Check in and rest — stay hydrated, avoid exertion", "Evening tour briefing by the trip captain", "Dinner and overnight in Leh"] },
      { t: "Leh local sightseeing", m: "", p: ["Sangam (Zanskar–Indus confluence), Gurudwara Pathar Sahib", "Magnetic Hill and the Army's Hall of Fame", "Shanti Stupa; café hopping and shopping"] },
      { t: "Leh to Nubra via Khardung La", m: "130 km", p: ["Cross one of the highest motorable passes in the world", "Diskit Monastery with views over Nubra", "Hunder sand dunes and double-humped camel ride"] },
      { t: "Nubra – Turtuk – Nubra", m: "170 km", p: ["Turtuk — the last outpost before Gilgit-Baltistan and a gateway to Siachen", "Dramatic narrow valleys unlike the rest of Ladakh", "Overnight in camps at Nubra"] },
      { t: "Nubra to Pangong via Shyok", m: "180 km", p: ["Reach Pangong Tso by late afternoon", "Watch the lake change colour through the day", "Dinner and overnight in camps"] },
      { t: "Pangong to Leh via Chang La", m: "150 km", p: ["Sunrise over the lake", "Cross Chang La (17,800 ft)", "Evening market and shopping in Leh"] },
      { t: "Departure", m: "", p: ["Breakfast, check out and airport drop — tour ends"] }
    ],
    priceTable: [["SUV / Tempo Traveller (seat-in-coach)", 19999], ["Bike — dual rider", 24999], ["Bike — solo rider", 28999]],
    inc: ["6 nights in hotels, camps and homestays (double/triple/quad sharing)", "MAPAI meal plan — 12 meals (breakfast + dinner)", "Royal Enfield for 5 days with fuel (bike option)", "Mechanic and luggage backup vehicle", "All permits, helmet and knee guards", "Experienced trip leader, 24/7 assistance", "Oxygen cylinder, first-aid kit and bonfire night", "Airport pickup and drop; toll, parking and driver charges"],
    exc: ["GST @ 5%", "Early check-in, room heater charges", "Permit fees for non-Indian passport holders (₹1,500 pp)", "Entrance fees, lunches, mineral water and refreshments", "Tips, photography charges and activities", "Bike damage (except engine) — borne by the rider", "Costs due to landslides, roadblocks or weather"],
    notes: ["Double sharing: ₹3,000 per person extra.", "Riding jacket mandatory for all riders.", "Itinerary may change due to weather, roads or group fitness — safety first."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "ladakh-premium",
    title: "Leh Ladakh Premium",
    subtitle: "4-star stays with Indus Valley, Sham Valley, Nubra & Pangong",
    cats: ["ladakh"],
    region: "Ladakh",
    duration: "7N / 8D",
    route: "Leh → Indus Valley → Sham Valley → Nubra → Turtuk → Pangong → Leh",
    price: 65000,
    priceNote: "4-star, MAPAI, minimum 2 guests",
    art: "ladakh",
    facts: { "Hotels": "4-star category", "Meals": "Breakfast & dinner", "Vehicle": "Innova (2–7 pax), Tempo Traveller (8+)", "Nights": "Leh 4 · Nubra 2 · Pangong 1" },
    highlights: ["Leh Palace & Shanti Stupa", "Thiksey, Hemis & Alchi monasteries", "Turtuk & K2 views", "Pangong Lake camp"],
    days: [
      { t: "Arrival · Leh sightseeing", m: "3,500 m", p: ["Airport pickup and hotel transfer; rest to acclimatise", "Leh Palace — 17th-century, nine storeys, modelled on the Potala", "Shanti Stupa; evening at Leh bazaar"] },
      { t: "Indus Valley tour", m: "", p: ["Thiksey Monastery, Shey Palace and Gompa", "Hemis — one of Ladakh's most famous monasteries", "Sindhu Ghat and the '3 Idiots' school"] },
      { t: "Sham Valley tour", m: "", p: ["Alchi Monastery with 11th-century wall paintings", "Likir Monastery and its 25-ft golden Buddha", "Hall of Fame, Magnetic Hill, Gurudwara Pathar Sahib, Spituk"] },
      { t: "Leh to Nubra Valley", m: "Khardung La 5,602 m", p: ["Cross Khardung La with views of the Zanskar and Saser ranges", "Evening walk through Hunder village", "Overnight in fixed camp/hotel"] },
      { t: "Nubra – Turtuk – Nubra", m: "", p: ["Turtuk — a Balti village opened to travellers in 2010", "Glimpse of K2 on clear days; old royal house", "Return to Nubra"] },
      { t: "Nubra to Pangong", m: "via Shyok", p: ["Bactrian camel ride at Hunder dunes; Diskit Monastery", "Drive via Agham, Shyok, Durbuk and Tangtse", "First view of Pangong Tso (4,267 m); overnight in camp"] },
      { t: "Pangong to Leh", m: "via Chang La 5,360 m", p: ["Drive back to Leh over Chang La"] },
      { t: "Departure", m: "", p: ["Transfer to Leh airport"] }
    ],
    inc: ["Twin-sharing 4-star accommodation with breakfast and dinner", "Child below 8 yrs sharing parents' bed; roll-away bed for extra adult", "Airport transfers and all sightseeing by private vehicle", "Driver allowance, toll, parking, road tax and fuel", "All applicable taxes including GST"],
    exc: ["Air / train fare", "Guide services (₹2,200 per day)", "Nubra & Pangong permits (~₹700 pp)", "Monastery fees, Ladakh environment fee", "Camel ride, rafting and other optional activities", "Insurance, oxygen cylinder, tips and personal expenses"],
    notes: ["Rates are a quotation and subject to hotel availability.", "Peak-season and festival surcharges may apply."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "ladakh-biking",
    title: "Ladakh Biking Expedition",
    subtitle: "Leh to Leh with Turtuk on Royal Enfield 350",
    cats: ["ladakh", "adventure"],
    region: "Ladakh",
    duration: "5N / 6D",
    route: "Leh → Nubra → Turtuk → Nubra → Pangong → Kela Pass → Leh",
    price: null,
    priceNote: "Booking amount ₹2,500 per person",
    art: "ladakh",
    facts: { "Distance": "~700 km", "Bikes": "Royal Enfield 350cc", "Passes": "Khardung La, Chang La, Kela Pass", "Min. group": "6 riders" },
    highlights: ["Kela Pass (18,600 ft)", "Off-road via Shyok", "Swiss camps at Nubra & Pangong", "Completion certificate"],
    days: [
      { t: "Arrival in Leh · Rest", m: "11,600 ft", p: ["Transfer to hotel and program briefing", "Dinner and overnight in Leh"] },
      { t: "Leh to Nubra Valley", m: "160 km · 5–6 hrs · 10,000 ft", p: ["Ride over Khardung La", "Optional camel ride at Hunder; overnight in Nubra"] },
      { t: "Nubra – Turtuk – Nubra", m: "196 km · 8–9 hrs", p: ["Ride along the Shyok to Turtuk, last village before the LoC", "Return to Nubra for the night"] },
      { t: "Nubra to Pangong Tso", m: "160 km · 7–8 hrs · 14,000 ft", p: ["Off-road route via Shyok or Wari La", "Evening at the lake; overnight in camp"] },
      { t: "Pangong to Leh via Kela Pass", m: "160 km · 5–6 hrs", p: ["Kela Pass and Chang La", "Stop at the Druk White Lotus ('3 Idiots') school and Shanti Stupa"] },
      { t: "Departure", m: "", p: ["Breakfast and departure — trip ends"] }
    ],
    inc: ["Deluxe hotels in Leh; Swiss camps with attached washrooms in Nubra and Pangong", "Breakfast and dinner as per itinerary", "Royal Enfield 350 from Day 2 to Day 5 with fuel", "Bike permits and Inner Line Permits", "Road captain and mechanic", "Backup vehicle seat, first-aid kit and oxygen", "Luggage carriage (one 60 L bag per rider)", "Online certificate on completion"],
    exc: ["Insurance — medical, accident or theft", "Air / rail fare and airport transfers", "Spare parts for accidental damage; towing costs", "Security deposit ₹10,000 per motorbike", "Lunch, parking and monument entry fees", "Costs due to natural calamities or itinerary changes", "Applicable GST"],
    notes: ["Valid driving licence, ID proof and helmet are mandatory.", "Riders bring their own riding gear.", "Departures run with a minimum of 6–8 riders."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "manali-kasol",
    title: "Manali, Atal Tunnel & Kasol",
    subtitle: "Snow, Solang Valley and the Parvati Valley",
    cats: ["hills"],
    region: "Himachal Pradesh",
    duration: "4N / 5D",
    route: "Delhi → Manali → Atal Tunnel → Solang → Kasol → Manikaran → Delhi",
    price: 6999,
    priceNote: "+ 5% GST",
    art: "himachal",
    facts: { "Start / End": "Delhi", "Stay": "Deluxe hotels", "Meals": "Breakfast & dinner", "Season": "November – March departures" },
    highlights: ["Atal Tunnel (9.02 km)", "Solang Valley snow", "Hadimba Temple", "Manikaran Sahib langar"],
    days: [
      { t: "Departure from Delhi", m: "Overnight journey", p: ["Meet our representative and board for Manali"] },
      { t: "Manali local sightseeing", m: "", p: ["Hadimba Temple, Tibetan Monastery and Vashisht hot springs", "Club House; evening on Mall Road"] },
      { t: "Atal Tunnel & Solang Valley", m: "", p: ["Glacier views and snow at Solang", "Optional paragliding", "Drive through the Atal Tunnel to Lahaul"] },
      { t: "Kasol & Manikaran", m: "Departure", p: ["Parvati river views and Manikaran Sahib Gurudwara with langar", "Kasol market and Chalal walk", "Overnight journey to Delhi"] },
      { t: "Arrival in Delhi", m: "", p: ["Tour ends"] }
    ],
    inc: ["Return transport Delhi – Manali – Delhi", "Sightseeing in Manali and Kasol (SIC)", "Breakfast and dinner (Day 2 dinner to Day 4 breakfast)", "Deluxe hotel rooms"],
    exc: ["5% GST", "Guide and entry fees", "Paragliding and other optional activities", "Medical / rescue evacuation", "Laundry, tips, camera fees and personal items", "Meals not specified"],
    notes: ["₹2,000 per person surcharge for 24 & 30 December departures."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "shimla",
    title: "Shimla Volvo Getaway",
    subtitle: "Queen of Hills — The Ridge, Kufri & Mashobra",
    cats: ["hills"],
    region: "Himachal Pradesh",
    duration: "2N / 3D",
    route: "Delhi → Shimla → Kufri → Mashobra → Shimla → Delhi",
    price: null,
    art: "himachal",
    facts: { "Transport": "AC Luxury Volvo + cab", "Hotels": "3-star category", "Departure": "Delhi, 9:00 PM", "Validity": "October – March (excl. long weekends)" },
    highlights: ["Jakhu Temple", "Mall Road & The Ridge", "Kufri snow point", "Green Valley"],
    days: [
      { t: "Delhi to Shimla", m: "Overnight Volvo · 9–10 hrs", p: ["Board at R.K. Ashram Metro / Majnu ka Tila at 9 PM"] },
      { t: "Shimla local sightseeing", m: "", p: ["Hotel check-in and rest", "Indian Institute of Advanced Study, Sankat Mochan and Jakhu Temple", "Evening on The Mall and The Ridge"] },
      { t: "Kufri & Mashobra", m: "Full day", p: ["Kufri (2,622 m) — snow peaks and Fun Campus", "Himalayan Nature Park and Green Valley"] },
      { t: "Shimla to Delhi", m: "Volvo at 4 PM", p: ["Check out at noon; shopping for shawls and handicrafts", "Overnight Volvo to Delhi"] },
      { t: "Arrival in Delhi", m: "", p: ["Tour ends"] }
    ],
    inc: ["Delhi – Shimla – Delhi AC Volvo", "2 nights hotel with 2 breakfasts and 2 dinners", "Welcome drink on arrival", "Half-day Shimla city tour by cab", "Full-day Kufri & Mashobra by cab", "Volvo stand pickup and drop"],
    exc: ["Lunch and extra meals", "Adventure activities and monument entry fees", "Room heater charges", "Tips, insurance, laundry, phone calls and drinks"],
    notes: ["AC will not operate in the hills."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "vaishno-devi",
    title: "Mata Vaishno Devi Darshan",
    subtitle: "Volvo yatra from Delhi with Katra hotel stay",
    cats: ["pilgrimage"],
    region: "Jammu & Kashmir",
    duration: "3N / 4D",
    route: "Delhi → Katra → Bhawan → Katra → Delhi",
    price: null,
    priceNote: "2★ / 3★ / 4★ hotel options",
    art: "temple",
    facts: { "Transport": "AC Luxury Volvo", "Trek": "13 km each way from Banganga", "Departure": "Delhi, 5:00 PM", "Min. group": "2 guests" },
    highlights: ["Mata Vaishno Devi Bhawan", "Banganga transfers", "Katra market", "Hotel of your category"],
    days: [
      { t: "Delhi to Katra", m: "Overnight Volvo · 12–13 hrs", p: ["Board at 5 PM from R.K. Ashram Metro / Majnu ka Tila"] },
      { t: "Vaishno Devi Darshan", m: "13 km trek one way", p: ["Hotel check-in and freshen up", "Transfer to Banganga and trek to the shrine (yatra slip required)", "Pithoo, pony and palki available at own cost"] },
      { t: "Katra to Delhi", m: "Volvo at 5 PM", p: ["Check out at noon; shop for dry fruits, shawls and handicrafts", "Overnight Volvo to Delhi"] },
      { t: "Arrival in Delhi", m: "", p: ["Yatra ends with blessings and memories"] }
    ],
    inc: ["Delhi – Katra – Delhi AC Volvo", "1 night hotel stay with breakfast and dinner", "Welcome drink on arrival", "Banganga transfers both ways", "Volvo stand pickup and drop", "All applicable taxes"],
    exc: ["Lunch and extra meals", "Pithoo, pony, palki, helicopter", "Room heater charges", "Tips, insurance, laundry and drinks"],
    notes: []
  },

  /* ------------------------------------------------------------------ */
  {
    id: "rishikesh-rafting",
    featured: true,
    title: "Rishikesh Rafting Thrill",
    subtitle: "Weekend camping, waterfall trek and Ganga rapids",
    cats: ["adventure", "weekend"],
    region: "Uttarakhand",
    duration: "1N / 2D",
    route: "Delhi → Haridwar → Rishikesh → Shivpuri → Delhi",
    price: 5300,
    priceNote: "Quad sharing",
    art: "river",
    facts: { "Timing": "Friday 11:30 PM – Sunday night", "Stay": "Swiss tents", "Transport": "Tempo Traveller / Deluxe bus", "Group": "12–24 members, mixed" },
    highlights: ["Har Ki Pauri morning aarti", "Hidden waterfall trek", "Bonfire & music", "River rafting at Shivpuri"],
    days: [
      { t: "Overnight journey from Delhi", m: "280 km · 6 hrs", p: ["Board at the meeting point and meet your co-travellers and tour coordinator"] },
      { t: "Haridwar & Rishikesh camp", m: "", p: ["Early morning Ganga Aarti at Har Ki Pauri", "Check in at camp; afternoon waterfall trek with a dip", "Volleyball, badminton and games at camp", "Evening snacks, bonfire and music; overnight in tents"] },
      { t: "River rafting · Departure", m: "", p: ["Wake up to the sound of the Ganga", "Rafting through the rapids; cliff jumping and bodysurfing", "Café lunch, Laxman Jhula, Janki Setu and markets", "Leave for Delhi in the evening"] }
    ],
    priceTable: [["Quad sharing", 5300], ["Triple sharing", 5500], ["Double sharing", 5800]],
    inc: ["Delhi – Rishikesh – Delhi by Tempo Traveller / Deluxe bus", "Swiss tents with attached washroom", "3 meals — breakfast and dinner", "Local sightseeing as per itinerary", "White-water river rafting", "Driver allowance, toll, parking and state tax", "Bonfire with light music (weather permitting)", "Experienced guide and basic medical kit"],
    exc: ["5% GST", "Heater charges", "Other adventure activities (bungee, zipline)", "Entry, guide and camera fees", "Lunch, drinks, mineral water and personal expenses", "Medical insurance"],
    notes: []
  },

  /* ------------------------------------------------------------------ */
  {
    id: "rishikesh-haridwar",
    title: "Rishikesh & Haridwar Weekend",
    subtitle: "Adventure plus spirituality — ideal for groups of 10",
    cats: ["weekend", "pilgrimage"],
    region: "Uttarakhand",
    duration: "2 Days",
    route: "Delhi → Rishikesh → Haridwar → Delhi",
    price: 3500,
    priceNote: "Estimated ₹2,600 – 3,500 pp",
    art: "river",
    facts: { "Ideal for": "Groups of 10", "Transport": "Tempo Traveller", "Departure": "Friday 11 PM", "Return": "Sunday midnight" },
    highlights: ["16 km rafting", "Triveni Ghat aarti", "Mansa & Chandi Devi ropeways", "Har Ki Pauri aarti"],
    days: [
      { t: "Rishikesh — adventure & spiritual", m: "Saturday", p: ["Arrive 5–6 AM and check in at camp/hotel", "16 km white-water rafting", "Optional bungee jumping or zipline", "Parmarth Niketan and Ganga Aarti at Triveni Ghat", "Dinner at a local café; camp night with bonfire"] },
      { t: "Haridwar — temples & aarti", m: "Sunday", p: ["Mansa Devi and Chandi Devi by ropeway", "Free time and shopping at Har Ki Pauri", "Ganga Aarti at Har Ki Pauri", "Depart 7 PM, reach Delhi around midnight"] }
    ],
    priceTable: [["Tempo Traveller (share)", "₹900 – 1,200"], ["Camp / hotel", "₹500 – 800"], ["Rafting", "₹600"], ["Ropeway tickets", "₹250 – 300"], ["Food", "₹400 – 600"]],
    inc: ["Tempo Traveller Delhi – Rishikesh – Haridwar – Delhi", "Camp / hotel stay", "Rafting (16 km)", "Ropeway tickets for Mansa & Chandi Devi", "Meals as per plan"],
    exc: ["Bungee jumping, zipline and other activities", "Personal shopping and expenses", "GST as applicable"],
    notes: ["Pre-book rafting and ropeway on holiday weekends.", "Carry ID, medicines, towel, power bank and a raincoat in monsoon."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "ujjain",
    title: "Ujjain Mahakaleshwar & Omkareshwar",
    subtitle: "Two Jyotirlingas in one sacred weekend",
    cats: ["pilgrimage", "weekend"],
    region: "Madhya Pradesh",
    duration: "2N / 3D",
    route: "Delhi → Ujjain → Omkareshwar → Delhi",
    price: 7999,
    priceNote: "+ 5% GST · quad sharing",
    art: "temple",
    facts: { "Difficulty": "Easy", "Pickup": "ISBT Kashmiri Gate, 7 PM", "Meals": "2 breakfasts", "Group": "~20 travellers" },
    highlights: ["Mahakaleshwar Jyotirlinga", "Omkareshwar Jyotirlinga", "Ram Ghat aarti on the Kshipra", "Mahakal Corridor"],
    days: [
      { t: "Departure from Delhi", m: "Evening pickup", p: ["Overnight journey to Ujjain"] },
      { t: "Ujjain · Mahakaleshwar Darshan", m: "", p: ["Hotel check-in and Mahakaleshwar darshan", "Har Siddhi Temple", "Evening aarti at Ram Ghat; walk the Mahakal Corridor"] },
      { t: "Ujjain sightseeing", m: "", p: ["Kal Bhairav Temple at dawn", "Mangalnath Temple, Bada Ganesh and Sandipani Ashram", "Street food evening"] },
      { t: "Omkareshwar · Return", m: "", p: ["Drive to Omkareshwar for Jyotirlinga darshan", "Mamleshwar Temple", "Evening bus; arrive Delhi ~9 AM next day"] }
    ],
    priceTable: [["Quad sharing", 7999], ["Triple sharing", 8499], ["Double sharing", 9499]],
    inc: ["Delhi – Delhi AC vehicle", "2 nights in well-rated hotels (sharing)", "2 breakfasts", "Toll, permit and parking charges", "Dedicated trip captain", "Local transfers by tuk-tuk / Traveller / cab"],
    exc: ["5% GST", "VIP darshan / aarti tickets", "Entry tickets at sightseeing points", "Lunch and dinner", "Card payment transaction fee"],
    notes: ["Extra mattress provided for triple and quad sharing."]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "north-east",
    title: "Darjeeling & Gangtok",
    subtitle: "Tiger Hill sunrise, Tsomgo Lake & Baba Mandir",
    cats: ["hills"],
    region: "West Bengal & Sikkim",
    duration: "5N / 6D",
    route: "Bagdogra / NJP → Darjeeling (2N) → Gangtok (3N) → Bagdogra / NJP",
    price: 24500,
    priceNote: "All taxes included",
    art: "northeast",
    facts: { "Start / End": "Bagdogra airport / NJP station", "Vehicle": "Private Innova", "Meals": "Breakfast & dinner", "Flights": "Not included" },
    highlights: ["Kanchenjunga from Tiger Hill", "Batasia Loop toy train", "Tsomgo Lake (12,400 ft)", "MG Marg evenings"],
    days: [
      { t: "Bagdogra / NJP to Darjeeling", m: "98 km · 3 hrs", p: ["Welcome at Siliguri, gateway to Sikkim and Darjeeling", "Misty drive to the Queen of the Hills", "Evening on the Mall — Keventers or Glenary's"] },
      { t: "Darjeeling sightseeing", m: "4 AM start", p: ["Sunrise over Kanchenjunga at Tiger Hill", "Ghoom Monastery, Batasia Loop and War Memorial", "HMI, zoo, Tenzing Rock, tea garden, Peace Pagoda and ropeway"] },
      { t: "Darjeeling to Gangtok", m: "115 km · 4 hrs", p: ["Check in; evening stroll at MG Marg"] },
      { t: "Tsomgo Lake & Baba Mandir", m: "55 km each way", p: ["Tsomgo Lake (12,400 ft) and Baba Mandir (13,200 ft)", "Nathula Pass optional — ₹5,000 per vehicle, permit subject to availability"] },
      { t: "Gangtok city tour", m: "", p: ["Tashi View Point, Ganesh Tok & Hanuman Tok", "Enchey Monastery, Bakthang Falls, Do-Drul Chorten", "Institute of Tibetology and handicraft centre"] },
      { t: "Gangtok to Bagdogra / NJP", m: "125 km · 4 hrs", p: ["Transfer for your onward journey"] }
    ],
    inc: ["Hotel accommodation", "Daily breakfast and dinner", "All transfers and sightseeing by private Innova", "Toll, parking and driver allowance"],
    exc: ["Flights / train tickets", "Nathula Pass permit and vehicle", "Ropeway and entry tickets", "Guide services", "Lunch and personal expenses"],
    notes: ["Fully customisable — hotels, dates and add-ons can be changed on request.", "Nathula is closed on Mondays and Tuesdays; inform us 3 days prior."]
  }
];

window.CATEGORIES = [
  { id: "all", label: "All journeys" },
  { id: "pilgrimage", label: "Pilgrimage & Yatra" },
  { id: "ladakh", label: "Ladakh" },
  { id: "kashmir", label: "Kashmir" },
  { id: "trek", label: "Treks" },
  { id: "hills", label: "Hill escapes" },
  { id: "adventure", label: "Adventure" },
  { id: "weekend", label: "Weekend trips" }
];

/* =========================================================================
   POLICIES — common to all packages (package-specific notes appear on each)
   ========================================================================= */
window.POLICIES = {
  booking: [
    "Choose your package and travel date, then message or call us to check availability.",
    "Pay the advance shown for your package (usually 25–30% of the trip cost) by UPI or bank transfer to confirm your seat.",
    "Send the payment screenshot with traveller names, ages, mobile numbers and ID proof on WhatsApp.",
    "You will receive a booking confirmation on WhatsApp / email after the payment is verified.",
    "The balance must be paid before departure — at least 7 days prior for long tours and 24 hours prior for weekend trips.",
    "Flight, train and helicopter tickets are payable 100% in advance and follow the carrier's own rules."
  ],
  cancellation: [
    ["30 days or more before departure", "75% refund of the amount paid"],
    ["15 – 29 days before departure", "50% refund of the amount paid"],
    ["7 – 14 days before departure", "25% refund of the amount paid"],
    ["Less than 7 days / no-show", "No refund"]
  ],
  cancellationNotes: [
    "Cancellation requests must be sent in writing on WhatsApp or email; charges apply from the date we receive them.",
    "Air, rail and helicopter tickets are refunded as per the carrier's policy. Special-fare tickets are non-refundable.",
    "One-time rescheduling up to 15 days before departure is free, subject to availability; later changes may carry a charge.",
    "If we cancel a departure (low group size or safety), you can choose a full refund or another date.",
    "Eligible refunds are credited to your account within 7–10 working days."
  ],
  terms: [
    "Prices are per person in INR. GST at 5% is extra unless the package says \"taxes included\".",
    "A valid government photo ID is checked before boarding. Travellers without ID cannot board.",
    "Bookings are not transferable — only the names confirmed at booking may travel.",
    "Departure times are fixed. Please reach the pickup point 30 minutes early; missing the departure is treated as a no-show.",
    "Hotels are as listed or similar; if a hotel is unavailable we provide an equal or better property.",
    "Itineraries can change due to weather, landslides, roadblocks, government orders or the group's safety. Extra costs from such events are borne by the traveller.",
    "There is no refund for any service included in the package but not used by the traveller.",
    "AC is switched off in the hills and on steep roads, at the driver's discretion.",
    "Alcohol, smoking and drugs are not allowed during the journey. Misconduct may lead to removal from the trip without refund.",
    "Travellers are responsible for their own luggage and valuables.",
    "Treks and high-altitude trips need reasonable fitness. Please consult a doctor if you have any medical condition.",
    "Travel and medical insurance are not included. We strongly recommend buying them.",
    "Photos and videos taken by our team on trips may be used on our social media. Tell us if you prefer not to be featured."
  ],
  carry: [
    "Valid government photo ID (Aadhaar / DL / Passport)",
    "Warm layers, thermal innerwear, jacket, gloves and woollen cap",
    "Trekking shoes with good grip and an extra pair of socks",
    "Raincoat or poncho and a rain cover for your bag",
    "Water bottle, energy bars and electrolytes",
    "Sunglasses, cap and sunscreen",
    "Personal medicines and a small first-aid kit",
    "Torch or head torch, power bank and chargers",
    "Small daypack plus a 50–60 L rucksack for treks",
    "Personal toiletries and a quick-dry towel"
  ],
  altitude: [
    "Arrive a day early for Ladakh, and rest for the first 24 hours.",
    "Drink 3–4 litres of water a day and avoid alcohol and smoking.",
    "Tell your trip captain about any headache, nausea or breathlessness straight away.",
    "Only postpaid Jio, Airtel and BSNL connections work in remote areas."
  ]
};

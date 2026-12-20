export type Scam = { title: string; text: string };

// City-specific traps a budget traveller is most likely to meet.
// Short on purpose: what happens, then what to do instead.
export const scams: Record<string, Scam[]> = {
  jaipur: [
    { title: 'Palace-to-palace autos', text: 'Drivers quote a flat rate far above the meter. Use the metro or an app cab.' },
    { title: 'Gem and carpet shops', text: 'A friendly guide steers you to a shop for commission. Buy only where you chose to go.' },
    { title: 'Fake combined tickets', text: 'Sellers offer one pass for every fort. Buy tickets at the official counter.' },
    { title: 'Closed today story', text: 'You are told a palace is shut and taken elsewhere. Check the gate yourself.' },
  ],
  goa: [
    { title: 'Scooter damage claims', text: 'Old scratches become your bill at return. Photograph the whole bike before riding.' },
    { title: 'Beach shack bills', text: 'Items you never ordered appear at payment. Check the bill line by line.' },
    { title: 'Taxi no-meter fares', text: 'Airport and beach taxis quote tourist prices. Agree the fare before sitting.' },
    { title: 'Free drink, paid night', text: 'A free drink at a club turns into a big cover charge. Ask the full price first.' },
  ],
  manali: [
    { title: 'Solang taxi fixing', text: 'Union taxis hold one high price. Shared cabs from Mall Road cost about half.' },
    { title: 'Snow suit rentals', text: 'Rentals near Solang add charges for every small item. Agree the full set price first.' },
    { title: 'Hotel tout at bus stand', text: 'Touts promise a cheap room, then switch the price. Book or see the room first.' },
    { title: 'Fake river crossing fees', text: 'Unofficial fees appear at viewpoints. Pay only at a proper ticket counter.' },
  ],
  agra: [
    { title: 'Taj gate guides', text: 'Guides quote government rates that are not. Use the official guide counter or go alone.' },
    { title: 'Marble inlay shops', text: 'A short ride ends at a workshop with hard selling. Say no before the ride starts.' },
    { title: 'Photo touts', text: 'A quick photo becomes a printed set you must buy. Agree the price before posing.' },
    { title: 'Hotel closed story', text: 'Drivers say your hotel shut and take you to theirs. Call your hotel yourself.' },
  ],
  bangkok: [
    { title: 'Tuk tuk temple tour', text: 'A cheap tour ends at gem and tailor shops. Say no and walk away.' },
    { title: 'Grand Palace closed', text: 'Someone outside says it is shut today. It is a classic line, check the gate.' },
    { title: 'Taxi no meter', text: 'Drivers refuse the meter near tourist spots. Take the BTS or the next taxi.' },
    { title: 'Boat price switch', text: 'Canal boat prices jump after you board. Agree the total at the pier.' },
  ],
  hanoi: [
    { title: 'Cyclo per minute', text: 'The price turns out to be per minute after you sit. Agree the total first.' },
    { title: 'Shoe shine trap', text: 'A quick shine becomes a repair bill. Keep walking, shoes on.' },
    { title: 'Donut and fruit sellers', text: 'A photo with the baskets ends in a forced purchase. Ask before touching.' },
    { title: 'Taxi meter jump', text: 'Meters run fast in lookalike taxis. Use Grab or a known taxi brand.' },
  ],
  bali: [
    { title: 'Money changer maths', text: 'Rigged calculators and quick hands shortchange you. Use banks and ATMs.' },
    { title: 'Scooter police stops', text: 'No licence means a roadside fine. Ride only with a valid licence and helmet.' },
    { title: 'Temple sarong sellers', text: 'Sellers insist you must buy before entry. Temples usually lend sarongs free.' },
    { title: 'Airport taxi touts', text: 'Touts quote double at arrivals. Use the official counter or Grab pickup point.' },
  ],
  kathmandu: [
    { title: 'Fake trekking permits', text: 'Permits sold in shops may not be real. Buy at the tourism board office.' },
    { title: 'Thamel taxi fares', text: 'Drivers quote tourist prices for short hops. Agree before sitting or walk.' },
    { title: 'Guide at the stupa', text: 'A friendly chat becomes a paid tour. Decide before you start walking together.' },
    { title: 'Fake charity schools', text: 'Donations for a school or orphanage rarely reach one. Give through known groups.' },
  ],
  dubai: [
    { title: 'Souk starting prices', text: 'First prices start around triple. Bargain hard or walk away, both work.' },
    { title: 'Gold weight tricks', text: 'Check weight and making charges on the bill before paying in the Gold Souk.' },
    { title: 'Desert safari add-ons', text: 'Cheap safaris add paid quad bikes and photos. Confirm what is included.' },
    { title: 'Fake perfume oils', text: 'Street sellers pass off diluted oils as branded. Buy inside proper shops.' },
  ],
  singapore: [
    { title: 'Attraction ticket resellers', text: 'Street sellers offer cheap tickets that fail at entry. Buy from official counters.' },
    { title: 'Lucky draw stalls', text: 'A free prize needs a payment to claim. Walk away.' },
    { title: 'Overpriced SIM cards', text: 'Airport kiosks charge more than city shops. Compare before buying.' },
    { title: 'Restaurant bill extras', text: 'Wet towels and peanuts are charged items. Decline them if you do not want them.' },
  ],
  'kuala-lumpur': [
    { title: 'Taxi no meter', text: 'Drivers at KL Sentral refuse meters. Use Grab instead.' },
    { title: 'Batu Caves monkeys', text: 'Monkeys grab food and shiny things. Keep bags closed and food hidden.' },
    { title: 'Fake branded goods', text: 'Petaling Street copies are sold as real. Pay copy prices only.' },
    { title: 'Tour desk markups', text: 'Hotel desks add big margins on day tours. Compare two desks before booking.' },
  ],
  colombo: [
    { title: 'Tuk tuk in dollars', text: 'Drivers quote dollars to tourists. Pay in rupees, agreed before the ride.' },
    { title: 'Gem shop detours', text: 'A short ride stops at a gem shop for commission. Insist on your destination.' },
    { title: 'Train ticket helpers', text: 'Helpers at the station add fees for free help. Buy at the counter yourself.' },
    { title: 'Beach seller pressure', text: 'Sellers follow until you buy. A firm no and walking on works.' },
  ],
  bundi: [
    { title: 'Combined palace ticket', text: 'Guides sell one palace-fort ticket that does not exist. Buy at each counter.' },
    { title: 'Stepwell guide fees', text: 'Unofficial guides demand payment at baoris. Agree a fee before any tour.' },
    { title: 'Auto flat rates', text: 'Short rides are quoted like day hire. Agree the fare first, town is small.' },
    { title: 'Painting copy shops', text: 'Prints are sold as original miniature work. Ask what it is before paying.' },
  ],
  orchha: [
    { title: 'Jhansi auto quotes', text: 'Autos to Jhansi are quoted flat and high. Agree the fare or take the bus.' },
    { title: 'Temple donation pressure', text: 'Priests may press for large donations after a blessing. Give only what you choose.' },
    { title: 'Guide at the cenotaphs', text: 'A short walk becomes a full paid tour. Set the price at the start.' },
    { title: 'River boat extras', text: 'Boat rides add charges mid-river. Agree route and total on the bank.' },
  ],
  majuli: [
    { title: 'Private boat touts', text: 'Touts at the ghat push pricey private boats. The shared ferry is the cheap ride.' },
    { title: 'Cycle rental damage', text: 'Old cycle faults become your repair bill. Test brakes and note damage first.' },
    { title: 'Mask price stories', text: 'Factory masks are sold as satra-made. Buy at Samaguri workshops if it matters.' },
    { title: 'Ferry timing tricks', text: 'Wrong ferry times push you to private boats. Ask your homestay for the schedule.' },
  ],
  ziro: [
    { title: 'Naharlagun taxi quotes', text: 'Inflated quotes at arrival. Book the ride through your homestay.' },
    { title: 'Permit helpers', text: 'Helpers charge to arrange permits you can get officially. Check the real process first.' },
    { title: 'Village tour add-ons', text: 'Walks gain paid stops you never agreed. Fix the plan and price before starting.' },
    { title: 'Cash-only surprises', text: 'Card machines fail and prices rise. Carry cash and confirm prices upfront.' },
  ],
  pai: [
    { title: 'Scooter damage claims', text: 'Rental shops bill old scratches. Photograph the bike from every side first.' },
    { title: 'Licence fines', text: 'Police checks near town fine riders without a licence. Carry yours and a helmet.' },
    { title: 'Waterfall entry fees', text: 'Unofficial fees appear at some falls. Pay only where there is a real counter.' },
    { title: 'Tour van markups', text: 'Street desks charge more for the same van. Compare two before booking.' },
  ],
  kampot: [
    { title: 'Tuk tuk day tours', text: 'Dollar prices with no route agreed. Fix stops and total before leaving.' },
    { title: 'Pepper farm copies', text: 'Cheap pepper is sold as Kampot pepper. Buy at a farm or trusted shop.' },
    { title: 'Boat sunset extras', text: 'Drinks and stops get added to the bill. Confirm what the ticket covers.' },
    { title: 'Bike rental faults', text: 'Worn brakes and tyres become your problem. Test ride before paying.' },
  ],
  'ninh-binh': [
    { title: 'Boat rower extras', text: 'Rowers ask extra mid-river. The ticket already covers the rowing.' },
    { title: 'Photo stop fees', text: 'Posing spots charge after the photo. Ask the price before stepping in.' },
    { title: 'Cycle rental switch', text: 'The good bike becomes a worse one at pickup. Check the bike you get.' },
    { title: 'Homestay tour markups', text: 'The same tour costs less in town. Compare before booking at your stay.' },
  ],
  ella: [
    { title: 'Tuk tuk triple fares', text: 'Ella Rock drops are quoted triple. Walk or agree the fare first.' },
    { title: 'Fake train tickets', text: 'Reserved seats sold outside the station may be fake. Buy at the counter.' },
    { title: 'Tea shop detours', text: 'Drivers stop at tea shops for commission. Say your stops before the ride.' },
    { title: 'Guide for easy hikes', text: 'Little Adam\u2019s Peak needs no guide. Decline politely at the trailhead.' },
  ],
  'luang-prabang': [
    { title: 'Boat price switch', text: 'Per person becomes per boat at the pier. Agree the total first.' },
    { title: 'Alms ceremony sellers', text: 'Overpriced rice is pushed on tourists at dawn. Watch respectfully instead.' },
    { title: 'Kuang Si van markups', text: 'Shared vans vary wildly in price. Compare two desks on the main street.' },
    { title: 'Night market first prices', text: 'Opening prices are for bargaining. Offer low and stay friendly.' },
  ],
  yogyakarta: [
    { title: 'Becak shop stops', text: 'Cheap becak rides end at batik shops. Use Grab or agree the stop list.' },
    { title: 'Fake batik art', text: 'Printed cloth is sold as hand-drawn batik. Ask and pay accordingly.' },
    { title: 'Borobudur ticket helpers', text: 'Helpers add fees at the gate. Buy at the official counter.' },
    { title: 'Parking fee collectors', text: 'Unofficial collectors appear at sights. Pay the posted rate only.' },
  ],
  'da-lat': [
    { title: 'Taxi farm tours', text: 'Farm stops turn out to be shops. Pick your own stops before booking.' },
    { title: 'Strawberry farm pressure', text: 'Picking baskets come with surprise minimums. Ask the price per kilo first.' },
    { title: 'Motorbike tour quotes', text: 'Easy rider prices jump with add-ons. Agree route, fuel and total upfront.' },
    { title: 'Night market scales', text: 'Fruit scales can read heavy. Watch the weighing and the price board.' },
  ],
  pokhara: [
    { title: 'Paragliding without papers', text: 'Cheap flights may lack licence or insurance. Ask for both before paying.' },
    { title: 'Lake boat hourly switch', text: 'Hourly hire becomes a fixed high price. Agree time and total at the dock.' },
    { title: 'Trekking gear copies', text: 'Branded gear in Lakeside is often copied. Pay copy prices, test zips.' },
    { title: 'Taxi airport quotes', text: 'Fixed tourist fares for a short ride. Agree or use a ride app where available.' },
  ],
  sigiriya: [
    { title: 'Fake compulsory fees', text: 'Guides at the gate add fees that do not exist. Ticket counter only.' },
    { title: 'Pidurangala guide push', text: 'The climb is short and marked. A guide is optional, whatever you are told.' },
    { title: 'Safari jeep switch', text: 'The jeep you booked becomes a shared one. Confirm private or shared in writing.' },
    { title: 'Spice garden stops', text: 'Drivers stop at spice gardens for commission. Set your stops before the ride.' },
  ],
  tbilisi: [
    { title: 'Airport taxi prices', text: 'Fixed tourist prices at arrivals. Use Bolt or the airport bus.' },
    { title: 'Sulphur bath upsells', text: 'Extras pile onto the room price. Confirm the full list before entering.' },
    { title: 'Wine shop tastings', text: 'Free tastings end in pricey bottles. Ask bottle prices before tasting.' },
    { title: 'Old town menu prices', text: 'Some menus hide service charges. Check the bill before paying.' },
  ],
  almaty: [
    { title: 'Lake tours without permits', text: 'Big Almaty Lake trips sold without permits or return time. Confirm both in writing.' },
    { title: 'Airport taxi touts', text: 'Touts quote several times the app price. Use Yandex Go.' },
    { title: 'Canyon tour add-ons', text: 'Entry fees and meals appear later. Ask what the price includes.' },
    { title: 'Bazaar scale tricks', text: 'Green Bazaar weights can read heavy. Watch the scale and price per kilo.' },
  ],
  chefchaouen: [
    { title: 'Photo spot fees', text: 'Blue doorways turn into paid photo traps. Ask the price before photos.' },
    { title: 'Medina guides', text: 'A short direction becomes a paid tour. Agree or use your map, town is small.' },
    { title: 'Hashish offers', text: 'Offers near the medina can end in police trouble. Decline and walk on.' },
    { title: 'Taxi to Akchour', text: 'Return rides are not included unless agreed. Fix both ways before leaving.' },
  ],
};

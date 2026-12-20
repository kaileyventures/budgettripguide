// Practical per-city info. Lodging is area + type with realistic price
// ranges, no invented hotel names. Visa notes are for Indian passports and
// must be confirmed on the official source before booking, rules change.
export type Practical = {
  lodging: { type: string; area: string; price: string }[];
  pass: string;
  sim: string;
  foodSpots: string;
  visa: string;
  airport: string;
  packing: string;
  emergency: string;
};

export const practical: Record<string, Practical> = {
  jaipur: {
    lodging: [
      { type: 'Hostel dorm', area: 'Bani Park, MI Road', price: '₹400-700 / night' },
      { type: 'Guesthouse / motel room', area: 'Old city edge, Sindhi Camp', price: '₹900-1,600 / night' },
      { type: 'Heritage hotel', area: 'Old city, Civil Lines', price: '₹2,500-5,000 / night' },
    ],
    pass: 'Jaipur Metro smart card for the old city line. No city pass worth buying.',
    sim: 'Indian SIM works. Airtel and Jio have the best old-city coverage.',
    foodSpots: 'MI Road sweets, Masala Chowk food court, old city chaat lanes.',
    visa: 'Domestic trip, carry a government photo ID for hotel check-in and monument tickets.',
    airport: 'Jaipur airport to old city: app cab ₹300-450, prepaid taxi counter inside arrivals.',
    packing: 'Cotton layers, scarf for fort sun, comfortable walking shoes. Winters need a jacket for mornings.',
    emergency: 'All emergencies 112. Tourist police helpline 1363.',
  },
  goa: {
    lodging: [
      { type: 'Hostel dorm', area: 'Anjuna, Vagator, Palolem', price: '₹500-900 / night' },
      { type: 'Guesthouse room', area: 'Assagao, Candolim, Agonda', price: '₹1,200-2,200 / night' },
      { type: 'Boutique hotel / resort', area: 'Candolim, Benaulim, Morjim', price: '₹3,500-8,000 / night' },
    ],
    pass: 'No transport pass. Scooter rental ₹400-600 a day is the local pass, licence required.',
    sim: 'Indian SIM works, Jio and Airtel both fine on the coast.',
    foodSpots: 'Beach shacks for fish thali, Panjim bakeries, Assagao cafes.',
    visa: 'Domestic trip, carry photo ID and driving licence if renting a scooter.',
    airport: 'Dabolim airport: prepaid taxi and GoaMiles app. Mopa airport is closer to North Goa, cab ₹800-1,400 to Anjuna side.',
    packing: 'Swimwear, sunscreen, sandals plus shoes for forts, light rain layer in monsoon months.',
    emergency: 'All emergencies 112. Tourist helpline 1363.',
  },
  manali: {
    lodging: [
      { type: 'Hostel dorm', area: 'Old Manali', price: '₹400-800 / night' },
      { type: 'Guesthouse room', area: 'Old Manali, Vashisht', price: '₹1,000-1,800 / night' },
      { type: 'River-view hotel', area: 'Naggar road, Aleo', price: '₹3,000-5,500 / night' },
    ],
    pass: 'No pass. Shared cabs from Mall Road for Solang and Atal Tunnel.',
    sim: 'Indian SIM works in town, patchy beyond Atal Tunnel. Download offline maps.',
    foodSpots: 'Old Manali cafes, Mall Road bakeries, Tibetan kitchen momos.',
    visa: 'Domestic trip, carry photo ID. Rohtang permit rules change by season, check locally.',
    airport: 'Nearest airport Bhuntar, then cab 1.5 hours ₹1,500-2,500. Most people take the overnight Volvo from Delhi.',
    packing: 'Layers, warm jacket even in summer evenings, trekking shoes, sunscreen for altitude.',
    emergency: 'All emergencies 112. Mountain rescue via local police 112.',
  },
  agra: {
    lodging: [
      { type: 'Hostel / guesthouse', area: 'Taj Ganj, near east gate', price: '₹500-1,000 / night' },
      { type: 'Budget hotel', area: 'Fatehabad Road', price: '₹1,200-2,200 / night' },
      { type: 'Taj-view hotel', area: 'Taj Ganj rooftops, Fatehabad Road', price: '₹3,000-7,000 / night' },
    ],
    pass: 'No pass. Book Taj tickets online on the ASI website to skip queues.',
    sim: 'Indian SIM works everywhere in the city.',
    foodSpots: 'Sadar Bazaar chaat, Deviram for bedai, Taj Ganj rooftop cafes.',
    visa: 'Domestic trip, carry photo ID. Taj Mahal closed on Fridays.',
    airport: 'Most arrive by train to Agra Cantt or expressway from Delhi, 3 to 4 hours. Cab from station ₹200-350.',
    packing: 'Modest clothing for monuments, sun hat, shoes easy to remove at temples and mosques.',
    emergency: 'All emergencies 112. Tourist police helpline 1363.',
  },
  bangkok: {
    lodging: [
      { type: 'Hostel dorm', area: 'Khao San, Silom, Sukhumvit', price: '₹700-1,200 / night' },
      { type: 'Budget hotel room', area: 'Pratunam, Silom, near BTS', price: '₹1,800-3,000 / night' },
      { type: 'Mid-range hotel', area: 'Sukhumvit, Riverside', price: '₹3,500-7,000 / night' },
    ],
    pass: 'Rabbit card for BTS, MRT uses contactless or tokens. One-day BTS pass about ₹350.',
    sim: 'Tourist SIM at the airport or 7-Eleven, AIS and TrueMove, passport needed. eSIM before flying also works.',
    foodSpots: 'Yaowarat Chinatown, food courts in malls, street stalls near BTS stations.',
    visa: 'Indian passport: visa-free entry has been offered in recent policy, but rules change. Confirm on the official Thai embassy or immigration site before booking, and carry return ticket and hotel proof.',
    airport: 'Suvarnabhumi: Airport Rail Link to Phaya Thai about ₹120, then BTS. Grab or metered taxi ₹900-1,300 with tolls.',
    packing: 'Light cotton, modest outfit for temples, umbrella for sudden rain, small daypack.',
    emergency: 'Police 191, tourist police 1155, ambulance 1669.',
  },
  hanoi: {
    lodging: [
      { type: 'Hostel dorm', area: 'Old Quarter', price: '₹500-900 / night' },
      { type: 'Small hotel room', area: 'Old Quarter, Hoan Kiem', price: '₹1,400-2,400 / night' },
      { type: 'Boutique hotel', area: 'French Quarter, Hoan Kiem', price: '₹3,000-6,000 / night' },
    ],
    pass: 'No city pass worth it. Grab app is the transport system for visitors.',
    sim: 'Viettel tourist SIM at the airport or in the Old Quarter, passport needed. eSIM also easy.',
    foodSpots: 'Old Quarter pho and bun cha lanes, egg coffee cafes, Dong Xuan market food.',
    visa: 'Indian passport: e-visa before travel via the official Vietnam immigration portal. Apply at least a week ahead, print the approval.',
    airport: 'Noi Bai airport: bus 86 to Old Quarter about ₹150, Grab car ₹900-1,200.',
    packing: 'Layers for Oct to Apr chill, rain jacket, walking shoes for broken pavements.',
    emergency: 'Police 113, ambulance 115, fire 114.',
  },
  bali: {
    lodging: [
      { type: 'Hostel / homestay', area: 'Ubud, Canggu, Uluwatu', price: '₹600-1,200 / night' },
      { type: 'Guesthouse with pool', area: 'Ubud, Sanur, Canggu', price: '₹1,500-2,800 / night' },
      { type: 'Villa / boutique hotel', area: 'Seminyak, Ubud, Nusa Dua', price: '₹4,000-9,000 / night' },
    ],
    pass: 'No pass. Private driver for a day ₹2,500-3,500 is the sightseeing pass.',
    sim: 'Telkomsel tourist SIM at the airport or official stores, passport and phone IMEI registration needed. eSIM avoids the queue.',
    foodSpots: 'Warungs everywhere, Canggu cafe strip, Ubud organic cafes, Jimbaran only for the sunset setting.',
    visa: 'Indian passport: visa on arrival for tourism, pay at the airport, plus the Bali tourist levy online. Confirm current rules on the official Indonesian immigration site.',
    airport: 'Ngurah Rai airport: Grab or Gojek from the official pickup zone ₹500-1,000 to Kuta or Canggu, more to Ubud.',
    packing: 'Swimwear, sarong for temples, reef-safe sunscreen, sandals plus walking shoes.',
    emergency: 'All emergencies 112. Tourist police in Kuta and Ubud.',
  },
  kathmandu: {
    lodging: [
      { type: 'Hostel dorm', area: 'Thamel', price: '₹500-1,000 / night' },
      { type: 'Guesthouse room', area: 'Thamel edge, Patan', price: '₹1,200-2,200 / night' },
      { type: 'Heritage hotel', area: 'Patan, Thamel, Boudha', price: '₹3,000-6,000 / night' },
    ],
    pass: 'No pass. Local buses and agreed-fare taxis.',
    sim: 'Ncell or NTC SIM in Thamel with passport and photo. Indian SIM roaming is expensive, local SIM is cheap.',
    foodSpots: 'Thamel dal bhat places, Boudha Tibetan kitchens, Patan Newari restaurants.',
    visa: 'Indian citizens: no visa for Nepal, carry passport or voter ID. Other nationalities get visa on arrival.',
    airport: 'Tribhuvan airport to Thamel: prepaid taxi counter ₹600-900, agree before loading bags.',
    packing: 'Layers, dust mask for city traffic, trekking shoes if heading to hills, power bank for load-shedding backups.',
    emergency: 'Police 100, ambulance 102, tourist police 1144.',
  },
  dubai: {
    lodging: [
      { type: 'Hostel / capsule', area: 'Deira, Al Barsha', price: '₹1,800-3,000 / night' },
      { type: 'Budget hotel', area: 'Deira, Bur Dubai, near metro', price: '₹3,500-5,500 / night' },
      { type: 'Mid-range hotel', area: 'Al Barsha, Marina, Downtown', price: '₹6,000-12,000 / night' },
    ],
    pass: 'Nol card for metro, tram, bus and abra. Day pass available at stations.',
    sim: 'Tourist SIM from du or Etisalat at the airport with passport. eSIM works well.',
    foodSpots: 'Deira cafeterias, Al Fahidi cafes, Marina and JBR restaurants, mall food courts.',
    visa: 'Indian passport: UAE tourist visa before travel through airline or agency, unless you hold a qualifying US or Schengen visa for visa on arrival. Confirm on the official UAE immigration site.',
    airport: 'Dubai airport: metro from Terminals 1 and 3, taxi ₹1,200-2,000 to Deira or Downtown.',
    packing: 'Modest clothing for old Dubai and mosques, light layers for strong air conditioning, sunglasses.',
    emergency: 'Police and ambulance 999.',
  },
  singapore: {
    lodging: [
      { type: 'Capsule / hostel', area: 'Bugis, Little India, Chinatown', price: '₹2,200-3,500 / night' },
      { type: 'Budget hotel', area: 'Geylang, Balestier, near MRT', price: '₹4,500-7,000 / night' },
      { type: 'Mid-range hotel', area: 'Bugis, Orchard, Marina', price: '₹8,000-14,000 / night' },
    ],
    pass: 'EZ-Link card or contactless bank card for MRT and buses. Tourist pass rarely pays off.',
    sim: 'Singtel or StarHub tourist SIM at the airport, passport needed. eSIM is simplest.',
    foodSpots: 'Hawker centres: Maxwell, Lau Pa Sat, Tekka, Newton. This is where Singapore eats.',
    visa: 'Indian passport: Singapore visa before travel through an authorised agent or airline partner. Fill the SG Arrival Card online before flying.',
    airport: 'Changi airport: MRT to the city about ₹150-250, taxi ₹1,500-2,200.',
    packing: 'Light cotton, umbrella, comfortable walking shoes, light layer for air conditioning.',
    emergency: 'Police 999, ambulance and fire 995.',
  },
  'kuala-lumpur': {
    lodging: [
      { type: 'Hostel dorm', area: 'Bukit Bintang, Chinatown', price: '₹700-1,200 / night' },
      { type: 'Budget hotel', area: 'Chinatown, Chow Kit, near MRT', price: '₹1,800-3,000 / night' },
      { type: 'Mid-range hotel', area: 'KLCC, Bukit Bintang', price: '₹3,500-7,000 / night' },
    ],
    pass: 'Touch n Go card for MRT, LRT, monorail and buses. MyCity pass for heavy sightseeing days.',
    sim: 'Hotlink or CelcomDigi tourist SIM at the airport or malls, passport needed.',
    foodSpots: 'Jalan Alor night street, mamak stalls, Chinatown kopitiams, mall food courts.',
    visa: 'Indian passport: visa-free entry has been offered in recent policy with MDAC arrival card filled online. Confirm on the official Malaysian immigration site before booking.',
    airport: 'KLIA: KLIA Ekspres train to KL Sentral about ₹1,000, airport bus ₹250-350, Grab ₹1,400-1,900.',
    packing: 'Light cotton, umbrella for afternoon storms, modest outfit for mosques.',
    emergency: 'All emergencies 999.',
  },
  colombo: {
    lodging: [
      { type: 'Hostel / guesthouse', area: 'Bambalapitiya, Mount Lavinia', price: '₹900-1,600 / night' },
      { type: 'Budget hotel', area: 'Wellawatte, Kollupitiya', price: '₹2,200-3,800 / night' },
      { type: 'Sea-view hotel', area: 'Galle Face, Kollupitiya', price: '₹4,500-9,000 / night' },
    ],
    pass: 'No pass. PickMe app plus coastal trains.',
    sim: 'Dialog or Mobitel tourist SIM at the airport with passport. eSIM also available.',
    foodSpots: 'Galle Face street food, rice and curry shops, bakery short eats, Bambalapitiya seafood.',
    visa: 'Indian passport: free ETA or visa on arrival in recent policy, apply on the official Sri Lanka ETA site before flying to be safe.',
    airport: 'Bandaranaike airport is near Negombo, 45 to 60 minutes to Colombo. PickMe or airport taxi ₹2,500-3,500, bus is the budget option.',
    packing: 'Light cotton, swimwear for Mount Lavinia, modest clothing for temples, umbrella.',
    emergency: 'Police 119, ambulance 1990.',
  },
};

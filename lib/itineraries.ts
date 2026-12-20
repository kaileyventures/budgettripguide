// Detailed day plans. Places are real; costs are realistic planning
// estimates in INR for one person (entry, local transport, food that day),
// labelled as estimates in the UI. Stay is counted in the planner totals.
export type DayPlan = {
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  transport: string;
  food: string;
  cost: number; // INR estimate for the day, excluding stay
};
export type CityGuide = {
  stay: { budget: string; comfort: string };
  food: { budget: string; comfort: string };
  gettingAround: string;
  days: DayPlan[];
};

export const guides: Record<string, CityGuide> = {
  jaipur: {
    stay: {
      budget: 'Hostel dorm near Bani Park or MI Road, ₹400-700 a night. Private room in a guesthouse ₹900-1,400.',
      comfort: 'Heritage haveli hotel in the old city, ₹2,500-4,500 a night with breakfast.',
    },
    food: {
      budget: 'Laxmi Misthan Bhandar for pyaaz kachori, thali places near MI Road ₹150-250 a meal.',
      comfort: 'Handi or Spice Court for laal maas and kebabs, ₹700-1,100 for two.',
    },
    gettingAround: 'Metro covers the old city line. App cabs ₹120-250 across town. Autos only with the fare agreed first.',
    days: [
      { title: 'Amber Fort and Jal Mahal', morning: 'Reach Amber Fort by 8 am before tour buses. Walk up or take a shared jeep, see Sheesh Mahal and the courtyards.', afternoon: 'Jal Mahal photo stop on the way back, then lunch near MI Road and rest through the heat.', evening: 'Albert Hall Museum lit up, then dinner in the old city.', transport: 'App cab to Amber ₹250-350, bus back ₹20-30.', food: 'Kachori breakfast, thali lunch, kulfi at Pandit Kulfi.', cost: 950 },
      { title: 'Old city palaces', morning: 'Hawa Mahal from the street cafes opposite, then City Palace.', afternoon: 'Jantar Mantar next door, then Johari Bazaar for jewellery and block prints.', evening: 'Nahargarh Fort for sunset over the city, carry water.', transport: 'Walk the old city, cab up to Nahargarh ₹200-300.', food: 'Masala Chowk food court for chaat and dosa in one place.', cost: 1100 },
      { title: 'Forts and stepwell', morning: 'Jaigarh Fort for the cannon and views, quieter than Amber.', afternoon: 'Panna Meena ka Kund stepwell and Anokhi Museum of hand printing.', evening: 'Raj Mandir cinema if a show fits, it is a sight by itself.', transport: 'Cab circuit Amber side ₹600-800 for half a day.', food: 'Rawat Misthan for mirchi vada and lassi.', cost: 900 },
      { title: 'Markets and food walk', morning: 'Bapu Bazaar and Tripolia Bazaar, bargain to about half the first price.', afternoon: 'Galtaji monkey temple on the edge of town.', evening: 'Chokhi Dhani only if you like village-theme dinners, otherwise a rooftop in the old city.', transport: 'Metro plus walking, cab to Galtaji ₹200.', food: 'Street chaat crawl, keep small notes handy.', cost: 800 },
    ],
  },
  goa: {
    stay: {
      budget: 'Hostel in Anjuna, Vagator or Palolem ₹500-900 a night. Guesthouse room ₹1,200-2,000.',
      comfort: 'Boutique stay in Assagao or Candolim ₹3,500-6,000 a night.',
    },
    food: {
      budget: 'Beach shack fish thali ₹250-400, local bakeries for poi and cutlets.',
      comfort: 'Gunpowder in Assagao or Fisherman\'s Wharf, ₹1,200-1,800 for two.',
    },
    gettingAround: 'Scooter ₹400-600 a day plus fuel, licence required. GoaMiles app cabs where scooters do not work. Local buses are cheap and slow.',
    days: [
      { title: 'North Goa beaches', morning: 'Anjuna beach and the flea market area, swim before crowds.', afternoon: 'Vagator and Chapora Fort views, lunch at a shack.', evening: 'Sunset at Vagator cliff, dinner in Anjuna.', transport: 'Scooter all day, fuel ₹200.', food: 'Fish thali lunch, prawn curry rice dinner.', cost: 1100 },
      { title: 'Old Goa and Panjim', morning: 'Basilica of Bom Jesus and Se Cathedral in Old Goa.', afternoon: 'Fontainhas Latin quarter walk in Panjim, cafes and bakeries.', evening: 'Mandovi riverfront and a casino boat only to look, dinner in Panjim.', transport: 'Bus to Panjim ₹40-60, walk the quarter.', food: 'Confeitaria 31 de Janeiro for bebinca and coffee.', cost: 850 },
      { title: 'South Goa slow day', morning: 'Palolem beach, kayak in the bay if the sea is calm.', afternoon: 'Butterfly Beach boat from Palolem, price agreed before boarding.', evening: 'Silent noise party nights in Palolem or a quiet shack dinner.', transport: 'Bus or shared cab south ₹300-500, boat ₹500-800 shared.', food: 'Cafe breakfast, seafood grill dinner.', cost: 1400 },
      { title: 'Waterfall or spice farm', morning: 'Dudhsagar jeep safari in season, or a spice farm tour near Ponda.', afternoon: 'Back to the beach, rest, swim.', evening: 'Baga and Tito\'s lane only if nightlife is the point, otherwise Candolim dinner.', transport: 'Shared jeep or cab ₹800-1,200 split with others.', food: 'Spice farm lunch is usually included in the tour.', cost: 1500 },
    ],
  },
  manali: {
    stay: {
      budget: 'Hostel in Old Manali ₹400-800 a night, guesthouse room ₹1,000-1,800.',
      comfort: 'River-view hotel on the Naggar road ₹3,000-5,500 a night.',
    },
    food: {
      budget: 'Old Manali cafes, thukpa and momos ₹150-300 a meal.',
      comfort: 'Johnson\'s or Cafe 1947, ₹900-1,400 for two.',
    },
    gettingAround: 'Walk Old Manali and Mall Road. Shared cabs to Solang and Atal Tunnel, private cab ₹1,500-2,500 a day.',
    days: [
      { title: 'Old Manali', morning: 'Manu Temple and the lanes of Old Manali, cafe breakfast.', afternoon: 'Hidimba Temple in the cedar forest, then the nature park.', evening: 'Mall Road walk, dinner in Old Manali.', transport: 'Walking, auto ₹100-150 if tired.', food: 'Trout is the local splurge, momos the budget staple.', cost: 800 },
      { title: 'Solang Valley', morning: 'Shared cab to Solang, ropeway or paragliding only with a licensed operator and clear weather.', afternoon: 'Back to town, Tibetan monastery and market.', evening: 'Cafe dinner, early night if Atal Tunnel is tomorrow.', transport: 'Shared cab ₹300-500 a seat, activities extra.', food: 'Maggi and chai at Solang stalls, proper dinner in town.', cost: 1300 },
      { title: 'Atal Tunnel and Sissu', morning: 'Drive through Atal Tunnel to Sissu, waterfall and lake.', afternoon: 'Back via the same road, stops for photos, lunch in Sissu dhabas.', evening: 'Rest, hot shower, light dinner.', transport: 'Shared cab ₹700-1,000 a seat, private ₹2,500-3,500.', food: 'Dhaba rajma rice in Sissu ₹150-250.', cost: 1500 },
      { title: 'Jogini Falls and Vashisht', morning: 'Walk to Jogini Falls through the village.', afternoon: 'Vashisht hot springs and temple.', evening: 'Souvenir shopping on Mall Road, pack for the bus.', transport: 'Walk plus auto ₹150-250.', food: 'Cafe lunch in Vashisht, bakery snacks for the road.', cost: 700 },
    ],
  },
  agra: {
    stay: {
      budget: 'Hostel or guesthouse in Taj Ganj, 10 minutes from the east gate, ₹500-1,000 a night.',
      comfort: 'Hotel with a Taj view from the rooftop, ₹3,000-6,000 a night.',
    },
    food: {
      budget: 'Deviram Sweets for bedai and jalebi, chaat at Sadar Bazaar ₹100-250.',
      comfort: 'Pinch of Spice or Esphahan for Mughlai, ₹1,200-2,000 for two.',
    },
    gettingAround: 'App cabs and autos, agree auto fares first. E-rickshaws near the Taj gates. Metro is expanding, do not count on it yet.',
    days: [
      { title: 'Taj Mahal at sunrise', morning: 'East gate by 6 am, Taj in early light, two to three hours inside. Closed on Fridays.', afternoon: 'Rest, then Mehtab Bagh across the river for the sunset view.', evening: 'Sadar Bazaar chaat walk.', transport: 'Walk from Taj Ganj, cab to Mehtab Bagh ₹200-300.', food: 'Bedai breakfast after the Taj, chaat dinner.', cost: 1200 },
      { title: 'Agra Fort and old city', morning: 'Agra Fort, Jahangiri Mahal and the Taj view from Musamman Burj.', afternoon: 'Jama Masjid and Kinari Bazaar lanes.', evening: 'Petha shopping, Panchhi Petha is the famous one, compare prices.', transport: 'Auto circuit ₹300-500 with fare agreed.', food: 'Mughlai lunch near the fort, petha to take home.', cost: 900 },
      { title: 'Fatehpur Sikri', morning: 'Bus or cab to Fatehpur Sikri, Buland Darwaza and the palace complex.', afternoon: 'Back to Agra, Itimad-ud-Daulah, the baby Taj, in late light.', evening: 'Rooftop dinner with a Taj view in Taj Ganj.', transport: 'Bus ₹60-100 each way, cab ₹1,500-2,000 round trip.', food: 'Dhaba lunch on the highway, rooftop dinner.', cost: 1100 },
    ],
  },
  bangkok: {
    stay: {
      budget: 'Hostel near Khao San or Silom ₹700-1,200 a night, private room ₹1,600-2,500.',
      comfort: 'Hotel on the BTS line in Sukhumvit or Silom ₹3,500-6,000 a night.',
    },
    food: {
      budget: 'Street stalls and food courts, pad thai or khao man gai ₹150-300 a meal.',
      comfort: 'Thipsamai, Jay Fai queue permitting, or a riverside restaurant ₹1,200-2,000 for two.',
    },
    gettingAround: 'BTS Skytrain and MRT with a Rabbit card, river boats on the Chao Phraya. Grab for late nights. Tuk tuks only for short fun rides, fare agreed.',
    days: [
      { title: 'Grand Palace and Wat Pho', morning: 'Grand Palace and Wat Phra Kaew at opening, dress code enforced, shoulders and knees covered.', afternoon: 'Wat Pho reclining Buddha next door, cross the river to Wat Arun.', evening: 'Chinatown Yaowarat street food crawl.', transport: 'River boat ₹40-80, MRT to Chinatown.', food: 'Boat noodles lunch, Yaowarat seafood and desserts.', cost: 2200 },
      { title: 'Canals and markets', morning: 'Longtail boat through Thonburi canals, agree the price at the pier.', afternoon: 'Chatuchak market on weekends, or MBK and Siam malls for air conditioning.', evening: 'Rooftop bar for one drink with the view, or Asiatique night market.', transport: 'BTS day pass about ₹350, boat ₹400-700 shared.', food: 'Market snacks all day, mango sticky rice.', cost: 2000 },
      { title: 'Floating market or Ayutthaya', morning: 'Damnoen Saduak floating market early, or train to Ayutthaya for temple ruins.', afternoon: 'Back to Bangkok, Thai massage, one hour about ₹600-900.', evening: 'Khao San Road to see it once, dinner one street away where prices drop.', transport: 'Tour bus or train ₹300-900 depending on choice.', food: 'Floating market boat noodles, massage-day light dinner.', cost: 2400 },
      { title: 'Local Bangkok', morning: 'Jim Thompson House and the canal beside it.', afternoon: 'Lumphini Park, monitor lizards and shade.', evening: 'Jodd Fairs night market for dinner and shopping.', transport: 'BTS and MRT all day ₹250-400.', food: 'Food court lunch, night market dinner.', cost: 1600 },
    ],
  },
  hanoi: {
    stay: {
      budget: 'Hostel in the Old Quarter ₹500-900 a night, small hotel room ₹1,400-2,200.',
      comfort: 'Boutique hotel near Hoan Kiem Lake ₹3,000-5,500 a night.',
    },
    food: {
      budget: 'Pho and bun cha street spots ₹120-250 a meal, egg coffee ₹100-180.',
      comfort: 'Cha Ca Thang Long or a French-Vietnamese place ₹1,000-1,600 for two.',
    },
    gettingAround: 'Walk the Old Quarter. Grab bike ₹80-200 a ride removes bargaining. Airport bus 86 is the budget way in.',
    days: [
      { title: 'Old Quarter', morning: 'Hoan Kiem Lake and Ngoc Son Temple, coffee overlooking the lake.', afternoon: 'Old Quarter lanes by trade, Dong Xuan Market.', evening: 'Ta Hien beer street, one fresh beer then dinner nearby.', transport: 'Walking, Grab bike for tired feet.', food: 'Pho breakfast, bun cha lunch, egg coffee.', cost: 1100 },
      { title: 'History day', morning: 'Temple of Literature, then the Vietnam Museum of Ethnology if time allows.', afternoon: 'Hoa Lo Prison museum, sobering and central.', evening: 'Water puppet theatre at Thang Long, book seats earlier in the day.', transport: 'Grab rides ₹300-500 total.', food: 'Banh mi lunch, cha ca dinner.', cost: 1300 },
      { title: 'Ha Long Bay', morning: 'Bus to Ha Long Bay, cruise among the limestone islands, kayak stop.', afternoon: 'Cave visit on the cruise, seafood lunch on board.', evening: 'Back to Hanoi late, light dinner near the hotel.', transport: 'Cruise package with transfers ₹3,500-5,500, book a day ahead.', food: 'Cruise lunch included, confirm when booking.', cost: 4500 },
      { title: 'Train Street and cafes', morning: 'Train Street cafes, check train timings with the cafe owner, stay behind the line.', afternoon: 'St Joseph Cathedral area, souvenir shopping on Hang Gai.', evening: 'Night market on weekends, street dinner.', transport: 'Walking and Grab ₹200-300.', food: 'Cafe breakfast, street dinner crawl.', cost: 1000 },
    ],
  },
  bali: {
    stay: {
      budget: 'Hostel or homestay in Ubud or Canggu ₹600-1,200 a night, private room ₹1,500-2,500.',
      comfort: 'Villa or boutique hotel with pool ₹4,000-8,000 a night.',
    },
    food: {
      budget: 'Warungs for nasi campur ₹150-300 a meal.',
      comfort: 'Locavore To Go or a Canggu cafe strip dinner ₹1,200-2,000 for two.',
    },
    gettingAround: 'Grab and Gojek in the south. Scooter only with an international licence and helmet. Private driver for a day ₹2,500-3,500, split with others.',
    days: [
      { title: 'Ubud', morning: 'Sacred Monkey Forest at opening, keep glasses and phones secured.', afternoon: 'Ubud Palace, Saraswati Temple, art market.', evening: 'Kecak or Legong dance at the palace, tickets at the gate.', transport: 'Walk central Ubud, Grab for edges.', food: 'Warung lunch, bebek betutu if splurging.', cost: 1500 },
      { title: 'Rice terraces and temples', morning: 'Tegalalang rice terraces early for light and fewer crowds.', afternoon: 'Tirta Empul holy spring temple, sarong provided with entry.', evening: 'Back to Ubud, cafe dinner on Jalan Monkey Forest.', transport: 'Driver half day ₹1,500-2,000 or shared tour.', food: 'Terrace cafe coffee, warung dinner.', cost: 1800 },
      { title: 'Uluwatu cliffs', morning: 'Padang Padang or Bingin beach, swim with care for currents.', afternoon: 'Uluwatu Temple on the cliff, watch monkeys and belongings.', evening: 'Kecak fire dance at sunset, book the ticket before the show.', transport: 'Grab or driver south ₹800-1,200.', food: 'Seafood at Jimbaran is tourist priced, eat in Uluwatu instead.', cost: 1900 },
      { title: 'Canggu and Tanah Lot', morning: 'Surf lesson at Batu Bolong or a slow cafe morning.', afternoon: 'Tanah Lot temple, best late afternoon.', evening: 'Sunset at the temple or back in Canggu for dinner.', transport: 'Grab rides ₹600-1,000 total.', food: 'Cafe breakfast, warung dinner.', cost: 1600 },
    ],
  },
  kathmandu: {
    stay: {
      budget: 'Hostel or guesthouse in Thamel ₹500-1,000 a night, one street out prices drop.',
      comfort: 'Heritage hotel in Patan or Thamel ₹3,000-5,500 a night.',
    },
    food: {
      budget: 'Dal bhat sets ₹200-350, momos everywhere ₹120-250.',
      comfort: 'Garden of Dreams cafe or a Newari kitchen ₹900-1,400 for two.',
    },
    gettingAround: 'Walk Thamel and the old city. Taxis with fare agreed, Pathao app where it works. Local buses to Bhaktapur and Boudha are very cheap.',
    days: [
      { title: 'Boudhanath and Pashupatinath', morning: 'Boudhanath stupa, walk clockwise with the pilgrims, rooftop tea.', afternoon: 'Pashupatinath temple complex, non-Hindus view from across the river.', evening: 'Thamel dinner and trekking shop window shopping.', transport: 'Bus or taxi ₹200-500 total.', food: 'Tibetan thukpa near Boudha, dal bhat dinner.', cost: 1000 },
      { title: 'Durbar squares', morning: 'Kathmandu Durbar Square and Kumari Ghar courtyard.', afternoon: 'Asan market lanes, spices and brassware.', evening: 'Garden of Dreams for a quiet hour.', transport: 'Walking most of the day.', food: 'Newari snacks in Asan, cafe dinner.', cost: 900 },
      { title: 'Bhaktapur', morning: 'Bus to Bhaktapur, Nyatapola Temple and pottery square.', afternoon: 'Durbar Square and the 55-window palace, juju dhau curd.', evening: 'Back to Kathmandu before dark, dinner in Thamel.', transport: 'Bus ₹60-100, entry fee is the big cost, keep the ticket.', food: 'Juju dhau, Newari lunch in Bhaktapur.', cost: 1800 },
      { title: 'Swayambhunath and Patan', morning: 'Swayambhunath monkey temple at sunrise, climb the east stairs.', afternoon: 'Patan Durbar Square and the museum, metalwork shops.', evening: 'Farewell dal bhat, pack and confirm onward transport.', transport: 'Taxi hops ₹500-800 total.', food: 'Cafe lunch in Patan, dal bhat dinner.', cost: 1300 },
    ],
  },
  dubai: {
    stay: {
      budget: 'Hostel or budget hotel in Deira or Bur Dubai ₹1,800-3,000 a night.',
      comfort: 'Hotel near a metro station in Al Barsha or Deira ₹5,000-9,000 a night.',
    },
    food: {
      budget: 'Cafeterias and South Asian eateries in Deira, shawarma and biryani ₹300-600 a meal.',
      comfort: 'Al Ustad Special Kabab or a Marina restaurant ₹1,500-2,500 for two.',
    },
    gettingAround: 'Nol card for metro, tram and abra. Taxis are metered. Walking works in old Dubai and the Marina, not between them.',
    days: [
      { title: 'Old Dubai', morning: 'Al Fahidi historical district and Dubai Museum area, coffee museum lane.', afternoon: 'Abra across the creek to Deira, gold and spice souks.', evening: 'Dinner in Deira, shawarma and fresh juice.', transport: 'Metro plus abra ₹20 a crossing.', food: 'Cafeteria breakfast, Deira dinner.', cost: 1800 },
      { title: 'Downtown', morning: 'Dubai Mall and the Burj Khalifa from outside, book At The Top well ahead if going up.', afternoon: 'Souk Al Bahar and the lake promenade.', evening: 'Dubai Fountain show from the promenade, free.', transport: 'Metro to Burj Khalifa station, long walkway in.', food: 'Mall food court is the budget choice here.', cost: 2200 },
      { title: 'Marina and beach', morning: 'JBR beach and The Walk, swim before midday heat.', afternoon: 'Marina promenade and tram ride.', evening: 'Bluewaters Island and Ain Dubai views at dusk.', transport: 'Tram and metro day travel ₹400-600.', food: 'Beach cafe lunch, Marina dinner.', cost: 2000 },
      { title: 'Desert safari', morning: 'Slow morning, Gold Souk revisit or Frame from outside.', afternoon: 'Shared desert safari pickup, dune drive and camp.', evening: 'Camp dinner and shows, back to the hotel late. Confirm inclusions before paying.', transport: 'Safari package ₹2,500-4,000 shared.', food: 'Camp dinner usually included, confirm.', cost: 3500 },
    ],
  },
  singapore: {
    stay: {
      budget: 'Capsule or hostel in Bugis, Little India or Chinatown ₹2,200-3,500 a night.',
      comfort: 'Hotel near an MRT station in Bugis or Orchard ₹7,000-12,000 a night.',
    },
    food: {
      budget: 'Hawker centres, chicken rice or laksa ₹400-700 a meal. This is the budget hack.',
      comfort: 'Jumbo Seafood chilli crab or a Boat Quay dinner ₹2,500-4,000 for two.',
    },
    gettingAround: 'MRT and buses with an EZ-Link or contactless card. Walking between central sights is easy and shaded in places.',
    days: [
      { title: 'Marina Bay', morning: 'Merlion Park and the bay promenade before heat builds.', afternoon: 'Gardens by the Bay outdoor gardens free, domes paid if budget allows.', evening: 'Supertree light show, then Lau Pa Sat hawker dinner.', transport: 'MRT day travel ₹500-800.', food: 'Hawker lunch and satay street dinner.', cost: 2800 },
      { title: 'Chinatown and Little India', morning: 'Buddha Tooth Relic Temple and Chinatown lanes.', afternoon: 'Little India, Tekka Centre food and Sri Veeramakaliamman Temple.', evening: 'Kampong Glam, Haji Lane and Sultan Mosque at dusk.', transport: 'MRT hops, mostly walking.', food: 'Tekka Centre lunch, murtabak dinner.', cost: 2200 },
      { title: 'Sentosa or East Coast', morning: 'Sentosa beaches by monorail, or East Coast Park cycling.', afternoon: 'SEA Aquarium only if it fits the budget, otherwise beach and shade.', evening: 'Back to the city, Clarke Quay river walk.', transport: 'Monorail and MRT ₹600-900.', food: 'Food court lunch, hawker dinner.', cost: 2600 },
      { title: 'Botanic Gardens', morning: 'Singapore Botanic Gardens early, National Orchid Garden paid section.', afternoon: 'Orchard Road window shopping and air conditioning.', evening: 'Newton Food Centre dinner.', transport: 'MRT ₹400-700.', food: 'Kaya toast breakfast, hawker dinner.', cost: 2000 },
    ],
  },
  'kuala-lumpur': {
    stay: {
      budget: 'Hostel in Bukit Bintang or Chinatown ₹700-1,200 a night, budget hotel ₹1,800-2,800.',
      comfort: 'Hotel near KLCC or Bukit Bintang ₹3,500-6,000 a night.',
    },
    food: {
      budget: 'Mamak stalls and food courts, nasi lemak or roti canai ₹150-350 a meal.',
      comfort: 'Jalan Alor seafood or a KLCC restaurant ₹1,200-2,000 for two.',
    },
    gettingAround: 'MRT, LRT and monorail with a Touch n Go card. Grab is cheap. Free Go KL buses on some central routes.',
    days: [
      { title: 'KLCC and towers', morning: 'Petronas Towers from KLCC Park, lake and fountains.', afternoon: 'Suria KLCC and Aquaria only if budget allows.', evening: 'Bukit Bintang and Jalan Alor food street dinner.', transport: 'MRT and walking ₹200-400.', food: 'Mamak breakfast, Jalan Alor dinner.', cost: 1500 },
      { title: 'Batu Caves', morning: 'Train to Batu Caves early, climb the coloured stairs, watch monkeys and belongings.', afternoon: 'Back to Chinatown, Central Market and Petaling Street.', evening: 'Kwai Chai Hong lane and dinner in Chinatown.', transport: 'KTM train return ₹150-250.', food: 'Banana leaf lunch, street dinner.', cost: 1200 },
      { title: 'Old KL', morning: 'Merdeka Square, Sultan Abdul Samad Building, River of Life.', afternoon: 'Islamic Arts Museum or National Mosque, check visiting hours.', evening: 'KL Tower area at dusk, dinner in Bukit Bintang.', transport: 'LRT and walking ₹200-350.', food: 'Food court lunch, mamak dinner.', cost: 1300 },
      { title: 'Day trip choice', morning: 'Genting Highlands bus and cable car, or Putrajaya mosques and lake.', afternoon: 'Back to KL, rest and pack.', evening: 'Last Jalan Alor dinner, souvenir stop.', transport: 'Bus package ₹800-1,400 depending on choice.', food: 'Highlands food court or Putrajaya lunch.', cost: 1800 },
    ],
  },
  colombo: {
    stay: {
      budget: 'Hostel or guesthouse in Bambalapitiya or Mount Lavinia ₹900-1,600 a night.',
      comfort: 'Hotel on Galle Road with sea view ₹4,500-8,000 a night.',
    },
    food: {
      budget: 'Rice and curry shops ₹250-450 a meal, short eats from bakeries.',
      comfort: 'Ministry of Crab if splurging, or a Galle Face hotel dinner ₹2,000-3,500 for two.',
    },
    gettingAround: 'PickMe app for tuk tuks and cars, no bargaining. Trains along the coast are scenic and cheap. Buses are cheapest and crowded.',
    days: [
      { title: 'Fort and Pettah', morning: 'Galle Face Green promenade, then Fort area colonial buildings.', afternoon: 'Pettah market and Jami Ul-Alfar red mosque from outside.', evening: 'Galle Face street food, isso wade and kottu.', transport: 'PickMe rides ₹400-700 total.', food: 'Bakery short eats, street dinner.', cost: 1300 },
      { title: 'Temples and museums', morning: 'Gangaramaya Temple and Seema Malaka on the lake.', afternoon: 'National Museum, then Independence Square.', evening: 'Dinner in Bambalapitiya, seafood or rice and curry.', transport: 'PickMe and walking ₹400-600.', food: 'Rice and curry lunch, seafood dinner.', cost: 1500 },
      { title: 'Train to Galle', morning: 'Coastal train to Galle, sit on the sea side.', afternoon: 'Galle Fort walls, lighthouse and lanes.', evening: 'Train or bus back to Colombo, light dinner.', transport: 'Train return ₹300-600 depending on class.', food: 'Fort cafe lunch, bakery snacks on the train.', cost: 1700 },
      { title: 'Mount Lavinia', morning: 'Beach morning in Mount Lavinia, swim only where locals swim.', afternoon: 'Back to Colombo, souvenir shopping at Barefoot or Laksala.', evening: 'Last dinner near Galle Face, pack.', transport: 'Train or PickMe ₹300-600.', food: 'Beach cafe lunch, kottu dinner.', cost: 1400 },
    ],
  },
};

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
  bundi: {
    stay: {
      budget: 'Guesthouse in the old town below the palace ₹600-1,100 a night. Dorm beds are rare here.',
      comfort: 'Haveli hotel with a palace view ₹2,000-4,000 a night.',
    },
    food: {
      budget: 'Thali and kachori places near Sadar Bazaar ₹120-220 a meal.',
      comfort: 'Rooftop cafe near the palace, Rajasthani thali ₹500-800 for two.',
    },
    gettingAround: 'Walk the old town. Auto ₹50-100 for the stepwell and lake side. Bus to Kota for trains onward.',
    days: [
      { title: 'Garh Palace and Chitrashala', morning: 'Climb to Garh Palace early. Chitrashala murals are the highlight, go slow.', afternoon: 'Blue lanes below the palace, chai stops, rest in the heat.', evening: 'Nawal Sagar lake at dusk, palace reflected in the water.', transport: 'Walking all day, auto back ₹50 if tired.', food: 'Kachori breakfast, thali lunch near Sadar Bazaar.', cost: 650 },
      { title: 'Taragarh Fort', morning: 'Walk up to Taragarh Fort before it gets hot. Carry water, path is rough.', afternoon: 'Rest, then old town bazaars for miniature paintings and bangles.', evening: 'Sunset from the fort side or a rooftop in town.', transport: 'Walking, auto to the fort base ₹60-100.', food: 'Dal baati at a local dhaba, lassi after.', cost: 600 },
      { title: 'Stepwells of Bundi', morning: 'Raniji ki Baori, the big carved stepwell, best in morning light.', afternoon: 'Nagar Sagar Kund twin stepwells and the old city gates.', evening: 'Market walk, sweets from the old town shops.', transport: 'Auto circuit ₹200-300, or walk between wells.', food: 'Street chaat dinner, keep small notes.', cost: 550 },
      { title: 'Sukh Mahal and Jait Sagar', morning: 'Auto out to Sukh Mahal palace on Jait Sagar lake.', afternoon: 'Phool Sagar side lanes, slow afternoon, pack.', evening: 'Last rooftop dinner facing the palace.', transport: 'Auto return to Sukh Mahal ₹250-350 agreed first.', food: 'Thali lunch, rooftop dinner.', cost: 700 },
    ],
  },
  orchha: {
    stay: {
      budget: 'Guesthouse near Ram Raja Temple ₹500-1,000 a night.',
      comfort: 'Heritage hotel by the Betwa river ₹2,500-5,000 a night.',
    },
    food: {
      budget: 'Dhabas on the main road, thali ₹120-200 a meal.',
      comfort: 'River-view restaurant dinner ₹600-1,000 for two.',
    },
    gettingAround: 'Everything central is walkable. Cycle hire ₹100-200 a day for the river side. Auto to Jhansi station ₹300-450 agreed first.',
    days: [
      { title: 'Palaces of the fort complex', morning: 'Jahangir Mahal first, then Raja Mahal murals next door.', afternoon: 'Rai Praveen Mahal and the fort gardens, rest after.', evening: 'Betwa river bank as the light drops.', transport: 'Walking, cycle if you hired one.', food: 'Paratha breakfast, thali lunch on the main road.', cost: 600 },
      { title: 'Temples in town', morning: 'Ram Raja Temple for morning aarti, dress modestly.', afternoon: 'Chaturbhuj Temple, climb for the town view if open.', evening: 'Main road bazaar, chai and snacks.', transport: 'Walking all day.', food: 'Samosa and jalebi from the temple road stalls.', cost: 450 },
      { title: 'Cenotaphs and the Betwa', morning: 'Cycle to the Bundela cenotaphs on the Betwa bank.', afternoon: 'Shaded riverbank, birdwatching, slow lunch.', evening: 'Sunset behind the chhatris, best photo of the trip.', transport: 'Cycle hire ₹100-200, or walk 20 minutes.', food: 'Dhaba lunch, light dinner in town.', cost: 500 },
      { title: 'Lakshmi Narayan Temple', morning: 'Walk out to Lakshmi Narayan Temple for the frescoes.', afternoon: 'Phool Bagh gardens, pack, last bazaar round.', evening: 'Auto to Jhansi for an evening train, or one more river sunset.', transport: 'Auto to Jhansi ₹300-450, agree before boarding.', food: 'Thali lunch, train snacks from the bazaar.', cost: 650 },
    ],
  },
  majuli: {
    stay: {
      budget: 'Homestay or bamboo cottage near Garamur ₹700-1,200 a night, often with meals.',
      comfort: 'Riverside resort cottage ₹2,500-4,500 a night.',
    },
    food: {
      budget: 'Assamese thali at homestays and Garamur eateries ₹150-300 a meal.',
      comfort: 'Homestay fish curry dinner, pay the family rate, ₹400-700 for two.',
    },
    gettingAround: 'Cycle hire ₹150-250 a day is the island transport. Shared autos on main roads. Ferries set the schedule, check times a day ahead.',
    days: [
      { title: 'Ferry in and island lanes', morning: 'Shared ferry from Nimati Ghat near Jorhat to Majuli. Sit outside, river is huge.', afternoon: 'Check in, hire a cycle, ride the bamboo bridge and paddy lanes.', evening: 'Sunset over the Brahmaputra from the embankment.', transport: 'Ferry ₹50-100 a person, auto to homestay ₹150-300.', food: 'Homestay Assamese thali dinner.', cost: 700 },
      { title: 'Satra day', morning: 'Auniati Satra, museum of old artefacts, ask before photos.', afternoon: 'Garmur Satra and its prayer hall, monks may explain the routine.', evening: 'Village walk near Garamur, early dinner.', transport: 'Cycle between satras, shared auto if raining.', food: 'Rice, dal, local greens and fish if offered.', cost: 600 },
      { title: 'Masks and pottery', morning: 'Samaguri Satra mask makers, watch a mask take shape.', afternoon: 'Salmora pottery village if your host can arrange it.', evening: 'Cultural performance at a satra if one is on, ask locally.', transport: 'Cycle or homestay-arranged auto ₹400-600 for the circuit.', food: 'Pitha snacks with tea, thali dinner.', cost: 800 },
      { title: 'Mishing village and ferry out', morning: 'Stilt houses in a Mishing village, rice beer only if offered politely.', afternoon: 'Pack, cycle to the ghat with time to spare.', evening: 'Ferry back to Nimati Ghat, onward to Jorhat.', transport: 'Ferry ₹50-100, shared auto to Jorhat town.', food: 'Early homestay breakfast, snacks on the ferry.', cost: 650 },
    ],
  },
  ziro: {
    stay: {
      budget: 'Homestay in Hong or Hari village ₹800-1,400 a night, meals extra or included, confirm.',
      comfort: 'Cottage stay in the valley ₹3,000-5,500 a night.',
    },
    food: {
      budget: 'Homestay meals and Ziro town eateries ₹200-350 a meal.',
      comfort: 'Cafe dinner in Hapoli, momos and local rice dishes ₹700-1,100 for two.',
    },
    gettingAround: 'Walk between Apatani villages. Shared taxis in Hapoli town. Private cab for Talley side ₹2,000-3,000 a day, book via homestay.',
    days: [
      { title: 'Hong village and paddy fields', morning: 'Walk Hong village lanes with your host or a local guide. Ask before photos of elders.', afternoon: 'Paddy-cum-fish fields, the Apatani farming system up close.', evening: 'Homestay dinner, early night, valley gets cold.', transport: 'Walking, taxi back to Hapoli ₹200-300 if needed.', food: 'Rice, boiled greens, smoked pork or veg thali at the homestay.', cost: 800 },
      { title: 'Hari and Bamin villages', morning: 'Village-to-village walk, bamboo groves and old houses.', afternoon: 'Local market in Hapoli, woven shawls and cane work.', evening: 'Cafe stop in town, sunset over the fields.', transport: 'Shared taxi hops ₹50-100, mostly walking.', food: 'Momos lunch in Hapoli, homestay dinner.', cost: 750 },
      { title: 'Kardo forest and Shivlinga', morning: 'Drive to Kardo, walk to the natural Shivlinga in the forest.', afternoon: 'Pine ridges and valley viewpoints on the way back.', evening: 'Rest at the homestay, pack warm layers.', transport: 'Taxi circuit ₹1,200-1,800 agreed first.', food: 'Packed lunch or town eatery, early dinner.', cost: 1100 },
      { title: 'Talley edge or slow valley day', morning: 'Talley Valley needs permits and a guide, arrange a day ahead. Otherwise a slow paddy walk.', afternoon: 'Souvenir stop, confirm shared sumo timing for departure.', evening: 'Last homestay dinner.', transport: 'Guide and cab if Talley, else walking.', food: 'Homestay meals all day.', cost: 1200 },
    ],
  },
  pai: {
    stay: {
      budget: 'Hostel dorm near Walking Street ₹600-1,000 a night. Bungalow room ₹1,200-2,000.',
      comfort: 'Riverside resort room ₹3,000-6,000 a night.',
    },
    food: {
      budget: 'Night market stalls and local rice shops ₹200-400 a meal.',
      comfort: 'Cafe brunch and a riverside dinner ₹1,000-1,600 for two.',
    },
    gettingAround: 'Walk the town. Scooter ₹500-800 a day only with a licence and helmet. Shared tours from hostels for canyon and springs.',
    days: [
      { title: 'Town and river slow start', morning: 'Cafe breakfast, walk the Pai river bamboo bridges.', afternoon: 'Wat Klang in town, then a massage or pool hour.', evening: 'Walking Street night market for dinner, go hungry.', transport: 'Walking all day.', food: 'Khao soi lunch, night market grazing dinner.', cost: 1100 },
      { title: 'Pai Canyon sunset', morning: 'Slow morning, coffee, book the sunset trip.', afternoon: 'Memorial Bridge and the land split farm if on a shared tour.', evening: 'Pai Canyon ridges at sunset. Narrow paths, proper shoes.', transport: 'Shared tour ₹600-1,000, or scooter with licence.', food: 'Shan noodles lunch, market dinner.', cost: 1300 },
      { title: 'Hot springs and waterfall', morning: 'Tha Pai hot springs early, before tour groups. Entry is paid, carry swimwear.', afternoon: 'Mor Paeng waterfall for a cold dip if water is flowing.', evening: 'Reggae bars or a quiet riverside dinner.', transport: 'Shared tour or scooter circuit ₹500-900.', food: 'Fruit shake stops, pad thai dinner.', cost: 1400 },
      { title: 'Temple viewpoint', morning: 'Climb to Wat Phra That Mae Yen, big white Buddha above town.', afternoon: 'Kho Ku So bamboo bridge over rice fields.', evening: 'Last night market round, book the minivan out.', transport: 'Scooter or shared taxi ₹400-700 for the circuit.', food: 'Cafe breakfast, night market dinner.', cost: 1200 },
    ],
  },
  kampot: {
    stay: {
      budget: 'Hostel dorm near the riverfront ₹500-900 a night. Guesthouse room ₹1,200-2,000.',
      comfort: 'Boutique hotel in a colonial shophouse ₹3,500-6,500 a night.',
    },
    food: {
      budget: 'Local rice shops and market stalls ₹250-450 a meal, paid in dollars or riel.',
      comfort: 'Riverfront restaurant, pepper crab or amok ₹1,200-2,000 for two.',
    },
    gettingAround: 'Walk the old town. Bicycle ₹250-400 a day. Tuk tuk day circuit ₹1,500-2,500 agreed with stops listed first.',
    days: [
      { title: 'Old town and riverfront', morning: 'Colonial shophouse lanes, old market, durian roundabout photo.', afternoon: 'Riverfront cafe, watch fishing boats on the Praek Tuek Chhu.', evening: 'Sunset boat on the river if shared seats are going.', transport: 'Walking, boat ₹600-1,000 shared.', food: 'Noodle soup breakfast, riverfront dinner.', cost: 1100 },
      { title: 'Pepper and salt', morning: 'Pepper farm tour, taste green, black and red Kampot pepper.', afternoon: 'Salt fields on the Kep road, bright white pans in dry season.', evening: 'Back to town, night market snacks.', transport: 'Tuk tuk or shared tour ₹1,200-2,000 for the circuit.', food: 'Farm cafe lunch, market dinner.', cost: 1400 },
      { title: 'Bokor hill station', morning: 'Drive up Bokor mountain, old church and abandoned casino hotel in the mist.', afternoon: 'Waterfall stop on the way down if flowing, viewpoints over the coast.', evening: 'Rest, riverfront dinner.', transport: 'Shared tour ₹1,500-2,500, road is long and winding.', food: 'Packed snacks, big dinner back in town.', cost: 1800 },
      { title: 'Kep side trip', morning: 'Bus or tuk tuk to Kep, crab market by the sea.', afternoon: 'Kep beach and the old villas, swim if weather is calm.', evening: 'Back to Kampot, last riverfront evening.', transport: 'Shared bus or tuk tuk return ₹800-1,400.', food: 'Crab with Kampot pepper at the market, agree price first.', cost: 1500 },
    ],
  },
  'ninh-binh': {
    stay: {
      budget: 'Hostel or homestay in Tam Coc ₹600-1,100 a night, cycle often included.',
      comfort: 'Boutique homestay with pool in Tam Coc ₹2,800-5,000 a night.',
    },
    food: {
      budget: 'Local pho and rice shops in Tam Coc ₹200-400 a meal.',
      comfort: 'Goat meat and crispy rice, the local speciality, ₹900-1,500 for two.',
    },
    gettingAround: 'Cycle Tam Coc and Bich Dong free on homestay bikes. Grab or taxi to Trang An and Hoa Lu. Train station is in Ninh Binh city.',
    days: [
      { title: 'Trang An boat caves', morning: 'Trang An boat route early, rowers take you through cave after cave.', afternoon: 'Rest at the homestay, cycle the rice field lanes.', evening: 'Tam Coc main street dinner.', transport: 'Taxi or Grab return ₹500-800, boat ticket paid at the pier.', food: 'Pho breakfast, goat and crispy rice dinner.', cost: 1500 },
      { title: 'Tam Coc and Bich Dong', morning: 'Cycle to Bich Dong pagoda built into the cliff, climb to the top shrine.', afternoon: 'Thai Vi temple and village lanes, coffee with a karst view.', evening: 'Sunset over the Tam Coc river from the bridge.', transport: 'Cycle all day, free from most homestays.', food: 'Banh mi lunch, family restaurant dinner.', cost: 800 },
      { title: 'Hang Mua viewpoint', morning: 'Climb the 500 steps at Hang Mua before heat. Dragon ridge view over Tam Coc.', afternoon: 'Lotus pond at the base, slow cycle back.', evening: 'Night market snacks in Tam Coc.', transport: 'Cycle or Grab ₹300-500 return.', food: 'Egg coffee after the climb, rice shop dinner.', cost: 1000 },
      { title: 'Hoa Lu old capital', morning: 'Hoa Lu temples of the Dinh and Le kings, small and old.', afternoon: 'Bai Dinh pagoda complex if energy allows, it is huge.', evening: 'Train or bus back to Hanoi, or one more Tam Coc night.', transport: 'Taxi circuit ₹900-1,400 agreed first.', food: 'Local lunch near Hoa Lu, snacks for the train.', cost: 1300 },
    ],
  },
  ella: {
    stay: {
      budget: 'Hostel dorm on the main street ₹700-1,200 a night. Homestay room ₹1,500-2,500.',
      comfort: 'Tea estate bungalow or boutique hotel ₹4,000-8,000 a night.',
    },
    food: {
      budget: 'Rice and curry shops and bakery short eats ₹250-450 a meal.',
      comfort: 'Main street cafe dinner with a gap view ₹1,200-2,000 for two.',
    },
    gettingAround: 'Walk to most trailheads. Tuk tuk for Ravana Falls, agree fare first. Trains from Ella station for Demodara and onward.',
    days: [
      { title: 'Nine Arches Bridge', morning: 'Walk through tea fields to Nine Arches Bridge, time it with a train crossing.', afternoon: 'Tea factory tour or a slow cafe afternoon on the main street.', evening: 'Dinner on the main street, early night.', transport: 'Walking, tuk tuk back ₹300-500 if tired.', food: 'Hoppers breakfast, rice and curry dinner.', cost: 1000 },
      { title: 'Little Adam\'s Peak', morning: 'Sunrise hike up Little Adam\'s Peak, easy trail, big Ella Gap view.', afternoon: 'Rest, cooking class if booked, or waterfall swim nearby.', evening: 'Sunset drink with a valley view.', transport: 'Walking all day.', food: 'Cafe brunch after the hike, kottu dinner.', cost: 1100 },
      { title: 'Ella Rock hike', morning: 'Ella Rock via the railway track and tea fields. Start early, carry water, guide optional.', afternoon: 'Long rest, massage or pool hour.', evening: 'Main street dinner, pack for tomorrow.', transport: 'Walking, tuk tuk to the trailhead ₹400-600 saves an hour.', food: 'Packed snacks on the hike, big dinner.', cost: 1200 },
      { title: 'Ravana Falls and Demodara', morning: 'Tuk tuk to Ravana Falls, swim only where locals do and water is calm.', afternoon: 'Demodara railway loop viewpoint, train spirals under itself.', evening: 'Train onward or last Ella evening.', transport: 'Tuk tuk circuit ₹900-1,400 agreed first.', food: 'Bakery short eats, rice and curry lunch.', cost: 1300 },
    ],
  },
  "luang-prabang": {
    stay: { budget: "Hostel near the night market ₹700-1,100 a night. Guesthouse room ₹1,400-2,400.", comfort: "Mekong-view boutique hotel ₹4,000-8,000 a night." },
    food: { budget: "Night market buffet and noodle shops ₹250-450 a meal.", comfort: "Riverfront Lao dinner ₹1,100-1,800 for two." },
    gettingAround: "Walk the peninsula. Shared vans to Kuang Si, boats on the Mekong, bicycles for temples.",
    days: [
      { title: "Old town and Phou Si", morning: "Wat Xieng Thong and quiet temple lanes before heat.", afternoon: "Royal Palace Museum and a Mekong cafe.", evening: "Climb Mount Phou Si for sunset over both rivers.", transport: "Walking all day.", food: "Khao soi Lao lunch, night market dinner.", cost: 950 },
      { title: "Kuang Si Falls", morning: "Shared van early to Kuang Si, swim in turquoise pools.", afternoon: "Bear rescue centre and lower pools, slow lunch near the falls.", evening: "Back for the night market.", transport: "Shared van return ₹700-1,000.", food: "Packed snacks, market buffet dinner.", cost: 1400 },
      { title: "Mekong to Pak Ou", morning: "Slow boat up the Mekong past villages.", afternoon: "Pak Ou Caves with thousands of Buddha statues.", evening: "Sunset drink by the river.", transport: "Shared boat ₹900-1,400, agree total first.", food: "Boat snacks, Lao barbecue dinner.", cost: 1500 },
      { title: "Alms and waterfalls", morning: "Watch dawn alms quietly from a distance, no flash photos.", afternoon: "Tad Sae falls in wet season or a cooking class.", evening: "Last Mekong sunset.", transport: "Walk plus shared tuk tuk ₹500-800.", food: "Morning market breakfast, noodle soup dinner.", cost: 1200 },
    ],
  },
  "yogyakarta": {
    stay: { budget: "Hostel near Malioboro or Prawirotaman ₹600-1,100 a night. Guesthouse ₹1,200-2,200.", comfort: "Boutique hotel near the Kraton ₹3,500-7,000 a night." },
    food: { budget: "Gudeg stalls and angkringan ₹150-350 a meal.", comfort: "Cafe dinner in Prawirotaman ₹900-1,500 for two." },
    gettingAround: "Grab and Gojek bikes, Trans Jogja buses, trains to Prambanan side. Borobudur needs an early shared tour or bus.",
    days: [
      { title: "Borobudur dawn", morning: "Leave before dawn for Borobudur sunrise views from the temple area.", afternoon: "Village lanes and Pawon and Mendut temples nearby.", evening: "Rest, then Malioboro street food.", transport: "Shared sunrise tour ₹1,500-2,500 with entry extra sometimes.", food: "Packed breakfast, gudeg dinner.", cost: 1900 },
      { title: "Prambanan temples", morning: "Train or Grab to Prambanan early, Hindu temple towers.", afternoon: "Sewu temple in the same complex, quieter.", evening: "Ramayana ballet on show nights or cafe evening.", transport: "Train plus Grab ₹400-700, entry paid separately.", food: "Local warung lunch, angkringan dinner.", cost: 1600 },
      { title: "Sultan city", morning: "Kraton palace and Taman Sari water castle.", afternoon: "Street art lanes and Prawirotaman cafes.", evening: "Malioboro night walk.", transport: "Grab bikes ₹100-250 a hop.", food: "Bakpia snacks, sate dinner.", cost: 900 },
      { title: "Cave or volcano view", morning: "Jomblang Cave light shaft tour, book ahead, or Pindul cave tubing.", afternoon: "Rest and souvenir stop at Beringharjo market.", evening: "Last cafe night.", transport: "Shared tour ₹1,800-3,000 depending on cave.", food: "Tour lunch sometimes included, confirm.", cost: 2100 },
    ],
  },
  "da-lat": {
    stay: { budget: "Hostel near the market ₹500-900 a night. Hotel room ₹1,100-2,000.", comfort: "Pine-view boutique hotel ₹3,000-6,000 a night." },
    food: { budget: "Night market and banh can stalls ₹200-400 a meal.", comfort: "Cafe brunch and hotpot dinner ₹900-1,500 for two." },
    gettingAround: "Walk the lake and market. Grab bikes for hills. Scooter only with licence, roads are steep.",
    days: [
      { title: "Lake and market", morning: "Xuan Huong Lake loop in cool morning air.", afternoon: "Da Lat market and cathedral lanes.", evening: "Night market food crawl.", transport: "Walking all day.", food: "Banh can breakfast, night market dinner.", cost: 800 },
      { title: "Crazy House", morning: "Hang Nga Crazy House early for photos without crowds.", afternoon: "Flower garden and old railway station.", evening: "Cafe with a valley view.", transport: "Grab hops ₹150-300 each.", food: "Avocado ice cream, hotpot dinner.", cost: 1100 },
      { title: "Datanla coaster", morning: "Alpine coaster down to Datanla waterfall.", afternoon: "Truc Lam monastery and cable car views if clear.", evening: "Lake sunset.", transport: "Grab return ₹500-800, coaster ticket extra.", food: "Strawberry snacks, noodle dinner.", cost: 1300 },
      { title: "Cloud morning", morning: "Lang Biang or a cloud-hunting viewpoint at dawn with a shared tour.", afternoon: "Coffee farm stop, buy beans not a showroom tour.", evening: "Last night market round.", transport: "Shared tour ₹900-1,500.", food: "Coffee breakfast, market dinner.", cost: 1400 },
    ],
  },
  "pokhara": {
    stay: { budget: "Hostel in Lakeside ₹500-900 a night. Guesthouse room ₹1,100-2,000.", comfort: "Lake-view boutique hotel ₹3,500-7,000 a night." },
    food: { budget: "Thakali sets and momo shops ₹250-450 a meal.", comfort: "Lakeside cafe dinner ₹1,000-1,700 for two." },
    gettingAround: "Walk Lakeside. Taxis to Sarangkot and Peace Pagoda trailheads. Boats on Phewa Lake.",
    days: [
      { title: "Phewa Lake", morning: "Boat to Tal Barahi temple on the lake.", afternoon: "Lakeside cafes and bookshops.", evening: "Sunset from the lake path.", transport: "Boat hire ₹500-900 shared or private by hour.", food: "Momos lunch, thakali dinner.", cost: 1100 },
      { title: "Sarangkot sunrise", morning: "Taxi before dawn to Sarangkot for Annapurna sunrise.", afternoon: "Paragliding only with licensed operator, or slow breakfast back in Lakeside.", evening: "Lake evening.", transport: "Taxi return ₹900-1,400 agreed first.", food: "Cafe brunch, Nepali dinner.", cost: 1300 },
      { title: "Peace Pagoda", morning: "Boat across the lake and hike to World Peace Pagoda.", afternoon: "Pumdikot Shiva statue viewpoint if energy allows.", evening: "Rest by the lake.", transport: "Boat plus taxi ₹700-1,100.", food: "Packed snacks, lakeside dinner.", cost: 1100 },
      { title: "Falls and caves", morning: "Davis Falls and Gupteshwor Cave across the road.", afternoon: "International Mountain Museum.", evening: "Last Lakeside evening.", transport: "Taxi circuit ₹700-1,100.", food: "Bakery snacks, momo dinner.", cost: 1000 },
    ],
  },
  "sigiriya": {
    stay: { budget: "Hostel or homestay near Pidurangala ₹700-1,200 a night. Guesthouse ₹1,500-2,800.", comfort: "Jungle boutique hotel ₹5,000-10,000 a night." },
    food: { budget: "Rice and curry shops ₹300-550 a meal.", comfort: "Homestay dinner ₹800-1,300 for two." },
    gettingAround: "Tuk tuk between Sigiriya, Pidurangala and Dambulla. Shared jeeps for Minneriya. Buses on the main road.",
    days: [
      { title: "Pidurangala dawn", morning: "Climb Pidurangala before sunrise for Sigiriya rock in first light.", afternoon: "Rest, pool or hammock through midday heat.", evening: "Village lake sunset.", transport: "Tuk tuk return ₹500-800.", food: "Hoppers breakfast, rice and curry dinner.", cost: 1000 },
      { title: "Sigiriya fortress", morning: "Sigiriya rock early, frescoes, mirror wall and summit ruins.", afternoon: "Museum and water gardens on the way out.", evening: "Quiet homestay evening.", transport: "Tuk tuk ₹300-500, foreigner ticket is the big cost.", food: "Fruit stalls, home dinner.", cost: 3200 },
      { title: "Dambulla caves", morning: "Bus or tuk tuk to Dambulla cave temple.", afternoon: "Golden Temple below and local market.", evening: "Back before dark.", transport: "Bus ₹100-200 or tuk tuk ₹900-1,300 return.", food: "Short eats lunch, curry dinner.", cost: 1200 },
      { title: "Elephant safari", morning: "Minneriya or Kaudulla safari by shared jeep, season decides the park.", afternoon: "Rest and pack.", evening: "Last jungle sunset.", transport: "Shared jeep plus entry ₹3,500-5,500 per person estimate.", food: "Packed snacks, big dinner.", cost: 4500 },
    ],
  },
  "tbilisi": {
    stay: { budget: "Hostel in old town or Fabrika ₹900-1,500 a night. Guesthouse room ₹1,800-3,200.", comfort: "Boutique hotel in Sololaki ₹5,000-10,000 a night." },
    food: { budget: "Khinkali and khachapuri places ₹400-700 a meal.", comfort: "Georgian dinner with wine ₹1,800-3,000 for two." },
    gettingAround: "Metro, buses and Bolt rides. Cable car to Narikala, funicular to Mtatsminda.",
    days: [
      { title: "Old town balconies", morning: "Abanotubani sulphur domes and old town lanes.", afternoon: "Cable car to Narikala fortress and Mother of Georgia.", evening: "Bridge of Peace at blue hour.", transport: "Metro and cable car ₹300-500.", food: "Khinkali lunch, khachapuri dinner.", cost: 1400 },
      { title: "Sulphur baths", morning: "Book a private sulphur bath room for an hour.", afternoon: "Botanical garden waterfall behind the baths.", evening: "Wine bar in Sololaki.", transport: "Walking, bath room paid separately.", food: "Bakery breakfast, Georgian dinner.", cost: 2200 },
      { title: "Mtatsminda sunset", morning: "Rustaveli Avenue museums and parliament building.", afternoon: "Funicular up Mtatsminda for city views.", evening: "Dinner back in old town.", transport: "Metro plus funicular ₹400-700.", food: "Churchkhela snacks, mtsvadi dinner.", cost: 1500 },
      { title: "Chronicle of Georgia", morning: "Metro and taxi to Chronicle of Georgia pillars above Tbilisi Sea.", afternoon: "Fabrika courtyard cafes and shops.", evening: "Last old town evening.", transport: "Bolt return ₹700-1,100.", food: "Cafe brunch, khinkali dinner.", cost: 1300 },
    ],
  },
  "almaty": {
    stay: { budget: "Hostel near Arbat or Panfilov ₹1,000-1,700 a night. Hotel room ₹2,200-4,000.", comfort: "Mountain-view boutique hotel ₹6,000-12,000 a night." },
    food: { budget: "Lagman, plov and samsa places ₹450-800 a meal.", comfort: "Georgian or Kazakh dinner ₹2,000-3,500 for two." },
    gettingAround: "Metro, buses and Yandex Go. Big Almaty Lake and Charyn need shared tours or a driver, permits and road rules change.",
    days: [
      { title: "City and Kok Tobe", morning: "Panfilov Park and Ascension Cathedral.", afternoon: "Green Bazaar for dried fruit and nuts.", evening: "Kok Tobe cable car at sunset.", transport: "Metro plus cable car ₹600-900.", food: "Samsa lunch, lagman dinner.", cost: 1600 },
      { title: "Big Almaty Lake", morning: "Shared tour or driver to Big Almaty Lake turquoise water.", afternoon: "Alma-Arasan gorge stop if the tour includes it.", evening: "Rest in the city.", transport: "Shared tour ₹2,500-4,000, confirm permits and return.", food: "Packed snacks, plov dinner.", cost: 3600 },
      { title: "Charyn Canyon", morning: "Long shared tour to Charyn Canyon red rock valley.", afternoon: "Walk the Valley of Castles trail.", evening: "Late return, light dinner.", transport: "Shared tour ₹3,000-5,000, full day.", food: "Tour lunch sometimes included, confirm.", cost: 4600 },
      { title: "Medeu and Shymbulak", morning: "Bus or taxi to Medeu ice rink.", afternoon: "Cable car to Shymbulak mountain views, snow season or green slopes.", evening: "Arbat evening walk.", transport: "Bus plus cable car ₹1,200-2,000.", food: "Cafe brunch, Kazakh dinner.", cost: 2400 },
    ],
  },
  "chefchaouen": {
    stay: { budget: "Hostel in the medina ₹900-1,500 a night. Riad room ₹1,800-3,400.", comfort: "Boutique riad with terrace ₹5,000-10,000 a night." },
    food: { budget: "Tagine and harira places ₹450-800 a meal.", comfort: "Terrace dinner in Outa el Hammam ₹1,800-3,000 for two." },
    gettingAround: "Walk the medina. CTM or Supratours bus from Tangier, Fes or Tetouan. Grand taxi for Akchour.",
    days: [
      { title: "Blue lanes early", morning: "Walk blue medina lanes before day-trip crowds.", afternoon: "Kasbah museum and garden.", evening: "Outa el Hammam square tea.", transport: "Walking all day.", food: "Msemen breakfast, tagine dinner.", cost: 1300 },
      { title: "Ras El Maa sunset", morning: "Ras El Maa spring and river cafes.", afternoon: "Climb to Spanish Mosque for sunset over blue roofs.", evening: "Medina dinner.", transport: "Walking, steep path.", food: "Orange juice, couscous dinner.", cost: 1100 },
      { title: "Akchour waterfalls", morning: "Grand taxi to Akchour, hike to waterfalls and God Bridge trail.", afternoon: "Swim in cold pools if weather is warm.", evening: "Back to Chefchaouen by evening.", transport: "Grand taxi return ₹900-1,500 shared or private by seat.", food: "Packed snacks, harira dinner.", cost: 1800 },
      { title: "Slow medina", morning: "Souks for woven blankets and leather, bargain calmly.", afternoon: "Rooftop cafe and mountain views.", evening: "Last blue hour photos.", transport: "Walking all day.", food: "Bakery breakfast, final tagine.", cost: 1200 },
    ],
  },
};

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
      { title: 'Dayal Bagh and Raja ki Mandi', morning: 'Soami Bagh Samadhi in Dayal Bagh, marble inlay work still being carved by hand.', afternoon: 'Mankameshwar Temple, then Raja ki Mandi lanes for leather goods and snacks.', evening: 'Sanjay Place food stalls and a slow walk back through the market.', transport: 'Auto circuit ₹300-450 with the fare agreed first.', food: 'Bedai and jalebi near Raja ki Mandi, chaat at Sanjay Place.', cost: 800 },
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
      { title: 'Temples in town', morning: 'Ram Raja Temple for morning aarti, dress modestly.', afternoon: 'Chaturbhuj Temple, climb for the town view if open.', evening: 'Main road bazaar, chai and snacks.', transport: 'Walk temple road between Ram Raja and Chaturbhuj.', food: 'Samosa and jalebi from the temple road stalls.', cost: 450 },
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
      { title: 'Kardo forest and Shivlinga', morning: 'Drive to Kardo, walk to the natural Shivlinga in the forest.', afternoon: 'Pine ridges and valley viewpoints on the way back.', evening: 'Homestay dinner, pack warm layers for the cold night.', transport: 'Taxi circuit ₹1,200-1,800 agreed first.', food: 'Packed lunch or town eatery, early dinner.', cost: 1100 },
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
      { title: 'Hot springs and waterfall', morning: 'Tha Pai hot springs early, before tour groups. Entry is paid, carry swimwear.', afternoon: 'Mor Paeng waterfall for a cold dip if water is flowing.', evening: 'Riverside dinner in Pai after the springs, early night.', transport: 'Shared tour or scooter circuit ₹500-900.', food: 'Fruit shake stops, pad thai dinner.', cost: 1400 },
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
      { title: 'Pepper and salt', morning: 'Pepper farm tour, taste green, black and red Kampot pepper.', afternoon: 'Salt fields on the Kep road, bright white pans in dry season.', evening: 'Night market snacks back in Kampot town.', transport: 'Tuk tuk or shared tour ₹1,200-2,000 for the circuit.', food: 'Farm cafe lunch, market dinner.', cost: 1400 },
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
      { title: 'Nine Arches Bridge', morning: 'Walk through tea fields to Nine Arches Bridge, time it with a train crossing.', afternoon: 'Tea factory tour or a slow cafe afternoon on the main street.', evening: 'Dinner on the main street, early night.', transport: 'Walking, tuk tuk back ₹300-500 if tired.', food: 'Hoppers and egg roti breakfast, rice and curry dinner on the main street.', cost: 1000 },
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
      { title: "Old town and Phou Si", morning: "Wat Xieng Thong and quiet temple lanes before heat.", afternoon: "Royal Palace Museum and a Mekong cafe.", evening: "Climb Mount Phou Si for sunset over both rivers.", transport: "Walk peninsula temples and Phou Si steps, tuk tuk ₹200-400 if tired.", food: "Khao soi Lao lunch, night market dinner.", cost: 950 },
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
      { title: "Crazy House", morning: "Hang Nga Crazy House early for photos without crowds.", afternoon: "Flower garden and old railway station.", evening: "Cafe with a valley view.", transport: "Grab between Crazy House, flower garden and old station ₹150-300 a hop.", food: "Avocado ice cream, hotpot dinner.", cost: 1100 },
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
      { title: "Blue lanes early", morning: "Walk blue medina lanes before day-trip crowds.", afternoon: "Kasbah museum and garden.", evening: "Outa el Hammam square tea.", transport: "Walk the medina lanes, the Kasbah is inside the old town.", food: "Msemen breakfast, tagine dinner.", cost: 1300 },
      { title: "Ras El Maa sunset", morning: "Ras El Maa spring and river cafes.", afternoon: "Climb to Spanish Mosque for sunset over blue roofs.", evening: "Medina dinner.", transport: "Walking, steep path.", food: "Orange juice, couscous dinner.", cost: 1100 },
      { title: "Akchour waterfalls", morning: "Grand taxi to Akchour, hike to waterfalls and God Bridge trail.", afternoon: "Swim in cold pools if weather is warm.", evening: "Back to Chefchaouen by evening.", transport: "Grand taxi return ₹900-1,500 shared or private by seat.", food: "Packed snacks, harira dinner.", cost: 1800 },
      { title: "Slow medina", morning: "Souks for woven blankets and leather, bargain calmly.", afternoon: "Rooftop cafe and mountain views.", evening: "Last blue hour photos.", transport: "Walk souks and rooftops, all within the medina.", food: "Bakery breakfast, final tagine.", cost: 1200 },
    ],
  },
  "delhi": {
    stay: { budget: "Hostel or guesthouse in Paharganj, Karol Bagh, price in lodging rows below.", comfort: "Hotel in Connaught Place, Hauz Khas." },
    food: { budget: "Old Delhi chaat and parathas ₹150-300.", comfort: "Khan Market or CP dinner ₹900-1,500 for two." },
    gettingAround: "Metro plus app cabs. Walk Old Delhi early.",
    days: [
      { title: "Humayun Tomb", morning: "Humayun Tomb. Mughal garden tomb, go early.", afternoon: "Jama Masjid. Old Delhi mosque, dress modestly.", evening: "Sunset at Purana Qila lake side or India Gate lawns after Old Delhi, keep it light after a long first day.", transport: "Start early by metro or cab to Humayun Tomb, then cab or auto to Jama Masjid. Metro plus short autos ₹150-300, cabs more in traffic.", food: "Old Delhi after Jama Masjid: kebabs and sheermal around Matia Mahal, or veg thali near Daryaganj. ₹200-450.", cost: 1000 },
      { title: "Chandni Chowk food walk", morning: "Chandni Chowk food walk. Free to walk, pay for food.", afternoon: "Lodhi Gardens. Tombs and lawns, best morning.", evening: "Khan Market or Lodhi Road cafes for coffee and a slow walk after Lodhi Gardens.", transport: "Metro to Chandni Chowk station for the morning food walk, then metro to Jor Bagh or Khan Market for Lodhi Gardens. ₹80-160 metro and short autos.", food: "Chandni Chowk breakfast: parathas in Paranthe Wali Gali, jalebi and lassi nearby. ₹150-350.", cost: 1050 },
      { title: "Qutub Minar", morning: "Qutub Minar. Mehrauli tower complex.", afternoon: "Agrasen ki Baoli. Stepwell near Connaught Place.", evening: "Connaught Place inner circle walk and dinner, easy after Agrasen ki Baoli.", transport: "Yellow line metro to Qutub Minar station, short auto to the complex, then metro to Rajiv Chowk for Agrasen ki Baoli and CP. ₹100-220 for metro and autos.", food: "Mehrauli or CP lunch: chole bhature or South Indian near CP after the baoli. ₹180-400.", cost: 1150 },
      { title: "Red Fort", morning: "Red Fort. Closed Mondays in recent schedules, check first.", afternoon: "Hauz Khas Village. Lake, ruins and cafes.", evening: "Hauz Khas Village cafes by the lake, or Deer Park walk if you want quiet before dinner.", transport: "Metro to Lal Qila or Jama Masjid for Red Fort, then Yellow line to Green Park or Hauz Khas and a short auto to the village. ₹120-250 metro and autos.", food: "Hauz Khas Village dinner: momos, pasta or North Indian in the village lanes. ₹350-700.", cost: 1200 },
    ],
  },
  "mumbai": {
    stay: { budget: "Hostel or guesthouse in Andheri, Bandra hostels, price in lodging rows below.", comfort: "Hotel in Bandra, Colaba." },
    food: { budget: "Vada pav, Irani cafe, thali ₹150-350.", comfort: "Bandra or Colaba dinner ₹1,200-2,000 for two." },
    gettingAround: "Local train off-peak, metro, app cabs. Avoid peak crowds with luggage.",
    days: [
      { title: "Gateway of India", morning: "Gateway of India. Harbour landmark, early is calmer.", afternoon: "Marine Drive. Sunset promenade.", evening: "Stay on Marine Drive for the lights after sunset, then walk towards Churchgate or Chowpatty.", transport: "Local train or metro to Churchgate or CSMT, then walk or short cab to Gateway and Marine Drive. ₹60-200 if you mostly walk and use trains.", food: "Colaba or Churchgate: vada pav, pav bhaji or Irani cafe bun maska and chai. ₹150-400.", cost: 1200 },
      { title: "Bandra Bandstand", morning: "Bandra Bandstand. Sea-facing walk.", afternoon: "Elephanta Caves. Ferry plus entry estimate, closed Mondays in recent schedules.", evening: "Gateway of India lit up after the ferry returns, dinner in Colaba.", transport: "Train or cab from Bandra to Gateway, ferry to Elephanta and back, ₹350-600 with local travel, ferry and entry extra.", food: "Colaba causeway kebab rolls or seafood thali, ₹350-650.", cost: 1300 },
      { title: "Chhatrapati Shivaji Terminus", morning: "Chhatrapati Shivaji Terminus. View the facade, heritage tours are separate.", afternoon: "Dhobi Ghat viewpoint. View from bridge, do not enter work areas.", evening: "Kala Ghoda and Fort area walk, galleries and cafes near CSMT before heading back.", transport: "Local train to CSMT for the terminus facade, then train to Mahalaxmi for Dhobi Ghat bridge view. Off-peak trains ₹30-80.", food: "Fort and CSMT side: misal pav, dosa or thali in the Fort lanes. ₹150-350.", cost: 1400 },
      { title: "Sanjay Gandhi National Park", morning: "Sanjay Gandhi National Park. Forest inside the city, Kanheri Caves extra.", afternoon: "Juhu Beach. Street food and sunset.", evening: "Juhu Beach after sunset for a walk, then dinner in Juhu or Vile Parle.", transport: "Train to Borivali for Sanjay Gandhi National Park, auto inside or to Kanheri side as allowed, then cab or train plus auto to Juhu. ₹300-700 with cabs.", food: "Juhu Beach stalls: pav bhaji, bhel puri and kulfi at sunset. ₹200-450.", cost: 1500 },
    ],
  },
  "varanasi": {
    stay: { budget: "Hostel or guesthouse in Assi Ghat, Godowlia, price in lodging rows below.", comfort: "Hotel in Assi, Cantonment." },
    food: { budget: "Kachori, lassi, chaat ₹120-300.", comfort: "Cafe or hotel dinner ₹700-1,200 for two." },
    gettingAround: "Walk ghats and lanes, e-rickshaws for longer hops.",
    days: [
      { title: "Sunrise boat ride", morning: "Sunrise boat ride. Shared boat estimate, agree route first.", afternoon: "Ganga Aarti. Free from ghat steps, arrive early.", evening: "After Ganga Aarti, walk Dashashwamedh Ghat and the main market lanes, then early dinner near Godowlia.", transport: "Walk the ghats for boat and Aarti, e-rickshaw only for Godowlia to your stay if tired. ₹50-150 for short rides.", food: "Godowlia and Dashashwamedh side: kachori sabzi, chaat and lassi in the old lanes. ₹120-300.", cost: 750 },
      { title: "Assi Ghat morning", morning: "Assi Ghat morning. Yoga, chai and river light.", afternoon: "Kashi Vishwanath corridor. Entry rules and queues change, carry ID.", evening: "Assi Ghat again for sunset chai and ghat sitting, quieter than Dashashwamedh.", transport: "Walk or e-rickshaw between Assi Ghat and Godowlia for Kashi Vishwanath corridor, lanes are walking only near the temple. ₹80-200 for e-rickshaws.", food: "Assi Ghat cafes: toast, pasta or thali after morning yoga, and Banarasi paan later. ₹180-400.", cost: 800 },
      { title: "Sarnath", morning: "Sarnath. Buddhist site outside town.", afternoon: "Manikarnika Ghat. Observe quietly, no photos of cremations.", evening: "Return to the ghats for a calm walk near Rajendra Prasad Ghat, avoid crowding Manikarnika at night.", transport: "Shared auto, cab or bus to Sarnath and back, then walk or e-rickshaw to Manikarnika side. Cab return ₹600-1,000, shared options much less.", food: "Sarnath or back in town: simple veg thali and sweets, keep it light after the cremation ghat visit. ₹150-350.", cost: 900 },
      { title: "Bharat Kala Bhavan", morning: "Bharat Kala Bhavan. BHU museum.", afternoon: "Old city lanes. Silk, sweets and temples.", evening: "BHU campus walk or Lanka market snacks before heading back to the ghats.", transport: "E-rickshaw or auto to BHU and Lanka, then walk the old city lanes for silk and sweets. ₹120-300 for autos and e-rickshaws.", food: "Old city lanes: Banarasi chaat, tamatar chaat, rabri and sweets near Thatheri Bazar. ₹150-350.", cost: 950 },
    ],
  },
  "udaipur": {
    stay: { budget: "Hostel or guesthouse in Old city, Lal Ghat, price in lodging rows below.", comfort: "Hotel in Lake Pichola edge." },
    food: { budget: "Thali and kachori ₹150-350.", comfort: "Rooftop dinner ₹900-1,600 for two." },
    gettingAround: "Walk old city, autos and app cabs for Sajjangarh.",
    days: [
      { title: "City Palace", morning: "City Palace. Museum estimate, lake views inside.", afternoon: "Lake Pichola boat. Shared boat estimate, sunset slots fill.", evening: "Gangaur Ghat or Ambrai Ghat at sunset after the boat, lake view without another ticket.", transport: "Walk City Palace, Jagdish Temple area and boat jetty in old city. Mostly walking, short autos ₹50-150 if needed.", food: "Old city near City Palace: Rajasthani thali or dal baati in Lal Ghat lanes. ₹250-500.", cost: 900 },
      { title: "Jagdish Temple", morning: "Jagdish Temple. Carved temple near palace.", afternoon: "Gangaur Ghat. Free lakefront steps.", evening: "Lake Pichola side cafes in Lal Ghat or Hanuman Ghat for dinner with palace lights.", transport: "Walk between Jagdish Temple and Gangaur Ghat, autos only back to stay if uphill or late. free to ₹120 for short autos.", food: "Gangaur Ghat side: rooftop dinner or street chaat and kulhad chai near Jagdish Temple. ₹200-550.", cost: 950 },
      { title: "Sajjangarh Monsoon Palace", morning: "Sajjangarh Monsoon Palace. Sunset hill palace, transport extra.", afternoon: "Bagore Ki Haveli dance. Evening folk show estimate.", evening: "Bagore Ki Haveli folk dance show is the evening plan, book tickets early and reach before the queue.", transport: "Auto or cab up to Sajjangarh Monsoon Palace and back, then walk to Bagore Ki Haveli near Gangaur Ghat. Cab return ₹500-900, auto less if agreed clearly.", food: "Near Gangaur Ghat after the show: Mewari thali, gatte ki sabzi or rooftop dinner. ₹300-650.", cost: 1050 },
      { title: "Fateh Sagar Lake", morning: "Fateh Sagar Lake. Promenade and snacks.", afternoon: "Saheliyon Ki Bari. Garden fountains.", evening: "Fateh Sagar promenade at sunset for chai and lake breeze, or Sukhadia Circle fountain area.", transport: "Auto or app cab between Fateh Sagar Lake and Saheliyon Ki Bari, both outside the tight old city lanes. ₹200-450 for autos or short cabs.", food: "Fateh Sagar stalls: maggi, sandwiches, corn and cold coffee by the lake. ₹150-350.", cost: 1100 },
    ],
  },
  "rishikesh": {
    stay: { budget: "Hostel or guesthouse in Tapovan, Upper Tapovan, price in lodging rows below.", comfort: "Hotel in Tapovan, river side." },
    food: { budget: "Cafe thali and momos ₹180-400.", comfort: "River cafe dinner ₹800-1,400 for two." },
    gettingAround: "Walk bridges, shared autos, scooter only with licence.",
    days: [
      { title: "Triveni Ghat Aarti", morning: "Triveni Ghat Aarti. Free evening ceremony.", afternoon: "Beatles Ashram. Forest murals, entry estimate.", evening: "Triveni Ghat Aarti at dusk, sit on the steps before dinner in Tapovan.", transport: "Walk Triveni Ghat and Beatles Ashram side, shared auto between town, Ram Jhula and Tapovan. ₹50-200 for shared autos.", food: "Tapovan cafes: thali, pasta or Israeli style plates after the ashram. ₹250-550.", cost: 850 },
      { title: "Ram Jhula walk", morning: "Ram Jhula walk. Bridge and ashram lanes.", afternoon: "Neer Garh Waterfall. Short hike, entry estimate.", evening: "Ram Jhula and Parmarth side ghats at sunset, then cafe dinner across the bridge.", transport: "Walk Ram Jhula bridge and lanes, shared auto or cab to Neer Garh Waterfall trailhead and back. ₹200-500 depending on shared or private cab.", food: "Near Ram Jhula: German bakery style cakes, momos and chai in the ashram lanes. ₹180-400.", cost: 900 },
      { title: "Ganga rafting", morning: "Ganga rafting. Licensed operator estimate, season dependent.", afternoon: "Parmarth Niketan. Ashram and Ganga views.", evening: "Parmarth Niketan Aarti at sunset if timing fits, sit on the ghat steps.", transport: "Rafting operator usually includes pickup and drop from Tapovan or Ram Jhula, confirm before booking. Local autos after rafting ₹50-150.", food: "After rafting in Tapovan: filling thali, parathas or pizza, most places are vegetarian. ₹250-500.", cost: 1000 },
      { title: "Kunjapuri sunrise", morning: "Kunjapuri sunrise. Shared cab estimate, clear mornings best.", afternoon: "Tapovan cafes. Free to walk, coffee optional.", evening: "Laxman Jhula side walk and early dinner, keep the night slow after sunrise start.", transport: "Shared cab before dawn to Kunjapuri and back, then walk or shared auto to Tapovan cafes. Shared cab ₹400-800 depending on group size.", food: "Tapovan breakfast after Kunjapuri: aloo paratha, smoothie bowl or cafe eggs where available. ₹200-450.", cost: 1050 },
    ],
  },
  "kochi": {
    stay: { budget: "Hostel or guesthouse in Fort Kochi, Mattancherry, price in lodging rows below.", comfort: "Hotel in Fort Kochi heritage stays." },
    food: { budget: "Kerala meals and seafood ₹180-450.", comfort: "Fort Kochi dinner ₹900-1,600 for two." },
    gettingAround: "Walk Fort Kochi, ferries and metro to Ernakulam.",
    days: [
      { title: "Chinese fishing nets", morning: "Chinese fishing nets. Free to watch, fish buying optional.", afternoon: "Mattancherry Palace. Murals, closed Fridays in recent schedules.", evening: "Fort Kochi promenade at sunset near the fishing nets, then dinner in Fort Kochi lanes.", transport: "Walk Fort Kochi and Mattancherry, ferry or auto between Fort Kochi and Mattancherry side. ₹50-200 for ferry and short autos.", food: "Fort Kochi: Kerala meals on banana leaf, appam and stew or seafood near the nets. ₹200-500.", cost: 950 },
      { title: "Jew Town lanes", morning: "Jew Town lanes. Spice and antique shops.", afternoon: "St Francis Church. Old European church in India.", evening: "Princess Street and Burgher Street cafes in Fort Kochi after St Francis Church.", transport: "Walk Jew Town and Mattancherry lanes, auto or ferry back to Fort Kochi for St Francis Church. ₹80-250 for autos and ferry.", food: "Mattancherry and Jew Town: biryani, parotta and beef or veg curry in local eateries. ₹180-450.", cost: 1000 },
      { title: "Fort Kochi beach walk", morning: "Fort Kochi beach walk. Sunset and street art.", afternoon: "Kathakali show. Makeup viewing plus show estimate.", evening: "Kathakali makeup viewing and show is the evening plan, reach early for the makeup session.", transport: "Walk Fort Kochi beach and street art lanes, short auto to the Kathakali centre if needed. free to ₹150 for short autos.", food: "Fort Kochi before the show: dosa, puttu and kadala curry or cafe sandwiches. ₹150-350.", cost: 1100 },
      { title: "Cherai Beach", morning: "Cherai Beach. Bus or cab estimate, calm beach.", afternoon: "Kumbalangi village. Backwater village tour estimate.", evening: "Return to Fort Kochi for a quiet dinner, or Ernakulam Marine Drive walk if staying that side.", transport: "Bus or cab to Cherai Beach and Kumbalangi, these are longer hops outside Fort Kochi. Bus much cheaper, cab day use ₹1,500-2,500.", food: "Cherai or Kumbalangi: Kerala seafood meals, karimeen where available, or veg meals. ₹300-700.", cost: 1150 },
    ],
  },
  "hampi": {
    stay: { budget: "Hostel or guesthouse in Hampi Bazaar, Virupapur Gaddi, price in lodging rows below.", comfort: "Hotel in Kamalapur, Hospet." },
    food: { budget: "Thali and cafe meals ₹150-350.", comfort: "Resort or cafe dinner ₹800-1,400 for two." },
    gettingAround: "Cycle, walk, autos for distant ruins.",
    days: [
      { title: "Virupaksha Temple", morning: "Virupaksha Temple. Living temple at bazaar end.", afternoon: "Vittala Temple. Stone chariot complex estimate.", evening: "Hampi Bazaar street and Virupaksha Temple area at dusk, dinner in Hampi village.", transport: "Walk Virupaksha and Hampi Bazaar, cycle or auto to Vittala Temple side and back. Cycle ₹150-300 per day, auto return agreed before starting.", food: "Hampi village: banana leaf meals, dosa or thali near Hampi Bazaar. ₹150-350.", cost: 750 },
      { title: "Matanga Hill sunrise", morning: "Matanga Hill sunrise. Best free view, climb in light.", afternoon: "Hampi Bazaar. Ruined market street.", evening: "Sunset near Hemakuta Hill or Achyutaraya Temple side if legs allow after Matanga sunrise.", transport: "Walk Matanga Hill and Hampi Bazaar, cycle for nearby ruins. Mostly walking, cycle ₹150-300 if rented.", food: "Hampi Bazaar cafes: pancakes, pasta or South Indian breakfast after sunrise. ₹180-400.", cost: 800 },
      { title: "Lotus Mahal", morning: "Lotus Mahal. Royal enclosure ticket area.", afternoon: "Coracle ride. Shared estimate, agree route.", evening: "Tungabhadra river bank near Hampi Bazaar at sunset, then dinner in the village.", transport: "Auto circuit for Lotus Mahal and royal enclosure, then walk or auto to coracle point. Agree full auto fare first, ₹600-1,000 for a half day circuit.", food: "Near Kamalapura or Hampi village: veg thali, bisi bele bath or dosa after royal enclosure. ₹150-350.", cost: 900 },
      { title: "Anjanadri Hill", morning: "Anjanadri Hill. Sunset across the river.", afternoon: "Sanapur Lake. Boulders and sunset.", evening: "Sanapur Lake boulders at sunset, head back before dark as paths are rocky.", transport: "Boat crossing to across the river side, then auto or scooter with licence for Anjanadri and Sanapur. Boat plus autos ₹400-900 depending on sharing.", food: "Across the river cafes near Sanapur or Virupapur Gadda: thali, momos or cafe food. ₹200-450.", cost: 950 },
    ],
  },
  "mysuru": {
    stay: { budget: "Hostel or guesthouse in Gokulam, Devaraja Market side, price in lodging rows below.", comfort: "Hotel in City centre, Gokulam." },
    food: { budget: "Mysore dosa and meals ₹120-300.", comfort: "Hotel dinner ₹800-1,400 for two." },
    gettingAround: "Autos and app cabs, walk palace and market.",
    days: [
      { title: "Mysore Palace", morning: "Mysore Palace. Entry estimate, illumination on select evenings.", afternoon: "Devaraja Market. Flowers, spices, bananas.", evening: "Return to Mysore Palace front gate after dark if illumination is on that evening, else walk Sayyaji Rao Road near Devaraja Market.", transport: "Walk between palace and Devaraja Market, auto back to stay ₹60-120.", food: "Mysore masala dosa and filter coffee near Devaraja Market, plus Mysore pak to take away, ₹150-300.", cost: 850 },
      { title: "Chamundi Hill", morning: "Chamundi Hill. Temple and city view, transport extra.", afternoon: "St Philomena Cathedral. Gothic church.", evening: "Sunset walk at Kukkarahalli Lake, then a quiet dinner near the lake side of town.", transport: "Bus or auto up Chamundi Hill, ₹30-60 by bus or ₹200-300 by auto one way, then auto to St Philomena Cathedral ₹80-150.", food: "Idli vada and kesari bath at a tiffin hotel near the cathedral, ₹120-220.", cost: 900 },
      { title: "Brindavan Gardens", morning: "Brindavan Gardens. Fountain timings change, check first.", afternoon: "Jaganmohan Palace art. Painting gallery estimate.", evening: "Stay at Brindavan Gardens for the musical fountain if it is running that day, timings change so check before leaving town.", transport: "Cab return to Brindavan Gardens about 20 km away, ₹800-1,200, walk or short auto for Jaganmohan Palace in town.", food: "Simple South Indian meals on a banana leaf near Jaganmohan Palace before the gardens trip, ₹180-300.", cost: 1000 },
      { title: "Karanji Lake", morning: "Karanji Lake. Birds and walk.", afternoon: "Gokulam cafes. Yoga neighbourhood, coffee optional.", evening: "Slow evening in Gokulam cafe lanes, no sightseeing rush after Karanji Lake.", transport: "Auto to Karanji Lake ₹100-180, auto onward to Gokulam ₹80-150, walk inside both areas.", food: "Gokulam cafe brunch or millet thali with fresh juice, ₹300-600.", cost: 1050 },
    ],
  },
  "amritsar": {
    stay: { budget: "Hostel or guesthouse in Near Golden Temple, Hall Bazaar, price in lodging rows below.", comfort: "Hotel in Mall Road, Ranjit Avenue." },
    food: { budget: "Kulcha, lassi, langar ₹100-300.", comfort: "Punjabi dinner ₹700-1,200 for two." },
    gettingAround: "Walk old city, autos and app cabs.",
    days: [
      { title: "Golden Temple", morning: "Golden Temple. Free entry, langar for all.", afternoon: "Jallianwala Bagh. Memorial garden.", evening: "Go back to Golden Temple after dark to sit by the sarovar, and stay late only if you want to see the Palki Sahib procession, timings vary by season.", transport: "Walk between Golden Temple and Jallianwala Bagh, they are next to each other, e-rickshaw back to stay ₹50-100.", food: "Amritsari kulcha with chole and a glass of lassi near Hall Bazaar, ₹150-250, langar at Golden Temple is free if you eat there instead.", cost: 750 },
      { title: "Partition Museum", morning: "Partition Museum. Entry estimate.", afternoon: "Wagah Border ceremony. Shared cab estimate, arrive early.", evening: "Return from Wagah Border after the ceremony and keep the night light near your stay, traffic back to Amritsar is slow.", transport: "Walk to Partition Museum in the old city, then shared cab to Wagah Border with return booked, ₹400-700, reach well before the late afternoon ceremony.", food: "Early lunch of dal makhani, paneer and tandoori roti near Town Hall before Wagah, ₹200-350, carry water and a snack for the ceremony wait.", cost: 800 },
      { title: "Hall Bazaar food walk", morning: "Hall Bazaar food walk. Free to walk, pay for food.", afternoon: "Gobindgarh Fort. Shows and museum estimate.", evening: "Stay at Gobindgarh Fort for its evening shows if running, then walk Hall Bazaar lanes after dark.", transport: "Walk Hall Bazaar, e-rickshaw to Gobindgarh Fort ₹50-100, auto back at night ₹80-150.", food: "Hall Bazaar food walk, Amritsari fish or paneer tikka with mint chutney and lassi, ₹300-600.", cost: 900 },
      { title: "Ram Bagh gardens", morning: "Ram Bagh gardens. Maharaja Ranjit Singh museum area.", afternoon: "Pul Kanjri. Shared transport estimate, border village.", evening: "Back in the old city by evening for sweets and a short walk near Golden Temple, no second border trip.", transport: "Auto to Ram Bagh ₹60-120, shared cab or booked cab return to Pul Kanjri about 35 km away, ₹500-900 shared, confirm return pickup as local transport is thin there.", food: "Aloo paratha with curd and white butter near Ram Bagh in the morning, ₹120-220, light dinner after the Pul Kanjri return.", cost: 950 },
    ],
  },
  "darjeeling": {
    stay: { budget: "Hostel or guesthouse in Mall Road, Chowrasta, price in lodging rows below.", comfort: "Hotel in Mall Road heritage stays." },
    food: { budget: "Momos, thukpa, bakery ₹150-400.", comfort: "Cafe dinner ₹900-1,500 for two." },
    gettingAround: "Walk Mall Road, shared jeeps, toy train joy ride.",
    days: [
      { title: "Tiger Hill sunrise", morning: "Tiger Hill sunrise. Shared jeep estimate, clear sky needed.", afternoon: "Batasia Loop. Toy train loop and memorial.", evening: "Tea and cake at Glenary's on Nehru Road, then a short Mall Road walk, early night after the sunrise start.", transport: "Pre-dawn shared jeep to Tiger Hill ₹250-400, taxi or walk down to Batasia Loop, walk back into town.", food: "Steamed momos and thukpa near Mall Road, ₹200-350.", cost: 950 },
      { title: "Himalayan Mountaineering Institute", morning: "Himalayan Mountaineering Institute. Museum and zoo ticket area estimate.", afternoon: "Happy Valley Tea Estate. Tour estimate, check open days.", evening: "Browse Nehru Road book and tea shops, buy Darjeeling tea only after tasting, not from the first shop.", transport: "Walk uphill to the zoo and mountaineering institute, taxi to Happy Valley Tea Estate ₹200-350 each way, check estate open days first.", food: "Nepali thali with dal, sabzi and pickle near the zoo side, ₹250-400, tea tasting at the estate is extra if charged.", cost: 1000 },
      { title: "Chowrasta Mall walk", morning: "Chowrasta Mall walk. Free ridge walk.", afternoon: "Japanese Peace Pagoda. Quiet hill pagoda.", evening: "Sit at Chowrasta at sunset with the local crowd, then hot chocolate or soup on Mall Road.", transport: "Mostly walking on the Mall ridge, taxi back from Japanese Peace Pagoda ₹150-250 if legs are tired.", food: "Chowrasta stalls for chowmein or fried rice, ₹150-250, keep it light after the ridge walk.", cost: 1100 },
      { title: "Toy train joy ride", morning: "Toy train joy ride. Season price estimate, book early.", afternoon: "Mahakal Temple. Hilltop temple above Mall.", evening: "Last Mall Road walk and Observatory Hill side at sunset, pack for departure after dinner.", transport: "Walk to Darjeeling station for the toy train joy ride, book tickets early, walk up the Mahakal Temple stairs above Chowrasta.", food: "Keventers style English breakfast or pork platter near Mall Road, ₹300-500, go early as it gets crowded.", cost: 1150 },
    ],
  },
  "siem-reap": {
    stay: { budget: "Hostel or guesthouse in Pub Street edge, Wat Damnak, price in lodging rows below.", comfort: "Hotel in Old Market, riverside." },
    food: { budget: "Khmer meals and markets ₹350-700.", comfort: "Riverside dinner ₹1,400-2,400 for two." },
    gettingAround: "Tuk tuk day hire, bicycle for town, shared tours.",
    days: [
      { title: "Angkor Wat sunrise", morning: "Angkor Wat sunrise. One-day Angkor Pass estimate in INR.", afternoon: "Bayon Temple. Included with Angkor Pass.", evening: "Angkor Night Market browse near Old Market, early night after the sunrise start.", transport: "Tuk tuk day hire for Angkor Wat and Bayon circuit ₹1,300-2,200, Angkor Pass is separate.", food: "Khmer fish amok or beef lok lak near Old Market, ₹400-700.", cost: 1300 },
      { title: "Ta Prohm", morning: "Ta Prohm. Tree roots, included with pass.", afternoon: "Old Market. Free to browse.", evening: "Walk along the Siem Reap River near Wat Bo, quieter than Pub Street.", transport: "Tuk tuk half day to Ta Prohm ₹1,000-1,600, walk Old Market in town, Angkor Pass still needed for Ta Prohm.", food: "Nom banh chok Khmer noodles and fresh sugarcane juice at Old Market stalls, ₹200-350.", cost: 1400 },
      { title: "Pub Street", morning: "Pub Street. Free walk, drinks optional.", afternoon: "Tonle Sap floating village. Boat tour estimate, water level matters.", evening: "Pub Street after returning from Tonle Sap, pick a side lane table if the main street is too loud.", transport: "Shared tour or tuk tuk to the Tonle Sap pier plus boat ticket, ₹1,500-2,500 total, water level decides how far the boat goes.", food: "Khmer barbecue and grilled fish near Pub Street, ₹500-900.", cost: 1500 },
      { title: "Wat Damnak", morning: "Wat Damnak. Quiet pagoda.", afternoon: "Phare Circus. Ticket estimate, book ahead.", evening: "Phare Circus show in the evening, book tickets ahead and reach 30 minutes early.", transport: "Walk or bicycle to Wat Damnak in town, tuk tuk return to Phare Circus ₹250-400.", food: "Cafe lunch in Kandal Village near Wat Damnak, Khmer curry or smoothie bowl, ₹350-600.", cost: 1600 },
    ],
  },
  "chiang-mai": {
    stay: { budget: "Hostel or guesthouse in Old City, Nimman, price in lodging rows below.", comfort: "Hotel in Old City boutique stays." },
    food: { budget: "Night market and khao soi ₹250-550.", comfort: "Nimman dinner ₹1,200-2,200 for two." },
    gettingAround: "Walk old city, songthaew, Grab.",
    days: [
      { title: "Wat Chedi Luang", morning: "Wat Chedi Luang. Old city temple estimate.", afternoon: "Doi Suthep. Temple entry plus shared transport estimate.", evening: "Walk Tha Phae Gate and the old city moat after returning from Doi Suthep.", transport: "Walk the old city, red songthaew shared truck up to Doi Suthep ₹200-350 return, confirm the return point before going up.", food: "Khao soi curry noodles near the old city, ₹150-250.", cost: 1350 },
      { title: "Sunday Walking Street", morning: "Sunday Walking Street. Free market entry.", afternoon: "Wat Phra Singh. Old city temple estimate.", evening: "Stay on for Sunday Walking Street after dark if it is Sunday, it only runs that day, else old city night stalls near Tha Phae Gate.", transport: "Walk all day between Wat Phra Singh and the Walking Street, Grab back only if tired ₹150-250.", food: "Walking Street grazing, sai oua sausage, grilled snacks and mango sticky rice, ₹200-400.", cost: 1450 },
      { title: "Warorot Market", morning: "Warorot Market. Local market, free entry.", afternoon: "Elephant sanctuary visit. Choose ethical no-riding operator, estimate.", evening: "Ping River side dinner after the elephant sanctuary return, no extra market rush.", transport: "Elephant sanctuary pickup is usually included, confirm before booking, walk or Grab to Warorot Market ₹100-200.", food: "Warorot Market northern food, khao kha moo or larb with sticky rice, ₹120-220, sanctuary lunch is often included so confirm.", cost: 1550 },
      { title: "Bua Tong Sticky Falls", morning: "Bua Tong Sticky Falls. Shared transport estimate.", afternoon: "Nimman cafes. Free to walk.", evening: "One Nimman courtyard and Nimman cafe lanes in the evening, easy last night in town.", transport: "Shared songthaew or shared tour to Bua Tong Sticky Falls about 60 km away ₹800-1,400, Grab to Nimman ₹150-250.", food: "Nimman cafe dinner, Thai fusion or Japanese style set, ₹400-700.", cost: 1650 },
    ],
  },
  "ho-chi-minh-city": {
    stay: { budget: "Hostel or guesthouse in District 1, Pham Ngu Lao, price in lodging rows below.", comfort: "Hotel in District 1, District 3." },
    food: { budget: "Pho, banh mi, com tam ₹250-550.", comfort: "District 1 dinner ₹1,200-2,200 for two." },
    gettingAround: "Grab bike or car, metro lines expanding, walk District 1.",
    days: [
      { title: "War Remnants Museum", morning: "War Remnants Museum. Entry estimate.", afternoon: "Ben Thanh Market. Free entry, bargain.", evening: "Nguyen Hue Walking Street and Bach Dang riverfront after Ben Thanh Market closes down.", transport: "Walk District 1 sights, Grab bike hops ₹80-150 when heat or traffic makes walking slow.", food: "Pho or com tam broken rice near Ben Thanh, ₹200-350, bargain in the market but food stalls have set prices mostly.", cost: 1300 },
      { title: "Notre Dame Cathedral exterior", morning: "Notre Dame Cathedral exterior. Renovation may limit entry.", afternoon: "Central Post Office. Free to enter.", evening: "Book Street next to the cathedral, then coffee in the Nguyen Hue cafe apartments.", transport: "Walk Notre Dame Cathedral, Central Post Office and Book Street, they are together, Grab car ₹150-250 only if it rains.", food: "Banh mi sandwich and ca phe sua da iced coffee near the cathedral, ₹150-250.", cost: 1400 },
      { title: "Cu Chi Tunnels", morning: "Cu Chi Tunnels. Shared tour estimate.", afternoon: "Mekong Delta day. Shared tour estimate.", evening: "Late return from Cu Chi and Mekong in one day, light dinner near your stay and no Bui Vien plan that night.", transport: "Shared tour bus for both Cu Chi Tunnels and Mekong Delta, ₹3,500-6,000 combined, confirm hotel pickup, drop time and what is included before paying.", food: "Mekong tour lunch of river fish and local dishes if included, coconut candy tasting, carry snacks and water, ₹300-500 extra if lunch is not included.", cost: 1500 },
      { title: "Bui Vien walking street", morning: "Bui Vien walking street. Free walk.", afternoon: "Independence Palace. Entry estimate.", evening: "Bui Vien walking street at night for live music, sit in a side street if the main strip is too loud.", transport: "Walk or Grab between Independence Palace and Bui Vien, ₹80-180, palace entry is separate.", food: "Hu tieu noodle soup or seafood stalls in Bui Vien side streets, ₹300-550.", cost: 1600 },
    ],
  },
  "penang": {
    stay: { budget: "Hostel or guesthouse in George Town, Chulia Street, price in lodging rows below.", comfort: "Hotel in George Town heritage stays." },
    food: { budget: "Hawker centres ₹300-650.", comfort: "Heritage cafe dinner ₹1,300-2,400 for two." },
    gettingAround: "Walk George Town, Rapid Penang bus, Grab.",
    days: [
      { title: "George Town street art", morning: "George Town street art. Free lanes and murals.", afternoon: "Clan Jetties. Free walk, respect homes.", evening: "Chulia Street night stalls and Armenian Street lanes after Clan Jetties, respect jetty homes and keep noise low there.", transport: "Walk George Town street art lanes and Clan Jetties, free CAT bus in town or Grab back ₹150-250.", food: "Char kway teow and kopi at a George Town kopitiam, ₹200-350.", cost: 1450 },
      { title: "Penang Hill funicular", morning: "Penang Hill funicular. Foreigner ticket estimate.", afternoon: "Kek Lok Si Temple. Free main areas, pagoda or lift extra.", evening: "Air Itam evening food stalls near Kek Lok Si before heading back to George Town.", transport: "Rapid Penang bus 204 for Penang Hill and Air Itam side ₹60-100, Grab between the two ₹200-350 to save time, funicular and pagoda lift tickets extra.", food: "Air Itam curry mee with cockles or chicken, ask for less spicy if needed, ₹180-300.", cost: 1550 },
      { title: "Pinang Peranakan Mansion", morning: "Pinang Peranakan Mansion. Entry estimate.", afternoon: "Gurney Drive hawker food. Free entry, pay for food.", evening: "Gurney Drive hawker centre dinner and seafront walk after the Peranakan Mansion.", transport: "Walk to Pinang Peranakan Mansion in George Town, bus or Grab to Gurney Drive ₹200-300.", food: "Gurney hawker grazing, rojak, satay and lok lok skewers, ₹350-600.", cost: 1650 },
      { title: "Entopia Butterfly Farm", morning: "Entopia Butterfly Farm. Ticket and transport estimate.", afternoon: "Batu Ferringhi beach. Free beach, bus or Grab extra.", evening: "Batu Ferringhi beach at sunset, then the night market along the main road.", transport: "Rapid Penang bus 101 along George Town, Batu Ferringhi and Teluk Bahang for Entopia, ₹80-140, Grab back at night ₹500-800.", food: "Beachside nasi kandar or Malay seafood near Batu Ferringhi, ₹400-700.", cost: 1800 },
    ],
  },
  "kandy": {
    stay: { budget: "Hostel or guesthouse in Kandy Lake, station side, price in lodging rows below.", comfort: "Hotel in Lake view hotels." },
    food: { budget: "Rice and curry, bakeries ₹300-650.", comfort: "Lake hotel dinner ₹1,200-2,200 for two." },
    gettingAround: "Walk lake, PickMe, buses and trains.",
    days: [
      { title: "Temple of the Tooth", morning: "Temple of the Tooth. Foreigner entry estimate, dress modestly.", afternoon: "Kandy Lake walk. Free lake loop.", evening: "Stay by Kandy Lake for the Temple of the Tooth evening puja drumming, then walk the lake edge back.", transport: "Walk around the lake and temple area all day, PickMe tuk only if tired, ₹150-300.", food: "Rice and curry with pol sambol near the temple side streets, ₹400-700.", cost: 1150 },
      { title: "Royal Botanic Gardens", morning: "Royal Botanic Gardens. Foreigner entry estimate.", afternoon: "Bahiravokanda Buddha. Viewpoint estimate.", evening: "Sunset view from Bahiravokanda, then a slow walk down toward the town lights.", transport: "Bus or PickMe to Peradeniya Gardens, then PickMe tuk up to Bahiravokanda, ₹600-1,000 total.", food: "Kottu roti and ginger tea near Peradeniya Road after the gardens, ₹350-600.", cost: 1250 },
      { title: "Kandy Market", morning: "Kandy Market. Free entry.", afternoon: "Udawatta Kele Sanctuary. Forest entry estimate.", evening: "Browse Kandy Market spice and fruit stalls before closing, then tea near the clock tower.", transport: "Walk to Kandy Market, short PickMe tuk to Udawatta Kele entrance, ₹200-400.", food: "Egg hoppers and lunu miris from a market area stall, ₹250-450.", cost: 1350 },
      { title: "Cultural dance show", morning: "Cultural dance show. Ticket estimate.", afternoon: "Train to Ella. Reserved seat estimate, book early.", evening: "On the train to Ella most of the day, so plan a late simple dinner near your stay after return or on arrival.", transport: "Reserved train Kandy to Ella, book early, plus station tuk, ₹1,200-2,500 depending on class.", food: "Packed roti and fruit from Kandy station for the train, plus tea on board, ₹300-500.", cost: 1450 },
    ],
  },
  "galle": {
    stay: { budget: "Hostel or guesthouse in Galle Fort, Unawatuna, price in lodging rows below.", comfort: "Hotel in Fort boutique stays." },
    food: { budget: "Rice curry and cafes ₹350-750.", comfort: "Fort dinner ₹1,400-2,600 for two." },
    gettingAround: "Walk fort, PickMe, coastal buses and trains.",
    days: [
      { title: "Galle Fort ramparts", morning: "Galle Fort ramparts. Free sunset walk.", afternoon: "Galle Lighthouse. Free exterior view.", evening: "Sunset on Galle Fort ramparts near the lighthouse, then walk the quiet fort lanes.", transport: "Walk inside Galle Fort all day, no vehicle needed, free to ₹200 if you take a short tuk back.", food: "Fish curry and rice at a small fort lane cafe, ₹700-1,200.", cost: 1200 },
      { title: "Dutch Reformed Church", morning: "Dutch Reformed Church. Free entry, donations optional.", afternoon: "Unawatuna Beach. Free beach, transport extra.", evening: "Evening swim and sunset at Unawatuna Beach before heading back to Galle.", transport: "Coastal bus Galle to Unawatuna and back, or PickMe tuk, ₹200-600 total.", food: "Grilled fish or prawn curry near Unawatuna beach road, ₹800-1,400.", cost: 1300 },
      { title: "Japanese Peace Pagoda", morning: "Japanese Peace Pagoda. Free, transport extra.", afternoon: "Sea turtle hatchery. Choose ethical release practices, estimate.", evening: "Quiet sunset near the Japanese Peace Pagoda side, then back to the fort for a walk.", transport: "PickMe tuk to Peace Pagoda and turtle hatchery side, wait time extra, ₹800-1,400.", food: "Vegetable roti and king coconut near Unawatuna junction, ₹300-550.", cost: 1400 },
      { title: "Mirissa whale watching", morning: "Mirissa whale watching. Season and operator estimate.", afternoon: "Fort lanes cafes. Free to walk.", evening: "Early whale watching from Mirissa, so keep the evening light with fort cafes and an early night.", transport: "Early bus or PickMe car to Mirissa harbour and back to Galle, ₹1,000-2,000, boat ticket extra.", food: "Coffee and cake in Galle Fort lanes after the boat, ₹500-900.", cost: 1500 },
    ],
  },
  "istanbul": {
    stay: { budget: "Hostel or guesthouse in Sultanahmet, Kadikoy, price in lodging rows below.", comfort: "Hotel in Beyoglu, Sultanahmet." },
    food: { budget: "Simit, kebab, lokanta meals ₹500-1,000.", comfort: "Beyoglu dinner ₹2,000-3,600 for two." },
    gettingAround: "Istanbulkart for metro, tram, ferry.",
    days: [
      { title: "Hagia Sophia", morning: "Hagia Sophia. Visitor ticket estimate, rules change.", afternoon: "Blue Mosque. Free outside prayer times.", evening: "Walk Sultanahmet Square after dark to see Hagia Sophia and Blue Mosque lit up.", transport: "Istanbulkart tram T1 to Sultanahmet and walk between both sights, ₹150-300.", food: "Simit and tea near Sultanahmet, plus lentil soup for dinner, ₹500-900.", cost: 2350 },
      { title: "Grand Bazaar", morning: "Grand Bazaar. Free entry, bargain.", afternoon: "Bosphorus ferry. Public ferry estimate.", evening: "Sunset ferry views on the Bosphorus, then walk the Eminonu waterfront.", transport: "Tram to Eminonu, public Bosphorus ferry with Istanbulkart, ₹300-600 total.", food: "Balik ekmek fish sandwich near Eminonu pier, ₹450-750.", cost: 2500 },
      { title: "Topkapi Palace", morning: "Topkapi Palace. Ticket estimate, harem may be extra.", afternoon: "Galata Tower area. Free streets, tower ticket extra.", evening: "Evening walk around Galata Tower streets and Istiklal side lanes.", transport: "Tram to Kabatas or Karakoy, then walk or Tunel funicular up to Galata, ₹200-400.", food: "Doner wrap and ayran near Galata or Istiklal side streets, ₹600-1,000.", cost: 2700 },
      { title: "Kadikoy market", morning: "Kadikoy market. Free food lanes.", afternoon: "Basilica Cistern. Ticket estimate.", evening: "Gulhane Park and Eminonu waterfront walk after the Basilica Cistern.", transport: "Ferry Eminonu to Kadikoy and back with Istanbulkart, plus tram, ₹300-550 total.", food: "Kadikoy market snacks, olives, cheese and lahmacun, ₹600-1,100.", cost: 2900 },
    ],
  },
  "cairo": {
    stay: { budget: "Hostel or guesthouse in Downtown, Zamalek, price in lodging rows below.", comfort: "Hotel in Zamalek, Garden City." },
    food: { budget: "Koshary, ful, bakeries ₹300-650.", comfort: "Zamalek dinner ₹1,500-2,800 for two." },
    gettingAround: "Metro, Uber or Careem, driver for Giza and Saqqara.",
    days: [
      { title: "Giza Pyramids", morning: "Giza Pyramids. Plateau entry estimate, transport extra.", afternoon: "Grand Egyptian Museum. Ticket estimate, book official.", evening: "Head back to central Cairo early, rest, then a short Nile corniche walk near Tahrir.", transport: "Uber or Careem to Giza plateau and Grand Egyptian Museum, ₹1,200-2,000.", food: "Koshary near Tahrir or Downtown after Giza, ₹250-450.", cost: 1900 },
      { title: "Khan el-Khalili", morning: "Khan el-Khalili. Free bazaar entry.", afternoon: "Citadel of Saladin. Entry estimate.", evening: "Tea and people watching in Khan el-Khalili lanes after the Citadel views.", transport: "Metro plus Uber between Citadel and Khan el-Khalili, ₹500-900 total.", food: "Ful, falafel and mint tea near Khan el-Khalili, ₹300-600.", cost: 2050 },
      { title: "Coptic Cairo", morning: "Coptic Cairo. Churches free or donation.", afternoon: "Nile felucca. Shared or private estimate, agree total.", evening: "Sunset felucca ride on the Nile, agree the full price and time before boarding.", transport: "Metro to Mar Girgis for Coptic Cairo, then Uber to Nile felucca dock, ₹400-800.", food: "Grilled kofta sandwich near Garden City after the felucca, ₹450-800.", cost: 2200 },
      { title: "Al-Azhar Park", morning: "Al-Azhar Park. Entry estimate, sunset views.", afternoon: "Saqqara. Entry plus shared transport estimate.", evening: "Late return from Saqqara side, so keep dinner simple near your stay and rest.", transport: "Shared car or Uber for Saqqara return trip, plus short ride to Al-Azhar Park, ₹1,500-2,500.", food: "Molokhia with rice and chicken near your stay after Saqqara, ₹500-900.", cost: 2350 },
    ],
  },
  "lisbon": {
    stay: { budget: "Hostel or guesthouse in Intendente, Alfama hostels, price in lodging rows below.", comfort: "Hotel in Baixa, Chiado." },
    food: { budget: "Tasca meals and pastries ₹900-1,600.", comfort: "Chiado dinner ₹3,000-5,000 for two." },
    gettingAround: "Metro, tram, walk hills, Bolt or Uber.",
    days: [
      { title: "Alfama lanes", morning: "Alfama lanes. Free old-town walk.", afternoon: "Belem Tower exterior. Free outside, entry extra.", evening: "Fado music lanes in Alfama after returning from Belem, keep it a short walk.", transport: "Tram 15E or train to Belem and back, walk Alfama lanes, ₹400-700.", food: "Pastel de nata in Belem and grilled sardines in Alfama, ₹800-1,400 total.", cost: 3650 },
      { title: "Jeronimos Monastery", morning: "Jeronimos Monastery. Ticket estimate.", afternoon: "Tram 28 ride. Ticket estimate, pickpockets watch.", evening: "Ride Tram 28 toward evening light, then walk Chiado and Baixa streets.", transport: "Tram 15E or train to Belem, Tram 28 later, day pass if useful, ₹500-800 total.", food: "Bifana pork sandwich and coffee near Baixa, ₹500-850.", cost: 3950 },
      { title: "Miradouro da Senhora do Monte", morning: "Miradouro da Senhora do Monte. Free viewpoint.", afternoon: "LX Factory. Free entry creative lanes.", evening: "Sunset at Miradouro da Senhora do Monte, then down through Graca lanes.", transport: "Walk and tram up to Graca viewpoint, metro or Bolt to LX Factory, ₹600-1,000.", food: "Petiscos small plates at LX Factory, ₹900-1,500.", cost: 4200 },
      { title: "Sintra day trip", morning: "Sintra day trip. Train plus palace estimate.", afternoon: "Time Out Market. Free entry, food extra.", evening: "Back from Sintra by evening, easy food walk at Time Out Market and Cais do Sodre.", transport: "Train Rossio to Sintra return plus local bus in Sintra, ₹900-1,600 total.", food: "Time Out Market tasting plates, pick 2 small dishes, ₹1,000-1,700.", cost: 4500 },
    ],
  },
  "budapest": {
    stay: { budget: "Hostel or guesthouse in District VII, District VIII edge, price in lodging rows below.", comfort: "Hotel in District V, VI, VII." },
    food: { budget: "Langos, market food ₹700-1,300.", comfort: "District VII dinner ₹2,400-4,200 for two." },
    gettingAround: "Metro, tram, walk, Bolt.",
    days: [
      { title: "Hungarian Parliament exterior", morning: "Hungarian Parliament exterior. Free Danube view, tours extra.", afternoon: "Fisherman Bastion. Lower terraces free.", evening: "Danube bank walk opposite Parliament to see it lit up after dark.", transport: "Metro and tram along the Danube, walk across Chain Bridge side, ₹400-700.", food: "Langos with sour cream near Batthyany Square side, ₹500-850.", cost: 2900 },
      { title: "Buda Castle area", morning: "Buda Castle area. Free grounds and views.", afternoon: "Szechenyi Baths. Ticket estimate, bring swimwear.", evening: "Relaxed evening after Szechenyi Baths, walk City Park and Heroes Square lights.", transport: "Metro M1 to Szechenyi Baths, walk Buda Castle grounds earlier, ₹400-650 total.", food: "Goulash soup near City Park or Deak Ferenc area, ₹800-1,300.", cost: 3100 },
      { title: "Central Market Hall", morning: "Central Market Hall. Free entry.", afternoon: "Ruin bars District VII. Free entry usually, drinks extra.", evening: "Ruin bars in District VII, look around first and pick one, drinks extra.", transport: "Walk Central Market Hall to District VII, tram back late if needed, ₹250-500.", food: "Market hall paprika sausage, pickles and bread for lunch, ₹600-1,000.", cost: 3350 },
      { title: "Gellert Hill", morning: "Gellert Hill. Free viewpoint climb.", afternoon: "Danube evening walk. Free lights and bridges.", evening: "Danube evening walk under the bridges after Gellert Hill sunset views.", transport: "Tram to Gellert Hill base, walk up and down, tram along Danube back, ₹350-600.", food: "Chicken paprikash near Gellert or Liberty Bridge side, ₹900-1,500.", cost: 3550 },
    ],
  },
  "tashkent": {
    stay: { budget: "Hostel or guesthouse in Mirzo Ulugbek, Yunusobod, price in lodging rows below.", comfort: "Hotel in City centre, Mirabad." },
    food: { budget: "Plov, samsa, bazaar food ₹350-750.", comfort: "Centre dinner ₹1,400-2,600 for two." },
    gettingAround: "Metro, Yandex Go, walk centre.",
    days: [
      { title: "Chorsu Bazaar", morning: "Chorsu Bazaar. Free entry market.", afternoon: "Tashkent Metro stations. Rides estimate, photos rules posted.", evening: "Evening walk near Chorsu and Kukeldash Madrasa area as market crowds thin.", transport: "Metro to Chorsu, then metro hops to see decorated stations, ₹150-300.", food: "Samsa and green tea inside or near Chorsu Bazaar, ₹250-500.", cost: 1650 },
      { title: "Amir Timur Museum", morning: "Amir Timur Museum. Entry estimate.", afternoon: "Hazrati Imam Complex. Free grounds, museum extra.", evening: "Walk Amir Timur Square and Broadway area in the evening.", transport: "Metro to Amir Timur Square, Yandex Go to Hazrati Imam Complex, ₹400-750 total.", food: "Lagman noodles near Amir Timur Square side streets, ₹450-800.", cost: 1800 },
      { title: "Magic City Park", morning: "Magic City Park. Free entry areas.", afternoon: "Plov Centre lunch. Meal estimate.", evening: "Lights and fountains at Magic City Park in the evening.", transport: "Yandex Go to Plov Centre and Magic City Park, metro back if close, ₹500-900.", food: "Plov with salad and tea at Plov Centre for lunch, ₹500-850.", cost: 1900 },
      { title: "Tashkent TV Tower exterior", morning: "Tashkent TV Tower exterior. Free view, observation extra.", afternoon: "Samarkand day train. Train estimate, book early.", evening: "Late return from Samarkand by train, so plan a light dinner near Tashkent station or your stay.", transport: "Day train Tashkent to Samarkand return, book early, plus Yandex Go to station, ₹2,500-4,500.", food: "Shashlik and non bread in Samarkand near Registan side streets, ₹600-1,000.", cost: 2050 },
    ],
  },
};
export type CityGuide = {
  stay: { budget: string; comfort: string };
  food: { budget: string; comfort: string };
  gettingAround: string;
  days: DayPlan[];
};

// Extra day plans (days 5-10) for jaipur, goa, manali, agra, bangkok,
// hanoi, bali, kathmandu, dubai, singapore. New places only, not repeated
// from the first 4 days in itineraries.ts or the add-ons in places.ts.
// Costs are INR estimates for one person, excluding stay.
// Images are Wikimedia Commons photos of each day's main place, in day
// order, curl-verified 200 image/jpeg on 2026-12-20.
import type { DayPlan } from './itineraries';

export const extraA: Record<string, { days: DayPlan[]; images: string[] }> = {
  jaipur: {
    days: [
      { title: 'Sisodia and Vidyadhar gardens', morning: 'Sisodia Rani Bagh through Ghat ki Guni, painted pavilions and fountains before the heat.', afternoon: 'Vidyadhar Bagh nearby, terraced garden built for the city planner, then shade and tea.', evening: 'Back into town for dinner on Tonk Road.', transport: 'Cab out ₹200-300, bus or shared auto back.', food: 'Packed breakfast, dhaba lunch near Ghat ki Guni.', cost: 700 },
      { title: 'Abhaneri stepwell day trip', morning: 'Early bus towards Dausa and Alwar, Chand Baori stepwell by mid-morning, 13 storeys of steps.', afternoon: 'Harshat Mata Temple beside it, then the bus back to Jaipur.', evening: 'Light dinner near the bus stand, early night.', transport: 'Bus about 95 km each way, 2.5 hours, ₹150-250 a side.', food: 'Highway dhaba lunch, carry water for the stepwell.', cost: 900 },
      { title: 'Sambhar Salt Lake', morning: 'Train to Sambhar Lake station, walk the salt pans and the narrow-gauge salt line.', afternoon: 'Shakambhari Temple and the lake shore, flamingos in winter if water levels suit.', evening: 'Train back, dinner in Jaipur.', transport: 'Train about 1.5 hours each way, auto at Sambhar ₹150-250.', food: 'Small-town thali lunch, carry snacks, few options at the lake.', cost: 800 },
      { title: 'Central Park and Birla Mandir', morning: 'Central Park loop and the tall flagpole, joggers and parakeets early.', afternoon: 'Rest, then Moti Dungri Ganesh Temple at the foot of the hill fort.', evening: 'Birla Mandir in white marble for the evening aarti, city lights below.', transport: 'Metro to Civil Lines side plus short autos ₹200-300 total.', food: 'Cafe lunch on Sardar Patel Marg, chaat after aarti.', cost: 650 },
      { title: 'Jawahar Kala Kendra and Smriti Van', morning: 'Jawahar Kala Kendra, Charles Correa building, galleries and the central courtyard.', afternoon: 'Smriti Van biodiversity park trails on the Jhalana side, birds at the water bodies.', evening: 'Check the Kendra noticeboard for a play or music evening, cheap tickets when on.', transport: 'Cab hops ₹300-450 total, walking inside both.', food: 'Kendra canteen lunch, coffee in Malviya Nagar.', cost: 700 },
      { title: 'Bhangarh Fort day trip', morning: 'Shared cab or bus via Dausa to Bhangarh, ruined palace, temples and market street inside the walls.', afternoon: 'Walk the full site slowly, monkeys around the Gopinath Temple, leave well before sunset.', evening: 'Back in Jaipur by dinner, the fort closes at sunset and entry after dark is barred.', transport: 'About 83 km each way, shared cab seat ₹600-900, bus cheaper and slower.', food: 'Carry lunch and water, only small stalls near the gate.', cost: 1300 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Rani_Sisodia_Garden.jpg/1280px-Rani_Sisodia_Garden.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Chand_Baori_perspective_panorama_%28July_2022%29.jpg/1280px-Chand_Baori_perspective_panorama_%28July_2022%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Sambhar_lake_sunset_scene.JPG/1280px-Sambhar_lake_sunset_scene.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Birla_Mandir_Jaipur_%282022-07%29.jpg/1280px-Birla_Mandir_Jaipur_%282022-07%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/2022_July_-_JawaharKalaKendra_Jaipur_13.jpg/1280px-2022_July_-_JawaharKalaKendra_Jaipur_13.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Bhangarh_Fort_-_Royal_Palace_Bhangarh_%28July_2022%29_-_img_16.jpg/1280px-Bhangarh_Fort_-_Royal_Palace_Bhangarh_%28July_2022%29_-_img_16.jpg',
    ],
  },
  goa: {
    days: [
      { title: 'Divar Island', morning: 'Ferry across the Mandovi to Divar, ride up to Our Lady of Piety Church for the river view.', afternoon: 'Village lanes, the old Saptakoteshwar temple tank, Goan houses and paddy fields.', evening: 'Ferry back before dark, dinner on the mainland.', transport: 'Scooter plus ferry, pedestrians ride free, vehicle fare is small.', food: 'Local bar-and-restaurant fish curry rice on the island.', cost: 700 },
      { title: 'Cabo de Rama and Cola', morning: 'Cabo de Rama Fort walls and chapel, sea views from the headland.', afternoon: 'Down to Pebble Beach, then Cola Beach lagoon where the river meets the sand.', evening: 'Ride back in daylight, shack dinner near Agonda or Canacona.', transport: 'Scooter all day, fuel ₹250-350, last stretch is rough.', food: 'Carry water, beach shack lunch at Cola.', cost: 1100 },
      { title: 'Arambol and Sweet Water Lake', morning: 'Arambol beach walk north past the rocks to Sweet Water Lake, swim in the lake.', afternoon: 'Cliff path views, cafe lunch in the village lanes.', evening: 'Sunset on the beach, drum circle in season, dinner in Arambol.', transport: 'Scooter or bus via Mapusa, fuel ₹200.', food: 'Cafe breakfast, thali or momos for dinner.', cost: 900 },
      { title: 'Querim and Terekhol Fort', morning: 'Querim beach at the far north, quiet sand and casuarina shade.', afternoon: 'Ferry across the Terekhol river to the fort and its church, views back over Querim.', evening: 'Back across before the last ferry, dinner in Arambol or Mandrem.', transport: 'Scooter plus small ferry fare, check the last ferry time at the jetty.', food: 'Shack lunch at Querim, carry cash.', cost: 1000 },
      { title: 'Reis Magos and Saligao', morning: 'Reis Magos Fort above the Mandovi mouth, ramparts and the Mario Miranda gallery inside.', afternoon: 'Saligao village and the white Mae de Deus Church, bakery stop.', evening: 'Nerul river side for sunset, dinner in Candolim back streets.', transport: 'Scooter or bus via Panjim, fort entry is a small ticket, closed Mondays.', food: 'Goan bakery snacks, fish thali lunch in Saligao.', cost: 800 },
      { title: 'Tambdi Surla temple', morning: 'Ride inland to Tambdi Surla, 12th-century Mahadev temple in black basalt by the stream.', afternoon: 'Forest road through Bhagwan Mahavir Sanctuary, Molem village stop.', evening: 'Back to the coast before dark, dinner near your stay.', transport: 'Scooter fuel ₹300-400 or shared cab, about 65 km from Panjim.', food: 'Dhaba lunch at Molem, carry water for the forest stretch.', cost: 1300 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Temple_Tank_%28Divar_Island%29.jpg/1280px-Temple_Tank_%28Divar_Island%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Cabo_de_Rama_Entrance.jpg/1280px-Cabo_de_Rama_Entrance.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Arambol_2022-01-04-2.jpg/1280px-Arambol_2022-01-04-2.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/The_Terekhol_River_from_Terekhol_Fort%2C_Goa%2C_India.jpg/1280px-The_Terekhol_River_from_Terekhol_Fort%2C_Goa%2C_India.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Reis_Magos_Fort_-_View_from_Mandovi_River.JPG/1280px-Reis_Magos_Fort_-_View_from_Mandovi_River.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Mahadev_Temple%2C_Tambdi_Surla_in_2025.jpg/1280px-Mahadev_Temple%2C_Tambdi_Surla_in_2025.jpg',
    ],
  },
  manali: {
    days: [
      { title: 'Naggar Castle and Roerich Gallery', morning: 'Bus down the Kullu road to Naggar, stone-and-wood castle above the Beas.', afternoon: 'Nicholas Roerich art gallery and estate, Tripura Sundari Temple in the village.', evening: 'Bus back to Manali, dinner in town.', transport: 'Local bus ₹50-80 each way, walk Naggar.', food: 'Cafe lunch in Naggar, trout if splurging.', cost: 800 },
      { title: 'Bijli Mahadev climb', morning: 'Bus to Kullu, then up to Chansari village and the steep 2.5 km climb to Bijli Mahadev Temple.', afternoon: 'Views over the Kullu and Parvati valleys, descend and visit Raghunath Temple in Kullu town.', evening: 'Bus back to Manali, hot dinner.', transport: 'Buses ₹150-250 total, shared jeep for the Chansari stretch if running.', food: 'Dhaba lunch in Kullu, carry water for the climb.', cost: 800 },
      { title: 'Sethan village', morning: 'Shared cab up to Sethan, meadows and deodar forest above Manali, Pandu Ropa side.', afternoon: 'Village walk and cafe time, snow activities only in winter season.', evening: 'Down before dark, dinner in Old Manali lanes.', transport: 'Shared cab ₹300-500 a seat, road is narrow and steep.', food: 'Village cafe lunch, maggi and chai with the view.', cost: 900 },
      { title: 'Rohtang Pass in season', morning: 'Early shared cab with permit to Rohtang Pass, snow walls and Pir Panjal views, May to October if open.', afternoon: 'Short stops on the descent, Marhi dhaba lunch, back by late afternoon.', evening: 'Rest in town, altitude makes it a tiring day.', transport: 'Shared cab with permit ₹1,200-1,600 a seat, book a day ahead, closed in winter.', food: 'Marhi dhaba rajma rice, carry warm layers and water.', cost: 1800 },
      { title: 'Manikaran and Kasol', morning: 'Early bus via Bhuntar into Parvati Valley, Manikaran gurudwara and hot springs.', afternoon: 'Kasol riverbank and cafes, short walk towards Chalal village.', evening: 'Last buses back are early, or shared cab to Manali by night.', transport: 'Bus about 3 hours each way ₹200-300, shared cab faster.', food: 'Langar at Manikaran, cafe lunch in Kasol.', cost: 1100 },
      { title: 'Tirthan Valley day trip', morning: 'Very early shared cab to Gushaini in Tirthan Valley, river walk at the Great Himalayan National Park gate side.', afternoon: 'Trout stream, village lanes and a short forest trail with the park permit sorted at the gate.', evening: 'Long drive back, simple dinner in Manali.', transport: 'About 100 km each way, shared cab ₹900-1,200 a seat, start by 6 am.', food: 'Homestay-style lunch in Gushaini, carry snacks for the road.', cost: 1600 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Naggar_Castle_-_2.jpg/1280px-Naggar_Castle_-_2.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Bijli_Mahadev_Temple.jpg/1280px-Bijli_Mahadev_Temple.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Sethan.jpg/1280px-Sethan.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Rohtang_pass_from_sideway.jpg/1280px-Rohtang_pass_from_sideway.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Gurdwara_at_Manikarn.jpg/1280px-Gurdwara_at_Manikarn.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Himalayn_National_Park_01.jpg/1280px-Himalayn_National_Park_01.jpg',
    ],
  },
  agra: {
    days: [
      { title: 'Sikandra and Akbar tomb', morning: 'Akbar tomb at Sikandra, huge garden complex and deer in the grounds, go early.', afternoon: 'Mariam tomb across the road and Guru ka Tal gurudwara nearby.', evening: 'Back to Taj Ganj for dinner.', transport: 'Auto or cab ₹300-450 round trip, metro if your station is open.', food: 'Dhaba lunch on the Sikandra road.', cost: 700 },
      { title: 'Ram Bagh and Chini ka Rauza', morning: 'Ram Bagh, the oldest Mughal garden in India, terraces down to the Yamuna.', afternoon: 'Chini ka Rauza tomb with glazed tile work, quiet east-bank lanes.', evening: 'Sunset by the river side, dinner back in town.', transport: 'Auto circuit ₹250-400 with fare agreed first.', food: 'Packed breakfast, chaat dinner in town.', cost: 700 },
      { title: 'Keoladeo bird park, Bharatpur', morning: 'Train or bus to Bharatpur, cycle or rickshaw inside Keoladeo National Park, wetlands full of birds in winter.', afternoon: 'Rickshaw guide for the far jheels, painted storks and herons, back to the gate by 4 pm.', evening: 'Train back to Agra, dinner near the station.', transport: 'Train about 1 hour each way, cycle hire and rickshaw inside extra.', food: 'Carry water and snacks, proper lunch after the park in Bharatpur.', cost: 1200 },
      { title: 'Mathura and Vrindavan', morning: 'Train to Mathura, Krishna Janmabhoomi temple, carry ID and leave phones in the lockers.', afternoon: 'Vrindavan lanes and Banke Bihari Temple, mind the crowds and temple timings.', evening: 'Prem Mandir lit up after dark, train back to Agra.', transport: 'Train ₹100-250 each way, autos between Mathura and Vrindavan.', food: 'Mathura peda and kachori, satvik lunch near the temples.', cost: 1100 },
      { title: 'Gwalior day trip by train', morning: 'Fast train to Gwalior, up to the fort and Man Mandir Palace with its tile work.', afternoon: 'Gujari Mahal museum inside the fort, Teli ka Mandir and the Jain rock carvings on the way down.', evening: 'Train back to Agra by night.', transport: 'Train about 1.5 hours each way, auto up to the fort gate.', food: 'Station breakfast, thali lunch in Gwalior old town.', cost: 1600 },
      { title: 'Bateshwar temples, Morena', morning: 'Shared cab to Bateshwar in the Chambal ravines, rows of restored stone temples by the river.', afternoon: 'Walk the whole complex with the caretaker, ravine views, start back by mid-afternoon.', evening: 'Dinner in Agra, no public transport runs this route well.', transport: 'Cab about 90 km each way, split with others, ₹1,200-1,500 a seat shared.', food: 'Carry lunch and water, nothing reliable at the site.', cost: 1800 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Akbar%27s_Tomb_in_Sikandra_15.jpg/1280px-Akbar%27s_Tomb_in_Sikandra_15.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Chhatri_at_Arambagh_2.jpg/1280px-Chhatri_at_Arambagh_2.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/013_White-throated_kingfisher_in_Keoladeo_National_Park_Photo_by_Giles_Laurent.jpg/1280px-013_White-throated_kingfisher_in_Keoladeo_National_Park_Photo_by_Giles_Laurent.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Mathura_Temple-Mathura-India0002.JPG/1280px-Mathura_Temple-Mathura-India0002.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Gwalior_Fort_front.jpg/1280px-Gwalior_Fort_front.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/BATESHWAR_TEMPLES.jpg/1280px-BATESHWAR_TEMPLES.jpg',
    ],
  },
  bangkok: {
    days: [
      { title: 'Golden Mount and Loha Prasat', morning: 'Wat Saket Golden Mount, 344 steps to the chedi and old-city views.', afternoon: 'Wat Ratchanatdaram Loha Prasat metal castle and Mahakan Fort by the canal.', evening: 'Dinner in the old city, canal boat back if the timing fits.', transport: 'MRT to Sam Yot plus walking, canal boat ₹30-60.', food: 'Old-city noodle shops, coconut ice cream near the mount.', cost: 1500 },
      { title: 'Bang Krachao green lung', morning: 'Boat across the Chao Phraya to Bang Krachao, rent a bicycle at the pier.', afternoon: 'Sri Nakhon Khuean Khan Park, elevated paths through mangrove and orchards, Bang Nam Phueng market on weekends.', evening: 'Boat back before dark, dinner near Khlong Toei.', transport: 'Pier boat ₹30-50, bicycle hire about ₹150-250 for the day.', food: 'Market snacks and fruit on the island, carry water.', cost: 1300 },
      { title: 'Ancient City, Muang Boran', morning: 'BTS to Kheha, songthaew to Muang Boran, Thailand in miniature with full-size replica temples.', afternoon: 'Cycle or tram the huge grounds, floating market replica and palace halls.', evening: 'BTS back into Bangkok, late dinner near your station.', transport: 'BTS plus songthaew ₹400-550 total, entry is the big cost at about 700 baht.', food: 'Food stalls inside near the floating market area.', cost: 2800 },
      { title: 'Maeklong and Amphawa', morning: 'Train from Wongwian Yai to Maeklong, market stalls fold back as the train passes.', afternoon: 'Songthaew to Amphawa, canal-side lanes and boat rides, best Friday to Sunday.', evening: 'Minivan back to Bangkok after the evening market food.', transport: 'Train plus songthaew plus minivan ₹500-700 total, check train times first.', food: 'Seafood and coconut desserts at Amphawa.', cost: 2000 },
      { title: 'Ko Kret island', morning: 'MRT and bus to Pak Kret pier, ferry to Ko Kret, Mon pottery village lanes.', afternoon: 'Cycle the island loop, Wat Poramai Yikawat and kiln workshops, weekend market if it is Saturday or Sunday.', evening: 'Ferry and bus back, dinner in Nonthaburi or Bangkok.', transport: 'Ferry about ₹20, bicycle hire ₹100-150, bus and MRT ₹250-350.', food: 'Island snacks, toddy palm sweets and fried flowers.', cost: 1400 },
      { title: 'Talat Noi and Charoen Krung', morning: 'Talat Noi lanes, Rong Kuak Shrine, street art and old engine-parts shops.', afternoon: 'Warehouse 30 and River City galleries on Charoen Krung, coffee in a shophouse cafe.', evening: 'Dinner in Bang Rak, river walk after.', transport: 'MRT to Hua Lamphong plus walking, boat hops ₹40-80.', food: 'Roast duck rice in Talat Noi, Bang Rak street dinner.', cost: 1500 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AA%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%81%E0%B8%A8-2.jpg/1280px-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AA%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%81%E0%B8%A8-2.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Sri_Nakhon_Khuean_Khan_Park_17.JPG/1280px-Sri_Nakhon_Khuean_Khan_Park_17.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Aisawan_Thipphaya-Art_Pavilion_replica_in_The_Ancient_City_%28Muang_Boran%29_%281%29.jpg/1280px-Aisawan_Thipphaya-Art_Pavilion_replica_in_The_Ancient_City_%28Muang_Boran%29_%281%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Talad_Rom_Hoop_%28II%29.jpg/1280px-Talad_Rom_Hoop_%28II%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Kho-kret-Thailand.JPG/1280px-Kho-kret-Thailand.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Rong_Kuak_Shrine_Talat_Noi_%E0%B8%A8%E0%B8%B2%E0%B8%A5%E0%B9%80%E0%B8%88%E0%B9%89%E0%B8%B2%E0%B9%82%E0%B8%A3%E0%B8%87%E0%B9%80%E0%B8%81%E0%B8%B7%E0%B8%AD%E0%B8%81_%E0%B8%95%E0%B8%A5%E0%B8%B2%E0%B8%94%E0%B8%99%E0%B9%89%E0%B8%AD%E0%B8%A2_2021_June.jpg/1280px-Rong_Kuak_Shrine_Talat_Noi_%E0%B8%A8%E0%B8%B2%E0%B8%A5%E0%B9%80%E0%B8%88%E0%B9%89%E0%B8%B2%E0%B9%82%E0%B8%A3%E0%B8%87%E0%B9%80%E0%B8%81%E0%B8%B7%E0%B8%AD%E0%B8%81_%E0%B8%95%E0%B8%A5%E0%B8%B2%E0%B8%94%E0%B8%99%E0%B9%89%E0%B8%AD%E0%B8%A2_2021_June.jpg',
    ],
  },
  hanoi: {
    days: [
      { title: 'West Lake temples', morning: 'Tran Quoc Pagoda on its island in West Lake, go before tour groups.', afternoon: 'Quan Thanh Temple, then Truc Bach lake lanes and pho cuon rolls.', evening: 'Tay Ho cafe strip at sunset, dinner by the lake.', transport: 'Grab rides ₹300-450 total, walk the lake edge.', food: 'Pho cuon lunch in Truc Bach, lake-side dinner.', cost: 1200 },
      { title: 'Ninh Binh and Trang An', morning: 'Limousine bus to Ninh Binh, Trang An boat through caves and limestone valleys, about 2.5 hours on the water.', afternoon: 'Hang Mua viewpoint climb, 500 steps over the Ngo Dong river, if legs allow.', evening: 'Bus back to Hanoi by 8 pm, light dinner.', transport: 'Return bus ₹900-1,200, Trang An boat ticket about 250,000 dong.', food: 'Goat meat is the Ninh Binh speciality, veg thali options in town.', cost: 3200 },
      { title: 'Bat Trang pottery village', morning: 'Bus 47 from Long Bien to Bat Trang, pottery workshops and kilns in the old village.', afternoon: 'Try a pottery wheel session, ceramics market for small souvenirs that survive a backpack.', evening: 'Bus back, dinner in the Old Quarter.', transport: 'Bus about ₹50 each way, Grab back if tired ₹350-450.', food: 'Village noodle lunch, che dessert near the market.', cost: 1100 },
      { title: 'Perfume Pagoda', morning: 'Shared tour or bus to Ben Duc, rowing boat up the Yen stream between limestone hills.', afternoon: 'Cable car or climb to Huong Tich Cave, Thien Tru Pagoda on the way, avoid peak festival weeks.', evening: 'Back in Hanoi late, simple dinner.', transport: 'Shared day tour ₹1,800-2,400 with boat and cable car, confirm inclusions.', food: 'Vegetarian lunch near Thien Tru, carry water for the climb.', cost: 2600 },
      { title: 'Long Bien Bridge and river fields', morning: 'Sunrise walk on Long Bien Bridge, trains pass close, stay on the pedestrian path.', afternoon: 'Long Bien wholesale market lanes, then down to the Red River banana fields under the bridge.', evening: 'Coffee in Phuc Tan, dinner back in the Old Quarter.', transport: 'Walking plus Grab ₹200-300.', food: 'Market breakfast, bun rieu lunch near the bridge.', cost: 900 },
      { title: 'Ba Dinh and the Citadel', morning: 'Ho Chi Minh Mausoleum early, mornings only and closed Mondays and Fridays, dress respectfully, no photos inside.', afternoon: 'One Pillar Pagoda, then the Imperial Citadel of Thang Long and its flag tower.', evening: 'Dinner near Ba Dinh, early night.', transport: 'Grab rides ₹300-400 total, walk the complex.', food: 'Com binh dan lunch near the citadel.', cost: 1200 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/H%E1%BB%93_T%C3%A2y_ho%C3%A0ng_h%C3%B4n_-_NKS.jpg/1280px-H%E1%BB%93_T%C3%A2y_ho%C3%A0ng_h%C3%B4n_-_NKS.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Tour_boats_at_Trang_An_Landscape_Complex%2C_Ninh_Binh_Province%2C_Vietnam%2C_20240202_1446_5308.jpg/1280px-Tour_boats_at_Trang_An_Landscape_Complex%2C_Ninh_Binh_Province%2C_Vietnam%2C_20240202_1446_5308.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Bat_Trang_pottery_and_ceramics_village_in_2016_27.jpg/1280px-Bat_Trang_pottery_and_ceramics_village_in_2016_27.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Thi%C3%AAn_Tr%C3%B9_Pagoda.jpg/1280px-Thi%C3%AAn_Tr%C3%B9_Pagoda.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Long_Bi%C3%AAn_Bridge_-_panoramio.jpg/1280px-Long_Bi%C3%AAn_Bridge_-_panoramio.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Hanoi%2C_Vietnam_%2812041825854%29.jpg/1280px-Hanoi%2C_Vietnam_%2812041825854%29.jpg',
    ],
  },
  bali: {
    days: [
      { title: 'Sidemen valley', morning: 'Driver to Sidemen, rice terraces and Mount Agung views from Bukit Cinta on a clear morning.', afternoon: 'Village weaving workshops and a river walk, warung lunch with the valley view.', evening: 'Back to Ubud or your base by dinner.', transport: 'Shared driver seat ₹900-1,300, about 1.5 hours from Ubud.', food: 'Warung lunch in Sidemen, coffee at a terrace cafe.', cost: 2200 },
      { title: 'Bedugul and Munduk waterfalls', morning: 'Ulun Danu Beratan Temple on the lake at Bedugul, go early for calm water.', afternoon: 'Twin lakes viewpoint, then Banyumala waterfall near Munduk, swim in the pool.', evening: 'Long drive back, dinner near your stay.', transport: 'Shared driver full day ₹1,200-1,600 a seat, entries extra.', food: 'Bedugul market strawberries, warung lunch in Munduk.', cost: 2600 },
      { title: 'Amed coast snorkelling', morning: 'Drive east to Amed, snorkel from the shore at Jemeluk bay, coral and turtles if lucky.', afternoon: 'Japanese shipwreck at Lipah beach, shallow and close to shore, gear rented on the beach.', evening: 'Sunset with Mount Agung behind the boats, seafood dinner in Amed or drive back.', transport: 'Shared driver ₹1,100-1,500 a seat, snorkel hire about 50,000 rupiah.', food: 'Beach warung grilled fish lunch.', cost: 2400 },
      { title: 'Tirta Gangga and Lempuyang', morning: 'Tirta Gangga water palace, stepping stones and koi ponds before crowds.', afternoon: 'Lempuyang Temple shuttle up the hill, sarong required, skip the gate photo queue and walk the temple instead.', evening: 'Back via Karangasem, dinner on the road.', transport: 'Shared driver ₹1,100-1,500 a seat, shuttle and entries extra.', food: 'Warung lunch near Tirta Gangga.', cost: 2500 },
      { title: 'Nusa Penida day trip', morning: 'Fast boat from Sanur to Nusa Penida, Kelingking viewpoint, the steep beach descent only if fit and dry.', afternoon: 'Broken Beach and Angel Billabong, then Crystal Bay for a swim if time allows.', evening: 'Fast boat back to Sanur before dark, dinner in Sanur.', transport: 'Boat plus island driver package ₹3,500-4,500, roads are rough, book a day ahead.', food: 'Simple warung lunch on the island, carry water.', cost: 4500 },
      { title: 'Denpasar city day', morning: 'Bajra Sandhi Monument in Renon, dioramas of Balinese history inside.', afternoon: 'Bali Museum and Puputan square, then Pasar Badung market for spices and fabrics.', evening: 'Dinner in Denpasar, babi guling or a night market stall.', transport: 'Grab rides ₹600-900 total, traffic is slow at peak.', food: 'Market snacks, Denpasar is cheaper than the beach towns.', cost: 1400 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Pemandangan_Perbukitan_Sidemen_-_Karangasem%2C_Bali.jpg/1280px-Pemandangan_Perbukitan_Sidemen_-_Karangasem%2C_Bali.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Pura_Ulun_Danu_Beratan.jpg/1280px-Pura_Ulun_Danu_Beratan.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Mount_Agung_and_Amed_Beach.jpg/1280px-Mount_Agung_and_Amed_Beach.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tirta_Gangga_water_palace%2C_Bali%2C_Indonesia.JPG/1280px-Tirta_Gangga_water_palace%2C_Bali%2C_Indonesia.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Pantai_Kelingking%2C_Nusa_Penida.jpg/1280px-Pantai_Kelingking%2C_Nusa_Penida.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/f/f8/Aerial_view_of_Bajra_Sandhi_Monument_Denpasar_Bali_Indonesia.jpg',
    ],
  },
  kathmandu: {
    days: [
      { title: 'Nagarkot sunrise and Changunarayan', morning: 'Pre-dawn taxi to Nagarkot viewpoint, Himalaya sunrise on a clear day, Langtang range in front.', afternoon: 'Breakfast in Nagarkot, walk a ridge section, Changunarayan Temple on the way back, oldest temple in the valley.', evening: 'Back in Kathmandu, early dinner and sleep.', transport: 'Taxi shared ₹1,200-1,600 a seat for the round trip, leave by 4.30 am.', food: 'Nagarkot cafe breakfast after sunrise.', cost: 1800 },
      { title: 'Kirtipur old town', morning: 'Bus to Kirtipur hill town, Bagh Bhairab Temple and the old Newari lanes.', afternoon: 'Uma Maheshwar Temple at the top, then Chobar gorge and Jal Binayak Temple below.', evening: 'Bus back, dinner in town.', transport: 'Local buses ₹80-150 total, walking in Kirtipur.', food: 'Newari khaja set lunch in Kirtipur.', cost: 900 },
      { title: 'Dakshinkali and Pharping', morning: 'Bus south to Dakshinkali Temple in its forested gorge, Tuesdays and Saturdays are sacrifice days, go only if comfortable.', afternoon: 'Pharping village, Asura Cave and Shesh Narayan Temple with its fish ponds.', evening: 'Bus back to Kathmandu before dark.', transport: 'Buses from the old bus park ₹100-200 total.', food: 'Tea stalls at Pharping, proper lunch back in town.', cost: 1000 },
      { title: 'Shivapuri forest hike', morning: 'Bus to Budhanilkantha, park permit at the Shivapuri gate, hike up through oak and rhododendron forest.', afternoon: 'Nagi Gompa nunnery or Baghdwar spring depending on legs, descend the same trail.', evening: 'Dinner in town, leeches in monsoon, carry salt and long socks then.', transport: 'Bus ₹60-100 each way, park entry permit at the gate.', food: 'Carry packed lunch and water, nothing inside the park.', cost: 1200 },
      { title: 'Khokana and Bungamati', morning: 'Bus to Khokana, Rudrayani Temple and mustard oil mills in a farming village.', afternoon: 'Walk to Bungamati, Rato Machhindranath Temple and woodcarving workshops.', evening: 'Bus back from Bungamati, dinner in Patan or Kathmandu.', transport: 'Buses ₹80-150 total, village walking between the two.', food: 'Newari snacks in Khokana, bara and choila for non-veg.', cost: 900 },
      { title: 'Chandragiri cable car', morning: 'Bus to Thankot, cable car up Chandragiri hill, Himalaya panorama on clear days.', afternoon: 'Bhaleshwar Mahadev Temple at the top, ridge walk and tea with the valley below.', evening: 'Cable car down before closing, bus back, dinner in town.', transport: 'Bus plus cable car, foreigner ticket is the main cost, check the last car down.', food: 'Food court at the top is pricey, snack light and eat in town.', cost: 2200 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Langtang_and_jugal_range_of_himalayas_seen_from_Nagarkot.jpg/1280px-Langtang_and_jugal_range_of_himalayas_seen_from_Nagarkot.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Bagh_Bhairav_Temple_Tiger_Temple_Kirtipur_Heritage_Municipility_Kathmandu_Nepal_Rajesh_Dhungana_%282%29.jpg/1280px-Bagh_Bhairav_Temple_Tiger_Temple_Kirtipur_Heritage_Municipility_Kathmandu_Nepal_Rajesh_Dhungana_%282%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Dakshin_Kali_main_Temple.JPG/1280px-Dakshin_Kali_main_Temple.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Shivapuri_national_park.jpg/1280px-Shivapuri_national_park.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Rudrayani_Temple_Khokana_Lalitpur_Nepal_Rajesh_Dhungana_%2814%29.jpg/1280px-Rudrayani_Temple_Khokana_Lalitpur_Nepal_Rajesh_Dhungana_%2814%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Himalayas_as_seen_from_Chandragiri_Hills.jpg/1280px-Himalayas_as_seen_from_Chandragiri_Hills.jpg',
    ],
  },
  dubai: {
    days: [
      { title: 'Palm Jumeirah by monorail', morning: 'Monorail from Gateway station over the Palm trunk to Atlantis, views of the fronds.', afternoon: 'Palm West Beach swim and boardwalk walk, Nakheel Mall for air conditioning.', evening: 'Monorail back, dinner in Al Barsha or the Marina back streets.', transport: 'Monorail return about 30 dirhams, metro to Gateway.', food: 'Mall food court lunch, beach cafe coffee only.', cost: 2600 },
      { title: 'Sharjah day trip', morning: 'Intercity bus to Sharjah, Museum of Islamic Civilization on the creek.', afternoon: 'Heart of Sharjah heritage lanes, then the Blue Souk for carpets and souvenirs.', evening: 'Bus back to Dubai, traffic decides the timing, dinner in Deira.', transport: 'Bus about 10-15 dirhams each way with nol card, taxis inside Sharjah.', food: 'Sharjah cafeteria lunch, cheaper than Dubai.', cost: 2000 },
      { title: 'Hatta dam and heritage village', morning: 'Early Hatta bus from Dubai, kayak on Hatta Dam between the Hajar mountains.', afternoon: 'Hatta Heritage Village stone houses and fort, Wadi Hub trails if energy left.', evening: 'Hatta bus back to Dubai by night, light dinner near your hotel.', transport: 'Hatta bus about 25 dirhams each way, kayak hire about 60 dirhams an hour.', food: 'Carry snacks, small cafes near the dam.', cost: 3200 },
      { title: 'Flamingos and Al Qudra lakes', morning: 'Ras Al Khor Wildlife Sanctuary hides, flamingos in winter, free entry, closed Fridays.', afternoon: 'Rest through the heat, then out to Al Qudra and Love Lake for the desert sunset.', evening: 'Taxi back to the city, late dinner.', transport: 'Taxi or shared car is the only practical way, ₹1,800-2,400 split.', food: 'Packed lunch, carry plenty of water for Al Qudra.', cost: 2800 },
      { title: 'Miracle Garden and Global Village', morning: 'Dubai Miracle Garden in season, roughly October to May, flower castles and the Emirates plane.', afternoon: 'Rest or mall break in the heat, both sights are evening-heavy.', evening: 'Global Village in season for food stalls and country pavilions, check dates before planning.', transport: 'Bus and metro combos ₹400-600, entry tickets are the main cost.', food: 'Eat at Global Village stalls, skip the garden cafes.', cost: 4200 },
      { title: 'Abu Dhabi day trip', morning: 'Early bus from Al Ghubaiba to Abu Dhabi, Sheikh Zayed Grand Mosque, free entry with timed booking and dress code.', afternoon: 'Corniche walk or Qasr Al Watan from outside, heritage village near the breakwater.', evening: 'Bus back to Al Ghubaiba by night, dinner in Bur Dubai.', transport: 'Bus about 25 dirhams each way, city taxis in Abu Dhabi.', food: 'Mall food court lunch near the Corniche.', cost: 3000 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Atlantis_dubai.jpg/1280px-Atlantis_dubai.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Sharjah_Museum_of_Islamic_Civilisation_north-west_facade_%2822025908913%29.jpg/1280px-Sharjah_Museum_of_Islamic_Civilisation_north-west_facade_%2822025908913%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Hatta_Dam_Kayaking.jpg/1280px-Hatta_Dam_Kayaking.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Al_Qudra_Lakes_at_Al_Marmoom_Desert_Conservation_Reserve.jpg/1280px-Al_Qudra_Lakes_at_Al_Marmoom_Desert_Conservation_Reserve.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Miracle_Garden_1.jpg/1280px-Miracle_Garden_1.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Sheikh_Zayed_Grand_Mosque_%40_Abu_Dhabi_%2815856602738%29.jpg/1280px-Sheikh_Zayed_Grand_Mosque_%40_Abu_Dhabi_%2815856602738%29.jpg',
    ],
  },
  singapore: {
    days: [
      { title: 'Pulau Ubin cycling', morning: 'Bumboat from Changi Point Ferry Terminal to Pulau Ubin, rent a bicycle at the jetty village.', afternoon: 'Chek Jawa wetlands boardwalk, best at low tide, then Ketam quarry lake viewpoint.', evening: 'Bumboat back before dark, dinner at Changi Village hawker centre.', transport: 'Bumboat about 4 Singapore dollars each way cash, bicycle hire 10-20 dollars.', food: 'Changi Village nasi lemak after the boat.', cost: 2400 },
      { title: 'Southern Ridges walk', morning: 'Mount Faber cable car station viewpoint, walk to Henderson Waves bridge.', afternoon: 'Forest Walk elevated path and Canopy Walk down to HortPark, shade most of the way.', evening: 'Bus to Alexandra Village food centre for dinner.', transport: 'MRT to HarbourFront plus walking, about 5 km of trail.', food: 'Carry water, hawker dinner at Alexandra Village.', cost: 1800 },
      { title: 'MacRitchie Treetop Walk', morning: 'MacRitchie Reservoir boardwalk to the Treetop Walk suspension bridge, closed Mondays, start by 8 am.', afternoon: 'Jelutong Tower and the reservoir loop back, monkeys on the trail, do not feed them.', evening: 'Shower, dinner near your stay, legs will feel the 10 km.', transport: 'MRT to Marymount or Caldecott plus bus, walking inside.', food: 'Packed breakfast, big hawker dinner after.', cost: 1700 },
      { title: 'Joo Chiat and Katong', morning: 'Koon Seng Road Peranakan shophouses, Joo Chiat Road heritage lanes and temples.', afternoon: 'Geylang Serai Market and food centre, Malay snacks and fabrics.', evening: 'Katong laksa dinner, walk East Coast Road shophouses after dark.', transport: 'MRT to Paya Lebar or Marine Parade plus buses ₹350-500.', food: 'Katong laksa, kueh from a Joo Chiat bakery.', cost: 2300 },
      { title: 'Sungei Buloh wetlands', morning: 'Sungei Buloh Wetland Reserve boardwalks, migratory birds September to March, monitor lizards year-round.', afternoon: 'Kranji War Memorial nearby, quiet and well kept.', evening: 'Bus and MRT back, dinner in Woodlands or town.', transport: 'MRT to Kranji plus bus 925, reserve entry is free.', food: 'Carry snacks, no food stalls inside the reserve.', cost: 1900 },
      { title: 'Haw Par Villa and Labrador', morning: 'Haw Par Villa, free entry, painted statues of Chinese folklore and the Ten Courts of Hell.', afternoon: 'Labrador Nature Reserve coastal trail and Berlayer Creek boardwalk, ships in the strait.', evening: 'Dinner at Alexandra Village or Pasir Panjang food stalls.', transport: 'MRT to Haw Par Villa and Labrador Park stations.', food: 'Food centre lunch, carry water for the coastal trail.', cost: 2000 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Village_on_Pulau_Ubin.JPG/1280px-Village_on_Pulau_Ubin.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/HendersonWaves-Singapore-externalview-20090220.jpg/1280px-HendersonWaves-Singapore-externalview-20090220.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/8/81/MacRitchie_Reservoir_Broadwalk.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Colorful_shophouses_in_Koon_Seng_Road%2C_Singapore.jpg/1280px-Colorful_shophouses_in_Koon_Seng_Road%2C_Singapore.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Sungei_Buloh_Wetland_Reserve_Banner.JPG/1280px-Sungei_Buloh_Wetland_Reserve_Banner.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/A_walk_in_Haw_Par_Villa_Singapore_%282025%29_-_img_15.jpg/1280px-A_walk_in_Haw_Par_Villa_Singapore_%282025%29_-_img_15.jpg',
    ],
  },
};

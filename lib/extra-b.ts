// Extra day plans (days 5-10) for ten cities. Places are real; costs are
// realistic planning estimates in INR for one person, excluding stay.
// Images are real Wikimedia Commons photos matching each day plan in order.
import type { DayPlan } from './itineraries';

export const extraB: Record<string, { days: DayPlan[]; images: string[] }> = {
  'kuala-lumpur': {
    days: [
      { title: 'Perdana Botanical Gardens', morning: 'Perdana Botanical Gardens early, lake, orchid and hibiscus sections before the heat.', afternoon: 'National Museum next door for Malaysian history, then rest in the shade.', evening: 'Dinner in Brickfields, banana leaf rice or mamak food.', transport: 'MRT to Muzium Negara, walk; Grab back ₹250-400.', food: 'Roti canai breakfast, banana leaf lunch.', cost: 1100 },
      { title: 'Thean Hou Temple and Brickfields', morning: 'Thean Hou Temple on Robson Heights, go early for quiet halls and city views.', afternoon: 'Brickfields Little India, temples, flower stalls and sari shops.', evening: 'Bangsar Telawi cafes or a mamak dinner near KL Sentral.', transport: 'Grab to the temple ₹300-450, LRT and walking after.', food: 'Dim sum or vegetarian banana leaf, teh tarik.', cost: 1200 },
      { title: 'FRIM forest at Kepong', morning: 'Forest Research Institute Malaysia trails in Kepong. Book the Forest Skywalk ahead if you want it.', afternoon: 'Kepong Botanical Gardens lake and shaded paths, slower pace.', evening: 'Back to the city, night market snacks near your stay.', transport: 'MRT to Kepong Baru plus Grab, about ₹600-900 return.', food: 'Pack snacks and water, kopitiam lunch in Kepong.', cost: 1600 },
      { title: 'Melaka day trip', morning: 'Bus from TBS to Melaka, about 2 hours. Dutch Square, Stadthuys and Christ Church first.', afternoon: 'A Famosa gate and St Paul Hill, then Jonker Street shops and river walk.', evening: 'Bus back to KL. Jonker night market only runs Fri to Sun.', transport: 'Return bus ₹700-1,000, walk Melaka old town.', food: 'Chicken rice balls, cendol, Nyonya lunch.', cost: 2200 },
      { title: 'Kuala Selangor fireflies', morning: 'Late start, bus or shared tour to Kuala Selangor. Bukit Melawati lighthouse and silvered leaf monkeys.', afternoon: 'Pasir Penambang fishing village, seafood lunch by the river.', evening: 'Firefly boat at Kampung Kuantan after dark. Fix return transport before you go.', transport: 'Shared tour or bus plus Grab, ₹1,500-2,500 return.', food: 'Seafood lunch, satay on the way back.', cost: 2800 },
      { title: 'Kampung Baru and Chow Kit', morning: 'Chow Kit market early, then Kampung Baru wooden houses under the towers.', afternoon: 'Titiwangsa Lake Park for shade and skyline views, or the National Art Gallery.', evening: 'Kampung Baru food stalls, nasi lemak and grilled fish.', transport: 'LRT and MRT hops ₹200-350, mostly walking.', food: 'Nasi lemak breakfast, market snacks, stall dinner.', cost: 1100 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Lake_Gardens%2C_Kuala_Lumpur_03.jpg/1280px-Lake_Gardens%2C_Kuala_Lumpur_03.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Thean_Hou_Temple%2C_Kuala_Lumpur-1.jpg/1280px-Thean_Hou_Temple%2C_Kuala_Lumpur-1.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/7/72/FRIM_Canopy_Walk.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Melaka_Malaysia_A-Famosa-01.jpg/1280px-Melaka_Malaysia_A-Famosa-01.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Lighthouse_of_Bukit_Melawati.jpg/1280px-Lighthouse_of_Bukit_Melawati.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Kampong_Bharu_gate_%28220813%29.jpg/1280px-Kampong_Bharu_gate_%28220813%29.jpg',
    ],
  },
  colombo: {
    days: [
      { title: 'Negombo lagoon and churches', morning: 'Train or bus to Negombo, about 1 hour. Fish market early if you can reach by 7 am.', afternoon: 'St Mary Church, Dutch canal and fort remains, lagoon boat only at an agreed price.', evening: 'Beach sunset and seafood dinner, bus or train back.', transport: 'Train or bus ₹100-200 return, PickMe in town.', food: 'Lagoon crab or prawn curry, bakery short eats.', cost: 1600 },
      { title: 'Kandy by train', morning: 'Early train to Kandy, about 3 hours. Temple of the Tooth and the lake walk.', afternoon: 'Peradeniya Royal Botanical Gardens if time allows, huge and shaded.', evening: 'Evening train back to Colombo, light dinner near the station.', transport: 'Return train ₹300-600, tuk tuks in Kandy ₹400-700.', food: 'Rice and curry lunch, kottu on return.', cost: 2400 },
      { title: 'Kelaniya and Viharamahadevi Park', morning: 'Kelaniya Raja Maha Vihara, paintings and the bodhi tree, dress modestly.', afternoon: 'Viharamahadevi Park, Town Hall and the public library area in Cinnamon Gardens.', evening: 'Kollupitiya food stalls or a rice and curry dinner.', transport: 'PickMe rides ₹500-800 total.', food: 'Short eats lunch, string hoppers dinner.', cost: 1100 },
      { title: 'Dehiwala Zoo and Attidiya', morning: 'National Zoological Gardens at Dehiwala early, before school groups.', afternoon: 'Bellanwila Rajamaha Vihara, then the Attidiya canal edge for birds.', evening: 'Wellawatta market walk and dinner near the coast.', transport: 'Coastal train or PickMe, ₹400-700 total.', food: 'Bakery lunch, isso wade and kottu dinner.', cost: 1300 },
      { title: 'Kalutara coast day', morning: 'Coastal train to Kalutara, about 1 hour. Kalutara Bodhiya by the bridge.', afternoon: 'Richmond Castle mansion, then the Kalu Ganga river bank and beach.', evening: 'Train back to Colombo at sunset, dinner near home.', transport: 'Return train ₹150-300, tuk tuk to the castle ₹300-500.', food: 'Rice and curry lunch, king coconut stops.', cost: 1200 },
      { title: 'Diyatha Uyana and wetlands', morning: 'Beddagana Wetland Park in Battaramulla for early birding on boardwalks.', afternoon: 'Diyatha Uyana lake, food stalls and the Parliament lake view.', evening: 'Slow dinner in Battaramulla, PickMe back.', transport: 'PickMe return ₹600-1,000.', food: 'Lake-side stalls, hoppers and curry.', cost: 1200 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Negombo%2C_St._Mary%27s_Church%2C_2025-07_CN-02.jpg/1280px-Negombo%2C_St._Mary%27s_Church%2C_2025-07_CN-02.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Sri_Lanka%2C_Kandy_lake.jpg/1280px-Sri_Lanka%2C_Kandy_lake.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/2/2c/Kelaniya_AS1.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Dehiwala_Zoo_Museum.jpg/1280px-Dehiwala_Zoo_Museum.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Richmond_Castle_Kalutara.jpg/1280px-Richmond_Castle_Kalutara.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Fountain_at_Diyatha_Uyana.JPG/1280px-Fountain_at_Diyatha_Uyana.JPG',
    ],
  },
  bundi: {
    days: [
      { title: '84-pillar cenotaph and pottery', morning: 'Chaurasi Khambon ki Chhatri, the 84-pillar cenotaph, in soft morning light.', afternoon: 'Thikarda pottery village, about 15 km out, watch potters at the wheel.', evening: 'Old town chai and sweets near Sadar Bazaar.', transport: 'Auto circuit agreed first ₹400-600.', food: 'Kachori breakfast, thali lunch.', cost: 800 },
      { title: 'Kota palaces and lake', morning: 'Bus to Kota, about 1 hour. Kishore Sagar lake and Jagmandir palace in the water.', afternoon: 'Rao Madho Singh Museum and the old city palace area if open.', evening: 'Seven Wonders Park by the lake, bus back to Bundi.', transport: 'Bus return ₹150-250, autos in Kota ₹300-500.', food: 'Kota kachori, dal baati lunch.', cost: 1000 },
      { title: 'Menal gorge temples', morning: 'Shared cab to Menal, about 90 km. Old temples above the gorge, waterfall in season.', afternoon: 'Slow walk on the gorge rim, carry water, few shops here.', evening: 'Drive back to Bundi, simple thali dinner.', transport: 'Shared cab via guesthouse ₹1,200-1,800 a seat share.', food: 'Packed snacks, dhaba lunch on the road.', cost: 1700 },
      { title: 'Keshoraipatan on the Chambal', morning: 'Bus or shared cab to Keshoraipatan, about 45 km. Keshav Rai temple and Chambal ghats.', afternoon: 'River bank walk and old town lanes, watch boats and birds.', evening: 'Back to Bundi, market walk and dinner.', transport: 'Bus or shared cab ₹300-600 return.', food: 'Thali lunch near the temple, chai stops.', cost: 800 },
      { title: 'Bhimlat waterfall', morning: 'Cab to Bhimlat Mahadev temple and waterfall, about 35 km. Best in and after the rains.', afternoon: 'Gorge viewpoint and a slow drive back, stop for chai in a village.', evening: 'Rooftop dinner in the old town.', transport: 'Shared cab ₹800-1,200, no regular bus.', food: 'Packed breakfast, dhaba lunch.', cost: 1300 },
      { title: 'Garadia Mahadev gorge', morning: 'Cab toward Kota for Garadia Mahadev, the Chambal gorge viewpoint. Go early, no shade.', afternoon: 'Kota Chambal riverfront and barrage side, late lunch in Kota.', evening: 'Bus back to Bundi before dark.', transport: 'Shared cab to the gorge plus bus back ₹900-1,400.', food: 'Kota kachori and lassi, thali lunch.', cost: 1500 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Chaurasi_Khambon_ki_Chhatri.jpg/1280px-Chaurasi_Khambon_ki_Chhatri.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Jag_Mandir_Kota.jpg/1280px-Jag_Mandir_Kota.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Menal_2.jpg/1280px-Menal_2.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Ground_view_%2C_kaishawray_patan.jpg/1280px-Ground_view_%2C_kaishawray_patan.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Bhimlat_Water_Fall.jpg/1280px-Bhimlat_Water_Fall.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Chambal_river_front_view.jpg/1280px-Chambal_river_front_view.jpg',
    ],
  },
  orchha: {
    days: [
      { title: 'Jhansi Fort day', morning: 'Auto or bus to Jhansi, about 30 minutes. Jhansi Fort and the Rani Lakshmibai story.', afternoon: 'Rani Mahal museum and the government museum if open.', evening: 'Back to Orchha, dinner on the main road.', transport: 'Auto return agreed first ₹500-700, bus is cheaper.', food: 'Poha breakfast, thali lunch in Jhansi.', cost: 800 },
      { title: 'Datia Palace', morning: 'Train or bus to Datia, about 30 km. Bir Singh Deo Palace, seven storeys of Bundela work.', afternoon: 'Peetambra Peeth temple and the Datia market lanes.', evening: 'Train or bus back to Orchha.', transport: 'Train or bus ₹100-250 return, autos in Datia ₹200-300.', food: 'Samosa and chai, simple thali lunch.', cost: 750 },
      { title: 'Orchha Nature Reserve', morning: 'Orchha Wildlife Sanctuary island forest with a local guide, vultures nest on the cliffs.', afternoon: 'Betwa rafting only if operators are running it that season, else a river bank walk.', evening: 'Sunder Mahal side lanes and a quiet dinner.', transport: 'Walking and cycle, guide fee extra.', food: 'Paratha breakfast, packed lunch, dhaba dinner.', cost: 1100 },
      { title: 'Barua Sagar fort and lake', morning: 'Cab or bus via Jhansi to Barua Sagar, about 35 km. Fort above the lake.', afternoon: 'Jarai-ka-Math temple nearby, then the lake shore.', evening: 'Back through Jhansi, market snacks, return to Orchha.', transport: 'Shared cab or bus plus auto ₹600-1,000.', food: 'Thali lunch in Barua Sagar town.', cost: 1000 },
      { title: 'Sonagiri Jain temples', morning: 'Early train via Datia to Sonagiri, Jain temples spread over the hill.', afternoon: 'Climb between the white temples, vegetarian food only in town.', evening: 'Train back, reach Orchha by night. Check return trains first.', transport: 'Trains and autos ₹300-600 total.', food: 'Packed snacks, Jain thali lunch.', cost: 900 },
      { title: 'Hardaul palace lanes', morning: 'Dinman Hardaul palace and temple, a quieter corner of old Orchha.', afternoon: 'Sheesh Mahal courtyard only if staff allow, then Kanchana Ghat on the Betwa.', evening: 'Main road bazaar, chai and a slow dinner.', transport: 'Walk Hardaul lanes to Kanchana Ghat, auto back ₹50-100 if tired.', food: 'Kachori breakfast, thali lunch, lassi.', cost: 600 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Jhansi_Fort.jpg/1280px-Jhansi_Fort.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Palace_in_Datia%2C_Madhya_Pradesh.jpg/1280px-Palace_in_Datia%2C_Madhya_Pradesh.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Vultures_in_the_nest%2C_Orchha%2C_MP%2C_India_edit.jpg/1280px-Vultures_in_the_nest%2C_Orchha%2C_MP%2C_India_edit.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/2/2c/Barua_Sagar_viewed_from_the_fort.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Sonagiri_%285%29.jpg/1280px-Sonagiri_%285%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/The_Hardaul_Temple_in_Orchha.jpg/1280px-The_Hardaul_Temple_in_Orchha.jpg',
    ],
  },
  majuli: {
    days: [
      { title: 'Kamalabari satras', morning: 'Uttar Kamalabari Satra, ask about prayer and performance timings.', afternoon: 'Natun Kamalabari side and Kamalabari town market, cycle the lanes.', evening: 'Homestay dinner, early night.', transport: 'Cycle hire ₹150-250, shared auto if tired.', food: 'Assamese thali, pitha snacks with tea.', cost: 700 },
      { title: 'Dakhinpat Satra', morning: 'Ride south-east to Dakhinpat Satra, one of the royal satras, known for Raas.', afternoon: 'Ask before seeing manuscripts or treasures, village lanes around it.', evening: 'Ride back before dark, roads are unlit.', transport: 'Scooter or shared auto ₹500-900 return.', food: 'Packed lunch or village eatery thali.', cost: 1000 },
      { title: 'Bengenaati Satra museum', morning: 'Bengenaati Satra, its museum holds gold Krishna and Buddha images. Ask permission first.', afternoon: 'Weaving households nearby, see mekhela chador on the loom.', evening: 'Cycle back through paddy lanes at dusk.', transport: 'Cycle or shared auto ₹200-400.', food: 'Homestay breakfast, rice and dal lunch.', cost: 700 },
      { title: 'Weaving and wetland birds', morning: 'Dawn birding on village wetlands with your host, egrets, kingfishers, openbills in season.', afternoon: 'Handloom visit in a Mishing village, buy direct from the weaver if you like a piece.', evening: 'Cooking with the homestay family if they offer.', transport: 'Cycle all day ₹150-250.', food: 'Fish curry or veg thali at the homestay.', cost: 800 },
      { title: 'Jorhat tea town', morning: 'Early ferry to Nimati Ghat, auto to Jorhat. Tea garden lanes near Cinnamara and the Tocklai gate.', afternoon: 'Rajmaidan, Gymkhana Club from outside, Jorhat market for Assam tea.', evening: 'Ferry back to Majuli. Do not miss the last boat, confirm its time in the morning.', transport: 'Ferry plus autos ₹400-700 total.', food: 'Tea and snacks in Jorhat, thali lunch.', cost: 1000 },
      { title: 'Sivasagar exit day', morning: 'Ferry to Nimati, bus via Jorhat to Sivasagar. Rang Ghar pavilion first.', afternoon: 'Talatal Ghar palace ruins, Sivadol temple and Joysagar tank.', evening: 'Stay in Sivasagar or Jorhat that night. Same-day return ferry does not work.', transport: 'Ferry, bus and autos ₹600-1,000.', food: 'Assamese thali lunch, tea stops.', cost: 1300 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Sri_Sri_Uttar_Kamalabari_Satraa_Main_Gate%2C_Majuli%2C_Assam.jpg/1280px-Sri_Sri_Uttar_Kamalabari_Satraa_Main_Gate%2C_Majuli%2C_Assam.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Dakhinpat_Satra.jpg/1280px-Dakhinpat_Satra.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/b/b9/HunorKrishno.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Missing_tribal_woman_weaving_Mekhela_sador_at_Majuli.jpg/1280px-Missing_tribal_woman_weaving_Mekhela_sador_at_Majuli.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Tocklai_gate_jorhat.jpg/1280px-Tocklai_gate_jorhat.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Sivasagar_Sivadol_%28Shiva_Doul%29%2C_located_in_the_heart_of_Sivasagar%2C_Assam.jpg/1280px-Sivasagar_Sivadol_%28Shiva_Doul%29%2C_located_in_the_heart_of_Sivasagar%2C_Assam.jpg',
    ],
  },
  ziro: {
    days: [
      { title: 'Hija and Mudang Tage villages', morning: 'Walk Hija village lanes with a local guide, granaries and lapang platforms.', afternoon: 'Mudang Tage village and bamboo groves, tea with a family if invited.', evening: 'Homestay dinner, cold valley night.', transport: 'Walking, taxi back ₹200-300 if needed.', food: 'Rice, greens and smoked pork or veg thali.', cost: 900 },
      { title: 'Dutta and Bulla villages', morning: 'Village-to-village walk through Dutta, old houses and field bunds.', afternoon: 'Bulla village lanes and pine edges, ask before photos of elders.', evening: 'Cafe stop in Hapoli, sunset over the fields.', transport: 'Walking plus shared taxi ₹200-400.', food: 'Momos lunch, homestay dinner.', cost: 850 },
      { title: 'Siikhe Lake and Meghna Cave', morning: 'Siikhe Lake early, calm water and pine reflections, walk the shore.', afternoon: 'Meghna Cave Temple near Hapoli, carry a torch for the cave shrine.', evening: 'Hapoli market chai, homestay dinner and early rest.', transport: 'Taxi circuit ₹600-1,000 agreed first.', food: 'Homestay breakfast, Hapoli eatery lunch.', cost: 1100 },
      { title: 'Hapoli craft and kiwi season', morning: 'Craft centre and market lanes in Hapoli, cane work and woven shawls.', afternoon: 'Kiwi orchards around the valley in season, roughly Aug to Oct, buy from growers.', evening: 'Tea and snacks in town, early dinner.', transport: 'Shared taxis in town ₹200-400.', food: 'Local rice dishes, kiwi juice in season.', cost: 900 },
      { title: 'Siiro village slow day', morning: 'Walk Siiro village and its field bunds, one of the quieter Apatani villages.', afternoon: 'Homestay tea, bamboo groves and a slow paddy-edge walk.', evening: 'Sunset over the valley floor, dinner at the stay.', transport: 'Walking, taxi back ₹200-300.', food: 'Homestay meals, rice beer only if offered.', cost: 800 },
      { title: 'Ziro Putu viewpoint', morning: 'Climb to Ziro Putu viewpoint above Hapoli for the whole valley in one frame.', afternoon: 'Pine ridge walk and valley viewpoints on the way down.', evening: 'Last homestay dinner, confirm shared sumo timing for departure.', transport: 'Taxi to Hapoli ₹200-400, walking after.', food: 'Momos and tea in Hapoli, thali dinner.', cost: 850 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Apatani_culture.jpg/1280px-Apatani_culture.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Apatani.jpg/1280px-Apatani.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Siikhe_Lake_Ziro.jpg/1280px-Siikhe_Lake_Ziro.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Apatani_tribal_women.jpg/1280px-Apatani_tribal_women.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Clean_ziro_green_ziro.jpeg/1280px-Clean_ziro_green_ziro.jpeg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/A_cross_section_of_luch_green_valley_of_Ziro.jpg/1280px-A_cross_section_of_luch_green_valley_of_Ziro.jpg',
    ],
  },
  pai: {
    days: [
      { title: 'Santichon and Yun Lai viewpoint', morning: 'Yun Lai viewpoint for sunrise over Pai, then Santichon Chinese village tea shops.', afternoon: 'Village lanes, clay houses and a slow cafe hour back in town.', evening: 'Riverside dinner, early night.', transport: 'Scooter or shared songthaew ₹400-700.', food: 'Yunnan noodles, tea tasting, Thai dinner.', cost: 1200 },
      { title: 'Tham Lot cave', morning: 'Shared tour or minivan toward Pang Mapha for Tham Lot cave, about 50 km.', afternoon: 'Bamboo raft through the cave with a local guide, coffin cave chamber above.', evening: 'Back to Pai by evening, night market snacks.', transport: 'Shared tour ₹1,200-1,800 with guide and raft.', food: 'Noodle lunch in Ban Tham Lot village.', cost: 1900 },
      { title: 'Sai Ngam spring and Pam Bok', morning: 'Sai Ngam natural hot spring early, shaded pools, carry swimwear.', afternoon: 'Pam Bok waterfall if water is flowing. Do not climb wet rocks.', evening: 'Walking Street snacks in Pai, quiet bar only if energy is left.', transport: 'Scooter day ₹400-600 plus fuel, or songthaew.', food: 'Khao soi lunch, grilled corn snacks.', cost: 1200 },
      { title: 'Huai Nam Dang viewpoint', morning: 'Very early shared tour to Huai Nam Dang National Park, Doi Kiew Lom viewpoint.', afternoon: 'Sea of mist in the cool season, forest trails, drive back to Pai.', evening: 'Massage or pool hour, dinner in town.', transport: 'Shared tour ₹1,000-1,600, park entry extra.', food: 'Packed breakfast, noodle lunch on the road.', cost: 2000 },
      { title: 'Mae Hong Son town', morning: 'Minivan to Mae Hong Son, about 3 hours of curves. Wat Phra That Doi Kong Mu above town.', afternoon: 'Chong Kham lake temples and the morning market lanes if time allows.', evening: 'Minivan back to Pai. Long day, book both legs first.', transport: 'Return minivan ₹900-1,300, songthaew in town.', food: 'Shan noodles lunch, snacks for the road.', cost: 1900 },
      { title: 'Mae Yen waterfall hike', morning: 'Jungle trail from town toward Mae Yen waterfall, about 2 to 3 hours each way. Guide in wet season.', afternoon: 'Waterfall pool rest, walk back before dark, carry water and leech socks in rains.', evening: 'Big dinner in town, you earned it.', transport: 'Walking, songthaew to trailhead ₹200-400.', food: 'Packed lunch, pad thai dinner.', cost: 1100 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/View_from_Santichon_Village.jpg/1280px-View_from_Santichon_Village.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Tham_Lot_%28cave%29%2C_Nam_Lod%2C_Thailand.jpg/1280px-Tham_Lot_%28cave%29%2C_Nam_Lod%2C_Thailand.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Sai_ngam_hot_spring_pai.jpg/1280px-Sai_ngam_hot_spring_pai.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/HuayNamDang02.jpg/1280px-HuayNamDang02.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Mae_Hong_Son_Mountain_View.jpg/1280px-Mae_Hong_Son_Mountain_View.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/View_of_Pai_3.jpg/1280px-View_of_Pai_3.jpg',
    ],
  },
  kampot: {
    days: [
      { title: 'Green Cathedral kayak', morning: 'Kayak the Green Cathedral mangrove loop on the Kampot river, go early for calm water.', afternoon: 'Riverside hammock cafe, then the old market for fruit and snacks.', evening: 'Riverfront dinner, fishing boats coming in.', transport: 'Kayak rental ₹600-1,000, walk or cycle to the pier.', food: 'Noodle soup breakfast, amok dinner.', cost: 1500 },
      { title: 'Phnom Sorsia and Secret Lake', morning: 'Tuk tuk to Phnom Sorsia cave shrine in the limestone hill.', afternoon: 'Secret Lake for a swim only where locals swim, Phnom Chhngok cave temple if time allows.', evening: 'Riverfront dinner in Kampot after the lake swim.', transport: 'Tuk tuk circuit agreed first ₹1,200-1,800.', food: 'Rice shop lunch, grilled corn snacks.', cost: 1700 },
      { title: 'Kampong Trach caves', morning: 'Bus or tuk tuk to Kampong Trach, about 35 km. Limestone caves and pagoda.', afternoon: 'Swimming cave in season, village lanes and sugar palm juice.', evening: 'Back to Kampot, riverfront dinner.', transport: 'Bus or shared tuk tuk ₹800-1,400 return.', food: 'Local rice lunch in Kampong Trach.', cost: 1600 },
      { title: 'Teuk Chhou rapids', morning: 'Cycle or tuk tuk to Teuk Chhou rapids, about 8 km upriver. Picnic by the rocks.', afternoon: 'Tada waterfall further out if water is flowing, else a riverside cafe.', evening: 'Sunset ride back into town.', transport: 'Bicycle ₹250-400 or tuk tuk ₹600-900.', food: 'Packed snacks, grilled chicken lunch stalls.', cost: 1200 },
      { title: 'Koh Tonsay Rabbit Island', morning: 'Tuk tuk to Kep pier, shared boat to Koh Tonsay, about 30 minutes.', afternoon: 'Beach swim and seafood shacks on the island, shade under palms.', evening: 'Boat back before late afternoon, tuk tuk to Kampot.', transport: 'Tuk tuk plus shared boat ₹1,200-1,800 return.', food: 'Grilled seafood lunch on the island.', cost: 2200 },
      { title: 'Kep National Park trail', morning: 'Tuk tuk to Kep, walk the national park loop trail and viewpoint.', afternoon: 'Kep butterfly farm or a slow cafe, then back to Kampot.', evening: 'Last riverfront dinner, pack.', transport: 'Tuk tuk return agreed first ₹1,000-1,500.', food: 'Crab or pepper squid lunch in Kep.', cost: 1800 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Passing_Under_the_Bridge_-_Kampot_River_-_Kampot_-_Cambodia_%2848529032082%29.jpg/1280px-Passing_Under_the_Bridge_-_Kampot_River_-_Kampot_-_Cambodia_%2848529032082%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/04-Phnom_Sorsia%2C_Kampot-nX-11.jpg/1280px-04-Phnom_Sorsia%2C_Kampot-nX-11.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Kampong_Trach_Cave.JPG/1280px-Kampong_Trach_Cave.JPG',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Looking_upstream_in_Kampot.jpg/1280px-Looking_upstream_in_Kampot.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Boats_at_the_sandy_beach_of_the_Rabbit_Island_Koh_Tonsay_Cambodia.jpg/1280px-Boats_at_the_sandy_beach_of_the_Rabbit_Island_Koh_Tonsay_Cambodia.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Kep_National_Park_6.jpg/1280px-Kep_National_Park_6.jpg',
    ],
  },
  'ninh-binh': {
    days: [
      { title: 'Cuc Phuong National Park', morning: 'Bus or taxi to Cuc Phuong, about 45 km. Endangered primate rescue centre first.', afternoon: 'Ancient tree trail and the prehistoric cave, guide helps spot wildlife.', evening: 'Back to Tam Coc, dinner on the main street.', transport: 'Shared tour or taxi ₹1,200-2,000 return.', food: 'Pho breakfast, park restaurant lunch.', cost: 2000 },
      { title: 'Phat Diem stone cathedral', morning: 'Bus or taxi to Phat Diem, about 30 km. Stone cathedral mixing Vietnamese and Gothic styles.', afternoon: 'Kim Son town lanes and canals, coffee with locals.', evening: 'Back to Tam Coc, goat meat dinner if you eat it.', transport: 'Bus or Grab return ₹700-1,200.', food: 'Rice lunch in Kim Son, crispy rice dinner.', cost: 1400 },
      { title: 'Van Long wetland boat', morning: 'Van Long Nature Reserve boat early or late for Delacour langurs on the cliffs.', afternoon: 'Gia Vien village lanes and a slow cycle back.', evening: 'Tam Coc night market snacks.', transport: 'Taxi or Grab return ₹800-1,300, boat ticket at pier.', food: 'Pho breakfast, local rice lunch.', cost: 1700 },
      { title: 'Thung Nham bird garden', morning: 'Slow morning, cycle to Thung Nham, caves and garden paths.', afternoon: 'Bird valley boat late afternoon when birds return to roost.', evening: 'Dinner in Tam Coc, early night.', transport: 'Cycle or Grab ₹300-600 return.', food: 'Banh cuon breakfast, rice lunch.', cost: 1300 },
      { title: 'Am Tien lake and cave', morning: 'Cycle to Am Tien, the Tuyet Tinh Coc lake inside karst walls, pagoda above.', afternoon: 'Shaded lake walk and coffee, slow ride back through villages.', evening: 'Sunset from a Tam Coc bridge, dinner after.', transport: 'Homestay cycle free, Grab if tired ₹300-500.', food: 'Pho ga breakfast, village homestay dinner with spring rolls.', cost: 1100 },
      { title: 'Kenh Ga and Van Trinh cave', morning: 'Taxi to Kenh Ga pier in Gia Vien, boat through the river village.', afternoon: 'Van Trinh cave by boat, floating houses and karst channels.', evening: 'Back to Tam Coc or train from Ninh Binh city.', transport: 'Taxi plus boat ₹1,200-1,800 total.', food: 'Local lunch near the pier, snacks for the road.', cost: 1900 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Parque_Nacional_de_Cuc_Phuong_%285182009321%29.jpg/1280px-Parque_Nacional_de_Cuc_Phuong_%285182009321%29.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/d/d5/Phat_Diem_Stone_Cathedral.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Delacour%27s_langur_%28Trachypithecus_delacouri%29_Van_Long_3.jpg/1280px-Delacour%27s_langur_%28Trachypithecus_delacouri%29_Van_Long_3.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Thung_Nham_3.jpg/1280px-Thung_Nham_3.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Am_Tien_Valley_%2838129062024%29.jpg/1280px-Am_Tien_Valley_%2838129062024%29.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Giavien3.JPG/1280px-Giavien3.JPG',
    ],
  },
  ella: {
    days: [
      { title: 'Diyaluma upper pools', morning: 'Bus or tuk tuk toward Koslanda for Diyaluma Falls, hike to the upper pools with a local guide.', afternoon: 'Swim only in calm pools, never near the edge. View the main fall from below.', evening: 'Back to Ella, big rice and curry dinner.', transport: 'Bus plus tuk tuk ₹800-1,400 return, guide extra.', food: 'Packed snacks, roadside lunch.', cost: 2000 },
      { title: 'Haputale and Lipton Seat', morning: 'Train to Haputale, tuk tuk up to Lipton Seat for tea estate views. Go early, mist comes fast.', afternoon: 'Dambatenne tea factory tour, Adisham Bungalow only if open that day.', evening: 'Train back to Ella.', transport: 'Train return ₹200-400, tuk tuk circuit ₹1,200-1,800.', food: 'Tea and short eats, rice lunch in Haputale.', cost: 2100 },
      { title: 'Bogoda bridge and Dhowa temple', morning: 'Bus to Bandarawela, Dhowa Rock Temple with its unfinished Buddha.', afternoon: 'Bogoda wooden bridge, one of the oldest in Sri Lanka, then Bandarawela market.', evening: 'Bus or train back to Ella.', transport: 'Bus and tuk tuks ₹700-1,200 total.', food: 'Bakery lunch, king coconut stops.', cost: 1400 },
      { title: 'Ravana Cave and Ella Wala', morning: 'Climb the steps to Ravana Cave with a torch, guide helps on the steep path.', afternoon: 'Ella Wala waterfall, swim only if water is calm and locals are in.', evening: 'Main street dinner, early night.', transport: 'Walking plus tuk tuk ₹400-700.', food: 'String hoppers breakfast, kottu roti dinner after the waterfall.', cost: 1200 },
      { title: 'Badulla and Dunhinda Falls', morning: 'Train or bus to Badulla, Muthiyangana temple in town.', afternoon: 'Trail to Dunhinda Falls, about 1 km walk, spray at the base.', evening: 'Badulla market snacks, train or bus back to Ella.', transport: 'Train or bus plus tuk tuk ₹600-1,000.', food: 'Short eats lunch, tea stops.', cost: 1300 },
      { title: 'Horton Plains long day', morning: 'Very early train to Ohiya or Patipola, jeep to Horton Plains. Start the loop before mist.', afternoon: 'World End cliff and Baker Falls on the 9 km loop. Only go on a clear forecast.', evening: 'Train back to Ella, exhausted dinner.', transport: 'Train plus jeep share ₹1,500-2,500, park entry is the big cost.', food: 'Packed breakfast and lunch, water essential.', cost: 3800 },
    ],
    images: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Diyaluma_Falls_1.jpg/1280px-Diyaluma_Falls_1.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Haputale%2C_Sri_Lanka%2C_Tea_plantations_in_fog_3.jpg/1280px-Haputale%2C_Sri_Lanka%2C_Tea_plantations_in_fog_3.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Bogoda_Wooden_Bridge_Badulla.jpg/1280px-Bogoda_Wooden_Bridge_Badulla.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Ellawala_Falls.jpg/1280px-Ellawala_Falls.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Dunhinda_Falls.jpg/1280px-Dunhinda_Falls.jpg',
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/SL_Horton_Plains_NP_asv2020-01_img11.jpg/1280px-SL_Horton_Plains_NP_asv2020-01_img11.jpg',
    ],
  },
};

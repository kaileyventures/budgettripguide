// Optional add-on places + per-day preview images.
// All Unsplash URLs below were curl-verified (200, image/jpeg) on 2026-12-20.
// Hidden-gem cities use real Wikimedia Commons photos, curl-verified
// (200, image/jpeg) on 2026-12-20, hero image first in dayImages.
// Costs are rough per-person entry estimates in INR, labelled as estimates in the UI.
// Free places have cost 0. Foreigner / Indian entry prices differ in some places.
export type OptionalPlace = { name: string; cost: number; time: string; free: boolean; note: string };
export type CityPlaces = { dayImages: string[]; places: OptionalPlace[] };
const u = (id: string) => `https://images.unsplash.com/${id}?w=800&q=80&auto=format&fit=crop`;
const f = (name: string, time: string, note: string): OptionalPlace => ({ name, cost: 0, time, free: true, note });
const paid = (name: string, cost: number, time: string, note: string): OptionalPlace => ({ name, cost, time, free: false, note });

export const places: Record<string, CityPlaces> = {
  jaipur: {
    dayImages: [u('photo-1477587458883-47145ed94245'), u('photo-1599661046289-e31897846e41'), u('photo-1603262110263-fb0112e7cc33'), u('photo-1592639296346-560c37a0f711')],
    places: [
      paid('Amber Fort entry', 100, '2-3 hrs', 'Indian entry estimate, foreigner ticket is higher. Go at opening.'),
      f('Patrika Gate', '30-45 mins', 'Painted gate at Jawahar Circle, best early morning light.'),
      f('Hawa Mahal from the street', '30 mins', 'The famous facade is free from the cafes opposite.'),
      paid('Jantar Mantar', 50, '1 hr', 'Stone astronomy instruments next to City Palace.'),
      f('Jal Mahal lakeside', '30 mins', 'Palace in the lake, viewed free from the promenade.'),
      paid('Nahargarh Fort sunset', 50, '1-2 hrs', 'Cheap sunset over the whole pink city.'),
    ],
  },
  goa: {
    dayImages: [u('photo-1512343879784-a960bf40e7f2'), u('photo-1561361513-2d000a50f0dc'), u('photo-1587922546307-776227941871'), u('photo-1507525428034-b723cf961d3e')],
    places: [
      f('Chapora Fort sunset', '1 hr', 'Free fort walls above Vagator, carry water.'),
      paid('Dudhsagar jeep safari', 800, 'Half day', 'Shared jeep estimate in season, entry and life jacket extra sometimes.'),
      f('Fontainhas Latin quarter', '1-2 hrs', 'Colourful lanes and bakeries in Panjim, just walk.'),
      f('Basilica of Bom Jesus', '45 mins', 'Old Goa church, free entry, dress respectfully.'),
      paid('Spice farm tour with lunch', 500, '2-3 hrs', 'Near Ponda, lunch usually included.'),
      f('Palolem beach', 'Half day', 'Calm bay in South Goa, shacks only if you order.'),
    ],
  },
  manali: {
    dayImages: [u('photo-1626621341517-bbf3d9990a23'), u('photo-1605640840605-14ac1855827b'), u('photo-1581793745862-99fde7fa73d2'), u('photo-1506905925346-21bda4d32df4')],
    places: [
      f('Hidimba Temple forest', '1 hr', 'Cedar forest temple, free to enter.'),
      paid('Solang ropeway', 700, '1-2 hrs', 'Estimate, weather decides if it runs.'),
      f('Jogini Falls walk', '2 hrs', 'Village walk from Vashisht, free waterfall.'),
      f('Old Manali lanes and Manu Temple', '2 hrs', 'Cafes and lanes, spend only on coffee.'),
      paid('Paragliding in Solang', 2500, '1 hr', 'Only with a licensed operator and clear weather.'),
      f('Mall Road evening walk', '1 hr', 'Free people-watching, momos optional.'),
    ],
  },
  agra: {
    dayImages: [u('photo-1548013146-72479768bada'), u('photo-1524492412937-b28074a5d7da'), u('photo-1564507592333-c60657eea523'), u('photo-1587135941948-670b381f08ce')],
    places: [
      paid('Taj Mahal entry', 250, '2-3 hrs', 'Indian entry estimate, closed Fridays, go at sunrise.'),
      f('Sadar Bazaar chaat walk', '1-2 hrs', 'Free to walk, pay only for what you eat.'),
      paid('Agra Fort', 50, '2 hrs', 'Best Taj view after the Taj itself, from Musamman Burj.'),
      f('Jama Masjid and Kinari Bazaar', '1-2 hrs', 'Old city lanes, free and far from the tour buses.'),
      paid('Mehtab Bagh', 30, '1 hr', 'Sunset Taj view across the Yamuna for almost nothing.'),
      paid('Itimad-ud-Daulah (Baby Taj)', 30, '45 mins', 'Quiet marble tomb, rarely crowded.'),
    ],
  },
  bangkok: {
    dayImages: [u('photo-1508009603885-50cf7c579365'), u('photo-1563492065599-3520f775eeed'), u('photo-1528181304800-259b08848526'), u('photo-1552465011-b4e21bf6e79a')],
    places: [
      f('Lumphini Park', '1-2 hrs', 'Free shade, lake and monitor lizards in the centre.'),
      paid('Wat Pho (Reclining Buddha)', 750, '1-2 hrs', 'About 300 baht estimate, dress code applies.'),
      f('Yaowarat Chinatown food crawl', '2 hrs', 'Free to walk, dinner is the only cost.'),
      paid('Grand Palace and Wat Phra Kaew', 1250, '2-3 hrs', 'About 500 baht estimate, shoulders and knees covered.'),
      f('Chatuchak Weekend Market', '2-3 hrs', 'Free entry, huge, go early before the heat.'),
      paid('Jim Thompson House', 500, '1 hr', 'About 200 baht estimate with guided tour.'),
    ],
  },
  hanoi: {
    dayImages: [u('photo-1509030450996-dd1a26dda07a'), u('photo-1528127269322-539801943592'), u('photo-1559592413-7cec4d0cae2b'), u('photo-1476514525535-07fb3b4ae5f1')],
    places: [
      f('Hoan Kiem Lake loop', '1 hr', 'Free lake walk in the middle of the Old Quarter.'),
      paid('Temple of Literature', 230, '1 hr', 'About 70,000 dong estimate, calm courtyards.'),
      f('Old Quarter trade lanes', '2 hrs', 'Each lane sells one thing, free to browse.'),
      paid('Hoa Lo Prison Museum', 165, '1 hr', 'About 50,000 dong estimate, sobering and central.'),
      f('Train Street cafes', '1 hr', 'Free to watch from a cafe, buy a coffee, stay behind the line.'),
      f('Dong Xuan Market', '1 hr', 'Free entry wholesale market, bargain hard.'),
    ],
  },
  bali: {
    dayImages: [u('photo-1537996194471-e657df975ab4'), u('photo-1512100356356-de1b84283e18'), u('photo-1555400038-63f5ba517a47'), u('photo-1570789210967-2cac24afeb00')],
    places: [
      f('Ubud Art Market', '1 hr', 'Free to browse, bargain to about half.'),
      paid('Sacred Monkey Forest', 420, '1-2 hrs', 'About 80,000 rupiah estimate, secure glasses and phones.'),
      f('Saraswati Temple pond', '30 mins', 'Lotus pond in central Ubud, free from outside.'),
      paid('Tegalalang rice terraces', 260, '1-2 hrs', 'About 50,000 rupiah estimate, go early.'),
      paid('Uluwatu Temple and kecak dance', 260, '2 hrs', 'Temple entry estimate, dance ticket extra at sunset.'),
      f('Batu Bolong beach, Canggu', 'Half day', 'Free beach, surf lesson only if you want one.'),
    ],
  },
  kathmandu: {
    dayImages: [u('photo-1544735716-392fe2489ffa'), u('photo-1573398643956-2b9e6ade3456'), u('photo-1558799401-1dcba79834c2'), u('photo-1464822759023-fed622ff2c3b')],
    places: [
      f('Asan market lanes', '1-2 hrs', 'Spices, brassware and Newari snacks, free to walk.'),
      paid('Boudhanath Stupa', 250, '1-2 hrs', 'About 400 Nepali rupees estimate, walk clockwise.'),
      f('Thamel streets', '1 hr', 'Trek shops and cafes, prices drop one street out.'),
      paid('Swayambhunath at sunrise', 125, '1-2 hrs', 'About 200 Nepali rupees estimate, mind the monkeys.'),
      paid('Garden of Dreams', 250, '1 hr', 'About 400 Nepali rupees estimate for a quiet hour.'),
      paid('Patan Durbar Square', 625, '2 hrs', 'About 1,000 Nepali rupees estimate, metalwork shops around.'),
    ],
  },
  dubai: {
    dayImages: [u('photo-1512453979798-5ea266f8880c'), u('photo-1518684079-3c830dcef090'), u('photo-1546412414-e1885259563a'), u('photo-1544233726-9f1d2b27be8b')],
    places: [
      f('Dubai Fountain show', '30 mins', 'Free from the promenade, evenings are best.'),
      paid('Abra creek crossing', 23, '15 mins', 'About 1 dirham, the cheapest boat ride in Dubai.'),
      f('Al Fahidi historical district', '1-2 hrs', 'Old wind-tower lanes, free to wander.'),
      f('Gold and Spice Souks', '1-2 hrs', 'Free to look, bargain or walk away.'),
      f('JBR beach and The Walk', 'Half day', 'Free public beach, swim before midday heat.'),
      paid('Shared desert safari', 3000, 'Half day', 'Shared tour estimate, confirm dinner inclusions first.'),
    ],
  },
  singapore: {
    dayImages: [u('photo-1525625293386-3f8f99389edd'), u('photo-1565967511849-76a60a516170'), u('photo-1508964942454-1a56651d54ac'), u('photo-1496939376851-89342e90adcd')],
    places: [
      f('Gardens by the Bay outdoor gardens', '2 hrs', 'Supertrees and lawns are free, domes are the paid part.'),
      paid('National Orchid Garden', 950, '1 hr', 'About 15 Singapore dollars estimate inside the Botanic Gardens.'),
      f('Merlion Park and bay promenade', '1 hr', 'Free skyline view, best before the heat.'),
      f('Singapore Botanic Gardens', '2 hrs', 'Free entry, go early, kaya toast after.'),
      f('Supertree light show', '30 mins', 'Free nightly show, arrive a little early for a spot.'),
      paid('Cloud Forest dome', 2000, '1-2 hrs', 'About 32 Singapore dollars estimate, pick one dome if budget is tight.'),
    ],
  },
  'kuala-lumpur': {
    dayImages: [u('photo-1596422846543-75c6fc197f07'), u('photo-1570168007204-dfb528c6958f'), u('photo-1566552881560-0be862a7c445'), u('photo-1508062878650-88b52897f298')],
    places: [
      f('Batu Caves main temple', '2 hrs', 'Free climb up the coloured stairs, watch monkeys and belongings.'),
      paid('Petronas Towers observation deck', 1900, '1 hr', 'About 98 ringgit estimate, book ahead, park view below is free.'),
      f('KLCC Park', '1 hr', 'Free lake and fountain view of the towers.'),
      f('Merdeka Square and River of Life', '1 hr', 'Old KL landmarks, free and walkable.'),
      paid('Islamic Arts Museum', 390, '1-2 hrs', 'About 20 ringgit estimate, quiet and well kept.'),
      f('Central Market and Petaling Street', '1-2 hrs', 'Free entry, Jalan Alor dinner after.'),
    ],
  },
  colombo: {
    dayImages: [u('photo-1505142468610-359e7d316be0'), u('photo-1586861635167-e5223aadc9fe'), u('photo-1546708973-b339540b5162'), u('photo-1519046904884-53103b34b206')],
    places: [
      f('Galle Face Green', '1-2 hrs', 'Ocean promenade and street food, free to walk.'),
      paid('Gangaramaya Temple', 85, '1 hr', 'About 300 Sri Lankan rupees estimate, plus Seema Malaka on the lake.'),
      f('Pettah market', '1-2 hrs', 'Busy bazaar lanes and the red mosque from outside, free.'),
      f('Independence Square', '45 mins', 'Free memorial hall and lawns in Cinnamon Gardens.'),
      paid('National Museum', 285, '1-2 hrs', 'About 1,000 Sri Lankan rupees estimate.'),
      f('Mount Lavinia beach', 'Half day', 'Free beach south of the city, swim where locals swim.'),
    ],
  },
  bundi: {
    dayImages: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Bundi_from_the_palace_%284179497435%29.jpg/1280px-Bundi_from_the_palace_%284179497435%29.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Taragarh.jpg/1280px-Taragarh.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Rani_Ji_ki_Baori_-_Bundi.jpg/1280px-Rani_Ji_ki_Baori_-_Bundi.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Bundi_town.jpg/1280px-Bundi_town.jpg'],
    places: [
      f('Raniji ki Baori stepwell', '45 mins', 'Carved queen stepwell, free to view from the top.'),
      f('Nawal Sagar lake', '30 mins', 'Palace reflection at dusk, free from the bank.'),
      f('Blue lanes of the old town', '1-2 hrs', 'Just walk, chai stops are the only cost.'),
      f('Nagar Sagar Kund stepwells', '30 mins', 'Twin stepwells by the city gate, free.'),
      paid('Garh Palace and Chitrashala', 100, '2-3 hrs', 'Indian entry estimate, murals alone are worth it.'),
      paid('Sukh Mahal on Jait Sagar', 50, '1 hr', 'Entry estimate, auto fare extra, agree it first.'),
    ],
  },
  orchha: {
    dayImages: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Jahangir_Mahal%2C_Orchha%2C_Madhya_Pradesh%2C_India.jpg/1280px-Jahangir_Mahal%2C_Orchha%2C_Madhya_Pradesh%2C_India.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Chhatris_on_the_bank_of_the_Betwa_River%2C_Orchha%2C_Madhya_Pradesh.jpg/1280px-Chhatris_on_the_bank_of_the_Betwa_River%2C_Orchha%2C_Madhya_Pradesh.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Laxmi_Narayan_Temple%2C_Orchha.jpg/1280px-Laxmi_Narayan_Temple%2C_Orchha.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Orchha_Fort_Complex.jpg/1280px-Orchha_Fort_Complex.jpg'],
    places: [
      f('Ram Raja Temple aarti', '45 mins', 'Free, dress modestly, mornings are best.'),
      f('Betwa river cenotaphs at sunset', '1 hr', 'Chhatris from the river bank, free and quiet.'),
      f('Chaturbhuj Temple', '45 mins', 'Tall Bundela temple in town, free to enter.'),
      f('Phool Bagh gardens', '45 mins', 'Shaded Mughal-style garden, free to walk.'),
      paid('Jahangir Mahal and Raja Mahal', 50, '2-3 hrs', 'Fort complex ticket estimate, murals inside Raja Mahal.'),
      paid('Lakshmi Narayan Temple frescoes', 25, '1 hr', 'Small entry estimate, paintings cover every wall.'),
    ],
  },
  majuli: {
    dayImages: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/A_bamboo_bridge_on_Luhit_river%2C_Majuli%2C_Assam.jpg/1280px-A_bamboo_bridge_on_Luhit_river%2C_Majuli%2C_Assam.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Passenger_ferry_on_the_river_Brahmaputra%2C_Majuli%2C_Assam.jpg/1280px-Passenger_ferry_on_the_river_Brahmaputra%2C_Majuli%2C_Assam.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/The_main_Gate_of_the_Garmur_Satra_in_Majuli%2C_Assam.jpg/1280px-The_main_Gate_of_the_Garmur_Satra_in_Majuli%2C_Assam.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/A_paddy_field_in_Majuli%2C_Assam.jpg/1280px-A_paddy_field_in_Majuli%2C_Assam.jpg'],
    places: [
      f('Bamboo bridge and paddy lanes', '1-2 hrs', 'Cycle the lanes, free, best early morning.'),
      f('Garmur Satra prayer hall', '1 hr', 'Free to visit respectfully, ask before photos.'),
      f('Brahmaputra embankment sunset', '1 hr', 'Free river view, carry mosquito repellent.'),
      f('Mishing stilt village walk', '1-2 hrs', 'Free with your host introducing you.'),
      paid('Samaguri mask workshop', 200, '1 hr', 'Small fee or donation estimate to watch mask makers.'),
      paid('Auniati Satra museum', 50, '45 mins', 'Entry estimate for the old artefacts collection.'),
    ],
  },
  ziro: {
    dayImages: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Paddy_fields_at_Ziro%2C_Arunachal_Pradesh.jpg/1280px-Paddy_fields_at_Ziro%2C_Arunachal_Pradesh.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Ziro_and_its_green_valley.jpg/1280px-Ziro_and_its_green_valley.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Ziro_town_landscape..jpg/1280px-Ziro_town_landscape..jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Natural_Sivalinga_near_Ziro%2C_Arunachal_Pradesh.jpg/1280px-Natural_Sivalinga_near_Ziro%2C_Arunachal_Pradesh.jpg'],
    places: [
      f('Hong village lanes', '2 hrs', 'Free to walk, ask before photographing elders.'),
      f('Paddy-cum-fish fields', '1 hr', 'Free valley views, best in green season.'),
      f('Hapoli local market', '1 hr', 'Woven shawls and cane work, free to browse.'),
      f('Kardo Shivlinga forest walk', '2 hrs', 'Free entry, taxi to Kardo is the cost.'),
      paid('Local village guide', 500, 'Half day', 'Guide fee estimate, worth it for Apatani customs.'),
      paid('Talley Valley day trip', 1500, 'Full day', 'Guide, permit help and cab estimate, book a day ahead.'),
    ],
  },
  pai: {
    dayImages: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Pai_canyon.jpg/1280px-Pai_canyon.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Pai_%28Thailand%29.jpg/1280px-Pai_%28Thailand%29.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Wat_Phra_That_Mae_Yen_1.jpg/1280px-Wat_Phra_That_Mae_Yen_1.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Paddy_fields_in_Pai.jpg/1280px-Paddy_fields_in_Pai.jpg'],
    places: [
      f('Pai Canyon sunset', '1-2 hrs', 'Free ridges above the valley, narrow paths, good shoes.'),
      f('Wat Phra That Mae Yen', '1 hr', 'Free white Buddha viewpoint above town.'),
      f('Walking Street night market', '2 hrs', 'Free to walk, dinner is the only cost.'),
      f('Memorial Bridge', '30 mins', 'Free WWII era bridge over the Pai river.'),
      paid('Tha Pai hot springs', 750, '2 hrs', 'About 300 baht estimate, go early before tour groups.'),
      paid('Kho Ku So bamboo bridge', 75, '1 hr', 'About 30 baht estimate over rice fields.'),
    ],
  },
  kampot: {
    dayImages: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Praek_Tuek_Chhu_river_in_Kampot_1.jpg/1280px-Praek_Tuek_Chhu_river_in_Kampot_1.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Durian_Skulptur_in_Kampot%2C_Kambodscha.jpg/1280px-Durian_Skulptur_in_Kampot%2C_Kambodscha.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/02-Pepper_Farm%2C_Kampot-nX-7.jpg/1280px-02-Pepper_Farm%2C_Kampot-nX-7.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Bokor_Church_2020_-_5.jpg/1280px-Bokor_Church_2020_-_5.jpg'],
    places: [
      f('Riverfront and old town lanes', '1-2 hrs', 'Colonial shophouses and fishing boats, free.'),
      f('Durian roundabout', '15 mins', 'Giant durian statue, the town landmark, free.'),
      f('Pepper farm tour', '1-2 hrs', 'Tours at farms like La Plantation are often free, buy pepper after.'),
      f('Salt fields on the Kep road', '45 mins', 'Free to view from the road in dry season.'),
      paid('Sunset river boat', 800, '1-2 hrs', 'Shared boat estimate on the Praek Tuek Chhu.'),
      paid('Bokor hill station shared tour', 1800, 'Full day', 'Shared tour estimate, old church and casino in the mist.'),
    ],
  },
  'ninh-binh': {
    dayImages: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Trang_An_Landscape_Complex%2C_Ninh_Binh_Province%2C_Vietnam%2C_20240202_1456_5313.jpg/1280px-Trang_An_Landscape_Complex%2C_Ninh_Binh_Province%2C_Vietnam%2C_20240202_1456_5313.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Boat_in_Tam_Coc_-_August_2023.jpg/1280px-Boat_in_Tam_Coc_-_August_2023.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/View_from_Hang_Mua.jpg/1280px-View_from_Hang_Mua.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Ninh_Binh_Hoa_Lu_%2821560%29.jpg/1280px-Ninh_Binh_Hoa_Lu_%2821560%29.jpg'],
    places: [
      f('Bich Dong pagoda', '1 hr', 'Cliff pagoda near Tam Coc, free, climb to the top shrine.'),
      f('Tam Coc rice field cycle', '2 hrs', 'Free on a homestay cycle, karst views everywhere.'),
      f('Thai Vi temple and village lanes', '1 hr', 'Free, quiet lanes off the Tam Coc road.'),
      f('Hoa Lu old capital temples', '1 hr', 'Small grounds, mostly free to walk, parking extra.'),
      paid('Trang An boat route', 850, '2-3 hrs', 'About 250,000 dong estimate, caves and temples by rowboat.'),
      paid('Hang Mua viewpoint', 340, '1-2 hrs', 'About 100,000 dong estimate, 500 steps to the dragon ridge.'),
    ],
  },
  ella: {
    dayImages: ['https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Nine_Arch_Bridge_Ella.jpg/1280px-Nine_Arch_Bridge_Ella.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Ella_Gap_%28Valley%29%2C_Sri_Lanka.jpg/1280px-Ella_Gap_%28Valley%29%2C_Sri_Lanka.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Little_Adam%27s_Peak%2C_Ella%2C_Sri_Lanka.jpg/1280px-Little_Adam%27s_Peak%2C_Ella%2C_Sri_Lanka.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/LK-ravana-falls-01.jpg/1280px-LK-ravana-falls-01.jpg'],
    places: [
      f('Nine Arches Bridge', '1-2 hrs', 'Free, walk through tea fields, time a train crossing.'),
      f('Little Adam\'s Peak', '2 hrs', 'Free sunrise hike, easy trail, Ella Gap view.'),
      f('Ella Rock', '3-4 hrs', 'Free hike via railway track, start early, carry water.'),
      f('Ravana Falls', '1 hr', 'Free roadside waterfall, swim only where locals do.'),
      paid('Tea factory tour', 500, '1 hr', 'Tour and tasting estimate near Ella.'),
      paid('Flying Ravana zipline', 2500, '1 hr', 'Optional thrill estimate, skip it and the trip loses nothing.'),
    ],
  },
  "luang-prabang": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Kuang_Si_Falls_and_a_turquoise_water_pool_in_Luang_Prabang_province_Laos.jpg/1280px-Kuang_Si_Falls_and_a_turquoise_water_pool_in_Luang_Prabang_province_Laos.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Mount_Phou_Si_from_the_Mekong.jpg/1280px-Mount_Phou_Si_from_the_Mekong.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Pak-Ou-Caves-2017.jpg/1280px-Pak-Ou-Caves-2017.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg/1280px-Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg"],
    places: [
      f("Mount Phou Si sunset", "1 hr", "Small entry sometimes charged, view is the point."),
      f("Night market walk", "2 hrs", "Free to browse, dinner extra."),
      f("Mekong riverfront", "1 hr", "Sunset benches and cafes."),
      paid("Wat Xieng Thong", 250, "45 mins", "Entry estimate, finest temple in town."),
      paid("Kuang Si Falls", 900, "Half day", "Shared van plus entry estimate."),
      paid("Pak Ou shared boat", 1200, "Half day", "Boat estimate, agree total first."),
    ],
  },
  "yogyakarta": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Borobudur_Sunrise_and_Stupa_2009-06-30.jpg/1280px-Borobudur_Sunrise_and_Stupa_2009-06-30.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg/1280px-Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Malioboro_Street%2C_Yogyakarta.JPG/1280px-Malioboro_Street%2C_Yogyakarta.JPG", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Tower_in_Taman_Sari%2C_2014-05-19.jpg/1280px-Tower_in_Taman_Sari%2C_2014-05-19.jpg"],
    places: [
      f("Malioboro night walk", "2 hrs", "Street food and buskers, free to walk."),
      f("Prawirotaman lanes", "1 hr", "Cafes and murals, spend only on coffee."),
      f("Tugu Monument", "20 mins", "City landmark photo stop."),
      paid("Taman Sari", 350, "1 hr", "Entry estimate for the water castle."),
      paid("Prambanan entry", 1400, "2-3 hrs", "Foreigner entry estimate, go early."),
      paid("Borobudur sunrise tour", 2200, "Half day", "Shared tour estimate, entry rules change."),
    ],
  },
  "da-lat": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Xuan_Huong_Lake_11.jpg/1280px-Xuan_Huong_Lake_11.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/HangNgaCrazyHouse1.jpg/1280px-HangNgaCrazyHouse1.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Golden_Valley_in_morning_fog.jpg/1280px-Golden_Valley_in_morning_fog.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Da_Lat_night.jpg/1280px-Da_Lat_night.jpg"],
    places: [
      f("Xuan Huong Lake loop", "1 hr", "Free lake walk, best early."),
      f("Da Lat night market", "2 hrs", "Free to walk, dinner extra."),
      f("Cathedral lanes", "30 mins", "Pink church and hill streets."),
      paid("Crazy House", 300, "1 hr", "Entry estimate, go at opening."),
      paid("Datanla alpine coaster", 700, "1-2 hrs", "Ticket estimate, queue grows fast."),
      paid("Lang Biang viewpoint", 600, "Half day", "Shared jeep or tour estimate."),
    ],
  },
  "pokhara": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Pokhara_Valley.jpg/1280px-Pokhara_Valley.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Phewa_lake%2C_Pokhara.jpg/1280px-Phewa_lake%2C_Pokhara.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Sunset_flying_above_Himalayas.jpg/1280px-Sunset_flying_above_Himalayas.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Buddha_statue_shanti_stupa.jpg/1280px-Buddha_statue_shanti_stupa.jpg"],
    places: [
      f("Lakeside sunset walk", "1 hr", "Free lake path views."),
      f("Tal Barahi temple", "45 mins", "Temple free, boat extra."),
      f("Sarangkot sunrise", "2 hrs", "Viewpoint free, taxi extra."),
      paid("Phewa Lake boat", 700, "1 hr", "Boat estimate by hour and route."),
      paid("Davis Falls", 100, "30 mins", "Small entry estimate."),
      paid("Paragliding", 6500, "1 hr", "Licensed flight estimate with photos extra."),
    ],
  },
  "sigiriya": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1280px-Sigiriya_%28141688197%29.jpeg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Sigiriya.jpg/1280px-Sigiriya.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Dambulla-buddhastupa.jpg/1280px-Dambulla-buddhastupa.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Birds_at_the_Minneriya-Giritale_National_Park.jpg/1280px-Birds_at_the_Minneriya-Giritale_National_Park.jpg"],
    places: [
      f("Village lake sunset", "1 hr", "Free jungle light, mosquito repellent needed."),
      f("Sigiriya water gardens view", "30 mins", "Outside views are free, fortress ticket extra."),
      f("Dambulla market walk", "45 mins", "Free local market stop."),
      paid("Pidurangala climb", 600, "2 hrs", "Entry estimate, sunrise is best."),
      paid("Sigiriya fortress", 3200, "3 hrs", "Foreigner ticket estimate, go early."),
      paid("Minneriya shared safari", 4500, "Half day", "Jeep plus entry estimate, season decides park."),
    ],
  },
  "tbilisi": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/View_of_Tbilisi_from_Tabori_Church_2023-10-08-2.jpg/1280px-View_of_Tbilisi_from_Tabori_Church_2023-10-08-2.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Tbilisi_IMG_8846_1920.jpg/1280px-Tbilisi_IMG_8846_1920.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Fortress_and_Old_Town_of_Tbilisi_at_dusk%2C_Tbilisi%2C_Georgia.jpg/1280px-Fortress_and_Old_Town_of_Tbilisi_at_dusk%2C_Tbilisi%2C_Georgia.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Photos_taken_during_HGN_workshop_in_Tbilisi_in_May_2024_5.jpg/1280px-Photos_taken_during_HGN_workshop_in_Tbilisi_in_May_2024_5.jpg"],
    places: [
      f("Old town balcony lanes", "2 hrs", "Free, best in morning light."),
      f("Bridge of Peace", "30 mins", "Free river crossing, pretty at dusk."),
      f("Narikala fortress", "1 hr", "Fortress grounds free, cable car extra."),
      paid("Cable car to Narikala", 250, "30 mins", "Return ticket estimate with metro card."),
      paid("Sulphur bath private room", 1800, "1 hr", "Room estimate, book ahead on weekends."),
      paid("Mtatsminda funicular", 500, "1 hr", "Return estimate for sunset views."),
    ],
  },
  "almaty": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Big_Almaty_Lake_in_the_Trans-Ili_Alatau_Mountains%2C_Kazakhstan.jpg/1280px-Big_Almaty_Lake_in_the_Trans-Ili_Alatau_Mountains%2C_Kazakhstan.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Almaty_K%C3%B6k_T%C3%B6be.jpg/1280px-Almaty_K%C3%B6k_T%C3%B6be.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Charyn_Canyon%2C_Kazakhstan_03.jpg/1280px-Charyn_Canyon%2C_Kazakhstan_03.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Zenkov_cathedral.jpg/1280px-Zenkov_cathedral.jpg"],
    places: [
      f("Panfilov Park", "1 hr", "Free park and cathedral exterior."),
      f("Green Bazaar", "1 hr", "Free to browse, tasting extra."),
      f("Arbat evening walk", "1 hr", "Free pedestrian street."),
      paid("Kok Tobe cable car", 900, "1 hr", "Return ticket estimate at sunset."),
      paid("Big Almaty Lake shared tour", 3200, "Half day", "Shared tour estimate, confirm permits."),
      paid("Charyn Canyon shared tour", 4200, "Full day", "Long day tour estimate."),
    ],
  },
  "chefchaouen": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg/1280px-Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Blue_Alley_at_Chefchaouen_-_panoramio.jpg/1280px-Blue_Alley_at_Chefchaouen_-_panoramio.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Ras_El_Maa.jpg/1280px-Ras_El_Maa.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Kasbah-de-chefchaouen-with-rif-mountains-in-chefchaouen.jpg/1280px-Kasbah-de-chefchaouen-with-rif-mountains-in-chefchaouen.jpg"],
    places: [
      f("Blue medina lanes", "2 hrs", "Free early morning, respect residents."),
      f("Spanish Mosque sunset", "1 hr", "Free hill view over blue roofs."),
      f("Ras El Maa spring", "45 mins", "Free river spot at medina edge."),
      paid("Kasbah museum", 250, "45 mins", "Entry estimate with garden."),
      paid("Akchour grand taxi", 1200, "Half day", "Return taxi estimate, agree seats first."),
      paid("Medina hammam", 900, "1 hr", "Local hammam estimate, bring toiletries."),
    ],
  },
  "delhi": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/India_Gate_front.jpg/1280px-India_Gate_front.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Tomb_of_Humayun%2C_Delhi.jpg/1280px-Tomb_of_Humayun%2C_Delhi.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Jama_Masjid_-_In_the_Noon.jpg/1280px-Jama_Masjid_-_In_the_Noon.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Gurudwara_Sisganj_Sahib_Chandni_Chowk_19.jpg/1280px-Gurudwara_Sisganj_Sahib_Chandni_Chowk_19.jpg"],
    places: [paid("Humayun Tomb",50,"2 hrs","Mughal garden tomb, go early."), f("Jama Masjid","1 hr","Old Delhi mosque, dress modestly."), f("Chandni Chowk food walk","2 hrs","Free to walk, pay for food."), f("Lodhi Gardens","1-2 hrs","Tombs and lawns, best morning."), paid("Qutub Minar",50,"1-2 hrs","Mehrauli tower complex."), f("Agrasen ki Baoli","30 mins","Stepwell near Connaught Place.")],
  },
  "mumbai": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Mumbai_03-2016_30_Gateway_of_India.jpg/1280px-Mumbai_03-2016_30_Gateway_of_India.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Mumbai_03-2016_30_Gateway_of_India.jpg/1280px-Mumbai_03-2016_30_Gateway_of_India.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Mumbai_03-2016_27_skyline_at_Marine_Drive.jpg/1280px-Mumbai_03-2016_27_skyline_at_Marine_Drive.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Mumbai_Bandstand_Promenade.jpg/1280px-Mumbai_Bandstand_Promenade.jpg"],
    places: [f("Gateway of India","1 hr","Harbour landmark, early is calmer."), f("Marine Drive","1 hr","Sunset promenade."), f("Bandra Bandstand","1 hr","Sea-facing walk."), paid("Elephanta Caves",600,"Half day","Ferry plus entry estimate, closed Mondays in recent schedules."), f("Chhatrapati Shivaji Terminus","45 mins","View the facade, heritage tours are separate."), f("Dhobi Ghat viewpoint","30 mins","View from bridge, do not enter work areas.")],
  },
  "varanasi": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Dasaswamedh_ghat-varanasi_india-andres_larin.jpg/1280px-Dasaswamedh_ghat-varanasi_india-andres_larin.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Dasaswamedh_ghat-varanasi_india-andres_larin.jpg/1280px-Dasaswamedh_ghat-varanasi_india-andres_larin.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Dasaswamedh_ghat-varanasi_india-andres_larin.jpg/1280px-Dasaswamedh_ghat-varanasi_india-andres_larin.jpg", "https://upload.wikimedia.org/wikipedia/commons/c/c2/Assi_Ghat_Varanasi_morning_Aarti.jpg"],
    places: [paid("Sunrise boat ride",300,"1-2 hrs","Shared boat estimate, agree route first."), f("Ganga Aarti","1 hr","Free from ghat steps, arrive early."), f("Assi Ghat morning","1 hr","Yoga, chai and river light."), f("Kashi Vishwanath corridor","2 hrs","Entry rules and queues change, carry ID."), paid("Sarnath",50,"Half day","Buddhist site outside town."), f("Manikarnika Ghat","30 mins","Observe quietly, no photos of cremations.")],
  },
  "udaipur": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Udaipur_Lake_India.JPG/1280px-Udaipur_Lake_India.JPG", "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Udaipur_City_Palace.jpg/1280px-Udaipur_City_Palace.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Udaipur_Lake_India.JPG/1280px-Udaipur_Lake_India.JPG", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Jagdish_Temple_Udaipur.jpg/1280px-Jagdish_Temple_Udaipur.jpg"],
    places: [paid("City Palace",400,"2-3 hrs","Museum estimate, lake views inside."), paid("Lake Pichola boat",500,"1 hr","Shared boat estimate, sunset slots fill."), f("Jagdish Temple","30 mins","Carved temple near palace."), f("Gangaur Ghat","45 mins","Free lakefront steps."), paid("Sajjangarh Monsoon Palace",150,"2 hrs","Sunset hill palace, transport extra."), paid("Bagore Ki Haveli dance",150,"1 hr","Evening folk show estimate.")],
  },
  "rishikesh": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg/1280px-Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg", "https://upload.wikimedia.org/wikipedia/commons/0/08/Triveni_Ghat_Krishna_Arjun_Rath.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg/1280px-Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg", "https://upload.wikimedia.org/wikipedia/commons/1/11/Ramjhula_-_bridge_over_the_Ganga.jpg"],
    places: [f("Triveni Ghat Aarti","1 hr","Free evening ceremony."), paid("Beatles Ashram",150,"2 hrs","Forest murals, entry estimate."), f("Ram Jhula walk","1 hr","Bridge and ashram lanes."), paid("Neer Garh Waterfall",50,"2 hrs","Short hike, entry estimate."), paid("Ganga rafting",1000,"3 hrs","Licensed operator estimate, season dependent."), f("Parmarth Niketan","1 hr","Ashram and Ganga views.")],
  },
  "kochi": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Chinese_Fishing_Net_Raising_Birds_Sunrise_Ashtamudi_Kollam_Mar22_A7C_01784.jpg/1280px-Chinese_Fishing_Net_Raising_Birds_Sunrise_Ashtamudi_Kollam_Mar22_A7C_01784.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Chinese_Fishing_Net_Raising_Birds_Sunrise_Ashtamudi_Kollam_Mar22_A7C_01784.jpg/1280px-Chinese_Fishing_Net_Raising_Birds_Sunrise_Ashtamudi_Kollam_Mar22_A7C_01784.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Mattancherry_Palace_DSC_0899.JPG/1280px-Mattancherry_Palace_DSC_0899.JPG", "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Chinese_Fishing_Net_Raising_Birds_Sunrise_Ashtamudi_Kollam_Mar22_A7C_01784.jpg/1280px-Chinese_Fishing_Net_Raising_Birds_Sunrise_Ashtamudi_Kollam_Mar22_A7C_01784.jpg"],
    places: [f("Chinese fishing nets","45 mins","Free to watch, fish buying optional."), paid("Mattancherry Palace",50,"1 hr","Murals, closed Fridays in recent schedules."), f("Jew Town lanes","1 hr","Spice and antique shops."), f("St Francis Church","30 mins","Old European church in India."), f("Fort Kochi beach walk","1 hr","Sunset and street art."), paid("Kathakali show",300,"2 hrs","Makeup viewing plus show estimate.")],
  },
  "hampi": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Complex_of_Virupaksha_Temple%2C_Hampi_%2804%29.jpg/1280px-Complex_of_Virupaksha_Temple%2C_Hampi_%2804%29.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Complex_of_Virupaksha_Temple%2C_Hampi_%2804%29.jpg/1280px-Complex_of_Virupaksha_Temple%2C_Hampi_%2804%29.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Complex_of_Virupaksha_Temple%2C_Hampi_%2804%29.jpg/1280px-Complex_of_Virupaksha_Temple%2C_Hampi_%2804%29.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Enroute_to_Matanga_hills%2C_Hampi.jpg/1280px-Enroute_to_Matanga_hills%2C_Hampi.jpg"],
    places: [f("Virupaksha Temple","1 hr","Living temple at bazaar end."), paid("Vittala Temple",50,"2 hrs","Stone chariot complex estimate."), f("Matanga Hill sunrise","1-2 hrs","Best free view, climb in light."), f("Hampi Bazaar","1 hr","Ruined market street."), paid("Lotus Mahal",50,"1 hr","Royal enclosure ticket area."), paid("Coracle ride",300,"45 mins","Shared estimate, agree route.")],
  },
  "mysuru": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/1280px-Mysore_Palace_Morning.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/1280px-Mysore_Palace_Morning.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Devaraja_Market%2C_Mysore_%28306989724%29.jpg/1280px-Devaraja_Market%2C_Mysore_%28306989724%29.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/J.C.Nagar_Welcome_Board_to_Chamundi_Hills.jpg/1280px-J.C.Nagar_Welcome_Board_to_Chamundi_Hills.jpg"],
    places: [paid("Mysore Palace",100,"2 hrs","Entry estimate, illumination on select evenings."), f("Devaraja Market","1 hr","Flowers, spices, bananas."), f("Chamundi Hill","2 hrs","Temple and city view, transport extra."), f("St Philomena Cathedral","30 mins","Gothic church."), paid("Brindavan Gardens",100,"Half day","Fountain timings change, check first."), paid("Jaganmohan Palace art",100,"1 hr","Painting gallery estimate.")],
  },
  "amritsar": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/1280px-The_Golden_Temple_of_Amrithsar_7.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/1280px-The_Golden_Temple_of_Amrithsar_7.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Jallianwala_Bagh%2C_Amritsar_01.jpg/1280px-Jallianwala_Bagh%2C_Amritsar_01.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Amritsar_9125.jpg/1280px-Amritsar_9125.jpg"],
    places: [f("Golden Temple","2 hrs","Free entry, langar for all."), f("Jallianwala Bagh","45 mins","Memorial garden."), paid("Partition Museum",50,"1-2 hrs","Entry estimate."), paid("Wagah Border ceremony",300,"Half day","Shared cab estimate, arrive early."), f("Hall Bazaar food walk","2 hrs","Free to walk, pay for food."), paid("Gobindgarh Fort",200,"2 hrs","Shows and museum estimate.")],
  },
  "darjeeling": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Ministry_of_Railways_India.svg/1280px-Ministry_of_Railways_India.svg.png", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Tiger_Hill_Darjeeling_West_Bengal_India_%283%29.JPG/1280px-Tiger_Hill_Darjeeling_West_Bengal_India_%283%29.JPG", "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Batasia_Loop_War_Memorial_with_Kanchanjunga.jpg/1280px-Batasia_Loop_War_Memorial_with_Kanchanjunga.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Ministry_of_Railways_India.svg/1280px-Ministry_of_Railways_India.svg.png"],
    places: [paid("Tiger Hill sunrise",300,"Half day","Shared jeep estimate, clear sky needed."), paid("Batasia Loop",50,"45 mins","Toy train loop and memorial."), paid("Himalayan Mountaineering Institute",100,"2 hrs","Museum and zoo ticket area estimate."), paid("Happy Valley Tea Estate",100,"2 hrs","Tour estimate, check open days."), f("Chowrasta Mall walk","1 hr","Free ridge walk."), f("Japanese Peace Pagoda","1 hr","Quiet hill pagoda.")],
  },
  "siem-reap": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Angkor_Wat.jpg/1280px-Angkor_Wat.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Angkor_Wat.jpg/1280px-Angkor_Wat.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Bayon%2C_Angkor_Thom%2C_Camboya%2C_2013-08-17%2C_DD_37.JPG/1280px-Bayon%2C_Angkor_Thom%2C_Camboya%2C_2013-08-17%2C_DD_37.JPG", "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Ta_Prohm_%28III%29.jpg/1280px-Ta_Prohm_%28III%29.jpg"],
    places: [paid("Angkor Wat sunrise",3100,"Half day","One-day Angkor Pass estimate in INR."), f("Bayon Temple","1-2 hrs","Included with Angkor Pass."), f("Ta Prohm","1 hr","Tree roots, included with pass."), f("Old Market","1 hr","Free to browse."), f("Pub Street","1 hr","Free walk, drinks optional."), paid("Tonle Sap floating village",1800,"Half day","Boat tour estimate, water level matters.")],
  },
  "chiang-mai": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg/1280px-Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%AB%E0%B8%A5%E0%B8%A7%E0%B8%87.jpg/1280px-%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%AB%E0%B8%A5%E0%B8%A7%E0%B8%87.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg/1280px-Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/0020-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%AA%E0%B8%B4%E0%B8%87%E0%B8%AB%E0%B9%8C%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3.jpg/1280px-0020-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%AA%E0%B8%B4%E0%B8%87%E0%B8%AB%E0%B9%8C%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3.jpg"],
    places: [paid("Wat Chedi Luang",100,"1 hr","Old city temple estimate."), paid("Doi Suthep",200,"Half day","Temple entry plus shared transport estimate."), f("Sunday Walking Street","2 hrs","Free market entry."), paid("Wat Phra Singh",100,"45 mins","Old city temple estimate."), f("Warorot Market","1 hr","Local market, free entry."), paid("Elephant sanctuary visit",2500,"Half day","Choose ethical no-riding operator, estimate.")],
  },
  "ho-chi-minh-city": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Notre_dame_saigon.jpg/1280px-Notre_dame_saigon.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/War_Remnants_Museum%2C_HCMC%2C_front.JPG/1280px-War_Remnants_Museum%2C_HCMC%2C_front.JPG", "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Ben_Thanh%2C_Ciudad_Ho_Chi_Minh%2C_Vietnam%2C_2013-08-14%2C_DD_01.JPG/1280px-Ben_Thanh%2C_Ciudad_Ho_Chi_Minh%2C_Vietnam%2C_2013-08-14%2C_DD_01.JPG", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Notre_dame_saigon.jpg/1280px-Notre_dame_saigon.jpg"],
    places: [paid("War Remnants Museum",180,"2 hrs","Entry estimate."), f("Ben Thanh Market","1 hr","Free entry, bargain."), f("Notre Dame Cathedral exterior","30 mins","Renovation may limit entry."), f("Central Post Office","30 mins","Free to enter."), paid("Cu Chi Tunnels",1200,"Half day","Shared tour estimate."), paid("Mekong Delta day",1800,"Full day","Shared tour estimate.")],
  },
  "penang": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Skyline_of_George_Town%2C_Penang_at_night_Nov2024-29-17.jpg/1280px-Skyline_of_George_Town%2C_Penang_at_night_Nov2024-29-17.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Skyline_of_George_Town%2C_Penang_at_night_Nov2024-29-17.jpg/1280px-Skyline_of_George_Town%2C_Penang_at_night_Nov2024-29-17.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Lim_Jetty_in_George_Town%2C_Penang.jpg/1280px-Lim_Jetty_in_George_Town%2C_Penang.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Penang_Hil%2C_George_Town%2C_Penang_2023.jpg/1280px-Penang_Hil%2C_George_Town%2C_Penang_2023.jpg"],
    places: [f("George Town street art","2 hrs","Free lanes and murals."), f("Clan Jetties","45 mins","Free walk, respect homes."), paid("Penang Hill funicular",600,"Half day","Foreigner ticket estimate."), f("Kek Lok Si Temple","2 hrs","Free main areas, pagoda or lift extra."), paid("Pinang Peranakan Mansion",450,"1 hr","Entry estimate."), f("Gurney Drive hawker food","1 hr","Free entry, pay for food.")],
  },
  "kandy": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg/1280px-SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg/1280px-SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Kandy_Lake_%289%29.jpg/1280px-Kandy_Lake_%289%29.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Botanical_Garden_of_Peradeniya_03.jpg/1280px-Botanical_Garden_of_Peradeniya_03.jpg"],
    places: [paid("Temple of the Tooth",600,"2 hrs","Foreigner entry estimate, dress modestly."), f("Kandy Lake walk","1 hr","Free lake loop."), paid("Royal Botanic Gardens",900,"Half day","Foreigner entry estimate."), paid("Bahiravokanda Buddha",100,"1 hr","Viewpoint estimate."), f("Kandy Market","1 hr","Free entry."), paid("Udawatta Kele Sanctuary",500,"2 hrs","Forest entry estimate.")],
  },
  "galle": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Galle_Fort.jpg/1280px-Galle_Fort.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Galle_Fort.jpg/1280px-Galle_Fort.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/SL_Galle_Fort_asv2020-01_img24.jpg/1280px-SL_Galle_Fort_asv2020-01_img24.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Galle_Fort.jpg/1280px-Galle_Fort.jpg"],
    places: [f("Galle Fort ramparts","2 hrs","Free sunset walk."), f("Galle Lighthouse","30 mins","Free exterior view."), f("Dutch Reformed Church","30 mins","Free entry, donations optional."), f("Unawatuna Beach","Half day","Free beach, transport extra."), f("Japanese Peace Pagoda","1 hr","Free, transport extra."), paid("Sea turtle hatchery",800,"2 hrs","Choose ethical release practices, estimate.")],
  },
  "istanbul": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/1280px-Hagia_Sophia_%28228968325%29.jpeg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/1280px-Hagia_Sophia_%28228968325%29.jpeg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Istanbul_%2834223582516%29_%28cropped%29.jpg/1280px-Istanbul_%2834223582516%29_%28cropped%29.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Istanbul_asv2021-11_img41_Grand_Bazaar.jpg/1280px-Istanbul_asv2021-11_img41_Grand_Bazaar.jpg"],
    places: [paid("Hagia Sophia",1800,"2 hrs","Visitor ticket estimate, rules change."), f("Blue Mosque","1 hr","Free outside prayer times."), f("Grand Bazaar","2 hrs","Free entry, bargain."), paid("Bosphorus ferry",250,"2 hrs","Public ferry estimate."), paid("Topkapi Palace",2500,"Half day","Ticket estimate, harem may be extra."), f("Galata Tower area","1 hr","Free streets, tower ticket extra.")],
  },
  "cairo": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Pyramids_of_the_Giza_Necropolis.jpg/1280px-Pyramids_of_the_Giza_Necropolis.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Pyramids_of_the_Giza_Necropolis.jpg/1280px-Pyramids_of_the_Giza_Necropolis.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Logo_of_the_Grand_Egyptian_Museum.svg/1280px-Logo_of_the_Grand_Egyptian_Museum.svg.png", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/%D8%AE%D8%A7%D9%86_%D8%A7%D9%84%D8%AE%D9%84%D9%8A%D9%84%D9%8A_1.jpg/1280px-%D8%AE%D8%A7%D9%86_%D8%A7%D9%84%D8%AE%D9%84%D9%8A%D9%84%D9%8A_1.jpg"],
    places: [paid("Giza Pyramids",1800,"Half day","Plateau entry estimate, transport extra."), paid("Grand Egyptian Museum",2200,"Half day","Ticket estimate, book official."), f("Khan el-Khalili","2 hrs","Free bazaar entry."), paid("Citadel of Saladin",800,"2 hrs","Entry estimate."), f("Coptic Cairo","2 hrs","Churches free or donation."), paid("Nile felucca",700,"1 hr","Shared or private estimate, agree total.")],
  },
  "lisbon": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Torre_Bel%C3%A9m_April_2009-4a.jpg/1280px-Torre_Bel%C3%A9m_April_2009-4a.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Lisbon_alfalma.jpg/1280px-Lisbon_alfalma.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Torre_Bel%C3%A9m_April_2009-4a.jpg/1280px-Torre_Bel%C3%A9m_April_2009-4a.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/1502_legte_K%C3%B6nig_Manuel_I._den_Grundstein_f%C3%BCr_das_Hieronymus_Kloster_in_Lissabon._06.jpg/1280px-1502_legte_K%C3%B6nig_Manuel_I._den_Grundstein_f%C3%BCr_das_Hieronymus_Kloster_in_Lissabon._06.jpg"],
    places: [f("Alfama lanes","2 hrs","Free old-town walk."), f("Belem Tower exterior","1 hr","Free outside, entry extra."), paid("Jeronimos Monastery",900,"2 hrs","Ticket estimate."), paid("Tram 28 ride",300,"1 hr","Ticket estimate, pickpockets watch."), f("Miradouro da Senhora do Monte","45 mins","Free viewpoint."), f("LX Factory","2 hrs","Free entry creative lanes.")],
  },
  "budapest": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg/1280px-Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg/1280px-Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Hal%C3%A1szb%C3%A1stya_2017.jpg/1280px-Hal%C3%A1szb%C3%A1stya_2017.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Budav%C3%A1ri_Palota%2C_ABCDEF_%C3%A9p%C3%BClet.jpg/1280px-Budav%C3%A1ri_Palota%2C_ABCDEF_%C3%A9p%C3%BClet.jpg"],
    places: [f("Hungarian Parliament exterior","45 mins","Free Danube view, tours extra."), f("Fisherman Bastion","1 hr","Lower terraces free."), f("Buda Castle area","2 hrs","Free grounds and views."), paid("Szechenyi Baths",2200,"Half day","Ticket estimate, bring swimwear."), f("Central Market Hall","1 hr","Free entry."), f("Ruin bars District VII","2 hrs","Free entry usually, drinks extra.")],
  },
  "tashkent": {
    dayImages: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Chorsu_Market_general_view.jpg/1280px-Chorsu_Market_general_view.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Chorsu_Market_general_view.jpg/1280px-Chorsu_Market_general_view.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Tashkent_metro_map.svg/1280px-Tashkent_metro_map.svg.png", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Amir_Timur_Museum%2C_Taskhent_%28%D0%A2%D0%B5%D0%BC%D1%83%D1%80%D0%B8%D0%B9%D0%BB%D0%B0%D1%80_%D1%82%D0%B0%D1%80%D0%B8%D1%85%D0%B8_%D0%B4%D0%B0%D0%B2%D0%BB%D0%B0%D1%82_%D0%BC%D1%83%D0%B7%D0%B5%D0%B9%D0%B8%2C_%D0%A2%D0%BE%D1%88%D0%BA%D0%B5%D0%BD%D1%82%2C_%D0%93%D0%BE%D1%81%D1%83%D0%B4%D0%B0%D1%80%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9_%D0%BC%D1%83%D0%B7%D0%B5%D0%B9_%D0%B8%D1%81%D1%82%D0%BE%D1%80%D0%B8%D0%B8_%D0%A2%D0%B8%D0%BC%D1%83%D1%80%D0%B8%D0%B4%D0%BE%D0%B2%29.jpg/1280px-thumbnail.jpg"],
    places: [f("Chorsu Bazaar","2 hrs","Free entry market."), paid("Tashkent Metro stations",100,"2 hrs","Rides estimate, photos rules posted."), paid("Amir Timur Museum",400,"1 hr","Entry estimate."), f("Hazrati Imam Complex","1 hr","Free grounds, museum extra."), f("Magic City Park","2 hrs","Free entry areas."), paid("Plov Centre lunch",500,"1 hr","Meal estimate.")],
  },
};

// Optional add-on places + per-day preview images.
// All Unsplash URLs below were curl-verified (200, image/jpeg) on 2026-12-20.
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
};

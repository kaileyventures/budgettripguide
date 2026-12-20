import type { DayPlan } from './itineraries';

// Extra days 5-10 for these cities, places not repeated from the main
// guides. Costs are INR planning estimates for one person for the day
// (entry, local transport, food), excluding stay. Photos are real
// Wikimedia Commons images matched to each day, curl HEAD verified
// 200 image/jpeg or image/png on 2026-12-20.
export const extraC: Record<string, { days: DayPlan[]; images: string[] }> = {
  "luang-prabang": {
    days: [
      { title: "Wat Mai and small museums", morning: "Wat Mai Suwannaphumaham for the gilded facade, then Wat Choumkhong and Wat Pa Phai in the same lanes.", afternoon: "Traditional Arts and Ethnology Centre for hill-tribe textiles, then the UXO Visitor Centre, sobering and free.", evening: "Big Brother Mouse bookshop, then dinner on Sisavangvong Road.", transport: "Walk Wat Mai lanes and the museum side, bicycle hire ₹300-500 a day if you prefer.", food: "Khao piak sen noodle soup lunch, Coconut Garden dinner.", cost: 850 },
      { title: "Weaving and paper villages", morning: "Ban Phanom weaving village, watch looms in family homes, buy direct.", afternoon: "Ban Xang Khong for sa paper and silk, Ban Xang Hai for rice whisky stills, then Ock Pop Tok Living Crafts Centre by the Mekong.", evening: "Back in town for a Tamarind restaurant dinner.", transport: "Bicycle hire or shared tuk tuk circuit ₹600-900, agree stops first.", food: "Village noodle lunch, Lao laap dinner.", cost: 1200 },
      { title: "Rice farm and Tad Thong", morning: "Living Land Company rice farm, ploughing and planting with buffalo in season, book the half-day session.", afternoon: "Tad Thong waterfalls in the forest east of town, small pools, quieter than the famous falls.", evening: "Shower, then a slow dinner near Ban Aphay.", transport: "Tuk tuk return to both, ₹700-1,000 agreed first.", food: "Farm lunch sometimes included, confirm. Grilled fish dinner.", cost: 2100 },
      { title: "South peninsula temples", morning: "Wat Wisunarat, the oldest temple in town, and the watermelon-shaped That Makmo stupa beside it.", afternoon: "Wat Manorom with its big seated Buddha, Wat That Luang and Wat Siphoutthabath.", evening: "Ban Aphay lanes for small family restaurants.", transport: "Walking or bicycle, temples are spread along the peninsula.", food: "Morning market snacks, tam mak hoong papaya salad dinner.", cost: 700 },
      { title: "Markets and cooking", morning: "Luang Prabang Morning Market early for herbs, river fish and sticky rice stalls, then Phosy Market where locals actually shop.", afternoon: "Dara Market for household goods, then a Tamarind or Bamboo Tree cooking class if booked.", evening: "Garavek storytelling theatre, short Lao folk tales in English, book seats ahead.", transport: "Walking plus one tuk tuk to Phosy ₹200-300.", food: "Market breakfast, whatever you cook, sai oua sausage tasting.", cost: 1800 },
      { title: "West peninsula temples", morning: "Wat Sensoukharam and Wat Sop Sickharam before the heat, monks sweeping the courtyards.", afternoon: "Wat Sibounheuang, Wat Aham and the Heuan Chan Heritage House, a preserved Lao wooden home.", evening: "Colonial shophouses on Sisavangvong Road at blue hour, last dinner in town.", transport: "Walk west peninsula temples, tuk tuk back along Sisavangvong Road ₹200-350.", food: "Joma Bakery coffee, khao soi Lao dinner.", cost: 800 },
    ],
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Front_view_of_Wat_Mai_Suwannaphumaham_Buddhist_temple_at_blue_hour_in_Luang_Prabang_Laos.jpg/1280px-Front_view_of_Wat_Mai_Suwannaphumaham_Buddhist_temple_at_blue_hour_in_Luang_Prabang_Laos.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Ban_Phanom-Weberei-06-gje.jpg/1280px-Ban_Phanom-Weberei-06-gje.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/20191213_rice_harvesting-2.jpg/1280px-20191213_rice_harvesting-2.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Luang_Prabang-Wat_Visounarath-06-Sim-gje.jpg/1280px-Luang_Prabang-Wat_Visounarath-06-Sim-gje.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Food_stall_at_the_Luang_Prabang_Morning_Market.jpg/1280px-Food_stall_at_the_Luang_Prabang_Morning_Market.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Luang_Prabang-Wat_Aham-02-Sim-gje.jpg/1280px-Luang_Prabang-Wat_Aham-02-Sim-gje.jpg",
    ],
  },
  "yogyakarta": {
    days: [
      { title: "Kotagede silver quarter", morning: "Kotagede old town, Masjid Gedhe Mataram and the Mataram royal cemetery beside it, dress modestly.", afternoon: "Silver workshops on Jalan Kemasan, Between Two Gates alley in Kampung Alun-alun, Pasar Kotagede market.", evening: "Kopi joss at angkringan Lik Man near Tugu station.", transport: "Grab bike or car ₹200-350 each way.", food: "Kipo snacks from Kotagede, sate klathak dinner.", cost: 1000 },
      { title: "Kaliurang and Merapi slopes", morning: "Ullen Sentalu Museum in Kaliurang, Javanese royal culture in a forest garden, guided tours only.", afternoon: "Museum Gunung Merapi, then Kaliadem viewpoint and Telogo Putri in Kaliurang park for Merapi views if clear.", evening: "Back down for bakmi Jawa dinner in town.", transport: "Shared tour or hired car ₹1,800-2,800, volcano views are weather luck.", food: "Sate kelinci in Kaliurang if you eat it, bakmi godog dinner.", cost: 2300 },
      { title: "Ratu Boko and small temples", morning: "Ratu Boko palace ruins on the hill, go early for empty gates and views.", afternoon: "Plaosan Lor twin temples, Sojiwan and Kalasan temples, then Sambisari temple sunk below ground level.", evening: "Candi Ijo for sunset over the plain if the driver agrees the detour.", transport: "Hired car loop ₹1,600-2,400, entries paid separately, foreigner tickets add up.", food: "Warung lunch near Plaosan, gudeg Yu Djum dinner.", cost: 2800 },
      { title: "Parangtritis coast", morning: "Parangtritis beach, big surf, swim only where locals say it is safe, usually not at all.", afternoon: "Gumuk Pasir sand dunes, Depok beach fish market for a grilled seafood lunch, Parangkusumo beach.", evening: "Watu Gupit hill viewpoint above the coast, then drive back.", transport: "Hired car or shared tour ₹1,500-2,200 return.", food: "Grilled fish at Depok, wedang ronde ginger drink at night.", cost: 1900 },
      { title: "Kasongan and Imogiri", morning: "Kasongan pottery village, watch wheels turning, prices are workshop prices.", afternoon: "Imogiri royal tombs up the long staircase, Selarong Cave, Manding leather village in Bantul.", evening: "Mangut lele catfish at Mbah Marto in Sewon, famous and fiery.", transport: "Grab car hops or hired car ₹1,200-1,800.", food: "Mangut lele lunch or early dinner, es buah fruit ice.", cost: 1500 },
      { title: "Museums and Kauman", morning: "Sonobudoyo Museum for wayang and Javanese art, Fort Vredeburg across the road.", afternoon: "Gedung Agung exterior, Alun-alun Utara square, Kauman village lanes and Masjid Gedhe Kauman.", evening: "Affandi Museum by Grab if energy left, otherwise oseng mercon Bu Narti for a spicy dinner.", transport: "Walking plus Grab hops ₹100-250.", food: "Soto Kadipiro breakfast, oseng mercon dinner.", cost: 1100 },
    ],
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Kotagede_silversmiths.jpg/1280px-Kotagede_silversmiths.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Ullen_Sentalu_%281%29.jpg/1280px-Ullen_Sentalu_%281%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Ratu_Boko_Temple_Complex%2C_Yogyakarta%2C_Indonesia.jpg/1280px-Ratu_Boko_Temple_Complex%2C_Yogyakarta%2C_Indonesia.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Panorama_of_Parangtritis_Beach_on_a_cloudy_afternoon_%282%29.jpg/1280px-Panorama_of_Parangtritis_Beach_on_a_cloudy_afternoon_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Gerabah_dari_Kasongan.jpg/1280px-Gerabah_dari_Kasongan.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Museum_Sonobudoyo_Yogyakarta_Unit_1.jpg/1280px-Museum_Sonobudoyo_Yogyakarta_Unit_1.jpg",
    ],
  },
  "da-lat": {
    days: [
      { title: "Palaces and pink church", morning: "Bao Dai Summer Palace, the last emperor's art deco villa, gardens included.", afternoon: "Palace I grounds and Da Lat Museum, Lam Vien Square and Yersin Park by the lake.", evening: "Domain de Marie Church, pink walls, then Linh Son Pagoda before dinner.", transport: "Grab to Bao Dai Palace ₹200-350, walk Lam Vien Square and the lake side.", food: "Banh mi xiu mai Hoang Dieu breakfast, nem nuong Ba Hung dinner.", cost: 1000 },
      { title: "Pongour and Elephant Falls", morning: "Drive south to Pongour Falls, wide terraced cascade, best after rain.", afternoon: "Elephant Falls at Nam Ban, Linh An Pagoda with its tall Lady Buddha, Me Linh Coffee Garden in Ta Nung valley.", evening: "Cuong Hoan silk factory stop on the way back if open.", transport: "Shared tour or hired car ₹1,800-2,800, falls entries extra.", food: "Weasel coffee tasting at Me Linh, mi Quang dinner.", cost: 2400 },
      { title: "Tuyen Lam Lake loop", morning: "Tuyen Lam Lake, rent a kayak or just walk the pine shore near the dam.", afternoon: "Clay Tunnel sculpture park, Prenn Falls below Prenn Pass, Robin Hill viewpoint.", evening: "Happy Hill cafe on the lake for sunset if clear.", transport: "Grab return ₹600-900, agree pickup point, signal is patchy.", food: "Packed banh mi, lau ga la e chicken hotpot dinner.", cost: 1400 },
      { title: "Valley of Love and flower villages", morning: "Valley of Love, cheesy but pretty pine valley, go before tour groups.", afternoon: "Mong Mo Hill next door, Van Thanh flower village greenhouses, Ha Dong flower village lanes.", evening: "Avocado ice cream at Thanh Thao, then a quiet cafe.", transport: "Grab hops ₹150-350 each.", food: "Banh can Le breakfast, oc nhoi thit stuffed snails dinner.", cost: 1200 },
      { title: "Suoi Vang and Golden Valley", morning: "Suoi Vang Lake and the Golden Valley pine forest north-west of town, mist early.", afternoon: "Ankroet Falls, Cu Lan Village by its stream, Lat village lanes below Lang Biang side.", evening: "Back in town for banh trang nuong, Da Lat pizza, from a street stall.", transport: "Hired car or shared tour ₹1,400-2,200, roads are rough in parts.", food: "Coffee and strawberries en route, banh trang nuong dinner.", cost: 1900 },
      { title: "Linh Phuoc and Cau Dat tea", morning: "Linh Phuoc Pagoda in Trai Mat, walls covered in broken ceramic and glass.", afternoon: "Cau Dat tea hills further east, walk the rows, Cau Dat Farm viewpoint and wind turbines.", evening: "Hydrangea garden stop on the return road if open, last hotpot in town.", transport: "Grab or hired car ₹1,200-1,900 return, Trai Mat is 8 km out.", food: "Banh uot long ga chicken salad, che sweet soup dessert.", cost: 1700 },
    ],
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Bao_Dai%27s_Palace_1.jpg/1280px-Bao_Dai%27s_Palace_1.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Pongour_Falls_%286226122698%29.jpg/1280px-Pongour_Falls_%286226122698%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Tuyen_Lam_Lake_01.jpg/1280px-Tuyen_Lam_Lake_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/VALLEY_OF_LOVE_DA_LAT_VIETNAM_JAN_2012_%286867419758%29.jpg/1280px-VALLEY_OF_LOVE_DA_LAT_VIETNAM_JAN_2012_%286867419758%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Dam_of_Su%E1%BB%91i_V%C3%A0ng.jpg/1280px-Dam_of_Su%E1%BB%91i_V%C3%A0ng.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Da_Lat_-_Linh_Phuoc_Temple_02.jpg/1280px-Da_Lat_-_Linh_Phuoc_Temple_02.jpg",
    ],
  },
  "pokhara": {
    days: [
      { title: "Begnas and Rupa lakes", morning: "Begnas Lake east of town, boat from the main ghat, far quieter than Phewa.", afternoon: "Majhikuna village shore, Rupa Lake viewpoint, Sundari Danda ridge if you want the climb.", evening: "Grilled fish by Begnas before the taxi back.", transport: "Taxi return ₹900-1,300 agreed first, boat extra.", food: "Lakeside fish lunch, thakali dinner back in town.", cost: 1600 },
      { title: "Australian Camp and Dhampus", morning: "Taxi to Kande, hike up to Australian Camp for Annapurna and Machhapuchhre views.", afternoon: "Walk the ridge to Dhampus village, tea houses and stone lanes, descend to Phedi.", evening: "Bus or taxi back, big momo dinner.", transport: "Taxi to Kande ₹800-1,100, local bus back from Phedi ₹100-150.", food: "Dal bhat lunch in Dhampus, jhol momo dinner.", cost: 1500 },
      { title: "Old Pokhara bazaar", morning: "Bindhyabasini Temple on its hill, then Bhimsen Temple in the old bazaar lanes.", afternoon: "Old Pokhara market streets, Gorkha Museum, Mahendra Pool and the Seti River gorge viewpoint.", evening: "Newari khaja set dinner in the old town.", transport: "Local bus or taxi ₹300-500, walk the bazaar.", food: "Sel roti and tea breakfast, Newari khaja dinner.", cost: 900 },
      { title: "Caves and Tibetan settlements", morning: "Mahendra Cave and Bat Cave in Batulechaur, torch helpful, bats overhead in the second.", afternoon: "Tashi Palkhel Tibetan settlement in Hemja, Jangchub Choeling Monastery, carpet workshops.", evening: "Tashiling settlement in Chhorepatan if time, otherwise back to Lakeside.", transport: "Taxi circuit ₹1,000-1,500 agreed first.", food: "Thukpa noodle soup lunch, sukuti dried meat tasting.", cost: 1400 },
      { title: "Matepani Gumba and Ramghat", morning: "Matepani Gumba monastery above the east side of town, prayer wheels and valley views.", afternoon: "Karma Dubgyud Chokhorling Monastery, Ramghat lanes and Krishna Mandir by the Seti River.", evening: "Coffee in Lakeside, early night.", transport: "Taxi up ₹400-600, walk down through the lanes.", food: "Bakery breakfast, OR2K or Moondance dinner.", cost: 1000 },
      { title: "Ghandruk long day", morning: "Shared jeep early via Nayapul and Kimche, rough road, then walk into Ghandruk village.", afternoon: "Gurung Museum, old stone Gurung houses, the village monastery, Annapurna South views if clear.", evening: "Jeep back by dark, light dinner, this is a long day and better with an overnight if you can.", transport: "Shared jeep return ₹1,200-1,800, confirm last jeep time before going.", food: "Dal bhat lunch in Ghandruk, soup dinner.", cost: 2200 },
    ],
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Begnas_Lake%2C_Pokhara%2C_Kaski.jpg/1280px-Begnas_Lake%2C_Pokhara%2C_Kaski.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/View_of_Annapurna_range_from_Australian_Base_Camp_01.jpg/1280px-View_of_Annapurna_range_from_Australian_Base_Camp_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Bindhyabasini_Temple%2C_Pokhara.jpg/1280px-Bindhyabasini_Temple%2C_Pokhara.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Mahendra_Cave.JPG/1280px-Mahendra_Cave.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Matepani_Gumba%2C_Pokhara.JPG/1280px-Matepani_Gumba%2C_Pokhara.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Ghandruk-228-Haus-2013-gje.jpg/1280px-Ghandruk-228-Haus-2013-gje.jpg",
    ],
  },
  "sigiriya": {
    days: [
      { title: "Polonnaruwa ancient city", morning: "Drive east early, Archaeological Museum first, then the Royal Palace ruins and Vatadage.", afternoon: "Rankoth Vehera, Lankathilaka image house, Kiri Vehera and Gal Vihara rock Buddhas last for softer light.", evening: "Parakrama Samudra reservoir bund at sunset, drive back.", transport: "Shared car or bus plus tuk tuk in Polonnaruwa ₹2,000-3,000, foreigner site ticket is the big cost.", food: "Rice and curry lunch in Polonnaruwa, curd and treacle dessert.", cost: 5600 },
      { title: "Anuradhapura long day", morning: "Start before dawn, Sri Maha Bodhi tree and Ruwanwelisaya stupa first.", afternoon: "Jetavanaramaya, Abhayagiri monastery ruins, Thuparamaya and the twin Kuttam Pokuna ponds.", evening: "Isurumuniya rock temple, then the long drive back, about 2 hours each way.", transport: "Shared car ₹3,000-4,500 split, foreigner site ticket extra, white clothes for temples.", food: "Short eats breakfast en route, rice and curry dinner.", cost: 6400 },
      { title: "Ritigala forest monastery", morning: "Ritigala Strict Nature Reserve, stone paths, meditation platforms and the monastic hospital ruins in thick forest.", afternoon: "Habarana Lake bund and Habarana village lanes, king coconut stop.", evening: "Hurulu Eco Park edge at dusk only with a jeep if elephants are reported, otherwise rest.", transport: "Tuk tuk or shared car ₹1,500-2,500, Ritigala entry extra.", food: "Hoppers breakfast, home rice and curry dinner.", cost: 2400 },
      { title: "Aluvihara and Matale", morning: "Aluvihara Rock Cave Temple near Matale, where the Pali canon was first written down, painted cave shrines.", afternoon: "Sri Muthumariamman Temple in Matale town, Matale market, a spice garden only if prices are shown first.", evening: "Nalanda Gedige stone temple on the road back if daylight allows.", transport: "Bus to Matale ₹150-250 or shared car ₹2,200-3,200 return.", food: "Matale short eats lunch, kottu roti dinner.", cost: 2100 },
      { title: "Yapahuwa rock fortress", morning: "Drive west to Yapahuwa, climb the ornamental staircase with its stone lions.", afternoon: "Summit ruins and cave temple, Panduwasnuwara ancient site on the return if time.", evening: "Back by dark, quiet homestay dinner.", transport: "Shared car ₹2,800-4,000, about 2 hours each way, small entry fee.", food: "Packed fruit and pol roti, big curry dinner.", cost: 3600 },
      { title: "Kandalama and village cycle", morning: "Cycle Sigiriya village lanes to Thalkote Lake, paddy fields and birdlife early.", afternoon: "Kaludiya Pokuna forest ruins near Dambulla side, Ibbankatuwa megalithic tombs.", evening: "Kandalama Lake bund for sunset over the water.", transport: "Bicycle hire ₹400-700 plus tuk tuk to Kandalama ₹700-1,000 return.", food: "Wood apple juice, rice and curry lunch, hoppers dinner.", cost: 1500 },
    ],
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Gal_Vihara_Polonnaruwa_1.jpg/1280px-Gal_Vihara_Polonnaruwa_1.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Ruwanwelisaya_Anuradhapura_Sri_Lanka_2.jpg/1280px-Ruwanwelisaya_Anuradhapura_Sri_Lanka_2.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Monastery-Ritigala-SriLanka.png/1280px-Monastery-Ritigala-SriLanka.png",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Reclining_Buddha._Aluvihara%2C_Sri_Lanka_0465.jpg/1280px-Reclining_Buddha._Aluvihara%2C_Sri_Lanka_0465.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Yapahuwa_Kingdom.jpg/1280px-Yapahuwa_Kingdom.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Sun_setting_over_Kandalama_Lake%2C_Sri_Lanka.jpg/1280px-Sun_setting_over_Kandalama_Lake%2C_Sri_Lanka.jpg",
    ],
  },
  "tbilisi": {
    days: [
      { title: "Mtskheta old capital", morning: "Marshrutka to Mtskheta, Svetitskhoveli Cathedral first, then Samtavro Monastery.", afternoon: "Jvari Monastery on the hill above the river confluence, Bebris Tsikhe fortress ruins.", evening: "Mtskheta old town lanes, churchkhela stalls, back to Tbilisi.", transport: "Marshrutka from Didube ₹150-250, taxi up to Jvari ₹400-600 return.", food: "Lobio bean pot lunch, shoti bread from a tone oven.", cost: 1300 },
      { title: "Kazbegi mountain road", morning: "Shared tour up the Georgian Military Highway, Zhinvali Reservoir and Ananuri Fortress.", afternoon: "Gudauri and the Russian-Georgian Friendship Monument, Stepantsminda town, Gergeti Trinity Church by 4x4 or hike.", evening: "Long drive back, late khinkali dinner.", transport: "Shared day tour ₹2,800-4,200, Gergeti 4x4 extra, road closes in bad snow.", food: "Packed snacks, khinkali and tarragon lemonade dinner.", cost: 4200 },
      { title: "Kakheti wine country", morning: "Drive east to Sighnaghi, town walls and Alazani Valley views, Bodbe Monastery nearby.", afternoon: "Telavi market, Alaverdi Monastery, Tsinandali Estate gardens and winery.", evening: "Qvevri wine tasting with dinner if the tour includes it, confirm pours and price first.", transport: "Shared tour ₹2,600-3,800, full day, tastings extra.", food: "Churchkhela and cheese lunch, mtsvadi barbecue dinner.", cost: 4000 },
      { title: "Uplistsikhe and Gori", morning: "Uplistsikhe cave town above the Mtkvari River, go early, stone is slippery when wet.", afternoon: "Gori, Stalin Museum if you want the history, Gorijvari hill church, Ateni Sioni Church in its gorge.", evening: "Train or marshrutka back to Tbilisi.", transport: "Shared tour ₹2,200-3,200 or train to Gori plus taxis.", food: "Gori market lunch, badrijani walnut rolls dinner.", cost: 3000 },
      { title: "Dry Bridge and Chugureti", morning: "Dry Bridge Market for Soviet cameras, coins and paintings, bargain politely.", afternoon: "Dedaena Park, Saarbrücken Bridge, Aghmashenebeli Avenue and Marjanishvili streets in Chugureti.", evening: "Dezerter Bazaar near Station Square for spices and churchkhela to take home.", transport: "Metro and walking, Bolt hops ₹200-400.", food: "Tonis puri bread and nadughi cheese lunch, pkhali dinner.", cost: 1200 },
      { title: "Sameba and Avlabari", morning: "Sameba Holy Trinity Cathedral and its gardens, then Metekhi Church on the cliff.", afternoon: "Avlabari lanes, Anchiskhati Basilica and Sioni Cathedral in the old town.", evening: "Gabriadze Clock Tower puppet show hour, Shardeni Street wine bars.", transport: "Walking plus metro, Bolt back if tired ₹250-400.", food: "Khachapuri adjaruli lunch, chakhokhbili chicken dinner.", cost: 1400 },
    ],
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Svetitskhoveli_Cathedral_01.jpg/1280px-Svetitskhoveli_Cathedral_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Gergeti_entrance_view.jpg/1280px-Gergeti_entrance_view.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/View_of_Sighnaghi_02.jpg/1280px-View_of_Sighnaghi_02.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Uplistsikhe_Church_01.jpg/1280px-Uplistsikhe_Church_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/2025-03-30_Dry_Bridge_Market%2C_Tbilisi_1.jpg/1280px-2025-03-30_Dry_Bridge_Market%2C_Tbilisi_1.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Sameba_Cathedral%2C_Courtyard%2C_Tbilisi%2C_Georgia.jpg/1280px-Sameba_Cathedral%2C_Courtyard%2C_Tbilisi%2C_Georgia.jpg",
    ],
  },
  "almaty": {
    days: [
      { title: "Kolsai and Kaindy lakes", morning: "Leave around 5 am, Saty village, then Kaindy Lake with its sunken spruce trunks.", afternoon: "Kolsai Lake one, walk the shore path, boat hire in season.", evening: "Back near midnight, this is a very long day and better as an overnight if you can.", transport: "Shared tour ₹5,500-8,000, about 4 hours each way, park fees sometimes extra.", food: "Packed breakfast, Saty village lunch, soup dinner.", cost: 7500 },
      { title: "Assy Plateau and Bartogay", morning: "Turgen Gorge road, Bear Waterfall short hike, then up to the Assy Plateau grasslands.", afternoon: "Assy-Turgen Observatory exterior if the tour stops, Bartogay Reservoir turquoise water.", evening: "Back to the city, shashlik dinner.", transport: "Shared tour or driver ₹4,000-6,000, plateau needs a high-clearance vehicle.", food: "Packed snacks, shashlik and baursak dinner.", cost: 5600 },
      { title: "Butakovka gorge hike", morning: "Bus or taxi to Butakovka, hike the Malaya Almatinka valley to Butakovka Waterfall.", afternoon: "Kim-Asar gorge trails toward Furmanov Peak viewpoint, turn back in good time, weather changes fast.", evening: "Terrenkur health path along the river in town, easy evening walk.", transport: "Bus ₹100-200 or Yandex Go ₹600-900 each way.", food: "Packed lunch, manty dumplings dinner.", cost: 1300 },
      { title: "Museums and Republic Square", morning: "Central State Museum of Kazakhstan, golden man replica and Kazakh yurts inside.", afternoon: "Kasteev State Museum of Arts, Republic Square and Independence Monument, Rakhat chocolate shop.", evening: "Abay Opera House exterior, Almaty Museum if time, dinner nearby.", transport: "Metro and walking, Yandex Go hops ₹300-500.", food: "Kuyrdak lunch, kurt and shubat tasting.", cost: 1700 },
      { title: "Tamgaly petroglyphs", morning: "Drive north-west to Tamgaly, Bronze Age rock carvings in the canyon, guide explains the panels.", afternoon: "Ili River stop, Konaev town and Kapchagay Reservoir shore on the return.", evening: "Back in Almaty, beshbarmak dinner.", transport: "Shared tour or driver ₹4,500-6,500, about 170 km each way, carry water and sun cover.", food: "Packed lunch, beshbarmak dinner at Navat or Sandyq.", cost: 6000 },
      { title: "Botanical Garden and parks", morning: "Almaty Botanical Garden, Japanese garden and old oak alleys, quiet on weekdays.", afternoon: "Atakent exhibition grounds, Esentai river walk, First President Park by taxi.", evening: "Dostyk Avenue cafes, last Kazakh dinner.", transport: "Metro plus Yandex Go ₹400-700 hops.", food: "Cafe brunch, Kazakh dinner with baursak and tea.", cost: 1500 },
    ],
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Kaindy_lake.jpg/1280px-Kaindy_lake.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Assy-Turgen_observatory.jpg/1280px-Assy-Turgen_observatory.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/0/04/Butakovka_Waterfall_-_panoramio.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Almaty_Central_State_Museum_of_Kazakhstan%2C_July_2025.jpg/1280px-Almaty_Central_State_Museum_of_Kazakhstan%2C_July_2025.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Tamgaly_main_petroglyph.jpg/1280px-Tamgaly_main_petroglyph.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/2022-05-17_Almaty%2C_Botanical_Garden%2C_Japanese_Garden_08.jpg/1280px-2022-05-17_Almaty%2C_Botanical_Garden%2C_Japanese_Garden_08.jpg",
    ],
  },
  "chefchaouen": {
    days: [
      { title: "Talassemtane fir forest", morning: "Taxi to Azilane village, hike Talassemtane National Park trails through Moroccan fir forest with a local guide.", afternoon: "Jbel Lakraa viewpoints, shepherd paths, picnic above the valleys.", evening: "Back to the medina, harira and bread dinner.", transport: "Grand taxi return ₹1,200-1,800 plus guide ₹1,500-2,500, agree route and hours first.", food: "Packed picnic, goat cheese jben tasting.", cost: 3200 },
      { title: "Tetouan medina day", morning: "Bus or grand taxi to Tetouan, UNESCO medina lanes and Bab Okla gate.", afternoon: "Royal Palace exterior on Mechouar square, Tetouan Archaeological Museum, Ethnographic Museum, Spanish Ensanche streets.", evening: "Martil beach tea if time, then back to Chefchaouen.", transport: "Bus ₹400-600 return or shared grand taxi by seat, about 1.5 hours each way.", food: "Tetouan fish lunch, baissara bean soup dinner.", cost: 1800 },
      { title: "Oued Laou coast", morning: "Steep mountain road down to Oued Laou, beach walk and river mouth.", afternoon: "Fishing port, grilled sardines, old town lanes and Mekkad viewpoint above the shore.", evening: "Drive back before dark, the road is winding.", transport: "Grand taxi return ₹1,500-2,200 shared or private by seat.", food: "Grilled sardines and salad lunch, rfissa dinner if available.", cost: 2200 },
      { title: "Moulay Abdessalam shrine", morning: "Drive to Bni Arouss, shrine of Moulay Abdessalam Ben Mchich on the Jbel Alam slopes, dress modestly.", afternoon: "Village lanes, market stalls, mountain views toward the Rif ridges.", evening: "Back via Bab Taza road, quiet medina dinner.", transport: "Grand taxi or hired car ₹2,000-3,000 return, about 1.5 hours each way.", food: "Village bread and olive oil lunch, tagine dinner.", cost: 2800 },
      { title: "Gates and Grand Mosque", morning: "Grand Mosque exterior with its octagonal minaret, Bab el Ain and Bab Souk gates.", afternoon: "Bab Hmmar gate, Place Mohammed V, olive groves below the medina walls.", evening: "Dinner at Bab Ssour or Casa Hassan, mint tea on a terrace.", transport: "Walk gate to gate, taxi back from below the walls ₹150-300 if tired.", food: "Msemen and jben breakfast, couscous dinner.", cost: 1300 },
      { title: "Jbel Tisouka hike", morning: "Steep guided hike up Jbel Tisouka above town, cedar patches and Rif views, start early, carry 2 litres of water.", afternoon: "Summit ridge toward Jbel Megou, descend the same way, knees will feel it.", evening: "Blue hour over the medina from a terrace, big dinner.", transport: "Walking, guide ₹1,500-2,500 recommended, trail is unmarked in places.", food: "Packed lunch, harira and tagine dinner.", cost: 2600 },
    ],
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Talassemtane_National_Park_%285065124048%29.jpg/1280px-Talassemtane_National_Park_%285065124048%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Tetouan%2C_near_the_Medina_and_Qasba.jpg/1280px-Tetouan%2C_near_the_Medina_and_Qasba.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Oued_Laou_shore_%28Morocco%29.jpg/1280px-Oued_Laou_shore_%28Morocco%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Shrine_of_Moulay_Abdessalam%2C_Bni_Arouss%2C_2018.jpg/1280px-Shrine_of_Moulay_Abdessalam%2C_Bni_Arouss%2C_2018.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/CHEFCHAOUEN_GRAND_MOSQUE_-_MOROCCO.jpg/1280px-CHEFCHAOUEN_GRAND_MOSQUE_-_MOROCCO.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Chefchaouen-blue-city-during-thesunset.jpg/1280px-Chefchaouen-blue-city-during-thesunset.jpg",
    ],
  },
  "delhi": {
    days: [
      { title: "Akshardham and Dilli Haat", morning: "Swaminarayan Akshardham at opening, stone temple and gardens, closed Mondays, phones go in lockers.", afternoon: "Dilli Haat INA for state food stalls and crafts, INA Market across the road.", evening: "Laxmi Nagar street food if energy left, metro back.", transport: "Metro to Akshardham and INA, ₹100-200 total.", food: "Dilli Haat momos and Nagaland stall lunch, chaat dinner.", cost: 1100 },
      { title: "Lotus Temple and Saket", morning: "Lotus Temple early, silent hall, closed Mondays. Kalkaji Mandir next door if you want the contrast.", afternoon: "ISKCON Delhi temple, Nehru Place market, Garden of Five Senses in Saidulajab.", evening: "Select Citywalk Saket for air conditioning and dinner.", transport: "Metro Violet line plus auto hops ₹50-100.", food: "Saravana Bhavan lunch, Saket cafe dinner.", cost: 1000 },
      { title: "Mehrauli ruins", morning: "Mehrauli Archaeological Park, Jamali Kamali mosque and tomb, Rajon ki Baoli stepwell.", afternoon: "Gandhak ki Baoli, Adham Khan tomb, Mehrauli village lanes.", evening: "Satpula bridge and Jahanpanah City Forest walk before dark.", transport: "Metro to Qutub Minar station, walk or auto ₹50-80 hops.", food: "Chole kulche near Mehrauli village, kebab dinner in Saket.", cost: 850 },
      { title: "Spice market and Ballimaran", morning: "Khari Baoli spice market at opening, Fatehpuri Masjid at the end of the street.", afternoon: "Kinari Bazaar wedding lanes, Dariba Kalan silver street, Ballimaran and Ghalib ki Haveli.", evening: "Gurudwara Sis Ganj Sahib, langar hall respects all, then kulfi.", transport: "Metro to Chandni Chowk, walk, cycle rickshaw ₹50-100 hops.", food: "Nagori halwa breakfast, Karim's or Al Jawahar dinner, Kuremal kulfi.", cost: 950 },
      { title: "Connaught Place museums", morning: "National Museum on Janpath, go for the Harappan and miniature galleries.", afternoon: "National Gallery of Modern Art, Jantar Mantar observatory, Janpath flea market.", evening: "Connaught Place colonnades, Palika Bazaar only to look, Bengali Market chaat.", transport: "Metro to Rajiv Chowk and Central Secretariat, walking.", food: "Andhra Bhavan canteen thali lunch, Bengali Market chaat dinner.", cost: 900 },
      { title: "Majnu ka Tilla and Civil Lines", morning: "Majnu ka Tilla Tibetan colony, monastery, prayer flags and small cafes.", afternoon: "Signature Bridge viewpoint, Civil Lines lanes, Kashmere Gate and St James Church.", evening: "Nicholson Cemetery if open, then back for laphing and thenthuk.", transport: "Metro to Vidhan Sabha and Kashmere Gate, auto hops ₹50-100.", food: "Laphing and thenthuk lunch, Tibetan cafe dinner.", cost: 900 },
    ],
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Akshardham_Temple_in_Delhi_A_Peaceful_Pause_in_the_City.jpg/1280px-Akshardham_Temple_in_Delhi_A_Peaceful_Pause_in_the_City.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Lotus_Temple_in_New_Delhi_03-2016.jpg/1280px-Lotus_Temple_in_New_Delhi_03-2016.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Jamali_kamali_tomb.jpg/1280px-Jamali_kamali_tomb.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Shop_selling_spices%2C_at_Khari_Baoli%2C_Old_Delhi.jpg/1280px-Shop_selling_spices%2C_at_Khari_Baoli%2C_Old_Delhi.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Connaught_Place%2C_New_Delhi_at_night.jpg/1280px-Connaught_Place%2C_New_Delhi_at_night.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Sasha_India%2C_Yamuna_river%2C_view_from_Majnu-ka-tilla_%282%29.jpg/1280px-Sasha_India%2C_Yamuna_river%2C_view_from_Majnu-ka-tilla_%282%29.jpg",
    ],
  },
  "mumbai": {
    days: [
      { title: "Kala Ghoda and Colaba", morning: "Jehangir Art Gallery and CSMVS Museum in Kala Ghoda, Horniman Circle garden.", afternoon: "Asiatic Library steps, St Thomas Cathedral, Colaba Causeway stalls, Sassoon Docks fish market smell and boats.", evening: "Regal Cinema area, kebabs at Bademiya behind the Taj.", transport: "Train to Churchgate or CST, walk, taxi hops ₹50-100.", food: "Britannia and Co berry pulao lunch, Bademiya kebab dinner.", cost: 1300 },
      { title: "Bandra villages and art", morning: "Mount Mary Church, Bandra Fort ruins at Land's End, Carter Road promenade.", afternoon: "Chapel Road street art, Ranwar Village lanes, Pali Hill quiet streets.", evening: "Linking Road stalls, Bandra Talao lake, dinner in Bandra West.", transport: "Train to Bandra, auto hops ₹40-80, autos only in suburbs.", food: "Candies cafe lunch, Mahesh Lunch Home seafood dinner.", cost: 1400 },
      { title: "Dadar to Worli", morning: "Siddhivinayak Temple early to beat queues, Shivaji Park sea face.", afternoon: "Dadar flower market under the bridge, Portuguese Church, Plaza Cinema area.", evening: "Worli Sea Face promenade, Worli Fort and fishing village at sunset.", transport: "Train to Dadar, taxi to Worli ₹150-250.", food: "Aaswad misal lunch, Prakash Shakahari dinner in Dadar.", cost: 1000 },
      { title: "Gorai and Vipassana Pagoda", morning: "Train to Borivali, ferry from Gorai Creek, Global Vipassana Pagoda golden dome.", afternoon: "Gorai Beach, Manori village by ferry and auto, quiet lanes and churches.", evening: "Ferry back before dark, dinner in Borivali.", transport: "Train plus ferries and autos ₹300-500 total, check last ferry time.", food: "Village fish thali lunch, Borivali street food dinner.", cost: 1100 },
      { title: "Powai, Thane and flamingos", morning: "Powai Lake promenade and Hiranandani gardens, IIT Bombay gate exterior.", afternoon: "Upvan Lake and Yeoor Hills edge in Thane, green and quiet on weekdays.", evening: "Bhandup Pumping Station or Airoli creek viewpoint for flamingos in winter season only.", transport: "Metro and taxi hops, ₹600-900 total, traffic decides timing.", food: "Powai cafe lunch, Matunga Udipi dinner at Ram Ashraya or Cafe Madras.", cost: 1300 },
      { title: "Alibaug ferry day", morning: "Ferry to Mandwa, bus to Alibaug town, Kolaba Fort walk at low tide only.", afternoon: "Alibaug Beach, Varsoli Beach, Kihim Beach if the rickshaw fare is agreed first.", evening: "Ferry back at sunset, dinner in Colaba.", transport: "Ferry plus bus ₹400-700 return, tide times decide Kolaba access.", food: "Fish thali lunch in Alibaug, Kyani and Co dinner if back in time.", cost: 1600 },
    ],
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Jehangir_Art_Gallery%2C_art_and_sculptures_in_Mumbai_10.jpg/1280px-Jehangir_Art_Gallery%2C_art_and_sculptures_in_Mumbai_10.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Mount_Mary_Church_%28Bombay%29.jpg/1280px-Mount_Mary_Church_%28Bombay%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Shree_Siddhivinayak_Temple_Mumbai_%28cropped%29.jpg/1280px-Shree_Siddhivinayak_Temple_Mumbai_%28cropped%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Global_Vipassana_Pagoda_1.jpg/1280px-Global_Vipassana_Pagoda_1.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Powai_lake_hiranandani.jpg/1280px-Powai_lake_hiranandani.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Alibaug_Fort_South_CauseWay.JPG/1280px-Alibaug_Fort_South_CauseWay.JPG",
    ],
  },
};

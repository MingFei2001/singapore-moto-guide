const bikes = [
  {
    brand: "Yamaha", model: "YZF-R15", licence: "2B", cc: "155 cc", type: "Sport",
    image: "r15.jpg", photo: "2019 Yamaha YZF-R15.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2019_Yamaha_YZF-R15.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A mini superbike with big-bike looks. Light and engaging, with a sportier lean than your Sniper.",
    best: "Weekend fun with everyday potential.", link: "https://sgbikemart.com.sg/motorcycles/Yamaha/Yamaha%20YZF-R15/"
  },
  {
    brand: "Yamaha", model: "MT-15", licence: "2B", cc: "155 cc", type: "Street",
    image: "mt15.jpg", photo: "2018 Yamaha MT-15.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2018_Yamaha_MT-15.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "The R15's more upright street-bike cousin. All the sharp looks, with an easier-going city stance.",
    best: "A playful step sideways from an underbone.", link: "https://sgbikemart.com.sg/motorcycles/Yamaha/Yamaha%20MT-15/"
  },
  {
    brand: "Yamaha", model: "NMAX 155", licence: "2B", cc: "155 cc", type: "Scooter",
    image: "nmax.jpg", photo: "2025 Yamaha NMAX 155 Standard.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2025_Yamaha_NMAX_155_Standard.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Twist, go, repeat. Comfortable, practical and a good excuse to leave the backpack at home.",
    best: "Effortless daily commuting.", link: "https://yamahamotorsg.com/product/nmax-155-a-ecvt/"
  },
  {
    brand: "Honda", model: "ADV160", licence: "2B", cc: "157 cc", type: "Scooter",
    image: "adv160.jpg", photo: "2022 Honda ADV160.png", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2022_Honda_ADV160.png", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A practical automatic scooter dressed for adventure. The upright position and storage are handy in town.",
    best: "Commutes with a dash of adventure style.", link: "https://www.boonsiewhonda.com.sg/Models/adv-160"
  },
  {
    brand: "Honda", model: "Wave 125i", licence: "2B", cc: "125 cc", type: "Underbone",
    image: "wave.jpg", photo: "2021 Honda Wave 125i (Alloy).png", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2021_Honda_Wave_125i_(Alloy).png", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Simple, light and refreshingly fuss-free. If you love the Sniper's underbone shape, this feels familiar.",
    best: "Keeping the daily ride simple.", link: "https://sgbikemart.com.sg/motorcycles/Honda/honda-wave125i/"
  },
  {
    brand: "KTM", model: "200 Duke", licence: "2B", cc: "199 cc", type: "Street",
    image: "duke.jpg", photo: "2020 Duke 200.jpg", author: "Subjekt666",
    source: "https://commons.wikimedia.org/wiki/File:2020_Duke_200.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A cheeky little street bike that likes to feel lively. A fun choice if your commute needs more character.",
    best: "Riders who like a bit of attitude.", link: "https://sgbikemart.com.sg/motorcycles/KTM/ktm-200-duke/"
  },
  {
    brand: "Yamaha", model: "Aerox 155", licence: "2B", cc: "155 cc", type: "Scooter",
    image: "aerox.jpg", photo: "2021 Yamaha Aerox 155 ABS.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2021_Yamaha_Aerox_155_ABS.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A sporty-looking automatic that makes city runs easy without looking too sensible.",
    best: "Scooter convenience with a sporty streak.", link: "https://sgbikemart.com.sg/motorcycles/yamaha/mio-aerox-155/"
  },
  {
    brand: "Honda", model: "PCX160", licence: "2B", cc: "157 cc", type: "Scooter",
    image: "pcx.jpg", photo: "2021 Honda PCX 160 Standard.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2021_Honda_PCX_160_Standard.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Comfortable, easy-going and made for the everyday. It's the kind of scooter that makes errands feel less like errands.",
    best: "Comfort and practical storage.", link: "https://sgbikemart.com.sg/motorcycles/Honda/honda-pcx160/"
  },
  {
    brand: "Yamaha", model: "XSR155", licence: "2B", cc: "155 cc", type: "Retro",
    image: "xsr.jpg", photo: "2019 Yamaha XSR155 Premium.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2019_Yamaha_XSR155_Premium.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Retro looks meet a modern, light-footed ride. A cool alternative if you want to keep things familiar in size.",
    best: "Classic style on a 2B licence.", link: "https://yamahamotorsg.com/product/xsr-155/"
  },
  {
    brand: "Honda", model: "CBR150R", licence: "2B", cc: "149 cc", type: "Sport",
    image: "cbr.jpg", photo: "2021 Honda CBR150R ABS.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2021_Honda_CBR150R_ABS.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A small sport bike with sharp looks and a manageable feel. Worth a look on the used market.",
    best: "Sport-bike style without a big jump in size.", link: "https://sgbikemart.com.sg/listing/usedbike/honda-honda-cbr150r/32373/"
  },
  {
    brand: "Yamaha", model: "Sniper T150", licence: "2B", cc: "150 cc", type: "Underbone",
    image: "sniper.jpg", imageAlt: "Yamaha Jupiter MX King 150, an Indonesian-market relative of the Sniper T150", photoNote: "Photo: related Yamaha MX King 150", photo: "Yamaha Jupiter MX King 150 - Jakarta Fair 2016 - June 21 2016.jpg", author: "Wilzz99",
    source: "https://commons.wikimedia.org/wiki/File:Yamaha_Jupiter_MX_King_150_-_Jakarta_Fair_2016_-_June_21_2016.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "The familiar starting point: a sporty manual underbone that's easy to live with. The photo shows its Indonesian-market sibling.",
    best: "Everyday riding with a bit of character.", link: "https://www.hlcorp.com.sg/motorcycles/products_overview.asp?cat=3&id=147"
  },
  {
    brand: "Honda", model: "Vario 160", licence: "2B", cc: "157 cc", type: "Scooter",
    image: "vario.jpg", photo: "2022 Honda Vario 160 ABS (20221105).jpg", author: "オーバードライブ83",
    source: "https://commons.wikimedia.org/wiki/File:2022_Honda_Vario_160_ABS_(20221105).jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A compact, practical automatic for everyday trips. A useful comparison if the larger ADV or PCX feels like more scooter than you need.",
    best: "Easy commutes and quick errands.", link: "https://sgbikemart.com.sg/motorcycles/Honda/honda-vario-160/"
  },
  {
    brand: "Suzuki", model: "GSX-R150", licence: "2B", cc: "147 cc", type: "Sport",
    image: "gsxr150.jpg", photo: "2022 Suzuki GSX-R150 Mandalika Limited Edition.jpg", author: "Haysnawri10",
    source: "https://commons.wikimedia.org/wiki/File:2022_Suzuki_GSX-R150_Mandalika_Limited_Edition.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A light, sharp-looking small sport bike and a different flavour from the R15. Check used examples carefully for modifications and servicing.",
    best: "Sport-bike looks in a manageable package.", link: "https://sgbikemart.com.sg/motorcycles/Suzuki/Suzuki%20GSX-R150/"
  },
  {
    brand: "Honda", model: "CB150R ExMotion", licence: "2B", cc: "149 cc", type: "Retro",
    image: "cb150r.jpg", photo: "2023 Honda CB150R ABS.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2023_Honda_CB150R_ABS.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A compact roadster with retro-inspired styling. Local availability can be limited; confirm the exact year and variant.",
    best: "An upright ride with a little old-school style.", link: "https://sgbikemart.com.sg/motorcycles/honda/cb150r-exmotion/"
  },
  {
    brand: "Honda", model: "RS150R", licence: "2B", cc: "149 cc", type: "Underbone",
    image: "rs150r.jpg", imageAlt: "Honda Supra GTR 150, an Indonesian-market relative of the RS150R", photoNote: "Photo: related Honda Supra GTR 150", photo: "2018 Honda Supra GTR 150 (20191219).jpg", author: "オーバードライブ83",
    source: "https://commons.wikimedia.org/wiki/File:2018_Honda_Supra_GTR_150_(20191219).jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Honda's sporty manual underbone is a natural alternative to the Sniper. The photo shows a related Indonesian-market Supra GTR.",
    best: "A familiar underbone feel with a different badge.", link: "https://sgbikemart.com.sg/listing/usedbike/model/honda-rs150r/"
  },
  {
    brand: "Yamaha", model: "Sniper T155 ABS", licence: "2B", cc: "155 cc", type: "Underbone",
    image: "sniper.jpg", imageAlt: "Yamaha MX King 150, an earlier related model, not the Sniper T155", photoNote: "Photo: earlier related MX King 150",
    photo: "Yamaha Jupiter MX King 150 - Jakarta Fair 2016 - June 21 2016.jpg", author: "Wilzz99",
    source: "https://commons.wikimedia.org/wiki/File:Yamaha_Jupiter_MX_King_150_-_Jakarta_Fair_2016_-_June_21_2016.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "The newer Sniper gives you a familiar sporty underbone with a fresh look and ABS. A natural comparison if you like your T150.",
    best: "Staying in the Sniper family.", link: "https://yamahamotorsg.com/product/sniper-t155-abs/"
  },
  {
    brand: "Yamaha", model: "T135 Spark", licence: "2B", cc: "135 cc", type: "Underbone",
    image: "yamaha-spark135.jpg", imageAlt: "Yamaha 135LC, a Malaysian-market relative of the T135 Spark", photoNote: "Photo: related Yamaha 135LC",
    photo: "Yamaha 135LC parked near Masjid Sultan - Singapore.jpg", author: "Firzafp",
    source: "https://commons.wikimedia.org/wiki/File:Yamaha_135LC_parked_near_Masjid_Sultan_-_Singapore.jpg", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", licenceName: "CC BY 4.0",
    description: "A familiar older underbone with plenty of character. Check used bikes for modifications, maintenance and COE. Photo: related Malaysian-market 135LC.",
    best: "An old-school daily ride.", link: "https://sgbikemart.com.sg/listing/usedbike/model/yamaha-t135-spark/"
  },
  {
    brand: "Yamaha", model: "FZN150i", licence: "2B", cc: "149 cc", type: "Street",
    description: "A straightforward upright commuter. Look for used examples and judge the individual bike by its condition and service history.",
    best: "A simple manual road bike.", link: "https://sgbikemart.com.sg/motorcycles/yamaha/fzn150i/"
  },
  {
    brand: "Suzuki", model: "Burgman 200", licence: "2B", cc: "200 cc", type: "Scooter",
    image: "suzuki-burgman200.jpg", photo: "Burgman 200.jpg", author: "Mitthus",
    source: "https://commons.wikimedia.org/wiki/File:Burgman_200.jpg", licenceUrl: "https://commons.wikimedia.org/wiki/File:Burgman_200.jpg", licenceName: "Public domain",
    description: "A roomy, comfort-minded scooter that sits at the top of the 2B capacity range. Check the exact registration and condition of used bikes.",
    best: "Relaxed commuting with storage.", link: "https://sgbikemart.com.sg/listing/usedbike/model/suzuki-burgman-200/"
  },
  {
    brand: "Honda", model: "Super Cub C125", licence: "2B", cc: "125 cc", type: "Underbone",
    image: "honda-super-cub-c125.jpg", photo: "2026 Honda C125 ABS.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2026_Honda_C125_ABS.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A charming, modern take on the classic Cub. Easy to enjoy at a gentler pace, though local choice may be limited.",
    best: "Classic looks and easy city rides.", link: "https://sgbikemart.com.sg/motorcycles/Honda/Honda%20Super%20Cub%20C125/"
  },
  {
    brand: "Honda", model: "MSX125", licence: "2B", cc: "125 cc", type: "Street",
    image: "honda-msx125.jpg", imageAlt: "Modified 2014 Honda Grom 125, also known as the MSX125",
    photo: "Honda Grom 125 at Birmingham 2014.jpg", author: "big-ashb",
    source: "https://commons.wikimedia.org/wiki/File:Honda_Grom_125_at_Birmingham_2014.jpg", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", licenceName: "CC BY 2.0",
    description: "A tiny, playful manual bike also known as the Grom. Size it up in person; the photo shows a modified older Grom.",
    best: "Short rides with a big grin.", link: "https://www.boonsiewhonda.com.sg/Models/msx125grom"
  },
  {
    brand: "Honda", model: "ADV150", licence: "2B", cc: "149 cc", type: "Scooter",
    image: "honda-adv150.jpg", photo: "2019 Honda ADV150 (20190722).jpg", author: "オーバードライブ83",
    source: "https://commons.wikimedia.org/wiki/File:2019_Honda_ADV150_(20190722).jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "The earlier ADV scooter brings upright comfort and adventure-inspired looks. Compare used examples with the newer ADV160.",
    best: "A practical scooter with a rugged look.", link: "https://bikecentral.sg/bike_listing/honda-adv-150/"
  },
  {
    brand: "SYM", model: "DRGBT 160", licence: "2B", cc: "158 cc", type: "Scooter",
    description: "A sporty-looking automatic for daily trips. Local listings can be limited, so check availability and support before deciding.",
    best: "An alternative sporty commuter.", link: "https://sgbikemart.com.sg/motorcycles/sym/drgbt-160/"
  },
  {
    brand: "SYM", model: "VF3i", licence: "2B", cc: "183 cc", type: "Underbone",
    description: "A sporty manual underbone with a little more capacity than a Sniper. Used local examples can be harder to find.",
    best: "Riders who enjoy the underbone layout.", link: "https://sgbikemart.com.sg/listing/usedbike/sym-sym-vf3i/16157/"
  },
  {
    brand: "Kawasaki", model: "W175", licence: "2B", cc: "177 cc", type: "Retro",
    image: "kawasaki-w175.jpg", imageAlt: "Kawasaki W175 SE",
    photo: "Kawasaki W175 SE.jpg", author: "Ilhamajipratomo",
    source: "https://commons.wikimedia.org/wiki/File:Kawasaki_W175_SE.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "An unhurried small roadster with classic styling. A different direction from a sporty underbone; check local availability.",
    best: "Classic looks on a smaller bike.", link: "https://sgbikemart.com.sg/motorcycles/kawasaki/w175/"
  },
  {
    brand: "Vespa", model: "Primavera 150", licence: "2B", cc: "155 cc", type: "Scooter",
    image: "vespa-primavera.jpg", imageAlt: "Vespa Primavera; photo capacity and market unspecified", photoNote: "Photo: Primavera, capacity unspecified",
    photo: "08-2024 Vespa Primavera Alter-Markt Potsdam.jpg", author: "Wikisympathisant",
    source: "https://commons.wikimedia.org/wiki/File:08-2024_Vespa_Primavera_Alter-Markt_Potsdam.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A stylish automatic with a classic scooter shape. Photo shows a Primavera of unspecified capacity; check the exact local variant.",
    best: "A stylish ride around town.", link: "https://sgbikemart.com.sg/listing/usedbike/model/vespa-primavera-150/"
  },
  {
    brand: "Vespa", model: "Sprint 150 ABS", licence: "2B", cc: "155 cc", type: "Scooter",
    image: "vespa-sprint.jpg", imageAlt: "Vespa Sprint S 125, a related-capacity version of the Sprint 150", photoNote: "Photo: related Sprint S 125",
    photo: "Vespa Sprint S 125 i-get 2026.jpg", author: "MotorideSA",
    source: "https://commons.wikimedia.org/wiki/File:Vespa_Sprint_S_125_i-get_2026.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "The sporty-looking Vespa option, with automatic convenience and a square headlight. Photo shows the related Sprint S 125.",
    best: "Scooter convenience with style.", link: "https://sgbikemart.com.sg/listing/usedbike/model/vespa-sprint-150-abs/"
  },
  {
    brand: "Yamaha", model: "YZF-R3", licence: "2A", cc: "321 cc", type: "Sport",
    image: "r3.jpg", photo: "2015 Yamaha YZF-R3 right.JPG", author: "Dennis Bratland",
    source: "https://commons.wikimedia.org/wiki/File:2015_Yamaha_YZF-R3_right.JPG", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A natural next chapter for Yamaha sport-bike fans. A smoother, bigger-feeling ride without going overboard.",
    best: "Your first proper sport-bike upgrade.", link: "https://sgbikemart.com.sg/motorcycles/yamaha/yzf-r3/"
  },
  {
    brand: "Kawasaki", model: "Ninja 400", licence: "2A", cc: "399 cc", type: "Sport",
    image: "ninja.jpg", photo: "Kawasaki Ninja 400 June 2022 001.jpg", author: "Kidfly182",
    source: "https://commons.wikimedia.org/wiki/File:Kawasaki_Ninja_400_June_2022_001.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Sharp styling and plenty of get-up-and-go, with a reputation for being approachable. Look for used examples.",
    best: "Sporty looks with everyday versatility.", link: "https://sgbikemart.com.sg/motorcycles/kawasaki/ninja-400-krt/"
  },
  {
    brand: "Royal Enfield", model: "Hunter 350", licence: "2A", cc: "349 cc", type: "Retro",
    image: "hunter.png", photo: "Hunter 350 side view India Model.png", author: "Pintu dasaundhi",
    source: "https://commons.wikimedia.org/wiki/File:Hunter_350_side_view_India_Model.png", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A laid-back, classic-looking roadster. Less about chasing speed, more about enjoying the ride there.",
    best: "Easygoing rides and old-school charm.", link: "https://sgbikemart.com.sg/motorcycles/royal%20enfield/royal-enfield-hunter-350/"
  },
  {
    brand: "Triumph", model: "Speed 400", licence: "2A", cc: "398 cc", type: "Retro",
    image: "speed.jpg", photo: "Triumph Speed 400.jpg", author: "Corvettec6r",
    source: "https://commons.wikimedia.org/wiki/File:Triumph_Speed_400.jpg", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", licenceName: "CC BY 4.0",
    description: "Classic roadster style with a modern feel. A handsome all-rounder for city trips and weekend escapes.",
    best: "A little premium charm without the bulk.", link: "https://sgbikemart.com.sg/listing/newbikes/model/triumph-speed-400/"
  },
  {
    brand: "Honda", model: "CB400 Super Four", licence: "2A", cc: "399 cc", type: "Street",
    image: "cb400.jpg", photo: "Honda CB400 Super Four.jpg", author: "Sunblock at English Wikipedia",
    source: "https://commons.wikimedia.org/wiki/File:Honda_CB400_Super_Four.jpg", licenceUrl: "https://commons.wikimedia.org/wiki/File:Honda_CB400_Super_Four.jpg", licenceName: "Public domain",
    description: "A Singapore 2A favourite with a smooth, composed character. Older Super Fours are used bikes, so condition matters.",
    best: "A classic all-rounder with a loyal following.", link: "https://sgbikemart.com.sg/motorcycles/Honda/honda-cb400-super-4-revo/"
  },
  {
    brand: "Yamaha", model: "MT-03", licence: "2A", cc: "321 cc", type: "Street",
    image: "mt03.jpg", photo: "Yamaha mt-03 in Dnipro.jpg", author: "Alex Blokha",
    source: "https://commons.wikimedia.org/wiki/File:Yamaha_mt-03_in_Dnipro.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "The R3's upright sibling: friendly, nimble and less tucked-in for everyday riding.",
    best: "A manageable first 2A street bike.", link: "https://sgbikemart.com.sg/motorcycles/yamaha/mt-03/"
  },
  {
    brand: "Yamaha", model: "XMAX 300", licence: "2A", cc: "292 cc", type: "Scooter",
    image: "xmax.jpg", photo: "2022 Yamaha XMAX 300 Connected.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2022_Yamaha_XMAX_300_Connected.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A bigger scooter for riders who want extra comfort, weather protection and room for their things.",
    best: "The practical upgrade for longer commutes.", link: "https://sgbikemart.com.sg/motorcycles/yamaha/xmax-300/"
  },
  {
    brand: "KTM", model: "390 Duke (373 cc)", licence: "2A", cc: "373 cc", type: "Street",
    image: "duke390.jpg", photo: "2015 KTM 390 Duke left.JPG", author: "Dennis Bratland",
    source: "https://commons.wikimedia.org/wiki/File:2015_KTM_390_Duke_left.JPG", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "An energetic older-generation Duke with sharp street-bike personality. Later 390 Dukes include a 399 cc version; check the exact bike.",
    best: "A lively used-bike upgrade.", link: "https://motovaultsg.com/2026/12/21/best-used-class-2a-bikes-singapore/"
  },
  {
    brand: "Kawasaki", model: "Z400", licence: "2A", cc: "399 cc", type: "Street",
    image: "z400.jpg", photo: "The frontview of Kawasaki Z400 mid-year 2019.jpg", author: "Tokumeigakarinoaoshima",
    source: "https://commons.wikimedia.org/wiki/File:The_frontview_of_Kawasaki_Z400_mid-year_2019.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Ninja 400 spirit in a more upright, stripped-back package. A nice middle ground between sporty and sensible.",
    best: "A street bike for commuting and weekend rides.", link: "https://sgbikemart.com.sg/motorcycles/kawasaki/z400/"
  },
  {
    brand: "Royal Enfield", model: "Classic 350 (349 cc)", licence: "2A", cc: "349 cc", type: "Retro",
    image: "classic.jpg", photo: "2022Classic350.jpg", author: "Billyinthedarbies",
    source: "https://commons.wikimedia.org/wiki/File:2022Classic350.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A relaxed roadster with old-school looks and a wonderfully unhurried vibe. This is the newer 349 cc version; earlier Classics can be 346 cc.",
    best: "Taking the scenic way home.", link: "https://sgbikemart.com.sg/listing/usedbike/model/royal-enfield-classic-350/"
  },
  {
    brand: "Honda", model: "Forza 350", licence: "2A", cc: "330 cc", type: "Scooter",
    image: "forza350.jpg", photo: "2020 Honda Forza 350.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2020_Honda_Forza_350.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A roomy, comfortable scooter with wind protection and useful storage. Think of it as a relaxed upgrade for longer commutes.",
    best: "Comfort-first daily riding.", link: "https://www.boonsiewhonda.com.sg/Models/forza-350"
  },
  {
    brand: "Honda", model: "CB400X", licence: "2A", cc: "399 cc", type: "Adventure",
    image: "cb400x.jpg", photo: "HONDA 400X 2013.jpg", author: "ウェルワィ",
    source: "https://commons.wikimedia.org/wiki/File:HONDA_400X_2013.jpg", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", licenceName: "CC BY 3.0",
    description: "An upright, adventure-styled all-rounder for everyday roads and longer trips. Check the history of used local examples.",
    best: "Commuting with weekend trips in mind.", link: "https://sgbikemart.com.sg/listing/usedbike/model/honda-cb400x/?page=1"
  },
  {
    brand: "Honda", model: "CB300R", licence: "2A", cc: "286 cc", type: "Retro",
    image: "cb300r.jpg", photo: "Honda CB300R - Mondial de l'Automobile de Paris 2018 - 001.jpg", author: "Thesupermat",
    source: "https://commons.wikimedia.org/wiki/File:Honda_CB300R_-_Mondial_de_l%27Automobile_de_Paris_2018_-_001.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A compact, light-feeling roadster with a modern-retro look. Local listings can be scarce, so check what's actually available.",
    best: "An uncomplicated, upright first 2A ride.", link: "https://sgbikemart.com.sg/motorcycles/Honda/honda-cb300r/"
  },
  {
    brand: "Kawasaki", model: "Versys-X 300", licence: "2A", cc: "296 cc", type: "Adventure",
    image: "versys300.jpg", photo: "Kawasaki Versys-X 300.jpg", author: "Sgroey",
    source: "https://commons.wikimedia.org/wiki/File:Kawasaki_Versys-X_300.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A taller, touring-minded small twin for riders who like an upright position. Used bikes are worth checking for seat fit and condition.",
    best: "Leisurely longer rides and carrying luggage.", link: "https://sgbikemart.com.sg/listing/usedbike/kawasaki-kawasaki-versys-x-300/24999/"
  },
  {
    brand: "KTM", model: "RC390 (373 cc)", licence: "2A", cc: "373 cc", type: "Sport",
    image: "rc390.jpg", photo: "2015 KTM RC390 right.JPG", author: "Dennis Bratland",
    source: "https://commons.wikimedia.org/wiki/File:2015_KTM_RC390_right.JPG", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A focused small sport bike with a more committed riding position. Look for the 373 cc version and check the specific model year.",
    best: "Sporty weekend rides.", link: "https://sgbikemart.com.sg/motorcycles/KTM/ktm-rc390/"
  },
  {
    brand: "Honda", model: "ADV350", licence: "2A", cc: "330 cc", type: "Scooter",
    image: "honda-adv350.jpg", photo: "2022 Honda ADV350.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2022_Honda_ADV350.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "The bigger ADV brings adventure-inspired style to a comfortable automatic commuter. Good to compare with the Forza 350.",
    best: "A roomy scooter with a rugged look.", link: "https://www.boonsiewhonda.com.sg/Models/adv350"
  },
  {
    brand: "Honda", model: "NX400", licence: "2A", cc: "399 cc", type: "Adventure",
    image: "cb400x.jpg", imageAlt: "2013 Honda 400X, an earlier related model, not the NX400", photoNote: "Photo: earlier related Honda 400X",
    photo: "HONDA 400X 2013.jpg", author: "ウェルワィ",
    source: "https://commons.wikimedia.org/wiki/File:HONDA_400X_2013.jpg", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", licenceName: "CC BY 3.0",
    description: "An upright adventure-styled all-rounder for commuting and trips. Compare it with the older CB400X and check seat height in person.",
    best: "A comfortable do-it-all upgrade.", link: "https://www.boonsiewhonda.com.sg/Models/NX400"
  },
  {
    brand: "Honda", model: "GB350S", licence: "2A", cc: "348 cc", type: "Retro",
    description: "A relaxed modern roadster with classic Honda style. A good one to sit on if you prefer a mellow ride over a sporty crouch.",
    best: "Everyday riding at an easy pace.", link: "https://www.boonsiewhonda.com.sg/Models/GB350s"
  },
  {
    brand: "Honda", model: "Forza 300", licence: "2A", cc: "279 cc", type: "Scooter",
    image: "honda-forza300.jpg", photo: "Honda Forza 300 ABS.jpg", author: "Corvettec6r",
    source: "https://commons.wikimedia.org/wiki/File:Honda_Forza_300_ABS.jpg", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", licenceName: "CC BY 4.0",
    description: "The earlier Forza offers wind protection and useful room for daily life. Compare used examples with the newer 350.",
    best: "Comfortable, automatic commuting.", link: "https://sgbikemart.com.sg/motorcycles/Honda/honda-forza-300/"
  },
  {
    brand: "Honda", model: "CBR400R (twin)", licence: "2A", cc: "399 cc", type: "Sport",
    image: "honda-cbr400r-2013.jpg", imageAlt: "2013 Honda CBR400R on display in Japan",
    photo: "Cbr400r2014.jpg", author: "ウェルワィ",
    source: "https://commons.wikimedia.org/wiki/File:Cbr400r2014.jpg", licenceUrl: "https://creativecommons.org/licenses/by/3.0/", licenceName: "CC BY 3.0",
    description: "A used parallel-twin sport bike with a relatively practical side. Check the generation carefully: older four-cylinder CBR400 models also exist.",
    best: "Sport-bike looks for everyday roads.", link: "https://sgbikemart.com.sg/listing/usedbike/model/honda-cbr400r/"
  },
  {
    brand: "Yamaha", model: "XMAX 250", licence: "2A", cc: "249 cc", type: "Scooter",
    image: "yamaha-xmax250.jpg", photo: "Yamaha XMAX 250 (front) parked near Masjid Nurul Ikhwaniyah - Jambi City, JA.jpg", author: "Firzafp",
    source: "https://commons.wikimedia.org/wiki/File:Yamaha_XMAX_250_(front)_parked_near_Masjid_Nurul_Ikhwaniyah_-_Jambi_City,_JA.jpg", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", licenceName: "CC BY 4.0",
    description: "An earlier XMAX option for comfortable, automatic commuting. Check the exact year and engine; it is not the 292 cc XMAX 300.",
    best: "Used maxi-scooter practicality.", link: "https://sgbikemart.com.sg/motorcycles/yamaha/xmax-250/"
  },
  {
    brand: "Vespa", model: "GTS 300 Super Tech", licence: "2A", cc: "278 cc", type: "Scooter",
    image: "vespa-gts300-hpe.jpg", imageAlt: "Vespa GTS 300 HPE, a related variant, not necessarily the Super Tech", photoNote: "Photo: related Vespa GTS 300 HPE",
    photo: "Vespa GTS 300 HPE.jpg", author: "Corvettec6r",
    source: "https://commons.wikimedia.org/wiki/File:Vespa_GTS_300_HPE.jpg", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", licenceName: "CC BY 4.0",
    description: "A larger Vespa that mixes classic scooter styling with a more substantial ride. Compare its size and storage with other maxi scooters.",
    best: "A stylish step up from a 2B scooter.", link: "https://sgbikemart.com.sg/motorcycles/vespa/gts-300-super-tech/"
  },
  {
    brand: "SYM", model: "Maxsym 400i", licence: "2A", cc: "399 cc", type: "Scooter",
    description: "A large comfort-first scooter with room for longer commutes. Used listings vary; check service history and support.",
    best: "A relaxed ride with luggage space.", link: "https://sgbikemart.com.sg/motorcycles/SYM/sym-maxsym-400i/"
  },
  {
    brand: "Royal Enfield", model: "Meteor 350", licence: "2A", cc: "349 cc", type: "Retro",
    image: "royal-enfield-meteor350.jpg", photo: "Royal Enfield Meteor 2021-3.jpg", author: "UliBe43",
    source: "https://commons.wikimedia.org/wiki/File:Royal_Enfield_Meteor_2021-3.jpg", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/", licenceName: "CC0 1.0",
    description: "A relaxed, low-slung cruiser-style ride for taking the scenic route. Try it alongside the Classic and Hunter to find your fit.",
    best: "An easygoing weekend cruise.", link: "https://sgbikemart.com.sg/listing/new/motorcycle/dealer/royal-enfield-royal-enfield-meteor-350/1083/"
  },
  {
    brand: "Royal Enfield", model: "Bullet 350 (349 cc)", licence: "2A", cc: "349 cc", type: "Retro",
    description: "A traditional-looking roadster made for an unhurried ride. This is the newer 349 cc model; older Bullets have different engines.",
    best: "Old-school looks and relaxed rides.", link: "https://www.royalenfield.com/content/dam/open-pdf/royal-enfield-bullet-350-technical-specifications-singapore.pdf"
  },
  {
    brand: "KTM", model: "390 Adventure (373 cc)", licence: "2A", cc: "373 cc", type: "Adventure",
    image: "ktm-390-adventure-r.jpg", imageAlt: "Newer KTM 390 Adventure R, not the earlier 373 cc Adventure", photoNote: "Photo: newer 390 Adventure R",
    photo: "KTM 390 Adventure R.jpg", author: "802xr",
    source: "https://commons.wikimedia.org/wiki/File:KTM_390_Adventure_R.jpg", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", licenceName: "CC BY 4.0",
    description: "An upright, travel-minded KTM for commuting and weekend escapes. This is the older 373 cc version; check the year and seat height.",
    best: "A lively ride with touring potential.", link: "https://sgbikemart.com.sg/motorcycles/KTM/ktm-390-adventure/"
  },
  {
    brand: "Suzuki", model: "Burgman 400 ABS", licence: "2A", cc: "400 cc", type: "Scooter",
    image: "suzuki-burgman400.jpg", imageAlt: "Older Suzuki Burgman 400; ABS specification not established", photoNote: "Photo: older Burgman 400, ABS unknown",
    photo: "Suzuki Burgman 400.JPG", author: "Gunnar Richter (Namenlos.net)",
    source: "https://commons.wikimedia.org/wiki/File:Suzuki_Burgman_400.JPG", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", licenceName: "CC BY-SA 3.0",
    description: "A large automatic scooter for comfort and weather protection. Used choice can be limited; confirm registered capacity. Photo shows an older Burgman 400.",
    best: "Comfort-focused longer commutes.", link: "https://sgbikemart.com.sg/motorcycles/Suzuki/suzuki-burgman-400-abs/"
  },
  {
    brand: "Honda", model: "Super Cub C70", licence: "2B", cc: "72 cc", type: "Underbone",
    image: "honda-c70.jpg", imageAlt: "1980 Honda C70 in the United States",
    photo: "1980 Honda C70.jpg", author: "Zach Klein",
    source: "https://commons.wikimedia.org/wiki/File:1980_Honda_C70.jpg", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", licenceName: "CC BY 2.0",
    description: "The original Cub character in an older, used-only package. Check each bike's registration and scheme: pre-July 2003 motorcycles generally face a 2028 phase-out unless exempt; Classic and Vintage schemes have restrictions. See the older-bike note below.",
    best: "A little piece of riding history.", link: "https://sgbikemart.com.sg/listing/usedbike/model/honda-c70/"
  },
  {
    brand: "Honda", model: "CB190X Tourism", licence: "2B", cc: "184 cc", type: "Adventure",
    description: "An upright, adventure-styled small bike to look for used. Check its history, mileage and parts support before committing.",
    best: "Everyday rides with touring style.", link: "https://sgbikemart.com.sg/listing/usedbike/honda-honda-cb190x-tourism/43280/"
  },
  {
    brand: "Zontes", model: "G200", licence: "2B", cc: "200 cc", type: "Retro",
    description: "A modern roadster with a round headlight and classic-inspired lines. Check local availability and servicing support.",
    best: "Retro looks with a modern twist.", link: "https://zontessg.com/model/g200/"
  },
  {
    brand: "Zontes", model: "GK200", licence: "2B", cc: "200 cc", type: "Retro",
    description: "A scrambler-styled alternative to the G200. Sit on both and see which shape feels more natural.",
    best: "A distinctive city ride.", link: "https://zontessg.com/model/gk200/"
  },
  {
    brand: "Zontes", model: "175V", licence: "2B", cc: "169 cc", type: "Scooter",
    description: "A sporty-looking automatic scooter for daily trips. Check local prices, support and available variants.",
    best: "An alternative automatic commuter.", link: "https://zontessg.com/model/175v/"
  },
  {
    brand: "CFMOTO", model: "150SC", licence: "2B", cc: "149 cc", type: "Scooter",
    image: "cfmoto-150sc-f.jpg", imageAlt: "CFMOTO 150SC-F, a related scooter, not the 150SC", photoNote: "Photo: related CFMOTO 150SC-F",
    photo: "CFMoto 150SC-F.jpg", author: "MotorideSA",
    source: "https://commons.wikimedia.org/wiki/File:CFMoto_150SC-F.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A city scooter with a sharp modern look. Compare the actual local specification and dealer support with familiar alternatives.",
    best: "Easy automatic commuting.", link: "https://sgbikemart.com.sg/motorcycles/cfmoto/150sc/"
  },
  {
    brand: "Benelli", model: "RFS150i", licence: "2B", cc: "149 cc", type: "Underbone",
    description: "A sporty manual underbone worth comparing with your Sniper. Local listings may be scarce; check parts and condition.",
    best: "A different take on the underbone.", link: "https://sgbikemart.com.sg/motorcycles/benelli/rfs150i/"
  },
  {
    brand: "Benelli", model: "TNT135", licence: "2B", cc: "134 cc", type: "Street",
    description: "A compact, playful small-wheeled bike. Check your fit in person and ask about local parts availability.",
    best: "Short rides with character.", link: "https://sgbikemart.com.sg/motorcycles/Benelli/Benelli%20TNT135/"
  },
  {
    brand: "Bajaj", model: "Pulsar NS200", licence: "2B", cc: "200 cc", type: "Street",
    image: "bajaj-pulsar-ns200.jpg", imageAlt: "Bajaj Pulsar 200 NS photographed in India",
    photo: "Bajaj Pulsar 200 NS.jpg", author: "25 Cents FC",
    source: "https://commons.wikimedia.org/wiki/File:Bajaj_Pulsar_200_NS.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", licenceName: "CC BY-SA 3.0",
    description: "An upright street bike and an alternative used commuter. Check the exact bike's servicing history and parts support.",
    best: "A practical manual street bike.", link: "https://sgbikemart.com.sg/listing/newbikes/model/bajaj-pulsar-ns200/"
  },
  {
    brand: "Zontes", model: "368G", licence: "2A", cc: "368 cc", type: "Scooter",
    image: "zontes-368g.jpg", imageAlt: "2024 Zontes 368G displayed in Thailand",
    photo: "2024 Zontes 368G.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2024_Zontes_368G.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A larger scooter with adventure-inspired styling. The photo shows a Thai-market example; check local trim and support.",
    best: "Scooter comfort with a rugged look.", link: "https://zontessg.com/model/368g/"
  },
  {
    brand: "Zontes", model: "368K", licence: "2A", cc: "368 cc", type: "Scooter",
    image: "zontes-368k.jpg", imageAlt: "2025 Zontes 368K in Thailand",
    photo: "2025 Zontes 368K.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2025_Zontes_368K.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A comfort-minded 368 scooter with a substantial presence. Photo shows a Thai-market example; check local trim and availability.",
    best: "A roomier automatic ride.", link: "https://zontessg.com/model/368k/"
  },
  {
    brand: "Zontes", model: "368D", licence: "2A", cc: "368 cc", type: "Scooter",
    image: "zontes-368d.jpg", imageAlt: "2025 Zontes 368D in Thailand",
    photo: "2025 Zontes 368D.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2025_Zontes_368D.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A city-minded member of the 368 family. The photo is from Thailand; compare local specifications and fit in person.",
    best: "An automatic step up for town.", link: "https://zontessg.com/model/368d/"
  },
  {
    brand: "Zontes", model: "368E", licence: "2A", cc: "368 cc", type: "Scooter",
    image: "zontes-368e.jpg", imageAlt: "2026 Zontes 368E ETC, an overseas variant", photoNote: "Photo: overseas 368E ETC",
    photo: "2026 Zontes 368E ETC.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2026_Zontes_368E_ETC.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A feature-minded 368 scooter for everyday comfort. The photo shows an overseas ETC variant; check local equipment.",
    best: "Comfort and automatic convenience.", link: "https://zontessg.com/model/368e/"
  },
  {
    brand: "CFMOTO", model: "250NK", licence: "2A", cc: "249 cc", type: "Street",
    description: "An upright street bike for a modest step beyond 2B. Local choice may be limited; check parts and dealer support.",
    best: "A manageable street-bike upgrade.", link: "https://sgbikemart.com.sg/motorcycles/cfmoto/250nk/"
  },
  {
    brand: "CFMOTO", model: "250SR", licence: "2A", cc: "249 cc", type: "Sport",
    description: "Sport-bike styling in a smaller 2A package. Check local availability, riding position and the exact variant.",
    best: "A sporty-looking first 2A.", link: "https://sgbikemart.com.sg/motorcycles/cfmoto/250sr/"
  },
  {
    brand: "Benelli", model: "TRK 251", licence: "2A", cc: "249 cc", type: "Adventure",
    description: "A touring-styled smaller bike with an upright stance. Local listings can be scarce, so check seat fit and support.",
    best: "Relaxed adventure styling.", link: "https://sgbikemart.com.sg/motorcycles/benelli/trk-251/"
  },
  {
    brand: "Bajaj", model: "Dominar 400", licence: "2A", cc: "373 cc", type: "Street",
    description: "A substantial street bike to consider used. Check the individual bike's history, condition and parts support.",
    best: "A different kind of everyday 2A.", link: "https://sgbikemart.com.sg/listing/usedbike/bajaj-bajaj-dominar-400/38201/"
  }
];

const list = document.querySelector("#bike-list");
const count = document.querySelector("#results-count");
const empty = document.querySelector("#empty-state");
const typeFilter = document.querySelector("#type-filter");
const brandFilter = document.querySelector("#brand-filter");
const classButtons = [...document.querySelectorAll("[data-class]")];
let selectedClass = "all";

function renderBikes() {
  const visible = bikes.filter(bike =>
    (selectedClass === "all" || bike.licence === selectedClass) &&
    (typeFilter.value === "all" || bike.type === typeFilter.value) &&
    (brandFilter.value === "all" || bike.brand === brandFilter.value)
  );
  list.innerHTML = visible.map(bike => `
    <article class="bike-row">
      <div class="bike-photo"><img src="assets/${bike.image || "photo-placeholder.svg"}" alt="${bike.image ? (bike.imageAlt || `${bike.brand} ${bike.model} motorcycle`) : `Photo unavailable for ${bike.brand} ${bike.model}`}" loading="lazy">${bike.photoNote ? `<span class="photo-note">${bike.photoNote}</span>` : ""}</div>
      <div class="bike-info"><span class="bike-number">CLASS ${bike.licence} / ${bike.brand.toUpperCase()}</span><h3>${bike.model}</h3><span class="bike-spec">${bike.cc} &nbsp;·&nbsp; ${bike.brand}</span></div>
      <div class="bike-description"><p>${bike.description}</p><strong>Good for:</strong> ${bike.best}</div>
      <div class="bike-category"><span class="style-pill">${bike.type} ↗</span><a href="${bike.link}" target="_blank" rel="noopener noreferrer" aria-label="Explore ${bike.brand} ${bike.model} sources (opens in a new tab)">Explore ↗</a></div>
    </article>`).join("");
  count.textContent = `SHOWING ${visible.length} OF ${bikes.length} BIKES`;
  empty.hidden = visible.length !== 0;
}

function setClass(value) {
  selectedClass = value;
  classButtons.forEach(button => {
    const active = button.dataset.class === value;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderBikes();
}

const themeToggle = document.querySelector("#theme-toggle");
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.querySelector(".theme-text").textContent = dark ? "Light mode" : "Dark mode";
}
themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("moto-theme", theme); } catch (_) {}
  updateThemeButton();
});
updateThemeButton();

const tickerToggle = document.querySelector("#ticker-toggle");
tickerToggle.addEventListener("click", () => {
  const paused = document.querySelector(".ticker").classList.toggle("paused");
  tickerToggle.setAttribute("aria-pressed", String(paused));
  tickerToggle.setAttribute("aria-label", paused ? "Play moving banner" : "Pause moving banner");
  tickerToggle.innerHTML = paused ? 'Play <span aria-hidden="true">▶</span>' : 'Pause <span aria-hidden="true">Ⅱ</span>';
});

const pageLinks = [...document.querySelectorAll(".page-nav [data-section]")];
function updatePageNav() {
  let current = "top";
  const threshold = Math.min(window.innerHeight * 0.3, 180);
  pageLinks.forEach(link => {
    const section = document.getElementById(link.dataset.section);
    if (section && section.getBoundingClientRect().top <= threshold) current = link.dataset.section;
  });
  pageLinks.forEach(link => {
    const active = link.dataset.section === current;
    link.classList.toggle("current", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updatePageNav, { passive: true });
window.addEventListener("resize", updatePageNav);
updatePageNav();

const sectionScrollToggle = document.querySelector("#section-scroll-toggle");
const sectionMotionToggle = document.querySelector("#section-motion-toggle");
const reducedMotionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let sectionScrollEnabled = true;
let motionPreference = null;
try { sectionScrollEnabled = localStorage.getItem("moto-section-scroll") !== "off"; } catch (_) {}
try { motionPreference = localStorage.getItem("moto-scroll-animation"); } catch (_) {}
let sectionMotionEnabled = motionPreference === null ? !reducedMotionPreference.matches : motionPreference === "on";
function updateSectionScrollToggle() {
  const state = sectionScrollEnabled ? "on" : "off";
  sectionScrollToggle.textContent = `Section scroll: ${state}`;
  sectionScrollToggle.setAttribute("aria-pressed", String(sectionScrollEnabled));
  sectionScrollToggle.setAttribute("aria-label", `Section scrolling is ${state}; turn ${sectionScrollEnabled ? "off" : "on"}`);
  const motionState = sectionMotionEnabled ? "on" : "off";
  sectionMotionToggle.textContent = `Motion: ${motionState}`;
  sectionMotionToggle.setAttribute("aria-pressed", String(sectionMotionEnabled));
  sectionMotionToggle.setAttribute("aria-label", `Section scroll animation is ${motionState}; turn ${sectionMotionEnabled ? "off" : "on"}`);
  sectionMotionToggle.disabled = !sectionScrollEnabled;
}
sectionScrollToggle.addEventListener("click", () => {
  sectionScrollEnabled = !sectionScrollEnabled;
  if (!sectionScrollEnabled) cancelSectionAnimation();
  try { localStorage.setItem("moto-section-scroll", sectionScrollEnabled ? "on" : "off"); } catch (_) {}
  updateSectionScrollToggle();
});
sectionMotionToggle.addEventListener("click", () => {
  sectionMotionEnabled = !sectionMotionEnabled;
  motionPreference = sectionMotionEnabled ? "on" : "off";
  if (!sectionMotionEnabled) cancelSectionAnimation();
  try { localStorage.setItem("moto-scroll-animation", motionPreference); } catch (_) {}
  updateSectionScrollToggle();
});
reducedMotionPreference.addEventListener("change", event => {
  if (motionPreference === null) {
    sectionMotionEnabled = !event.matches;
    if (!sectionMotionEnabled) cancelSectionAnimation();
    updateSectionScrollToggle();
  }
});
updateSectionScrollToggle();

let wheelBurst = false;
let wheelTimer;
let animationFrame = null;
function cancelSectionAnimation() {
  if (animationFrame !== null) cancelAnimationFrame(animationFrame);
  animationFrame = null;
}
function scrollToSection(target) {
  cancelSectionAnimation();
  if (!sectionMotionEnabled) {
    window.scrollTo({ top: target, behavior: "instant" });
    return;
  }
  const start = window.scrollY;
  let startTime;
  function animate(time) {
    if (startTime === undefined) startTime = time;
    const progress = Math.min((time - startTime) / 700, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    window.scrollTo({ top: start + (target - start) * eased, behavior: "instant" });
    animationFrame = progress < 1 ? requestAnimationFrame(animate) : null;
  }
  animationFrame = requestAnimationFrame(animate);
}
window.addEventListener("keydown", event => {
  if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) cancelSectionAnimation();
});
window.addEventListener("pointerdown", cancelSectionAnimation, { passive: true });
window.addEventListener("wheel", event => {
  const targetElement = event.target instanceof Element ? event.target : document.body;
  if (!sectionScrollEnabled || window.innerWidth < 1024 || !event.cancelable ||
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
      !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
      targetElement.closest("select, input, textarea, [contenteditable='true']")) return;

  for (let element = targetElement; element && element !== document.body; element = element.parentElement) {
    const overflow = getComputedStyle(element).overflowY;
    if (/(auto|scroll)/.test(overflow) && element.scrollHeight > element.clientHeight &&
        ((event.deltaY < 0 && element.scrollTop > 0) ||
         (event.deltaY > 0 && element.scrollTop + element.clientHeight < element.scrollHeight - 1))) return;
  }

  const position = window.scrollY;
  const listTop = document.querySelector("#bikes").getBoundingClientRect().top + position;
  if ((event.deltaY > 0 && position >= listTop - 8) ||
      (event.deltaY < 0 && position > listTop + 8)) return;

  const points = [
    { top: 0, content: document.querySelector(".hero") },
    ...[
      ["#licences", ".licence-footnote"],
      ["#journey", ".journey-sources"],
      ["#buying", ".editorial-layout"],
      ["#best-part", ".closing-banner"],
      ["#bikes", null]
    ].map(([selector, content]) => ({
      top: document.querySelector(selector).getBoundingClientRect().top + position,
      content: content ? document.querySelector(content) : null
    }))
  ];
  const forward = event.deltaY > 0;
  const destinationIndex = forward
    ? points.findIndex(point => point.top > position + 8)
    : points.findLastIndex(point => point.top < position - 8);
  if (destinationIndex < 0) return;

  event.preventDefault();
  if (!wheelBurst && animationFrame === null) {
    const destination = points[destinationIndex].top;
    const height = window.innerHeight;
    const section = points[forward ? destinationIndex - 1 : destinationIndex];
    const visibleBottom = (forward ? position : section.top) + height;
    const contentBottom = section.content ? section.content.getBoundingClientRect().bottom + position : Infinity;
    const target = Math.abs(destination - position) <= height + 1 || contentBottom <= visibleBottom - 16
      ? destination
      : forward ? position + height * 0.88 : position - height * 0.88;
    scrollToSection(target);
  }
  wheelBurst = true;
  clearTimeout(wheelTimer);
  wheelTimer = setTimeout(() => { wheelBurst = false; }, 250);
}, { passive: false });

classButtons.forEach(button => button.addEventListener("click", () => setClass(button.dataset.class)));
typeFilter.addEventListener("change", renderBikes);
brandFilter.addEventListener("change", renderBikes);
document.querySelector("#reset-filters").addEventListener("click", () => {
  typeFilter.value = "all";
  brandFilter.value = "all";
  setClass("all");
  classButtons[0].focus();
});

document.querySelector("#photo-credits").innerHTML = bikes.filter(bike => bike.image).map(bike =>
  `<li><a href="${bike.source}" target="_blank" rel="noopener noreferrer">${bike.photo}</a> by ${bike.author}, <a href="${bike.licenceUrl}" target="_blank" rel="noopener noreferrer">${bike.licenceName}</a>.</li>`
).join("");
renderBikes();

/* ==========================================================================
   SINHAURA TRAVELS — Structured Content Dataset
   Easy to update: destinations, services, and curated tour experiences.
   Note: No fixed prices, durations, or fabricated reviews are included.
   ========================================================================== */

window.SINHAURA_DATA = {
  whatsappBase: "https://wa.me/94701001078",
  email: "sinhauratravels@gmail.com",

  services: [
    {
      id: "private-transportation",
      tag: "Transport Partners",
      title: "Private Transportation",
      image: "assets/images/service-transport.jpg",
      alt: "Comfortable private touring vehicle arranged for travel across Sri Lanka",
      description:
        "Arrange comfortable, air-conditioned private transportation throughout Sri Lanka, tailored to your group size, luggage, and route.",
      items: [
        "Sedan cars & Hybrid cars (couples & solo guests)",
        "SUVs (added comfort & highland clearance)",
        "Standard vans (small families & friends)",
        "KDH flat-roof vans (spacious touring parties)",
        "KDH high-roof vans (larger groups & extra luggage)"
      ],
      note:
        "Arranged through available vehicles and trusted Sri Lankan transport partners according to your requirements."
    },
    {
      id: "custom-tour-planning",
      tag: "Bespoke Itineraries",
      title: "Custom Tour Planning",
      image: "assets/images/dest-polonnaruwa.jpg",
      alt: "Ancient heritage site in Sri Lanka curated within a custom tour itinerary",
      description:
        "Personalised, flexible Sri Lanka itineraries thoughtfully paced around your interests, season, and preferred travel rhythm.",
      items: [
        "Planned around your exact travel dates",
        "Sized for your number of travellers",
        "Shaped by cultural, coastal, or wildlife interests",
        "Paced to your preferred travel duration",
        "Tailored transparently to your budget"
      ],
      note: "Every itinerary is crafted individually — never a rigid, one-size-fits-all bus schedule."
    },
    {
      id: "accommodation-assistance",
      tag: "Handpicked Stays",
      title: "Accommodation Assistance",
      image: "assets/images/service-hotel.jpg",
      alt: "Tropical Sri Lankan resort pool surrounded by coconut palms",
      description:
        "Independent guidance to help you select comfortable, well-located stays that match your route and personal taste.",
      items: [
        "Charismatic boutique hotels & heritage villas",
        "Quality mid-range & luxury hotels",
        "Warm, welcoming local guesthouses",
        "Southern & Eastern coast beach resorts",
        "Clean, reliable budget accommodation"
      ],
      note: "We recommend stays suited to your route so you spend more time enjoying Sri Lanka and less time in transit."
    },
    {
      id: "airport-transfers",
      tag: "Seamless Arrivals",
      title: "Airport Transfers",
      image: "assets/images/service-airport.jpg",
      alt: "Bandaranaike International Airport in Katunayake, Sri Lanka",
      description:
        "Reliable airport pickup and drop-off arrangements from Bandaranaike International Airport (CMB) to any destination on the island.",
      items: [
        "Meet-and-greet arrival coordination",
        "Direct transfers to Negombo, Colombo, Kandy, Sigiriya, or Galle",
        "Coordinated departure drop-offs aligned with flight times",
        "Vehicle sizing matched to passengers and luggage"
      ],
      note: "Begin and end your Sri Lankan holiday calmly, with clear communication before you land."
    },
    {
      id: "wildlife-safaris",
      tag: "National Parks",
      title: "Wildlife Safaris",
      image: "assets/images/dest-yala.jpg",
      alt: "Sri Lankan leopards resting on mossy rocks in their natural habitat",
      description:
        "Arrange unforgettable 4x4 safari excursions across Sri Lanka’s premier national parks with knowledgeable local trackers.",
      items: [
        "Yala National Park — famed for leopards & coastal wilderness",
        "Udawalawe National Park — renowned for wild elephant herds",
        "Minneriya National Park — seasonal reservoir elephant gatherings",
        "Kaudulla National Park — serene lakeside wildlife viewing",
        "Hurulu Eco Park — dry-zone forest elephant corridors"
      ],
      note: "Park selection is recommended seasonally so you visit where wildlife viewing conditions are strongest."
    },
    {
      id: "local-experiences",
      tag: "Authentic Culture",
      title: "Local Experiences & Activities",
      image: "assets/images/service-cooking.jpg",
      alt: "Authentic Sri Lankan rice and curry dishes served in traditional style",
      description:
        "Connect deeply with everyday Sri Lankan life, culinary heritage, scenic landscapes, and coastal wonders.",
      items: [
        "Sigiriya village tours & traditional Sri Lankan cooking experiences",
        "Kandyan cultural shows & historical sightseeing",
        "Scenic hill-country train journeys, hiking, trekking & waterfalls",
        "Tropical beach experiences & seasonal whale-watching arrangements"
      ],
      note: "Activities are woven smoothly into your private route with flexible timing."
    }
  ],

  destinations: [
    // CULTURAL TRIANGLE
    {
      id: "sigiriya",
      region: "cultural-triangle",
      regionLabel: "Cultural Triangle",
      name: "Sigiriya",
      image: "assets/images/dest-sigiriya.jpg",
      alt: "Carved Lion's Paw stone gateway at Sigiriya Rock Fortress in Sri Lanka",
      description:
        "Sri Lanka’s iconic 5th-century rock citadel rising dramatically above royal water gardens, frescoes, and surrounding dry-zone forests.",
      attractions: "Lion Rock Fortress, Lion’s Paw Terrace, Royal Water Gardens, Pidurangala Sunrise View"
    },
    {
      id: "dambulla",
      region: "cultural-triangle",
      regionLabel: "Cultural Triangle",
      name: "Dambulla",
      image: "assets/images/dest-dambulla.jpg",
      alt: "Ancient rock cave temples at Dambulla in morning light, Sri Lanka",
      description:
        "Home to Sri Lanka’s largest and best-preserved cave temple complex, filled with serene Buddha statues and intricate centuries-old ceiling murals.",
      attractions: "Dambulla Royal Cave Temple (UNESCO), Golden Temple, Spice Gardens, Ibbankatuwa Megalithic Tombs"
    },
    {
      id: "anuradhapura",
      region: "cultural-triangle",
      regionLabel: "Cultural Triangle",
      name: "Anuradhapura",
      image: "assets/images/dest-anuradhapura.jpg",
      alt: "Illuminated white Ruwanwelisaya stupa at dusk in Anuradhapura, Sri Lanka",
      description:
        "The island’s first ancient capital, where towering white stupas, sacred Bodhi shrines, and tranquil monasteries preserve over two millennia of heritage.",
      attractions: "Sri Maha Bodhi, Ruwanwelisaya Dagoba, Jetavanaramaya, Abhayagiri Monastery, Isurumuniya"
    },
    {
      id: "polonnaruwa",
      region: "cultural-triangle",
      regionLabel: "Cultural Triangle",
      name: "Polonnaruwa",
      image: "assets/images/dest-polonnaruwa.jpg",
      alt: "Polonnaruwa Vatadage circular ancient relic house in Sri Lanka",
      description:
        "A remarkably preserved medieval royal city set amidst tranquil parkland and ancient reservoirs, ideal for unhurried cultural exploration.",
      attractions: "Polonnaruwa Vatadage, Gal Vihara Rock Sculptures, Royal Palace Ruins, Parakrama Samudra"
    },

    // HILL COUNTRY
    {
      id: "kandy",
      region: "hill-country",
      regionLabel: "Hill Country",
      name: "Kandy",
      image: "assets/images/dest-kandy.jpg",
      alt: "Temple of the Sacred Tooth Relic beside Kandy Lake, Sri Lanka",
      description:
        "Sri Lanka’s cultural capital nestled around a serene mountain lake, celebrated for royal heritage, botanical gardens, and evening cultural performances.",
      attractions: "Temple of the Sacred Tooth Relic, Kandy Lake, Peradeniya Royal Botanical Gardens, Kandyan Dance"
    },
    {
      id: "nuwara-eliya",
      region: "hill-country",
      regionLabel: "Hill Country",
      name: "Nuwara Eliya",
      image: "assets/images/dest-nuwara-eliya.jpg",
      alt: "Emerald highland tea estates around Nuwara Eliya, Sri Lanka",
      description:
        "A cool-climate mountain retreat known as ‘Little England’, framed by misty peaks, colonial-era architecture, lakes, and waterfall valleys.",
      attractions: "Gregory Lake, Hakgala Botanical Garden, Victoria Park, Horton Plains & World’s End"
    },
    {
      id: "ella",
      region: "hill-country",
      regionLabel: "Hill Country",
      name: "Ella",
      image: "assets/images/dest-ella.jpg",
      alt: "Blue highland train crossing Nine Arch Bridge in Ella, Sri Lanka",
      description:
        "A beloved highland village famous for dramatic mountain gaps, stone railway viaducts, lush tea ridges, and rewarding scenic treks.",
      attractions: "Nine Arch Bridge, Little Adam’s Peak, Ella Rock, Ravana Falls, Scenic Hill-Country Train"
    },
    {
      id: "haputale",
      region: "hill-country",
      regionLabel: "Hill Country",
      name: "Haputale",
      image: "assets/images/dest-haputale.jpg",
      alt: "Mountain ridge sunrise view from Lipton's Seat near Haputale, Sri Lanka",
      description:
        "Perched along a dramatic southern escarpment above the clouds, offering quiet mountain roads, historic tea estates, and sweeping coastal-to-highland vistas.",
      attractions: "Lipton’s Seat, Dambatenne Tea Factory, Adisham Bungalow, Bambarakanda Falls"
    },
    {
      id: "nuwara-eliya-tea",
      region: "hill-country",
      regionLabel: "Hill Country",
      name: "Nuwara Eliya Tea Plantations",
      image: "assets/images/dest-tea-plantations.jpg",
      alt: "Tea pluckers walking through manicured green tea bushes in Nuwara Eliya",
      description:
        "Explore working Ceylon tea estates carpeting the central highlands, with guided factory visits and fresh single-origin tastings overlooking misty slopes.",
      attractions: "Historic Tea Estates, Guided Leaf-to-Cup Tours, Ceylon Tea Tastings, Highland Viewpoints"
    },

    // WILDLIFE
    {
      id: "yala",
      region: "wildlife",
      regionLabel: "Wildlife",
      name: "Yala National Park",
      image: "assets/images/dest-yala.jpg",
      alt: "Sri Lankan leopards resting beside mossy rocks in wilderness",
      description:
        "Sri Lanka’s most celebrated wildlife reserve combining coastal lagoons, scrub forest, and granite outcrops — renowned worldwide for Sri Lankan leopard sightings.",
      attractions: "Sri Lankan Leopard, Sloth Bear, Asian Elephants, Spotted Deer & Birdlife"
    },
    {
      id: "udawalawe",
      region: "wildlife",
      regionLabel: "Wildlife",
      name: "Udawalawe National Park",
      image: "assets/images/dest-udawalawe.jpg",
      alt: "Herd of wild Asian elephants grazing on sunlit Udawalawe plains",
      description:
        "Open savannah grasslands bordering a scenic reservoir, offering consistently rewarding year-round encounters with wild elephant herds and calves.",
      attractions: "Wild Elephant Herds, Elephant Transit Home, Udawalawe Reservoir, Raptors & Waterbirds"
    },
    {
      id: "minneriya",
      region: "wildlife",
      regionLabel: "Wildlife",
      name: "Minneriya",
      image: "assets/images/dest-minneriya.jpg",
      alt: "Large herd of wild elephants gathering beside Minneriya tank in Sri Lanka",
      description:
        "Centered on an ancient 3rd-century reservoir in the Cultural Triangle, famous during the dry season for ‘The Gathering’ of wild Asian elephants.",
      attractions: "Minneriya Tank, Seasonal Elephant Gathering, Sambar Deer, Painted Storks & Pelicans"
    },
    {
      id: "kaudulla",
      region: "wildlife",
      regionLabel: "Wildlife",
      name: "Kaudulla",
      image: "assets/images/dest-kaudulla.jpg",
      alt: "Wild elephants at the waterhole in Kaudulla National Park, Sri Lanka",
      description:
        "A serene wildlife corridor linking Minneriya and Somawathiya, prized for uncrowded lakeside safaris and vibrant sunset elephant herds.",
      attractions: "Kaudulla Reservoir, Migratory Elephant Corridors, Eagles & Wetland Birdlife"
    },

    // SOUTHERN COAST
    {
      id: "galle",
      region: "southern-coast",
      regionLabel: "Southern Coast",
      name: "Galle",
      image: "assets/images/dest-galle.jpg",
      alt: "Historic white Galle Fort Lighthouse framed by coconut palms in Sri Lanka",
      description:
        "A living UNESCO World Heritage sea fortress blending 17th-century Dutch ramparts, cobblestone lanes, boutique galleries, and oceanfront cafes.",
      attractions: "Galle Dutch Fort & Ramparts, Galle Lighthouse, Maritime Museum, Boutique Shopping"
    },
    {
      id: "mirissa",
      region: "southern-coast",
      regionLabel: "Southern Coast",
      name: "Mirissa",
      image: "assets/images/dest-mirissa.jpg",
      alt: "View across coconut palms towards Mirissa bay on Sri Lanka's south coast",
      description:
        "A golden crescent bay framed by palm headlands, celebrated for relaxed seaside dining and seasonal offshore whale-watching excursions.",
      attractions: "Coconut Tree Hill, Parrot Rock, Seasonal Whale Watching, Secret Beach Cove"
    },
    {
      id: "weligama",
      region: "southern-coast",
      regionLabel: "Southern Coast",
      name: "Weligama",
      image: "assets/images/dest-weligama.jpg",
      alt: "Traditional wooden fishing boats moored along Weligama beach, Sri Lanka",
      description:
        "A sweeping sheltered bay ideal for gentle beginner surfing, coastal walks, and observing southern Sri Lanka’s enduring maritime traditions.",
      attractions: "Weligama Bay Surf Breaks, Taprobane Island View, Traditional Stilt Fishing Heritage"
    },
    {
      id: "unawatuna",
      region: "southern-coast",
      regionLabel: "Southern Coast",
      name: "Unawatuna",
      image: "assets/images/dest-unawatuna.jpg",
      alt: "Turquoise Indian Ocean water and palm tree along Unawatuna coast",
      description:
        "Just minutes from Galle Fort, a sheltered reef-protected bay offering calm swimming waters, coastal shrines, and easy hillside walks.",
      attractions: "Unawatuna Main Bay, Jungle Beach, Japanese Peace Pagoda, Rumassala Sanctuary"
    },
    {
      id: "hiriketiya",
      region: "southern-coast",
      regionLabel: "Southern Coast",
      name: "Hiriketiya",
      image: "assets/images/dest-hiriketiya.jpg",
      alt: "Aerial view of coastal boats along southern Sri Lankan sandy shoreline",
      description:
        "An intimate horseshoe cove tucked behind lush tropical foliage, loved by European travellers for laid-back boutique stays and clean ocean swells.",
      attractions: "Horseshoe Surfing Cove, Dickwella Beach, Coastal Yoga & Boutique Cafes"
    },
    {
      id: "tangalle",
      region: "southern-coast",
      regionLabel: "Southern Coast",
      name: "Tangalle",
      image: "assets/images/dest-tangalle.jpg",
      alt: "Golden hour along Goyambokka rocky headland and palms in Tangalle",
      description:
        "Sweeping, tranquil golden beaches backed by coconut groves and dramatic rocky coves — ideal for peaceful coastal rest after inland touring.",
      attractions: "Goyambokka & Silent Beach, Rekawa Turtle Conservation Coast, Mulgirigala Rock Temple"
    },

    // EASTERN COAST
    {
      id: "trincomalee",
      region: "eastern-coast",
      regionLabel: "Eastern Coast",
      name: "Trincomalee",
      image: "assets/images/dest-trincomalee.jpg",
      alt: "Sacred Hindu cliff-top architecture at Koneswaram in Trincomalee",
      description:
        "One of the world’s finest natural harbours, combining historic coastal fortresses, sacred cliff-top temples, and calm East Coast summer seas.",
      attractions: "Koneswaram Temple & Swami Rock, Fort Frederick, Natural Harbour, Uppuveli Beach"
    },
    {
      id: "nilaveli",
      region: "eastern-coast",
      regionLabel: "Eastern Coast",
      name: "Nilaveli",
      image: "assets/images/dest-nilaveli.jpg",
      alt: "Clear turquoise waters and granite shores of Pigeon Island off Nilaveli",
      description:
        "Long stretches of powdery pale sand overlooking crystalline turquoise waters, serving as the gateway to Pigeon Island’s coral reef sanctuary.",
      attractions: "Nilaveli White-Sand Beach, Pigeon Island National Park Snorkelling, Calm Summer Waters"
    },
    {
      id: "pasikuda",
      region: "eastern-coast",
      regionLabel: "Eastern Coast",
      name: "Pasikuda",
      image: "assets/images/dest-pasikuda.jpg",
      alt: "Calm shallow bay shoreline at Pasikuda on Sri Lanka's eastern coast",
      description:
        "Famous for one of Sri Lanka’s shallowest, calmest reef-sheltered bays, offering serene resort relaxation during the dry eastern season.",
      attractions: "Shallow Turquoise Bay, Kalkudah Beach, Snorkelling & Unhurried Beachfront Stays"
    },
    {
      id: "arugam-bay",
      region: "eastern-coast",
      regionLabel: "Eastern Coast",
      name: "Arugam Bay",
      image: "assets/images/dest-arugam-bay.jpg",
      alt: "Peaceful golden-hour lagoon landscape near Arugam Bay, Sri Lanka",
      description:
        "A laid-back East Coast enclave celebrated internationally for right-hand point breaks, serene mangrove lagoons, and nearby wild coastal parks.",
      attractions: "Main Point Surf Break, Pottuvil Lagoon Safari, Kudumbigala & Kumana National Park"
    }
  ],

  experiences: [
    {
      id: "complete-island-tour",
      featured: true,
      badge: "Signature Custom Journey",
      title: "Complete Sri Lanka Island Tour",
      image: "assets/images/hero-sigiriya.jpg",
      alt: "Panoramic golden sunrise over Sigiriya Lion Rock in Sri Lanka",
      description:
        "An all-encompassing bespoke route uniting the Cultural Triangle’s ancient kingdoms, misty hill-country tea trails, a private national park safari, and relaxing days along the Southern or Eastern coast.",
      destinations: ["Sigiriya", "Kandy", "Nuwara Eliya", "Ella", "Yala National Park", "Galle", "Mirissa"]
    },
    {
      id: "cultural-discovery",
      featured: false,
      badge: "Ancient Kingdoms",
      title: "Sri Lanka Cultural Discovery",
      image: "assets/images/dest-anuradhapura.jpg",
      alt: "Sacred Ruwanwelisaya stupa in Anuradhapura illuminated at dusk",
      description:
        "Journey through Sri Lanka’s UNESCO-listed heritage cities — exploring sacred stupas, royal stone palaces, cave sanctuaries, and living village traditions with local insight.",
      destinations: ["Anuradhapura", "Polonnaruwa", "Sigiriya", "Dambulla", "Kandy"]
    },
    {
      id: "sigiriya-dambulla-heritage",
      featured: false,
      badge: "Heritage & Village Life",
      title: "Sigiriya and Dambulla Heritage Tour",
      image: "assets/images/dest-dambulla.jpg",
      alt: "Dambulla Royal Cave Temple cliffs in golden morning light",
      description:
        "Ascend the iconic Lion Rock Fortress, explore the painted sanctuaries of Dambulla Cave Temple, and experience authentic rural village cooking and countryside hospitality.",
      destinations: ["Sigiriya", "Dambulla", "Minneriya"]
    },
    {
      id: "kandy-hill-country",
      featured: false,
      badge: "Tea & Culture",
      title: "Kandy and Hill Country Escape",
      image: "assets/images/dest-nuwara-eliya.jpg",
      alt: "Misty green highland tea estates in Nuwara Eliya, Sri Lanka",
      description:
        "Travel from Kandy’s sacred lakeside heritage into the cool emerald highlands of Nuwara Eliya, tasting single-origin Ceylon tea amidst mountain waterfalls.",
      destinations: ["Kandy", "Nuwara Eliya", "Nuwara Eliya Tea Plantations"]
    },
    {
      id: "ella-mountain-adventure",
      featured: false,
      badge: "Scenic Highlands",
      title: "Ella Mountain Adventure",
      image: "assets/images/dest-ella.jpg",
      alt: "Scenic mountain railway crossing Nine Arch Bridge in Ella",
      description:
        "Experience Sri Lanka’s legendary hill-country train ride, hike panoramic tea ridges around Ella and Haputale, and unwind amid misty valley viewpoints.",
      destinations: ["Ella", "Haputale", "Nuwara Eliya"]
    },
    {
      id: "wildlife-safari-experience",
      featured: false,
      badge: "Nature & Tracking",
      title: "Wildlife Safari Experience",
      image: "assets/images/dest-udawalawe.jpg",
      alt: "Wild Asian elephant herd grazing across Udawalawe grasslands",
      description:
        "Pair private 4x4 safaris in Yala, Udawalawe, Minneriya, or Kaudulla — thoughtfully timed to the season for rewarding sightings of elephants, leopards, and rich birdlife.",
      destinations: ["Yala National Park", "Udawalawe National Park", "Minneriya", "Kaudulla"]
    },
    {
      id: "southern-coast-beach",
      featured: false,
      badge: "Indian Ocean Retreat",
      title: "Southern Coast and Beach Holiday",
      image: "assets/images/dest-galle.jpg",
      alt: "Galle Dutch Fort Lighthouse overlooking the Southern Coast",
      description:
        "Discover historic Galle Dutch Fort, unwind on the palm-fringed bays of Mirissa, Unawatuna, Hiriketiya, and Tangalle, with seasonal whale-watching options.",
      destinations: ["Galle", "Unawatuna", "Weligama", "Mirissa", "Hiriketiya", "Tangalle"]
    }
  ]
};

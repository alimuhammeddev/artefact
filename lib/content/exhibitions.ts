import type { Exhibition } from "./types";
import { unsplash } from "./media";

export const exhibitions: Exhibition[] = [
  {
    slug: "beyond-the-ancient-world",
    title: "Beyond the Ancient World",
    subtitle: "Power, Devotion and the Human Form, 3000 – 500 BCE",
    category: "Archaeology",
    status: "current",
    featured: true,
    startDate: "2026-10-02",
    endDate: "2027-04-18",
    location: "Level 1 · Galleries 1 – 3",
    image: {
      src: unsplash("1539650116574-8efeb43e2750"),
      alt: "The pyramids of Giza rising from pale desert sand under a soft pink sky",
      position: "50% 60%",
    },
    excerpt:
      "From Sumerian temples to the sanctuaries of Archaic Athens, a journey through the first images of kings, gods and worshippers.",
    overview: [
      "Five thousand years ago, along the rivers of Mesopotamia and Egypt, people began to carve stone into figures that would outlast them. Beyond the Ancient World brings together sculpture, seals and ceremonial vessels from the first great civilisations to ask a simple question: why did these societies need images of the human form?",
      "The exhibition moves from the wide-eyed worshippers of Sumer to the colossal sphinx of the pharaoh Hatshepsut, and ends with the earliest marble youths of Greece — figures whose stiff, striding pose reveals a direct conversation with Egypt.",
      "Rather than presenting antiquity as a sequence of empires, the galleries are arranged around shared human acts: praying, ruling, competing and remembering.",
    ],
    curatorial: {
      quote:
        "These objects were not made to be looked at in a museum. They were made to act — to pray, to protect, to proclaim. Our task is to restore some of that urgency.",
      curator: "Dr Amara Okafor",
      role: "Curator of Ancient Civilisations",
      body: [
        "Many of the works in this exhibition were found broken, buried or deliberately defaced. The sphinx of Hatshepsut was smashed and thrown into a quarry after her death; the Sumerian worshippers were buried in a pit beneath a temple floor. Their survival is part of their story.",
        "We have paired monumental sculpture with objects small enough to hold in a hand — a cylinder seal, a faience sphinx — to show how the same ideas about power and devotion moved between scales, materials and audiences.",
      ],
    },
    facts: [
      { label: "Objects", value: "64 works from 9 lenders" },
      { label: "Duration", value: "Allow 75 minutes" },
      { label: "Audio guide", value: "Free on the Artefact app" },
    ],
    artefacts: [
      "sphinx-of-hatshepsut",
      "standing-male-worshiper",
      "sphinx-of-amenhotep-iii",
      "marble-kouros",
      "panathenaic-prize-amphora",
      "akkadian-cylinder-seal",
    ],
    admission: "£18 · Concessions £12 · Under 16s and Members free",
  },
  {
    slug: "the-art-of-human-expression",
    title: "The Art of Human Expression",
    subtitle: "Faces, Gestures and Feeling across Five Centuries",
    category: "Fine Art",
    status: "current",
    startDate: "2026-09-12",
    endDate: "2027-02-28",
    location: "Level 3 · Galleries 13 – 15",
    image: {
      src: unsplash("1554907984-15263bfd63bd"),
      alt: "Gilded frames hung salon-style on a deep red gallery wall",
      position: "50% 40%",
    },
    excerpt:
      "How have artists captured joy, concentration, grief and grace? An exhibition about the body as a vessel for emotion.",
    overview: [
      "A ballet student waiting for her turn. Farmworkers lost in a game of cards. A ceramic figure from ancient Veracruz, arms thrown wide in laughter. The Art of Human Expression gathers paintings, sculpture and photographs that turn human feeling into form.",
      "Across five rooms, the exhibition follows expressions from the most public — performance, celebration — to the most private: absorption, fatigue and introspection. Works from different centuries and continents hang side by side, inviting comparisons that cross the usual boundaries of art history.",
    ],
    curatorial: {
      quote:
        "We tend to think of art history as a history of styles. This exhibition proposes a history of attention — of artists looking very closely at other people.",
      curator: "Julien Marchetti",
      role: "Senior Curator, Modern Art",
      body: [
        "Degas, Cézanne and Julia Margaret Cameron shared few beliefs about art, yet each spent years studying the same faces and the same gestures. Their patience is the subject of this show.",
        "By placing a Classic Veracruz sonriente beside a nineteenth-century Parisian dancer, we want visitors to notice both what is universal in human expression and what is shaped by culture, ritual and convention.",
      ],
    },
    facts: [
      { label: "Objects", value: "48 works" },
      { label: "Duration", value: "Allow 60 minutes" },
      { label: "Tours", value: "Curator-led, Thursdays 18:30" },
    ],
    artefacts: [
      "the-dance-class",
      "the-card-players",
      "veracruz-smiling-figure",
      "julia-margaret-cameron-julia-jackson",
      "little-fourteen-year-old-dancer",
      "modigliani-womans-head",
    ],
    admission: "£16 · Concessions £10 · Under 16s and Members free",
  },
  {
    slug: "fragments-of-civilisation",
    title: "Fragments of Civilisation",
    subtitle: "Faith, Trade and the Making of a Connected World",
    category: "World Cultures",
    status: "current",
    startDate: "2026-11-06",
    endDate: "2027-05-30",
    location: "Level 2 · Galleries 8 – 11",
    image: {
      src: unsplash("1604580864964-0462f5d5b1a8"),
      alt: "Worn Roman paving stones leading toward the arches of the Colosseum at dusk",
      position: "50% 55%",
    },
    excerpt:
      "Manuscripts, ceramics and sacred architecture reveal how ideas, materials and beliefs travelled across continents.",
    overview: [
      "Long before the modern age of globalisation, the world was bound together by caravans, monsoon winds and pilgrim routes. Fragments of Civilisation follows objects that crossed those routes — or were made because of them.",
      "A Chinese ewer dressed in Elizabethan silver. A Vietnamese bottle made for export across the South China Sea. A Gospel book from the Ethiopian highlands and a Qur'an page from Ilkhanid Baghdad. Each object is a fragment of a much larger story of exchange, conversion and adaptation.",
    ],
    curatorial: {
      quote:
        "Every object here is a fragment — of a building, a book, a journey. Put together, they describe a world that was always more connected than we imagine.",
      curator: "Leila Haddad",
      role: "Curator of Islamic and Asian Art",
      body: [
        "We have resisted organising the galleries by region. Instead, they follow materials — paper, clay, metal, tile — because materials travelled, and with them techniques, images and ideas.",
        "Several works in the exhibition have complex histories of acquisition. Their labels describe what we know of how they came to be here, and where the record is incomplete.",
      ],
    },
    facts: [
      { label: "Objects", value: "112 works" },
      { label: "Duration", value: "Allow 90 minutes" },
      { label: "Languages", value: "Labels in English, Arabic and French" },
    ],
    artefacts: [
      "isfahan-mihrab",
      "folio-from-the-baghdad-quran",
      "ethiopian-book-of-the-gospels",
      "burghley-house-ewer",
      "vietnamese-bottle-with-birds",
      "benin-plaque-warrior-and-attendants",
    ],
    admission: "Included with general admission",
  },
  {
    slug: "earth-and-fire",
    title: "Earth and Fire",
    subtitle: "Ceramics from Four Continents",
    category: "Design",
    status: "current",
    startDate: "2026-07-18",
    endDate: "2027-01-24",
    location: "Ground Floor · Project Space",
    image: {
      src: unsplash("1493106641515-6b5631de4bb9"),
      alt: "A potter's clay-covered hands shaping a vessel on a turning wheel",
      position: "50% 45%",
    },
    excerpt:
      "Clay is humanity's oldest synthetic material. A focused display of vessels, figures and memorials shaped by hand and fire.",
    overview: [
      "Clay is everywhere, and almost every culture has learned to transform it with fire. Earth and Fire is an intimate display that sets ceramics from Greece, Ghana, Vietnam and Mesoamerica in close conversation.",
      "Alongside the objects, a working studio hosts weekly demonstrations by contemporary ceramicists, connecting ancient techniques with living practice.",
    ],
    curatorial: {
      quote:
        "A fired pot is a record of a moment — of a hand, a kiln, a temperature. It is the closest thing we have to a fingerprint of the past.",
      curator: "Tomás Ferreira",
      role: "Curator of Design and Decorative Arts",
      body: [
        "We chose works that reveal the process of their making: the slip of a Greek painter's brush, the impressed rings of an Akan memorial head, the engineered interior of a Maya whistling vessel.",
      ],
    },
    facts: [
      { label: "Objects", value: "26 works" },
      { label: "Demonstrations", value: "Saturdays, 11:00 and 14:00" },
      { label: "Duration", value: "Allow 30 minutes" },
    ],
    artefacts: [
      "akan-nsodie-memorial-head",
      "maya-whistling-vessel",
      "panathenaic-prize-amphora",
      "vietnamese-bottle-with-birds",
      "veracruz-smiling-figure",
    ],
    admission: "Free",
  },
  {
    slug: "the-patterned-world",
    title: "The Patterned World",
    subtitle: "Geometry, Ornament and the Infinite",
    category: "Design",
    status: "upcoming",
    startDate: "2027-03-13",
    endDate: "2027-08-22",
    location: "Level 2 · Galleries 10 – 12",
    image: {
      src: unsplash("1539020140153-e479b8c22e70"),
      alt: "Moroccan fountain set in an arch of intricate zellige tilework and carved stucco",
      position: "50% 50%",
    },
    excerpt:
      "From the tile mosaics of Isfahan to the gold screens of Kyoto, an exhibition about pattern as a way of seeing the universe.",
    overview: [
      "Pattern is often treated as decoration — something added to an object after the real work is done. The Patterned World argues the opposite: that pattern has been one of humanity's most powerful tools for thinking about order, infinity and the sacred.",
      "The exhibition brings together cut-tile mosaic, calligraphy, textiles, enamel and painted screens, and includes a new immersive commission exploring the mathematics of Islamic geometric design.",
    ],
    curatorial: {
      quote:
        "A pattern is a promise that the world continues beyond the edge of what we can see.",
      curator: "Leila Haddad",
      role: "Curator of Islamic and Asian Art",
      body: [
        "Visitors will be able to handle tile fragments, try compass-and-ruler constructions, and see how a single geometric rule can generate astonishingly complex surfaces.",
      ],
    },
    facts: [
      { label: "Objects", value: "Approx. 90 works" },
      { label: "Booking", value: "Member previews from 6 March 2027" },
    ],
    artefacts: [
      "isfahan-mihrab",
      "korin-irises-at-yatsuhashi",
      "folio-from-the-baghdad-quran",
      "tiffany-magnolia-vase",
    ],
    admission: "£16 · Concessions £10 · Under 16s and Members free",
  },
  {
    slug: "silver-and-light",
    title: "Silver and Light",
    subtitle: "The First Decades of Photography",
    category: "Photography",
    status: "upcoming",
    startDate: "2027-02-05",
    endDate: "2027-06-27",
    location: "Level 1 · Photography Gallery",
    image: {
      src: unsplash("1461360370896-922624d12aa1"),
      alt: "Boxes of antique cabinet-card photographs, a sepia portrait of a bearded man at the front",
      position: "50% 40%",
    },
    excerpt:
      "Daguerreotypes, glass negatives and albumen prints from photography's experimental first thirty years.",
    overview: [
      "When photography was announced in 1839, nobody knew what it was for. Silver and Light explores the inventive, uncertain decades that followed, as portraitists, scientists, artists and surveyors tested the medium's limits.",
      "Because early photographs are highly sensitive to light, the exhibition will be shown in two rotations, giving visitors a rare chance to see works that are usually kept in darkness.",
    ],
    curatorial: {
      quote:
        "Early photographers were not sure whether they were making art, evidence or magic. Often they were making all three.",
      curator: "Hannah Lindqvist",
      role: "Curator of Photographs",
      body: [
        "We will display the photographs as objects — in their cases, on their original mounts — and show the cameras, chemistry and glass that made them.",
      ],
    },
    facts: [
      { label: "Objects", value: "Approx. 140 works" },
      { label: "Rotations", value: "February – April, April – June" },
    ],
    artefacts: [
      "choiselat-landscape-daguerreotype",
      "salon-of-sergei-levitsky",
      "julia-margaret-cameron-julia-jackson",
      "le-gray-the-great-wave-sete",
      "watkins-view-on-the-columbia",
      "osullivan-black-canon",
    ],
    admission: "£14 · Concessions £9 · Under 16s and Members free",
  },
  {
    slug: "the-white-room",
    title: "The White Room",
    subtitle: "Contemporary Artists Respond to the Collection",
    category: "Contemporary",
    status: "upcoming",
    startDate: "2027-05-21",
    endDate: "2027-10-31",
    location: "Ground Floor · Project Space",
    image: {
      src: unsplash("1565876427310-0695a4ff03b7"),
      alt: "Bright white contemporary gallery partitions hung with large photographic works",
      position: "50% 50%",
    },
    excerpt:
      "Six contemporary artists are invited into the stores to choose an object — and make a new work in response.",
    overview: [
      "What does a museum collection look like to an artist working today? For The White Room, six contemporary artists spent a year with Artefact's curators, conservators and stores, each selecting a single object as the starting point for a new commission.",
      "Each new work will be shown beside the object that inspired it, creating a series of dialogues across time — between a Modigliani head and digital sculpture, an archaic kouros and choreography, a ballet dancer in bronze and a film about labour.",
    ],
    curatorial: {
      quote:
        "A collection is not finished. Every generation reads it differently, and artists are often the first to notice what we have overlooked.",
      curator: "Nadia Mensah",
      role: "Curator of Contemporary Programmes",
      body: [
        "The commissions will enter the permanent collection at the close of the exhibition, adding new voices to the stories our objects tell.",
      ],
    },
    facts: [
      { label: "Artists", value: "Six new commissions" },
      { label: "Programme", value: "Live performances on Friday evenings" },
    ],
    artefacts: ["modigliani-womans-head", "marble-kouros", "little-fourteen-year-old-dancer"],
    admission: "Free",
  },
  {
    slug: "cities-of-clay",
    title: "Cities of Clay",
    subtitle: "Earthen Architecture and Living Heritage in Africa",
    category: "Architecture",
    status: "past",
    startDate: "2026-03-07",
    endDate: "2026-08-16",
    location: "Level 2 · Galleries 8 – 9",
    image: {
      src: unsplash("1489749798305-4fea3ae63d43"),
      alt: "Earthen kasbah walls glowing orange in front of a palm grove and distant mountains",
      position: "50% 65%",
    },
    excerpt:
      "An exploration of earthen cities, granaries and shrines — and the communities who rebuild them, season after season.",
    overview: [
      "Across Africa, builders have shaped earth into some of the world's most remarkable architecture: fortified ksour in the Maghreb, granaries and shrines on the Bandiagara Escarpment, and mosques re-plastered each year by entire communities.",
      "Cities of Clay combined photography, architectural models and sculpture from the collection to explore how earthen architecture embodies continuity, collaboration and care.",
    ],
    curatorial: {
      quote:
        "Earthen architecture is never complete. It lasts because people return to it, year after year, to repair it together.",
      curator: "Dr Amara Okafor",
      role: "Curator of Ancient Civilisations",
      body: [
        "The exhibition was developed with architects and community historians from Mali, Morocco and Ghana, whose voices led the interpretation in every gallery.",
      ],
    },
    facts: [
      { label: "Visitors", value: "86,400" },
      { label: "Catalogue", value: "Available from the Artefact Shop" },
    ],
    artefacts: ["dogon-seated-couple", "akan-nsodie-memorial-head", "fang-nlo-byeri-reliquary-head"],
    admission: "Exhibition closed",
  },
  {
    slug: "the-quiet-table",
    title: "The Quiet Table",
    subtitle: "Still Life and the Poetry of Things",
    category: "Fine Art",
    status: "past",
    startDate: "2025-11-14",
    endDate: "2026-04-12",
    location: "Level 3 · Gallery 14",
    image: {
      src: unsplash("1579783902614-a3fb3927b6a5"),
      alt: "Dark old-master still life of tulips, roses and peonies spilling from a vase",
      position: "50% 40%",
    },
    excerpt:
      "Flowers that never wilt, silver that always shines — four centuries of still life and the meanings we invest in objects.",
    overview: [
      "The Quiet Table examined still life as a reflection on luxury, trade and mortality. Flower paintings were shown alongside the precious porcelain, silver and glass that appear in them, revealing the global commerce hidden in apparently domestic scenes.",
    ],
    curatorial: {
      quote: "A still life is never still. Every object on the table arrived from somewhere.",
      curator: "Julien Marchetti",
      role: "Senior Curator, Modern Art",
      body: [
        "We wanted to bring the objects out of the paintings, so visitors could compare the depicted porcelain with the real thing — and think about the ships, workshops and labour behind them.",
      ],
    },
    facts: [
      { label: "Visitors", value: "61,200" },
      { label: "Objects", value: "52 works" },
    ],
    artefacts: ["burghley-house-ewer", "vietnamese-bottle-with-birds", "tiffany-magnolia-vase", "the-card-players"],
    admission: "Exhibition closed",
  },
  {
    slug: "paper-memory",
    title: "Paper Memory",
    subtitle: "Manuscripts, Maps and Prints",
    category: "Works on Paper",
    status: "past",
    startDate: "2026-01-23",
    endDate: "2026-06-07",
    location: "Works on Paper Gallery",
    image: {
      src: unsplash("1524661135-423995f22d0b"),
      alt: "A detailed antique world map in muted colours spread across a wall",
      position: "50% 50%",
    },
    excerpt:
      "How sacred texts, maps and prints have carried knowledge across generations — and why paper remembers what stone forgets.",
    overview: [
      "Paper Memory gathered fragile works rarely placed on public view: Qur'an folios, an Ethiopian Gospel book, Japanese screens and nineteenth-century prints. Together, they explored paper as a technology of memory, devotion and power.",
    ],
    curatorial: {
      quote: "Paper is fragile, yet it has carried the most enduring ideas humans have produced.",
      curator: "Hannah Lindqvist",
      role: "Curator of Photographs and Works on Paper",
      body: [
        "Because of their sensitivity to light, the works in this exhibition have now returned to storage for a period of rest, as is standard conservation practice.",
      ],
    },
    facts: [
      { label: "Visitors", value: "44,900" },
      { label: "Objects", value: "73 works" },
    ],
    artefacts: [
      "folio-from-the-baghdad-quran",
      "ethiopian-book-of-the-gospels",
      "nocturne-thames-at-battersea",
      "korin-irises-at-yatsuhashi",
    ],
    admission: "Exhibition closed",
  },
];

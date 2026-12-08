import type { Author, Story } from "./types";
import { met, unsplash } from "./media";

export const authors: Author[] = [
  {
    id: "amara-okafor",
    name: "Dr Amara Okafor",
    role: "Curator of Ancient Civilisations",
    bio: "Amara trained as an archaeologist in Lagos and Oxford and has excavated in Egypt, Sudan and Turkey. She leads Artefact's research on early cities and monumental sculpture.",
  },
  {
    id: "kofi-asante",
    name: "Kofi Asante",
    role: "Head of Provenance Research",
    bio: "Kofi directs Artefact's provenance programme, tracing how objects entered the collection and working with source communities across West and Central Africa.",
  },
  {
    id: "sophie-hart",
    name: "Sophie Hart",
    role: "Editor, Artefact Journal",
    bio: "Sophie edits the Artefact Journal. Before joining the museum she was an arts writer and radio producer covering archaeology, design and museums.",
  },
  {
    id: "julien-marchetti",
    name: "Julien Marchetti",
    role: "Senior Curator, Modern Art",
    bio: "Julien specialises in French painting and sculpture of the nineteenth century. His recent research focuses on studio practice and the materials of modern art.",
  },
  {
    id: "hannah-lindqvist",
    name: "Hannah Lindqvist",
    role: "Curator of Photographs",
    bio: "Hannah is a historian of early photography and a trained photographic conservator. She is curating Silver and Light, opening in February 2027.",
  },
];

export const stories: Story[] = [
  {
    slug: "the-forgotten-stories-of-ancient-civilisations",
    title: "The Forgotten Stories of Ancient Civilisations",
    category: "Essay",
    date: "2026-11-20",
    author: "amara-okafor",
    featured: true,
    cover: {
      src: unsplash("1568322445389-f64ac2515020"),
      alt: "The Great Sphinx of Giza in front of a pyramid, weathered limestone in warm light",
      position: "50% 55%",
    },
    excerpt:
      "Behind every monument lies a quieter history of the people who built it, prayed before it and, sometimes, tried to destroy it.",
    standfirst:
      "We remember the pharaohs and the pyramids. But the most revealing stories of the ancient world are often found in the gaps — in what was broken, buried or left unnamed.",
    body: [
      {
        type: "p",
        text: "Ancient civilisations come down to us in fragments, and most of those fragments were made for the powerful. Kings commissioned monuments; temples received the finest offerings; tombs were filled with the possessions of the elite. It is easy to mistake this partial record for the whole story.",
      },
      {
        type: "p",
        text: "Yet look closely at almost any ancient object and other lives begin to appear. The Sumerian worshipper figures in our galleries were dedicated by individuals who wanted to be present before their god, even when they could not be there in person. Some bear inscriptions naming the donor; most do not. Their wide, inlaid eyes express a longing that needs no translation.",
      },
      { type: "h2", text: "Monuments that were meant to be forgotten" },
      {
        type: "p",
        text: "Sometimes forgetting was deliberate. After the death of Hatshepsut, one of the most successful rulers in Egyptian history, many of her statues were pulled down, broken and thrown into quarries near her temple. For centuries her name was absent from official king lists.",
      },
      {
        type: "p",
        text: "Excavators in the twentieth century recovered thousands of fragments and slowly pieced together sphinxes and statues. The colossal granite sphinx in our Great Hall is one of them. Its reassembled surface — seams and losses still visible — is a reminder that the historical record is not neutral. It is shaped by the choices of those who came after.",
      },
      {
        type: "quote",
        text: "Every object is an argument about what deserved to survive. Our job is to listen to the voices it leaves out, as well as the ones it preserves.",
        cite: "Dr Amara Okafor",
      },
      { type: "h2", text: "Small things, large worlds" },
      {
        type: "p",
        text: "Some of the most eloquent survivals are tiny. Akkadian cylinder seals, carved in stone no taller than a thumb, were rolled across clay to sign contracts and secure goods. They tell us about merchants, scribes and administrators — ordinary people whose names would otherwise be lost.",
      },
      {
        type: "image",
        image: {
          src: unsplash("1507842217343-583bb7270b66"),
          alt: "Tall wooden bookshelves packed with old leather-bound volumes",
        },
        caption: "Archives, catalogues and excavation records preserve the names that monuments leave out.",
      },
      {
        type: "p",
        text: "To recover the forgotten stories of ancient civilisations, then, we need to read monuments against the grain: to look at seams and repairs, at objects of daily use, at absences. History is not only what was built to last. It is also what survived by accident.",
      },
    ],
    artefacts: ["sphinx-of-hatshepsut", "standing-male-worshiper", "akkadian-cylinder-seal"],
    exhibitions: ["beyond-the-ancient-world"],
  },
  {
    slug: "understanding-the-symbolism-of-african-art",
    title: "Understanding the Symbolism of African Art",
    category: "Research",
    date: "2026-11-04",
    author: "kofi-asante",
    cover: {
      src: unsplash("1531123414780-f74242c2b052"),
      alt: "A smiling woman wearing a vivid blue wax-print dress and layered bead necklaces",
      position: "50% 25%",
    },
    excerpt:
      "Masks, memorial heads and power figures were not made to be admired in silence. Understanding them begins with asking what they were meant to do.",
    standfirst:
      "For a long time, African art was displayed in Western museums as anonymous and timeless. Its symbolism was read through outsiders' eyes. Here we look at four works on their own terms.",
    body: [
      {
        type: "p",
        text: "When European artists encountered African sculpture in Paris in the early twentieth century, they saw radical abstraction — elongated forms, simplified faces, bold geometry. What they rarely saw was the purpose behind those forms. The visual language they admired was, in its own context, precise and meaningful.",
      },
      { type: "h2", text: "A queen in ivory" },
      {
        type: "p",
        text: "The ivory pendant mask of Ìyọ́bà Idia from the kingdom of Benin is often described simply as beautiful. It is, but every element also speaks. The tiara of small heads represents Portuguese traders, whose arrival brought wealth through the sea. They alternate with mudfish, creatures that live between water and land and are associated with Olokun, the god of the sea. Worn by the Oba at the hip, the mask honoured the Queen Mother's spiritual and political power.",
      },
      {
        type: "image",
        image: {
          src: met("ao/original/DP231460.jpg"),
          alt: "Ivory pendant mask of Queen Mother Idia with a tiara of small heads",
        },
        caption: "Pendant mask of Ìyọ́bà Idia, Edo peoples, Court of Benin, 16th century.",
      },
      { type: "h2", text: "Forms that hold ancestors" },
      {
        type: "p",
        text: "In Gabon, Fang families mounted carved heads on bark boxes containing the relics of ancestors. The domed forehead of a byeri expresses wisdom; its calm, compressed features suggest composure; its gleaming surface, oiled over decades, records the attention of generations. Among the Akan of Ghana, terracotta memorial heads idealised the dead, presenting them as they should be remembered rather than as they looked.",
      },
      {
        type: "quote",
        text: "Many of these works were made to act in the world — to protect, to remember, to bind people to their promises. Seeing them only as sculpture misses most of what they are.",
        cite: "Kofi Asante",
      },
      { type: "h2", text: "Accumulated meaning" },
      {
        type: "p",
        text: "The Kongo power figure in our collection bristles with iron blades. Each was driven in by a ritual specialist to activate the figure, often to witness an oath or resolve a dispute. Its appearance is the sum of its use: the more agreements it sealed, the more powerful it looked. It is a record of a community's history in physical form.",
      },
      {
        type: "p",
        text: "Understanding the symbolism of African art means recognising that it belongs to living systems of knowledge. It also means acknowledging how many of these works left their homes. Our provenance research is published alongside each object, and we continue to work with source communities on how these works are shown, interpreted and, where appropriate, returned.",
      },
    ],
    artefacts: [
      "pendant-mask-of-iyoba-idia",
      "fang-nlo-byeri-reliquary-head",
      "akan-nsodie-memorial-head",
      "mangaaka-power-figure",
    ],
    exhibitions: ["fragments-of-civilisation", "cities-of-clay"],
  },
  {
    slug: "how-objects-preserve-human-memory",
    title: "How Objects Preserve Human Memory",
    category: "Essay",
    date: "2026-10-15",
    author: "sophie-hart",
    cover: {
      src: unsplash("1578320339911-5e7974b2720a"),
      alt: "A pressed botanical specimen of delicate leaves on aged cream paper",
      position: "50% 50%",
    },
    excerpt:
      "A pressed flower, a photograph, a page of sacred script. Why do we trust things to remember for us?",
    standfirst:
      "Long before archives and hard drives, people entrusted their memories to clay, paper, silver and stone. A museum is, in the end, a building full of remembered things.",
    body: [
      {
        type: "p",
        text: "Memory is fragile. It shifts each time we recall it, and it disappears with the people who hold it. For as long as humans have made things, we have asked objects to carry memory for us — to hold a face, a promise, a prayer, a name.",
      },
      {
        type: "p",
        text: "Some objects were made precisely for this purpose. Akan terracotta heads commemorated the dead. Photographs, from the first daguerreotypes onward, promised to stop time and fix a likeness forever. Others become carriers of memory by accident: a cooking pot, a bracelet, a letter kept in a drawer.",
      },
      { type: "h2", text: "Writing it down" },
      {
        type: "p",
        text: "The great manuscripts in our collection — a page from a fourteenth-century Qur'an copied in Baghdad, an illuminated Gospel book from the Ethiopian highlands — are acts of memory on a monumental scale. They preserve sacred texts with extraordinary care, but they also remember the calligraphers, painters and patrons who made them, and the communities that used them for centuries.",
      },
      {
        type: "image",
        image: {
          src: unsplash("1569511166187-97eb6e387e19"),
          alt: "A circular library with curved tiers of bookshelves under warm light",
        },
        caption: "Libraries and archives are architecture built around memory.",
      },
      {
        type: "quote",
        text: "An object does not remember on its own. It remembers because someone keeps asking it questions.",
      },
      { type: "h2", text: "What museums owe to memory" },
      {
        type: "p",
        text: "Museums have often claimed to preserve the memory of humanity. That claim carries responsibility. Whose memories have been collected, and whose have been ignored? Who decides what an object means? These questions shape how Artefact acquires, displays and interprets its collection.",
      },
      {
        type: "p",
        text: "Preserving memory is not only about keeping things safe. It is about keeping them in conversation — with researchers, with source communities, and with every visitor who stops in front of a case and wonders who once held the thing inside it.",
      },
    ],
    artefacts: [
      "folio-from-the-baghdad-quran",
      "ethiopian-book-of-the-gospels",
      "julia-margaret-cameron-julia-jackson",
      "akan-nsodie-memorial-head",
    ],
  },
  {
    slug: "the-evolution-of-sculpture-through-history",
    title: "The Evolution of Sculpture Through History",
    category: "Essay",
    date: "2026-09-28",
    author: "julien-marchetti",
    cover: {
      src: unsplash("1551913902-c92207136625"),
      alt: "Black-and-white photograph of a sculpted figure crouching with hands raised to its head",
      position: "50% 40%",
    },
    excerpt:
      "From the rigid stance of an archaic kouros to Rodin's restless clay, a short history of how sculptors learned to make stone breathe.",
    standfirst:
      "Sculpture is the art of the body in space. Follow its changes across 2,500 years and you see changing ideas about what a human being is.",
    body: [
      {
        type: "p",
        text: "Around 590 BCE, a sculptor in Attica carved a youth from a block of Naxian marble. He stands rigidly, arms at his sides, left foot forward, staring straight ahead. The pose came from Egypt, where it had signalled timeless stability for two thousand years. In Greece, it became a starting point.",
      },
      {
        type: "p",
        text: "Over the next century, Greek sculptors loosened the figure. Weight shifted to one leg; hips and shoulders tilted; muscles were rendered as if moving under skin. By the fifth century, statues seemed caught in a moment of action or thought. The idea of the body as something alive — balanced, changeable, individual — had entered art.",
      },
      { type: "h2", text: "The weight of the Renaissance" },
      {
        type: "p",
        text: "Renaissance artists studied ancient sculpture intensely, and their work made the human figure a vehicle for heroism and spiritual struggle. Even in painting, figures acquired the mass and presence of carved stone.",
      },
      {
        type: "image",
        image: {
          src: unsplash("1576016770956-debb63d92058"),
          alt: "Michelangelo's painted figures on the Sistine Chapel ceiling",
        },
        caption:
          "Michelangelo's painted figures for the Sistine Chapel ceiling were conceived with a sculptor's sense of mass.",
      },
      { type: "h2", text: "Breaking the surface" },
      {
        type: "p",
        text: "In the nineteenth century, sculpture changed again. Degas dressed a bronze dancer in a real tutu and shocked Paris with her unidealised face. Rodin left the marks of his fingers in clay and let figures emerge, unfinished, from rough blocks. His studies for a monument to Balzac pursued not likeness but creative energy.",
      },
      {
        type: "quote",
        text: "Modern sculpture begins when artists stop hiding how a figure was made — when the process becomes part of the meaning.",
        cite: "Julien Marchetti",
      },
      {
        type: "p",
        text: "By 1912, Modigliani was carving elongated limestone heads inspired by archaic Greek, Egyptian, Khmer and African sculpture. The story had come full circle: a modern artist looking back to the frontal, stylised forms with which monumental sculpture began. The evolution of sculpture is not a straight line toward realism. It is a long conversation across time.",
      },
    ],
    artefacts: [
      "marble-kouros",
      "little-fourteen-year-old-dancer",
      "rodin-honore-de-balzac",
      "modigliani-womans-head",
    ],
    exhibitions: ["the-art-of-human-expression"],
  },
  {
    slug: "the-patience-of-restoration",
    title: "The Patience of Restoration",
    category: "Interview",
    date: "2026-08-30",
    author: "sophie-hart",
    cover: {
      src: unsplash("1460661419201-fd4cecdf8a8b"),
      alt: "Worn paintbrushes with paint-stained bristles laid across a work table",
      position: "50% 50%",
    },
    excerpt:
      "Our Head of Conservation on slow work, invisible repairs and why the best restoration is often the one you never notice.",
    standfirst:
      "Elena Ruiz has led Artefact's conservation studio for eleven years. We spoke to her about the ethics of repair, and the objects that taught her the most.",
    body: [
      {
        type: "p",
        text: "Sophie Hart: What does a conservator actually do on an ordinary day?",
      },
      {
        type: "p",
        text: "Elena Ruiz: Mostly, we look. People imagine dramatic restorations, but the majority of our work is examination, documentation and preventive care — monitoring light, humidity and temperature, checking for pests, planning how an object can travel safely. Treatment is the smaller part, and we try to do as little as necessary.",
      },
      { type: "h2", text: "Doing less" },
      {
        type: "p",
        text: "SH: Why as little as possible?",
      },
      {
        type: "p",
        text: "ER: Because every intervention changes the object. Our principle is that anything we add should be reversible and distinguishable from the original. The reassembled sphinx of Hatshepsut is a good example: you can see where the fragments meet and where material is missing. That honesty is part of its history.",
      },
      {
        type: "quote",
        text: "The aim is not to make an object look new. It is to let it continue to tell the truth about its life.",
        cite: "Elena Ruiz",
      },
      { type: "h2", text: "Materials with memories" },
      {
        type: "p",
        text: "SH: Which object has taught you the most?",
      },
      {
        type: "p",
        text: "ER: Degas's Little Dancer. She is bronze, but she also wears cotton, silk and satin, which age at completely different speeds. Caring for her means balancing the permanence of metal with the fragility of fabric — and respecting Degas's decision to combine them. Composite objects make you very humble.",
      },
      {
        type: "p",
        text: "SH: What should visitors notice next time they visit?",
      },
      {
        type: "p",
        text: "ER: The light. Low lighting in the photography and works-on-paper galleries isn't a design choice — it protects the objects. If you let your eyes adjust for a minute, you'll see far more detail. Conservation, in the end, is about giving things time.",
      },
    ],
    artefacts: ["sphinx-of-hatshepsut", "little-fourteen-year-old-dancer", "julia-margaret-cameron-julia-jackson"],
  },
  {
    slug: "reading-a-daguerreotype",
    title: "Reading a Daguerreotype",
    category: "Conservation",
    date: "2026-07-22",
    author: "hannah-lindqvist",
    cover: {
      src: unsplash("1495121553079-4c61bcce1894"),
      alt: "A vintage twin-lens reflex camera photographed against a pale grey background",
      position: "50% 50%",
    },
    excerpt:
      "A mirror with a memory: how to look at the earliest photographs, and why each one is unique.",
    standfirst:
      "Daguerreotypes are among the most beautiful and baffling objects in any museum. Tilt your head, and the image flips from positive to negative. Here's how to read them.",
    body: [
      {
        type: "p",
        text: "A daguerreotype is a photograph made directly on a sheet of silver-plated copper, polished to a mirror finish and sensitised with iodine vapour. After exposure in the camera, the image was developed with mercury fumes and fixed. There is no negative: each plate is a unique object.",
      },
      { type: "h2", text: "Find the angle" },
      {
        type: "p",
        text: "Because the surface is a mirror, a daguerreotype only reads as a positive image when it reflects something dark. Hold it at the wrong angle and you see a ghostly negative, or simply your own face. Nineteenth-century viewers called the daguerreotype 'the mirror with a memory', and handling one is a physical, intimate experience.",
      },
      {
        type: "quote",
        text: "You don't just look at a daguerreotype. You have to find it, by moving your body until the image appears.",
        cite: "Hannah Lindqvist",
      },
      { type: "h2", text: "Clues on the surface" },
      {
        type: "p",
        text: "Close looking reveals how the plate was made and how it has lived. Fine parallel lines show the direction of polishing. Coloured halos at the edges are tarnish, caused by exposure to air. Tiny specks may be dust trapped when the plate was sealed. Hand-applied tints — rosy cheeks, gold jewellery — show the work of studio colourists.",
      },
      {
        type: "p",
        text: "Landscapes, like the 1844 plate by Choiselat in our collection, are rare because early exposures could last minutes. Interiors, like Levitsky's salon, demanded even longer. These technical challenges shaped what early photographers chose to record.",
      },
      {
        type: "p",
        text: "In Silver and Light, opening in February 2027, we will show daguerreotypes in specially designed cases that let you change your viewing angle safely. We hope you'll take a moment to find each image for yourself.",
      },
    ],
    artefacts: [
      "choiselat-landscape-daguerreotype",
      "salon-of-sergei-levitsky",
      "le-gray-the-great-wave-sete",
    ],
    exhibitions: ["silver-and-light"],
  },
  {
    slug: "notes-from-the-red-city",
    title: "Notes from the Red City",
    category: "Field Notes",
    date: "2026-06-12",
    author: "amara-okafor",
    cover: {
      src: unsplash("1597212618440-806262de4f6b"),
      alt: "The minaret of the Koutoubia Mosque rising above Marrakech with snow-capped Atlas mountains behind",
      position: "50% 45%",
    },
    excerpt:
      "A week with builders and historians in Morocco, where earthen architecture is a living practice rather than a ruin.",
    standfirst:
      "In preparation for Cities of Clay, our curator travelled to southern Morocco to learn from the people who still build and repair with earth.",
    body: [
      {
        type: "p",
        text: "The first thing you notice in Marrakech is the colour: walls of pinkish-red earth that glow at sunset and fade to rose at dawn. The city's ramparts, built in the twelfth century, are still maintained with techniques that would be familiar to their original builders.",
      },
      {
        type: "p",
        text: "Further south, beyond the High Atlas, fortified villages known as ksour rise from the valleys. Built of rammed earth and mud brick, they stay cool in the heat and warm at night. But they require constant care. Without regular re-plastering, rain and wind return them to the landscape.",
      },
      { type: "h2", text: "Repair as tradition" },
      {
        type: "p",
        text: "We spent several days with a master builder and his apprentices as they repaired a section of wall. The mix of earth, straw and water was tested by hand, its consistency judged by touch rather than measurement. Every repair was slightly different, shaped by the season and the soil.",
      },
      {
        type: "quote",
        text: "He told me: 'A wall is not old or new. It is looked after, or it is not.' I have thought about that sentence every day since.",
        cite: "Dr Amara Okafor",
      },
      {
        type: "p",
        text: "That idea became the heart of Cities of Clay. Earthen architecture invites us to think of heritage not as something frozen, but as an ongoing relationship between people and place — the same relationship museums aspire to build with the objects in their care.",
      },
    ],
    exhibitions: ["cities-of-clay"],
    artefacts: ["dogon-seated-couple"],
  },
];

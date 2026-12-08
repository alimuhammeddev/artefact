import type { Collection } from "./types";
import { met, unsplash } from "./media";

export const collections: Collection[] = [
  {
    slug: "ancient-civilisations",
    title: "Ancient Civilisations",
    kicker: "Egypt · Mesopotamia · Greece",
    span: "3000 BCE – 500 BCE",
    summary:
      "Temple guardians, votive figures and prize vessels from the first great cities of the Nile, the Tigris and the Aegean.",
    intro: [
      "The objects in this collection were made by societies that invented writing, monumental architecture and the idea of the city itself. Many were never meant to be seen by ordinary eyes: they stood in temple sanctuaries, lay sealed in tombs, or travelled as tokens of power between rulers.",
      "We display them not as relics of a finished past but as evidence of questions that remain open — how to honour the dead, how to address the divine, how to make authority visible in stone.",
    ],
    image: {
      src: unsplash("1603565816030-6b389eeb23cb"),
      alt: "The Acropolis of Athens at golden hour, seen above the modern city",
      position: "50% 40%",
    },
  },
  {
    slug: "african-heritage",
    title: "African Heritage",
    kicker: "West, Central & East Africa",
    span: "14th – 19th century",
    summary:
      "Court art from Benin, Akan memorial heads, Fang reliquary guardians and an illuminated Ethiopian Gospel — art made to hold memory, law and lineage.",
    intro: [
      "This collection brings together works made for royal courts, ancestral shrines, churches and communities across the African continent. Each was created within living systems of belief and governance, and many continue to carry meaning for the communities from which they came.",
      "Artefact's provenance programme researches how every object in this collection left its place of origin. Where works were taken by force — including during the British expedition to Benin City in 1897 — we publish what we know and work in dialogue with source communities on their future.",
    ],
    image: {
      src: met("ao/original/DP133665.jpg"),
      alt: "Fang reliquary guardian head carved in dark, lustrous wood",
      position: "50% 30%",
    },
  },
  {
    slug: "modern-art",
    title: "Modern Art",
    kicker: "Painting & Print, 1870 – 1900",
    span: "1874 – 1890s",
    summary:
      "The decades in which painting turned toward modern life, private sensation and the structure of seeing itself.",
    intro: [
      "Between the first Impressionist exhibition in 1874 and the end of the century, a small number of artists in Paris and London dismantled the rules of academic painting. They painted dancers in rehearsal, labourers at cards, gaslit fairgrounds and the river at night.",
      "Our modern holdings trace that rupture — from Degas's studies of discipline and movement to the charged brushwork Van Gogh developed in the last year of his life.",
    ],
    image: {
      src: met("ep/original/DP-42549-001.jpg"),
      alt: "Van Gogh's Wheat Field with Cypresses: swirling clouds over a golden field and dark cypress trees",
      position: "50% 50%",
    },
  },
  {
    slug: "sculpture-and-design",
    title: "Sculpture & Design",
    kicker: "Form, Material, Making",
    span: "1580s – 1910s",
    summary:
      "From mounted porcelain and Neoclassical furniture to Rodin, Degas and Modigliani — the object as both function and form.",
    intro: [
      "Sculpture and design share a single concern: how a material becomes a form that holds meaning. This collection sets carved stone and cast bronze beside silver, porcelain and gilded walnut, asking how makers in different centuries negotiated the line between art and use.",
      "Several of these works mark moments when that line was redrawn — when a sculptor left the surface rough on purpose, or when a silversmith turned a vase into a national statement.",
    ],
    image: {
      src: unsplash("1566054757965-8c4085344c96"),
      alt: "A white marble sculpture of a male figure beneath the coffered dome of a gallery",
      position: "40% 40%",
    },
  },
  {
    slug: "historical-photography",
    title: "Historical Photography",
    kicker: "Daguerreotype to Albumen Print",
    span: "1844 – 1871",
    summary:
      "The first three decades of photography: silvered plates, glass negatives and the expeditions that carried cameras into unmapped land.",
    intro: [
      "Photography was announced to the world in 1839. Within a generation it had transformed portraiture, science, travel and the idea of evidence. This collection follows those early decades through unique daguerreotypes, artistic portraits and survey views made for governments and railways.",
      "Light-sensitive and fragile, these images are displayed in rotation under low illumination. Each one is also a physical object — a plate, a print, a mount — that records how it was made.",
    ],
    image: {
      src: unsplash("1452587925148-ce544e77e70d"),
      alt: "A vintage rangefinder camera resting on a map beside old photographic prints",
      position: "50% 50%",
    },
  },
  {
    slug: "cultural-objects",
    title: "Cultural Objects",
    kicker: "Ritual, Devotion & Everyday Life",
    span: "400 CE – 18th century",
    summary:
      "Sacred calligraphy, trade ceramics, sounding vessels and gold-leaf screens — objects that shaped how people lived, prayed and exchanged.",
    intro: [
      "Not every important object was made to be admired. Many of the works in this collection were used: poured from, prayed before, played, carried or traded across oceans. Their beauty is inseparable from their purpose.",
      "Spanning Mesoamerica, the Islamic world, Southeast Asia and Japan, the collection is arranged around shared human acts — giving, worshipping, celebrating and remembering.",
    ],
    image: {
      src: met("as/original/DT231.jpg"),
      alt: "Ogata Kōrin's folding screen of blue irises and a zigzag wooden bridge on gold leaf",
      position: "30% 50%",
    },
  },
];

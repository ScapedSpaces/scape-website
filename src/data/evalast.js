// Single source of truth for the Decking, Pergolas, Lighting and Products pages.
// Prices are Scape's own supplied-and-installed rates, in rand, for a normal flat site.
// Specs and colours come from the Eva-Last brochures in ~ Scape/Suppliers/Eva-Last.

import balauImg from "../assets/eva-last/decking/balau.jpg";
import evatechImg from "../assets/eva-last/decking/evatech-wyde.jpg";
import dualtoneImg from "../assets/eva-last/decking/dualtone.jpg";
import infinityImg from "../assets/eva-last/decking/infinity.jpg";
import apexImg from "../assets/eva-last/decking/apex.jpg";

import swBalau from "../assets/eva-last/swatches/balau.jpg";
import swSavanna from "../assets/eva-last/swatches/savanna.jpg";
import swRusteak from "../assets/eva-last/swatches/rusteak.jpg";
import swXavia from "../assets/eva-last/swatches/xavia.jpg";
import swCalera from "../assets/eva-last/swatches/calera.jpg";
import swDualSavanna from "../assets/eva-last/swatches/dualtone-savanna.jpg";
import swInfTiger from "../assets/eva-last/swatches/inf-tiger.jpg";
import swInfSwiss from "../assets/eva-last/swatches/inf-swiss.jpg";
import swInfCoral from "../assets/eva-last/swatches/inf-coral.jpg";
import swInfCtg from "../assets/eva-last/swatches/inf-ctg.jpg";
import swApexHimalayan from "../assets/eva-last/swatches/apex-himalayan.jpg";
import swApexChestnut from "../assets/eva-last/swatches/apex-chestnut.jpg";

import beamSavanna from "../assets/eva-last/pergola/beam-savanna.jpg";
import beamRusteak from "../assets/eva-last/pergola/beam-rusteak.jpg";
import beamXavia from "../assets/eva-last/pergola/beam-xavia.jpg";

import rapidrailImg from "../assets/eva-last/products/rapidrail.jpg";
import vistacladImg from "../assets/eva-last/products/vistaclad.jpg";
import vistacladOjpImg from "../assets/eva-last/products/vistaclad-ojp.jpg";
import reviveCastellatedImg from "../assets/eva-last/products/revive-castellated.jpg";
import reviveAcousticImg from "../assets/eva-last/products/revive-acoustic.jpg";
import tierImg from "../assets/eva-last/products/tier.jpg";
import lifespanImg from "../assets/eva-last/pergola/lifespan-beach.jpg";

export const PRICE_BASIS = "per m², supplied & installed";
export const PRICE_DISCLAIMER =
  "Rates are for a normal, flat site and are confirmed after a site visit. All amounts in rand. No VAT is charged.";

export function formatRand(n) {
  return "R" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// ---------------------------------------------------------------------------
// Decking — the five options we build with, flagship first.
// ---------------------------------------------------------------------------
export const deckingOptions = [
  {
    id: "apex-plus",
    credit: "Photo: Eva-Last",
    name: "Apex PLUS",
    family: "Eva-Last · Apex PLUS",
    rate: 3800,
    image: apexImg,
    summary: "Eva-Last's flagship: a glass-fibre reinforced core under an acrylic cap. The most stable board, with the longest warranty.",
    construction: "Capped, glass-fibre reinforced bamboo-PVC composite",
    finish: "Sculpted grain, dual tone",
    board: "145 × 21 mm",
    fixing: "Hidden stainless clips",
    protection: "Capped: fade, scratch and stain resistant; excellent slip resistance",
    warranty: "30 years",
    maintenance: "Basic cleaning only. No sanding, oiling or sealing",
    bestFor: "Showpiece decks and the longest warranty",
    colours: [
      { name: "Himalayan Cedar", swatch: swApexHimalayan, note: "In stock" },
      { name: "Chestnut Cedar", swatch: swApexChestnut, note: "In stock" },
      { name: "Brazilian Teak", note: "Special order" },
      { name: "Island Mahogany", note: "Special order" },
      { name: "Carbonised Osage", note: "Special order" },
      { name: "Arctic Birch", note: "Special order" },
    ],
    link: "https://www.eva-last.co.za/product/brand/apex/",
  },
  {
    id: "infinity",
    credit: "Photo: Eva-Last",
    name: "Infinity",
    family: "Eva-Last · Infinity",
    rate: 2800,
    image: infinityImg,
    summary: "Capped bamboo composite. A tough polymer cap and streaked colour technology protect the surface and give each board its own character.",
    construction: "Capped (co-extruded) bamboo composite, I-beam board",
    finish: "Sculpted grain, colour-streaked",
    board: "134 × 25.4 mm",
    fixing: "Hidden stainless clips",
    protection: "Capped: fade, scratch and stain resistant",
    warranty: "25 years",
    maintenance: "Basic cleaning only. No sanding, oiling or sealing",
    bestFor: "Sun-exposed, pool and high-traffic decks",
    colours: [
      { name: "Tiger Cove", swatch: swInfTiger },
      { name: "Swiss Oak", swatch: swInfSwiss },
      { name: "Caribbean Coral", swatch: swInfCoral, note: "A light grey" },
      { name: "Cape Town Grey", swatch: swInfCtg, note: "Subject to stock" },
    ],
    link: "https://www.eva-last.co.za/product/brand/infinity/",
  },
  {
    id: "evatech-dualtone",
    credit: "Photo: Eva-Last",
    name: "Eva-tech Dual Tone",
    family: "Eva-Last · Eva-tech",
    rate: 2600,
    image: dualtoneImg,
    summary: "The same Eva-tech board with a second tone worked into every plank, so a larger deck reads like timber, not plastic.",
    construction: "Uncapped bamboo composite (I-beam board)",
    finish: "Dual tone: timber-textured",
    board: "139 × 23.4 mm",
    fixing: "Hidden stainless clips",
    protection: "Uncapped; slip resistant",
    warranty: "10 years",
    maintenance: "Basic cleaning only. No sanding, oiling or sealing",
    bestFor: "Mid-to-large decks that should look natural",
    colours: [{ name: "Savanna", swatch: swDualSavanna }],
    link: "https://www.eva-last.co.za/product/brand/eva-tech/",
  },
  {
    id: "evatech-wyde",
    credit: "Photo: Eva-Last",
    name: "Eva-tech Wyde",
    family: "Eva-Last · Eva-tech",
    rate: 2400,
    image: evatechImg,
    summary: "Eva-Last's original bamboo composite: a wide board with a brushed, grooved finish and a clean, contemporary line.",
    construction: "Uncapped bamboo composite (I-beam board)",
    finish: "Wyde: brushed, grooved surface",
    board: "137 × 23.4 mm",
    fixing: "Hidden stainless clips",
    protection: "Uncapped; slip resistant",
    warranty: "10 years",
    maintenance: "Basic cleaning only. No sanding, oiling or sealing",
    bestFor: "Relaxed family decks",
    colours: [
      { name: "Savanna", swatch: swSavanna },
      { name: "Rusteak", swatch: swRusteak },
      { name: "Xavia", swatch: swXavia },
      { name: "Calera", swatch: swCalera },
    ],
    link: "https://www.eva-last.co.za/product/brand/eva-tech/",
  },
  {
    id: "balau",
    credit: "Scape project",
    name: "Balau",
    family: "Hardwood timber",
    rate: 2200,
    image: balauImg,
    summary: "Real hardwood: the grain, warmth and weight of timber, for people who want the genuine thing.",
    construction: "Kiln-dried Balau hardwood",
    finish: "Natural timber grain",
    board: "19 × 90 mm",
    fixing: "Hidden screw fixing",
    protection: "Natural timber",
    warranty: "None — natural timber",
    maintenance: "Oil periodically to keep the colour, or let it weather to silver-grey",
    bestFor: "Timber purists",
    colours: [{ name: "Natural Balau", swatch: swBalau, note: "Oil it, or let it silver" }],
    link: null,
  },
];

// Rows for the side-by-side comparison table.
export const comparisonRows = [
  { key: "construction", label: "Construction" },
  { key: "protection", label: "Surface protection" },
  { key: "finish", label: "Finish" },
  { key: "board", label: "Board size" },
  { key: "fixing", label: "Fixing" },
  { key: "warranty", label: "Manufacturer warranty" },
  { key: "maintenance", label: "Upkeep" },
  { key: "colours", label: "Colours we quote", format: (o) => o.colours.filter((c) => !/special/i.test(c.note || "")).map((c) => c.name).join(", ") },
  { key: "bestFor", label: "Best for" },
];

export const deckIncluded = [
  "Boards, hidden fixings and delivery to site",
  "Treated pine substructure on gum-pole supports, for a normal flat site",
  "Installation by the Scape team",
  "Site clean-up when we finish",
];

export const deckDesign = [
  { title: "Layout and levels", text: "Where you sit, swim and walk decides the shape, the steps and the height of the deck." },
  { title: "Board direction", text: "Lines that lead the eye to the view or the water, and make a small space feel longer." },
  { title: "Edges and framing", text: "Picture frames, pool edges and fascias give the deck a finished, architectural outline." },
  { title: "Light and planting", text: "Planned with the deck from the start, so nothing looks added afterwards." },
];

export const quoteSteps = [
  { n: "01", title: "Tell us about the space", desc: "Send a few photos and rough dimensions on WhatsApp or through the quote form." },
  { n: "02", title: "Site visit", desc: "We measure up, check the ground and the levels, and talk through the options." },
  { n: "03", title: "Design and proposal", desc: "Layout, materials and colours, set out in a written proposal made for your space." },
  { n: "04", title: "We build it", desc: "The Scape team builds, finishes the details and leaves the space clean." },
];

export const deckingFaq = [
  {
    q: "Is composite decking hot underfoot in summer?",
    a: "Lighter tones stay noticeably cooler than dark timber or dark composite. We help you choose a colour that suits how exposed your deck is to direct sun.",
  },
  {
    q: "Can composite decking go over an existing deck?",
    a: "Often, yes, if the existing substructure is sound. We inspect the base first, then build over it where that makes sense or rebuild the substructure where it doesn't.",
  },
  {
    q: "What does the warranty cover?",
    a: "The boards carry Eva-Last's manufacturer warranty: 10 years on Eva-tech, 25 on Infinity and 30 on Apex PLUS. Every Scape installation also carries our own 24-month workmanship guarantee.",
  },
];

// ---------------------------------------------------------------------------
// Pergolas — Lifespan hybrid aluminium & bamboo composite beams.
// ---------------------------------------------------------------------------
export const lifespanBeams = [
  { size: "50 × 30 mm", weight: "0.8 kg/m", use: "Screens, gates, battens and fine pergola detail" },
  { size: "100 × 30 mm", weight: "1.3 kg/m", use: "The all-rounder: pergola rafters, beams and privacy screens" },
  { size: "150 × 50 mm", weight: "3.3 kg/m", use: "Oversized beams and statement structure" },
];

export const lifespanColours = [
  { name: "Savanna", image: beamSavanna },
  { name: "Rusteak", image: beamRusteak },
  { name: "Xavia", image: beamXavia },
];

export const pergolaFaq = [
  {
    q: "Do pergolas need planning approval?",
    a: "It depends on size, position and your municipality's requirements. We help you understand what applies before we design, so there are no surprises later.",
  },
  {
    q: "Can a pergola be fully shaded?",
    a: "Yes. We combine the beam structure with retractable shade sails, louvres or planting to control exactly how much sun comes through.",
  },
  {
    q: "How is a pergola designed?",
    a: "By footprint and design. The size, span and finishes all shape it, so each proposal follows a site visit.",
  },
  {
    q: "Can it match my deck?",
    a: "Yes. Lifespan beams come in the same Eva-tech colours as the decking, so the deck and the pergola above it can be a single, matched finish.",
  },
];

// ---------------------------------------------------------------------------
// Lighting — standard supplied-and-installed prices from our proposals.
// ---------------------------------------------------------------------------
export const lightingPrices = [
  {
    id: "led-strip",
    name: "LED strip lighting",
    price: 1250,
    unit: "per 5 m",
    desc: "Warm white LED strip tucked under the deck edge, along steps, around built-in seating or along the pergola beams. A soft glow with no glare.",
  },
  {
    id: "smart",
    name: "Smart automation",
    price: 1800,
    unit: "per install",
    desc: "Remote control, a day-and-night schedule and app control, so the lights come on at sunset and go off at sunrise on their own.",
  },
];

export const lightingPlaces = [
  "Under the deck edge",
  "Along steps and risers",
  "Around built-in seating and fire pits",
  "Along pergola beams",
  "Pendant and festoon lights from a pergola",
];

export const lightingFaq = [
  {
    q: "Can lighting be added to an existing deck or garden?",
    a: "Yes. Lighting is one of the easiest upgrades to retrofit, and it often makes the biggest difference to how much a space is used in the evening.",
  },
  {
    q: "Is outdoor lighting expensive to run?",
    a: "We use low-voltage, energy-efficient fittings, so a well-designed scheme costs very little to run night after night.",
  },
  {
    q: "Can lighting be controlled from a phone?",
    a: "Yes. We can add a remote, a day-and-night schedule and app control, so the lights come on at sunset on their own.",
  },
];

// ---------------------------------------------------------------------------
// The full Eva-Last range we work with.
// ---------------------------------------------------------------------------
export const evaLastRange = [
  {
    group: "Decking",
    items: [
      {
        id: "apex-plus",
        name: "Apex PLUS",
        tag: "Reinforced, capped bamboo-PVC composite",
        desc: "A glass-fibre reinforced core gives more span and a more stable board. An acrylic cap resists fade, scratches and stains, with excellent slip resistance.",
        facts: ["30-year warranty", "145 × 21 mm board", "Grooved and square-edge boards"],
        image: apexImg,
        to: "/decking",
        link: "https://www.eva-last.co.za/product/brand/apex/",
      },
      {
        id: "infinity",
        name: "Infinity",
        tag: "Capped bamboo composite",
        desc: "A co-extruded polymer cap over a bamboo composite I-beam core, with colour-streaking that gives each board a natural, timber-like variation.",
        facts: ["25-year warranty", "134 × 25.4 mm board", "Grooved and starter boards"],
        image: infinityImg,
        to: "/decking",
        link: "https://www.eva-last.co.za/product/brand/infinity/",
      },
      {
        id: "eva-tech",
        name: "Eva-tech",
        tag: "Uncapped bamboo composite",
        desc: "The original bamboo composite. Slip resistant, low maintenance and available in a wide Wyde finish or a Dual Tone timber texture.",
        facts: ["10-year warranty", "137 and 139 × 23.4 mm boards", "Wyde and Dual Tone"],
        image: evatechImg,
        to: "/decking",
        link: "https://www.eva-last.co.za/product/brand/eva-tech/",
      },
    ],
  },
  {
    group: "Pergolas, screens & railing",
    items: [
      {
        id: "lifespan",
        name: "Lifespan",
        tag: "Hybrid aluminium & bamboo composite beams",
        desc: "An aluminium core gives the span of a much heavier beam, with an Eva-tech composite shell on the outside. For pergolas, privacy screens, cladding and soffits.",
        facts: ["50 × 30, 100 × 30 and 150 × 50 mm", "Concealed connectors", "Savanna, Rusteak, Xavia"],
        image: lifespanImg,
        to: "/pergolas",
        link: "https://www.eva-last.co.za/products/pergola/",
      },
      {
        id: "rapidrail",
        name: "RapidRail",
        tag: "Integrated composite railing",
        desc: "A composite balustrade with stainless steel cable, designed to go up quickly with fewer connections. It works with a variety of decking materials.",
        facts: ["25-year (Infinity) or 10-year (Eva-tech) warranty", "1,180 mm high · 1,806 mm sections", "Made to order"],
        image: rapidrailImg,
        link: "https://www.eva-last.co.za/products/rapidrail/",
      },
    ],
  },
  {
    group: "Wall cladding",
    items: [
      {
        id: "vistaclad",
        name: "VistaClad",
        tag: "Bamboo composite cladding in Infinity technology",
        desc: "A hidden-fix cladding system with an engineered polymer cap. No visible fasteners, and protection against scratches, fading, moisture, insects and weather.",
        facts: ["25-year warranty", "Concealed clip-strip fixing", "Matching trims"],
        image: vistacladImg,
        link: "https://www.eva-last.co.za/products/cladding/",
      },
      {
        id: "vistaclad-ojp",
        name: "VistaClad OJP",
        tag: "Open-joint cladding in Eva-tech technology",
        desc: "A ventilated open-joint profile on the same clip system. Lightweight and clean-lined, for façades and feature walls.",
        facts: ["10-year warranty", "152.6 × 18.6 mm board", "Savanna, Rusteak, Xavia, Calera"],
        image: vistacladOjpImg,
        link: "https://www.eva-last.co.za/products/cladding/",
      },
      {
        id: "revive-castellated",
        name: "Revive Castellated",
        tag: "Capped, castellated bamboo composite cladding",
        desc: "A castellated board with a soft brushed finish and a polymer cap that resists stains, moisture and UV. Suits interior and exterior walls.",
        facts: ["159 × 25.5 mm board", "Maple, Grey, Chateau Oak, Villa Palm", "Aluminium clip fixing"],
        image: reviveCastellatedImg,
        link: "https://www.eva-last.co.za/products/revive/",
      },
    ],
  },
  {
    group: "Interiors",
    items: [
      {
        id: "tier",
        name: "TIER flooring",
        tag: "SPC indoor flooring",
        desc: "Stone polymer composite flooring that looks like wood. Glue-down Optima for floors and walls, TIER Classic SPC, and the digital-print Element range.",
        facts: ["25-year residential warranty (Optima)", "Water, heat and fade resistant", "VOC free"],
        image: tierImg,
        link: "https://www.eva-last.co.za/products/tier-indoor-flooring/",
      },
      {
        id: "revive-acoustic",
        name: "Revive Acoustic Panels",
        tag: "Wood-veneer acoustic slat panels",
        desc: "Wood-veneer slats over a dense polyester fibre layer: sound control and privacy with an architectural finish. Easy to install with standard tools.",
        facts: ["600 × 2,400 mm panels", "Forest Grey, Black Walnut, Indonesian Teak, Smoked Walnut, Black Noir", "21 mm profile"],
        image: reviveAcousticImg,
        link: "https://www.eva-last.co.za/products/revive/",
      },
    ],
  },
];

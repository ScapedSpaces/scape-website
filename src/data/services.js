import wentworthDeck from "../assets/projects/wentworth/deck.jpg";
import wentworthLighting from "../assets/projects/wentworth/lighting.jpg";
import simonovaPergolaHouse from "../assets/projects/simonova/pergola-house.jpg";
import brownDeckHouse from "../assets/projects/brown/deck-house.jpg";
import lessingPoolWide from "../assets/projects/lessing/pool-wide.jpg";
import grayPathway from "../assets/projects/gray/pathway.jpg";

export const materialPartners = {
  "eva-last": {
    name: "Eva-Last",
    url: "https://eva-last.co.za",
    blurb: "Sustainable bamboo composite decking, cladding, railing, screening and architectural beams.",
  },
  lunawood: {
    name: "Lunawood",
    url: "https://lunawood.com",
    blurb: "Finnish Nordic Thermowood — dimensionally stable, chemical-free thermally modified timber.",
  },
};

export const services = [
  {
    slug: "composite-decking",
    label: "Composite Decking",
    keyword: "Composite Decking",
    title: "Composite Decking, Built to Last",
    metaDescription:
      "Low-maintenance composite decking installed across Cape Town — engineered bamboo composite boards from Eva-Last, designed and built by Scape to outlast timber without the upkeep.",
    hero: wentworthDeck,
    intro:
      "Composite decking gives you the look of timber without the decades of sanding, sealing and staining. We build with Eva-Last's bamboo composite boards — engineered to resist moisture, UV fade and insect damage, so the deck you install is the deck you'll still have in twenty years.",
    benefits: [
      "No sanding, sealing or staining — ever",
      "Resists moisture, UV fade, insects and rot",
      "20+ year lifespan with minimal upkeep",
      "A wide range of tones to match any architecture",
    ],
    materialPartner: "eva-last",
    relatedCategory: "HardScape",
    faq: [
      {
        q: "Is composite decking hot underfoot in summer?",
        a: "Lighter tones stay noticeably cooler than dark timber or dark composite. We help you choose a colour suited to how exposed your deck is to direct sun.",
      },
      {
        q: "Can composite decking be installed over an existing deck?",
        a: "Often, yes — if the existing substructure is sound. We inspect the base structure first and build a new composite deck on top where it makes sense, or rebuild the substructure where it doesn't.",
      },
      {
        q: "How long does composite decking actually last?",
        a: "Eva-Last composite boards are built to perform for decades with no sealing or staining required — the material itself is engineered to resist the moisture and UV damage that shortens the life of timber decking.",
      },
    ],
  },
  {
    slug: "hardwood-decking",
    label: "Hardwood Decking",
    keyword: "Hardwood Decking",
    title: "Hardwood Decking, Grown for the Outdoors",
    metaDescription:
      "Hardwood decking built with Lunawood Nordic Thermowood — chemical-free thermally modified timber with a natural grain and outstanding dimensional stability.",
    hero: brownDeckHouse,
    intro:
      "For clients who want the grain, warmth and scent of real timber, we build with Lunawood's Nordic Thermowood — Finnish timber that's thermally modified using only heat and steam, no chemicals. The process makes it dimensionally stable and weather-resistant, so it holds its shape and its beauty far longer than untreated hardwood.",
    benefits: [
      "Natural grain and warmth timber can't be substituted for",
      "Thermally modified with heat and steam only — no chemicals",
      "Excellent dimensional stability in Cape Town's climate swings",
      "Ages gracefully to a natural silver-grey patina, or can be maintained",
    ],
    materialPartner: "lunawood",
    relatedCategory: "HardScape",
    faq: [
      {
        q: "Does hardwood decking need to be sealed every year?",
        a: "Thermally modified timber like Lunawood needs far less maintenance than untreated hardwood — many clients leave it to weather naturally to a silver-grey, others oil it periodically to keep the original brown tone.",
      },
      {
        q: "How is thermowood different from regular treated timber?",
        a: "It's modified with heat and steam alone, not chemical preservatives — the heat changes the wood's cell structure, making it more stable and resistant to moisture without introducing anything foreign to the material.",
      },
    ],
  },
  {
    slug: "garden-lighting",
    label: "Garden Lighting",
    keyword: "Garden Lighting",
    title: "Garden & Outdoor Lighting Design",
    metaDescription:
      "Layered outdoor and garden lighting design that extends your outdoor living space into the evening — path lighting, feature lighting and architectural uplighting.",
    hero: wentworthLighting,
    intro:
      "The best outdoor spaces don't disappear when the sun goes down. We design layered lighting — path lighting for safety, feature lighting for planting and architecture, and ambient lighting for the spaces you actually sit in — so your garden works as hard at 8pm as it does at 2pm.",
    benefits: [
      "Layered design: path, feature and ambient lighting together",
      "Highlights architecture, planting and water features after dark",
      "Extends the usable hours of every outdoor space",
      "Low-voltage, energy-efficient fittings throughout",
    ],
    materialPartner: null,
    relatedCategory: "LightScape",
    faq: [
      {
        q: "Can garden lighting be added to an existing deck or garden?",
        a: "Yes — lighting is one of the easiest upgrades to retrofit into an existing outdoor space, and often makes the single biggest difference to how much it gets used in the evening.",
      },
      {
        q: "Is outdoor lighting expensive to run?",
        a: "We specify low-voltage, energy-efficient fittings throughout, so a well-designed lighting scheme costs very little to run night after night.",
      },
    ],
  },
  {
    slug: "pergolas",
    label: "Pergolas",
    keyword: "Pergolas",
    title: "Pergolas & Outdoor Structures",
    metaDescription:
      "Custom-designed pergolas built with Eva-Last's Lifespan hybrid aluminium composite beams — shade and structure without the maintenance of timber.",
    hero: simonovaPergolaHouse,
    intro:
      "A pergola defines an outdoor room without closing it off. We build ours with Eva-Last's Lifespan hybrid aluminium composite beams — architectural beams that give us the creative freedom of timber, without the warping, cracking or repainting timber structures eventually need.",
    benefits: [
      "Defines the outdoor room while keeping it open to the sky",
      "Built with low-maintenance hybrid composite beams, not raw timber",
      "Integrates lighting, planting and shade sails into one structure",
      "Engineered for Cape Town's wind and sun exposure",
    ],
    materialPartner: "eva-last",
    relatedCategory: "HardScape",
    faq: [
      {
        q: "Do pergolas need planning approval?",
        a: "It depends on size, position and your local municipality's requirements — we help you understand what applies before we design, so there are no surprises later.",
      },
      {
        q: "Can a pergola be fully shaded?",
        a: "Yes — we regularly combine the beam structure with retractable shade sails, louvres or planting to control exactly how much sun comes through.",
      },
    ],
  },
  {
    slug: "smart-automation",
    label: "Smart Automation",
    keyword: "Smart Outdoor Automation",
    title: "Smart Automation for Outdoor Living",
    metaDescription:
      "Smart automation for outdoor living spaces — app and voice control over garden lighting, irrigation and water features, built into your Scape project from the start.",
    hero: lessingPoolWide,
    intro:
      "We layer smart control into the lighting, irrigation and water features we already design and build — so a single app or voice command can dim the deck lighting, run the sprinklers before sunrise, or switch on a water feature for the evening. It's not a separate system bolted on afterwards; it's planned into the electrical and irrigation design from day one.",
    benefits: [
      "App and voice control over lighting, irrigation and water features",
      "Scheduling and scenes — the garden runs itself when you want it to",
      "Planned into the electrical design from the start, not retrofitted",
      "Reduces water and energy waste through automated scheduling",
    ],
    materialPartner: null,
    relatedCategory: null,
    faq: [
      {
        q: "Can automation be added to an existing garden lighting or irrigation setup?",
        a: "In many cases, yes — it depends on the existing wiring and irrigation valves. We assess what's there before recommending whether to retrofit or rebuild the control layer.",
      },
      {
        q: "What can actually be automated outdoors?",
        a: "Most commonly: garden and feature lighting, irrigation zones, water features, and gates or driveway lighting — all schedulable and controllable from one app.",
      },
    ],
  },
  {
    slug: "landscaping-irrigation",
    label: "Landscaping & Irrigation",
    keyword: "Landscaping and Smart Irrigation",
    title: "Landscaping, Plant Walls & Smart Irrigation",
    metaDescription:
      "Landscaping and plant wall design with smart drip irrigation — planting schemes built for Cape Town's climate, watered automatically and efficiently.",
    hero: grayPathway,
    intro:
      "Good landscaping is more than planting — it's choosing species that thrive in your specific site, then making sure they're watered efficiently instead of on a blanket schedule. We design planting schemes and living plant walls around smart drip irrigation, so every zone gets exactly what it needs and nothing gets wasted.",
    benefits: [
      "Planting schemes chosen for your site's sun, soil and wind exposure",
      "Living plant walls for courtyards and boundary walls",
      "Zoned drip irrigation instead of blanket sprinkler watering",
      "Smart scheduling that adjusts to weather, not a fixed timer",
    ],
    materialPartner: null,
    relatedCategory: "LandScape",
    faq: [
      {
        q: "Is a plant wall difficult to maintain?",
        a: "Less than most people expect — the key is choosing the right species for the wall's light exposure and pairing it with proper irrigation from the start, which is exactly what we design for.",
      },
      {
        q: "How much water does smart irrigation actually save?",
        a: "Zoned drip irrigation with weather-based scheduling waters only what's needed, where it's needed — a significant reduction compared to a single blanket sprinkler cycle across an entire garden.",
      },
    ],
  },
];

export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug);
}

import boonHero from "../assets/projects/boon/hero.jpg";
import boonFacade from "../assets/projects/boon/facade.jpg";
import boonView from "../assets/projects/boon/view.jpg";
import boonKitchen from "../assets/projects/boon/kitchen.jpg";
import boonKitchenWide from "../assets/projects/boon/kitchen-wide.jpg";

import wentworthDeck from "../assets/projects/wentworth/deck.jpg";
import wentworthPatio from "../assets/projects/wentworth/patio.jpg";
import wentworthWaterFeature from "../assets/projects/wentworth/waterfeature.jpg";
import wentworthGreenWall from "../assets/projects/wentworth/greenwall.jpg";
import wentworthLighting from "../assets/projects/wentworth/lighting.jpg";

import lessingPool from "../assets/projects/lessing/pool.jpg";
import lessingPoolSteps from "../assets/projects/lessing/pool-steps.jpg";
import lessingPoolGarden from "../assets/projects/lessing/pool-garden.jpg";
import lessingPoolWide from "../assets/projects/lessing/pool-wide.jpg";

import wagnerWaterFeature from "../assets/projects/wagner/waterfeature.jpg";
import wagnerView1 from "../assets/projects/wagner/view1.jpg";
import wagnerView2 from "../assets/projects/wagner/view2.jpg";
import wagnerView5 from "../assets/projects/wagner/view5.jpg";

import grayDeckDining from "../assets/projects/gray/deck-dining.jpg";
import grayPathway from "../assets/projects/gray/pathway.jpg";
import grayPoolHouse from "../assets/projects/gray/pool-house.jpg";
import grayBench from "../assets/projects/gray/bench.jpg";
import grayPoolSail from "../assets/projects/gray/pool-sail.jpg";

import brownPoolWide from "../assets/projects/brown/pool-wide.jpg";
import brownPoolHouse from "../assets/projects/brown/pool-house.jpg";
import brownDeckPool from "../assets/projects/brown/deck-pool.jpg";
import brownBench from "../assets/projects/brown/bench.jpg";
import brownDeckHouse from "../assets/projects/brown/deck-house.jpg";

import simonovaPergolaHouse from "../assets/projects/simonova/pergola-house.jpg";
import simonovaPergolaDeck from "../assets/projects/simonova/pergola-deck.jpg";
import simonovaDeckTrellis from "../assets/projects/simonova/deck-trellis.jpg";
import simonovaDusk from "../assets/projects/simonova/dusk.jpg";

export const categories = ["All", "LandScape", "HardScape", "AquaScape", "FireScape", "LightScape"];

export const projects = [
  {
    slug: "boon-scape",
    name: "Boon Scape",
    location: "Beach Rd, Melkboss",
    categories: ["HardScape"],
    image: boonKitchenWide,
    description:
      "A beachfront home reimagined with a hand-woven reed façade and a shaded pergola. The rebuild carries through to a built-in outdoor kitchen, positioned to catch the sea view on the way down to the beach road.",
    gallery: [boonKitchenWide, boonHero, boonFacade, boonView, boonKitchen],
  },
  {
    slug: "wentworth-scape",
    name: "Wentworth Scape",
    location: "Wentworth, Durbanville",
    categories: ["LightScape", "HardScape", "AquaScape", "LandScape"],
    image: wentworthPatio,
    description:
      "A composite deck and louvre pergola turned an unused side yard into the family's main gathering space. A living wall of potted plants and layered feature lighting carry the space from afternoon into evening.",
    gallery: [wentworthPatio, wentworthDeck, wentworthGreenWall, wentworthWaterFeature, wentworthLighting],
  },
  {
    slug: "lessing-scape",
    name: "Lessing Scape",
    location: "Big Bay",
    categories: ["HardScape"],
    image: lessingPool,
    description:
      "A resort-style pool and surrounding composite deck, built to anchor the back garden of this home from morning swims to evening entertaining.",
    gallery: [lessingPool, lessingPoolWide, lessingPoolSteps, lessingPoolGarden],
  },
  {
    slug: "wagner-scape",
    name: "Wagner Scape",
    location: "Durbanville",
    categories: ["HardScape"],
    image: wagnerView1,
    description:
      "A timber slat feature wall with water spouts anchors the pool area at this home — the sound of moving water built into the design as much as the view.",
    gallery: [wagnerView1, wagnerWaterFeature, wagnerView2, wagnerView5],
  },
  {
    slug: "gray-scape",
    name: "Gray Scape",
    location: "Newlands",
    categories: ["HardScape"],
    image: grayDeckDining,
    description:
      "A compact courtyard rebuilt around a timber deck, a built-in bench, and a plunge pool — shaded by a sail canopy and framed by dense planting on every side.",
    gallery: [grayDeckDining, grayPoolSail, grayPoolHouse, grayBench, grayPathway],
  },
  {
    slug: "brown-scape",
    name: "Brown Scape",
    location: "Sunset Beach",
    categories: ["HardScape"],
    image: brownPoolWide,
    description:
      "A pool and surrounding timber deck built to wrap this Sunset Beach home's back garden corner to corner, with a curved built-in bench anchoring the seating area.",
    gallery: [brownPoolWide, brownDeckPool, brownPoolHouse, brownBench, brownDeckHouse],
  },
  {
    slug: "simonova-scape",
    name: "Simonova Scape",
    location: "Somerset West",
    categories: ["HardScape"],
    image: simonovaPergolaHouse,
    description:
      "A timber pergola and composite deck built into the corner of this new-build's garden, with trellis planting boxes and artificial turf finishing the space.",
    gallery: [simonovaPergolaHouse, simonovaPergolaDeck, simonovaDeckTrellis, simonovaDusk],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}

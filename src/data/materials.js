import materialTimber from "../assets/materials/timber.jpg";
import materialComposite from "../assets/materials/composite.jpg";
import materialNaturalStone from "../assets/materials/natural-stone.jpg";
import materialSteel from "../assets/materials/steel.jpg";
import materialConcrete from "../assets/materials/concrete.jpg";
import materialLighting from "../assets/materials/lighting.jpg";
import materialPlanting from "../assets/materials/planting.jpg";

export const materials = [
  { slug: "timber", name: "Timber", image: materialTimber, desc: "Warm, natural, and built to weather beautifully outdoors." },
  { slug: "composite", name: "Composite", image: materialComposite, desc: "Low-maintenance decking with the look of timber, none of the upkeep." },
  { slug: "natural-stone", name: "Natural Stone", image: materialNaturalStone, desc: "Quarried stone for walls, paving, and features that age with character." },
  { slug: "steel", name: "Steel", image: materialSteel, desc: "Structural framing and pergolas — precise lines, engineered to last." },
  { slug: "concrete", name: "Concrete", image: materialConcrete, desc: "Cast-in-place counters, benches, and surfaces finished to a soft matte." },
  { slug: "lighting", name: "Lighting", image: materialLighting, desc: "Layered, architectural lighting that extends the day into evening." },
  { slug: "planting", name: "Planting", image: materialPlanting, desc: "Softscape that frames the architecture without competing with it." },
];

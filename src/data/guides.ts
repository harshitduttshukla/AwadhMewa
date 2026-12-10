interface Guide {
  handle: string;
  title: string;
  description: string;
  sections: { heading: string; text: string }[];
  links: { label: string; href: string }[];
  source: { label: string; href: string };
}

export const GUIDES: Guide[] = [
  {
    handle: "mamra-vs-california-almonds",
    title: "Mamra vs California Almonds",
    description: "Compare Awadh Mewa’s Mamra and California almond options by kernel shape, pack type and how you plan to use them.",
    sections: [
      {
        heading: "Compare the listing and the kernel",
        text: "In our range, regular Mamra is sold unpolished, the medium option is described as concave, and the jumbo Mamra comes in a jar. The regular California listing is a whole almond for snacks or soaking. California almonds include multiple varieties, and the thin-skinned Nonpareil is a separate option in the catalogue.",
      },
      {
        heading: "Choose by recipe and pack size",
        text: "Try a smaller pack to compare the two as snacks. If the recipe calls for whole almonds in badam milk, either whole option can be blended. Choose pre-sliced badam when the recipe needs an even garnish. Compare the 250 g, 500 g and 1 kg prices for the specific product you prefer.",
      },
    ],
    links: [
      { label: "Regular Mamra Badam", href: "/products/mamro-small" },
      { label: "Regular California Almonds", href: "/products/badam-regular" },
      { label: "Sliced Almonds", href: "/products/almonds-sliced" },
      { label: "All Almonds", href: "/collections/almonds-badam" },
    ],
    source: {
      label: "Almond Board of California variety guide",
      href: "https://www.almonds.org/almond-industry/processors-and-suppliers/varieties-and-forms",
    },
  },
  {
    handle: "w180-vs-w240-vs-w320-cashews",
    title: "W180 vs W240 vs W320 Cashews",
    description: "Learn what the size codes mean for whole cashews and when to choose jumbo, medium or regular kaju.",
    sections: [
      {
        heading: "What the numbers measure",
        text: "The trade grades group whole cashews by how many kernels fit into a pound. The Association of Food Industries specifies 140–180 kernels per pound for size 180, 220–240 for size 240 and 300–320 for size 320. Fewer kernels per pound means larger whole cashews. The number printed on a grade describes the size class of the kernel, while the pack weight describes how much you buy.",
      },
      {
        heading: "Which size works for your recipe?",
        text: "Use W180 when you want large whole kernels on a platter. Medium W240 works well where pieces should stay whole in pulao, and regular W320 suits everyday snacking or grinding. When the recipe calls for chopped or blended nuts, consider split fadcha or broken tukda.",
      },
    ],
    links: [
      { label: "W180 Jumbo Kaju", href: "/products/cashew-whole-large" },
      { label: "W240 Medium Whole Kaju", href: "/products/cashew-whole-medium" },
      { label: "W320 Regular Whole Kaju", href: "/products/cashew-whole-small" },
      { label: "All Cashew Nuts", href: "/collections/cashew-nuts-kaju" },
    ],
    source: {
      label: "Association of Food Industries cashew specifications",
      href: "https://afius.org/afi-specifications-for-cashew-kernels/",
    },
  },
  {
    handle: "how-to-store-dry-fruits",
    title: "How to Store Dry Fruits",
    description: "Learn how to store opened nuts, raisins, figs and mixed dry fruits, and what to check on the pack label.",
    sections: [
      {
        heading: "Start with the pack label",
        text: "Follow the storage directions and dates printed on the pack. Once opened, close the pack well or transfer its contents to a clean, dry, tightly sealed container. Keep the label or note its date and put the container in a cool, dry, dark cupboard away from the stove and sunlight.",
      },
      {
        heading: "Keep moisture out",
        text: "Use a dry spoon or pour out the amount you need. Keep a frequently used portion in a small container so the rest stays sealed. If the pack calls for refrigeration, close it securely and follow that guidance. Choose a smaller pack if you open it often and use it slowly.",
      },
    ],
    links: [
      { label: "Dried Figs (Anjeer)", href: "/collections/dry-figs-anjeer" },
      { label: "Regular Dried Figs", href: "/products/fig-regular" },
      { label: "Raisins (Kishmish)", href: "/collections/raisins-kismis" },
      { label: "Mixed Dry Fruits", href: "/collections/dryfruit-mix" },
    ],
    source: {
      label: "National Center for Home Food Preservation storage guidance",
      href: "https://nchfp.uga.edu/how/dry/general-information-drying/packaging-and-storing-dried-foods/",
    },
  },
];

export function guideUrl(handle: string) {
  return `/guides/${handle}`;
}

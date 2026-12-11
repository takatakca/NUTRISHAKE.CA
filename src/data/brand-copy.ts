/** Translated from the ten French Clover descriptions in the Nutrition Shake snapshot.
 * Keep the source inventory, option groups, pricing and identifiers untouched.
 */
type DishCopy = { nameEn: string; nameEs: string; descriptionEn: string; descriptionEs: string };
export const dishCopy: Record<string, DishCopy> = {
  "salade-poulet": {
    nameEn: "Grilled chicken salad",
    nameEs: "Ensalada de pollo a la parrilla",
    descriptionEn: "Grilled chicken served over fresh greens.",
    descriptionEs: "Pollo a la parrilla sobre una cama de hojas verdes.",
  },
  "salade-steak": {
    nameEn: "Steak salad",
    nameEs: "Ensalada de bistec",
    descriptionEn: "Grilled steak with fresh greens.",
    descriptionEs: "Bistec a la parrilla con hojas verdes frescas.",
  },
  "salade-gyros": {
    nameEn: "Gyro salad",
    nameEs: "Ensalada de gyros",
    descriptionEn: "Gyro meat served over fresh greens.",
    descriptionEs: "Carne de gyros sobre una cama de hojas verdes.",
  },
  "salade-cesar": {
    nameEn: "Caesar salad",
    nameEs: "Ensalada César",
    descriptionEn: "Lettuce, Parmesan and creamy dressing.",
    descriptionEs: "Lechuga, parmesano y aderezo cremoso.",
  },
  "salade-maison": {
    nameEn: "House salad",
    nameEs: "Ensalada de la casa",
    descriptionEn: "Mixed greens with fresh vegetables.",
    descriptionEs: "Hojas verdes y verduras frescas.",
  },
  "trio-18-deux-salades-proteinees-2-breuvages": {
    nameEn: "Trio #18 — Two protein salads and two drinks",
    nameEs: "Trío n.º 18 — Dos ensaladas con proteína y dos bebidas",
    descriptionEn: "Choose two protein salads and two drinks to share.",
    descriptionEs: "Elige dos ensaladas con proteína y dos bebidas para compartir.",
  },
  "sous-marin-vegetarienne": {
    nameEn: "Vegetarian sub",
    nameEs: "Sándwich submarino vegetariano",
    descriptionEn:
      "Grilled vegetables and cheese with bell pepper, lettuce, tomato, onion and mushrooms on a sub roll.",
    descriptionEs:
      "Verduras a la parrilla y queso con pimiento, lechuga, tomate, cebolla y champiñones en pan de submarino.",
  },
  "tacos-haricots-noir": {
    nameEn: "Black bean taco",
    nameEs: "Taco de frijoles negros",
    descriptionEn: "A tortilla filled with seasoned black beans.",
    descriptionEs: "Una tortilla rellena de frijoles negros sazonados.",
  },
  "bouteille-d-eau": {
    nameEn: "Bottled water",
    nameEs: "Agua embotellada",
    descriptionEn: "A chilled bottle of water.",
    descriptionEs: "Una botella de agua fría.",
  },
  "diet-pepsi": {
    nameEn: "Diet Pepsi",
    nameEs: "Diet Pepsi",
    descriptionEn: "Diet cola served cold.",
    descriptionEs: "Refresco de cola de dieta servido frío.",
  },
};

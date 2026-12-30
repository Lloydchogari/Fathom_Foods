export type Dish = { name: string; note: string; price: number; zone: "Shallows" | "Reef" | "Deep" };

export const dishes: Dish[] = [
  { name: "Rock oysters", note: "Lemon, shallot vinegar", price: 14, zone: "Shallows" },
  { name: "Grilled prawns", note: "Peri-peri butter", price: 18, zone: "Shallows" },
  { name: "Steamed mussels", note: "White wine, garlic, parsley", price: 15, zone: "Shallows" },
  { name: "Seared kingklip", note: "Brown butter, capers", price: 26, zone: "Reef" },
  { name: "Charred calamari", note: "Chilli, lime, herbs", price: 19, zone: "Reef" },
  { name: "Tuna tataki", note: "Sesame, ginger, soy", price: 22, zone: "Reef" },
  { name: "Butter lobster", note: "Half or whole, over coals", price: 48, zone: "Deep" },
  { name: "King crab", note: "Drawn butter, charred lemon", price: 55, zone: "Deep" },
];
export const inZone = (z: Dish["zone"]) => dishes.filter((d) => d.zone === z);

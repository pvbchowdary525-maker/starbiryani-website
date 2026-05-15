export interface Dish {
  id: string;
  name: string;
  tagline: string;
  description: string;
  technique: string;
  price: number;
}

export const DISHES: Dish[] = [
  {
    id: "dum",
    name: "CHICKEN DUM",
    tagline: "Slow-sealed. Smoke-kissed.",
    description: "Hand-marinated chicken layered with aged basmati, sealed under dough, and cooked over slow coal for the deep, smoky soul of authentic Hyderabadi dum.",
    technique: "sealed-pot, 90 minutes, coal-fired",
    price: 320,
  },
  {
    id: "fry",
    name: "CHICKEN FRY",
    tagline: "Fierce. Fragrant. Fast.",
    description: "Andhra-spiced chicken fried in ghee with curry leaves and dried chilies, then tossed through aromatic rice. Sharp, smoky, unmistakably Telugu.",
    technique: "open-pan, ghee-fried, Andhra masala",
    price: 300,
  },
  {
    id: "mix",
    name: "CHICKEN MIX",
    tagline: "Dum meets Fry. One plate.",
    description: "The signature. Half slow-dum, half fiery fry, plated together so every spoon carries both the patience of Hyderabad and the heat of Andhra.",
    technique: "both methods, one bowl",
    price: 360,
  },
];

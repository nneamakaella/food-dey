export type Recipe = {
  id: string;
  name: string;
  category: string;
  cuisine: string;
  time: string;
  level: string;
  image: number;
  description: string;
  servings: number;
  ingredients: string[];
  method: string[];
  videoUrl?: string;
  tags: string[];
};

export const recipes: Recipe[] = [
  {
    id: "jollof",
    name: "Smoky party jollof rice",
    category: "Lunch",
    cuisine: "Other Tribes",
    time: "55 min",
    level: "Medium",
    image: require("../assets/jollof.jpg"),
    description: "A deeply flavoured tomato and pepper rice with that familiar party-style smoky finish.",
    servings: 4,
    ingredients: ["3 cups long-grain parboiled rice", "5 medium tomatoes", "2 red bell peppers", "2 scotch bonnet peppers", "2 onions", "⅓ cup vegetable oil", "2 tbsp tomato paste", "2 cups chicken stock", "Thyme, curry, bay leaf and salt"],
    method: ["Blend the tomatoes, bell peppers, scotch bonnet and one onion until smooth.", "Heat the oil, add sliced onion and tomato paste, and fry for 3–4 minutes.", "Pour in the blended pepper mix and cook until reduced and the oil begins to separate.", "Add stock and seasoning. Stir in the washed rice until evenly coated.", "Cover tightly and cook on low heat until the rice is tender, stirring gently when needed.", "Rest for 5 minutes, fluff with a fork and serve."],
    tags: ["Popular", "Family favourite"]
  },
  {
    id: "egusi",
    name: "Egusi soup with leafy greens",
    category: "Dinner",
    cuisine: "Igbo",
    time: "50 min",
    level: "Medium",
    image: require("../assets/egusi.jpg"),
    description: "A comforting melon-seed soup with greens, palm oil and your choice of protein.",
    servings: 5,
    ingredients: ["2 cups ground egusi", "2 handfuls ugu or spinach", "500 g assorted meat or fish", "½ cup palm oil", "2 tbsp ground crayfish", "1 onion", "Pepper and seasoning to taste"],
    method: ["Season and cook the protein until tender, keeping the stock.", "Mix egusi with a little water to form a thick paste.", "Heat palm oil gently and add chopped onion and pepper.", "Add egusi in small lumps and allow it to cook for a few minutes.", "Add stock, crayfish and protein. Simmer until the egusi is cooked through.", "Stir in the greens and cook briefly. Taste and adjust seasoning."],
    tags: ["Traditional", "Hearty"]
  },
  {
    id: "yam-egg",
    name: "Yam and garden egg sauce",
    category: "Breakfast",
    cuisine: "Other Tribes",
    time: "35 min",
    level: "Easy",
    image: require("../assets/yam.jpg"),
    description: "Boiled yam served with a rich, savoury garden egg sauce.",
    servings: 2,
    ingredients: ["½ medium yam", "5 garden eggs", "2 tomatoes", "1 onion", "1–2 scotch bonnet peppers", "2 tbsp palm oil", "Smoked fish (optional)", "Salt to taste"],
    method: ["Peel and cut yam into even chunks. Rinse and boil with a little salt until tender.", "Boil garden eggs until soft, then peel if needed and mash roughly.", "Blend or pound tomatoes, onion and pepper to your preferred texture.", "Heat palm oil, add the pepper mixture and cook until reduced.", "Stir in mashed garden eggs and flaked smoked fish. Season to taste.", "Serve warm with the boiled yam."],
    tags: ["Quick", "Budget friendly"]
  },
  {
    id: "beans",
    name: "Beans porridge with plantain",
    category: "Lunch",
    cuisine: "Yoruba",
    time: "1 hr",
    level: "Easy",
    image: require("../assets/beans.jpg"),
    description: "Soft beans cooked in a lightly rich pepper base and served with sweet plantain.",
    servings: 4,
    ingredients: ["2 cups brown beans", "2 ripe plantains", "1 onion", "2 tbsp palm oil", "2 tomatoes", "Pepper and salt", "Seasoning cube (optional)"],
    method: ["Pick and rinse the beans, then boil until almost soft.", "Add chopped onion and continue cooking until tender.", "Add blended tomatoes and pepper; simmer for 8 minutes.", "Stir in palm oil and seasoning. Cook until the flavours combine.", "Slice and fry or boil the plantain separately.", "Serve the beans with plantain."],
    tags: ["Affordable", "Filling"]
  }
];

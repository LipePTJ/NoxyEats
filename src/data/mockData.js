export const CATEGORIES = [
  { id: '1', name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300' },
  { id: '2', name: 'Pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300' },
  { id: '3', name: 'Sushi', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300' },
];

export const PRODUCTS = [
  {
    id: '1',
    name: 'NoxyBurger clássico',
    category: 'Burgers',
    price: 24.90,
    rating: 4.8,
    reviews: 320,
    description: 'Pão macio, hambúrguer artesanal, queijo cheddar e molho especial da casa.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    bestSeller: true,
    addons: [
      { id: 'a1', name: 'Bacon extra', price: 3.00 },
      { id: 'a2', name: 'Queijo extra', price: 2.00 },
      { id: 'a3', name: 'Carne Extra', price: 4.50 },
    ],
  },
  {
    id: '2',
    name: 'Nozza pepperoni',
    category: 'Pizzas',
    price: 34.90,
    rating: 4.9,
    reviews: 215,
    description: 'Massa artesanal crocante, molho de tomate pelati, muçarela e pepperoni.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
    bestSeller: true,
    addons: [
      { id: 'a4', name: 'Borda recheada', price: 5.00 },
      { id: 'a5', name: 'Pepperoni extra', price: 4.00 },
    ],
  },
  {
    id: '3',
    name: 'Noxy dog especial',
    category: 'Burgers',
    price: 16.90,
    rating: 4.7,
    reviews: 140,
    description: 'Pão brioche, salsicha artesanal, cheddar cremoso e batata palha.',
    image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?w=500',
    bestSeller: false,
    addons: [
      { id: 'a1', name: 'Bacon extra', price: 3.00 },
    ],
  },
  {
    id: '4',
    name: 'Sushi mix',
    category: 'Sushi',
    price: 39.90,
    rating: 4.9,
    reviews: 180,
    description: 'Combinado com 16 peças variadas de salmão fresco, uramaki e hossomaki.',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500',
    bestSeller: false,
    addons: [
      { id: 'a6', name: 'Cream cheese extra', price: 2.50 },
    ],
  },
];
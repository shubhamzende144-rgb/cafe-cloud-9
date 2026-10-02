/**
 * CAFE CLOUD 9 — edit everything here.
 * Menu names, prices and image paths match the cafe's own menu cards.
 * Do not add items that are not printed on those cards.
 */

export const CAFE = {
  name: "Cafe Cloud 9",
  rating: 4.6,
  tagline: "Good Food. Pocket-Friendly Prices. Cloud 9 Vibes.",
  phoneDisplay: "+91 90280 43043",
  phoneTel: "+919028043043",
  whatsapp: "https://wa.me/919028043043",
  /** Replace with the cafe's Instagram profile when you have the handle. */
  instagram: "https://instagram.com/",
  hoursLabel: "Open daily 10 AM – 10 PM",
  opens: "10:00",
  closes: "22:00",
  priceForTwo: 200,
  address:
    "Opp. Rajrajeshwari Hostel, near Fire Brigade Office, Aksy Society, Sant Tukaram Nagar, Pimpri Colony, Pimpri-Chinchwad, Maharashtra 411018",
  streetAddress:
    "Opp. Rajrajeshwari Hostel, near Fire Brigade Office, Aksy Society, Sant Tukaram Nagar, Pimpri Colony",
  locality: "Pimpri-Chinchwad",
  region: "Maharashtra",
  postalCode: "411018",
  lat: 18.6234864582,
  lng: 73.817585595,
  mapsDirections:
    "https://www.google.com/maps/search/?api=1&query=Cafe+Cloud+9+Opp+Rajrajeshwari+Hostel+Sant+Tukaram+Nagar+Pimpri+Colony+Pune+411018",
  mapsEmbed:
    "https://maps.google.com/maps?q=18.6234864582,73.8175855950&z=17&output=embed",
} as const;

export type MenuItem = {
  name: string;
  price: number;
};

export type MenuCategory = {
  id: string;
  label: string;
  image: string;
  imageAlt: string;
  note?: string;
  items: MenuItem[];
};

export const MENU: MenuCategory[] = [
  {
    id: "aloo-tikki",
    label: "Aloo Tikki",
    image: "/images/food/aloo-tikki.jpg",
    imageAlt: "Aloo tikki burgers from the Cafe Cloud 9 menu",
    items: [
      { name: "Regular", price: 25 },
      { name: "Grill", price: 30 },
      { name: "Butter Grill", price: 35 },
      { name: "Cheese", price: 45 },
    ],
  },
  {
    id: "wraps",
    label: "Wraps",
    image: "/images/food/wraps.jpg",
    imageAlt: "Grilled wraps from the Cafe Cloud 9 menu",
    items: [
      { name: "Veggie Wrap", price: 70 },
      { name: "Schezwan Wrap", price: 70 },
      { name: "Paneer Wrap", price: 90 },
      { name: "Mexicana Wrap", price: 70 },
    ],
  },
  {
    id: "burgers",
    label: "Burgers",
    image: "/images/food/burgers.jpg",
    imageAlt: "Veg burgers from the Cafe Cloud 9 menu",
    note: "Add on cheese ₹20 extra",
    items: [
      { name: "Corn Palak", price: 50 },
      { name: "Schezwan", price: 50 },
      { name: "Mexicana", price: 50 },
      { name: "Veggie Burger", price: 50 },
      { name: "Paneer", price: 80 },
      { name: "Veg Maharaja (Double Tikki)", price: 90 },
    ],
  },
  {
    id: "sandwich",
    label: "Sandwich",
    image: "/images/food/sandwich.jpg",
    imageAlt: "Grilled sandwiches from the Cafe Cloud 9 menu",
    note: "Add on cheese ₹10 extra",
    items: [
      { name: "Veg Sandwich", price: 40 },
      { name: "Cheese Cream Sandwich", price: 50 },
      { name: "Veg Cheese Chuteny Grill", price: 50 },
      { name: "Chocolate Sandwich", price: 50 },
      { name: "Creme Corn", price: 50 },
      { name: "BBQ Grilled Sandwich", price: 50 },
      { name: "Masala Sandwich", price: 60 },
      { name: "Pizza Sandwich", price: 60 },
      { name: "Tikki Grill Sandwich", price: 60 },
      { name: "Paneer Tikka Sandwich", price: 70 },
      { name: "Bombay Grilled Sandwich", price: 70 },
    ],
  },
  {
    id: "pizzas",
    label: "Pizzas",
    image: "/images/food/pizza.jpg",
    imageAlt: "8 inch pizzas from the Cafe Cloud 9 menu",
    note: "Size 8 inch",
    items: [
      { name: "Cheesy Cheese Pizza", price: 100 },
      { name: "Loaded Veg", price: 100 },
      { name: "Farm House", price: 100 },
      { name: "Veggie Paradise", price: 110 },
      { name: "Chilly Cheese", price: 110 },
      { name: "Paneer Pizza", price: 120 },
      { name: "Peppy Paneer", price: 120 },
      { name: "Paneer Makhani", price: 120 },
      { name: "Barbeque", price: 120 },
      { name: "Cafe Cloud9 Fully Loaded Pizza", price: 140 },
    ],
  },
  {
    id: "mocktails",
    label: "Mocktails",
    image: "/images/food/mocktails.jpg",
    imageAlt: "Mocktails from the Cafe Cloud 9 menu",
    items: [
      { name: "Ice Tea", price: 40 },
      { name: "Green Apple", price: 70 },
      { name: "Mint Mojito", price: 70 },
      { name: "Blue Curacao", price: 70 },
      { name: "Blue Berry", price: 70 },
      { name: "Spicy Lemonade", price: 70 },
    ],
  },
  {
    id: "coffee",
    label: "Coffee",
    image: "/images/food/coffee.jpg",
    imageAlt: "Cold coffee and hot coffee from the Cafe Cloud 9 menu",
    items: [
      { name: "Cold Coffee", price: 40 },
      { name: "Cold Coffee with Vanilla Ice Cream", price: 50 },
      { name: "Oreo Cold Coffee", price: 60 },
      { name: "Cold Coffee with Crush", price: 60 },
      { name: "Mocha Cold Coffee", price: 60 },
      { name: "Cad B", price: 70 },
      { name: "Cad M", price: 70 },
      { name: "Hot Coffee", price: 25 },
    ],
  },
];

export const GALLERY = [
  {
    src: "/images/gallery/interior-day.jpg",
    alt: "Bright dining room at Cafe Cloud 9 with yellow walls, blue chairs and cloud-shaped tables",
    span: "tall",
  },
  {
    src: "/images/gallery/mural.jpg",
    alt: "Yellow mural wall with a tree, hearts and hanging lamps at Cafe Cloud 9",
    span: "short",
  },
  {
    src: "/images/gallery/hangout.jpg",
    alt: "Friends gathered at Cafe Cloud 9 under warm pendant lights",
    span: "wide",
  },
  {
    src: "/images/gallery/cloud-tables.jpg",
    alt: "Cloud-shaped wooden tables and blue chairs at Cafe Cloud 9",
    span: "short",
  },
  {
    src: "/images/gallery/counter.jpg",
    alt: "Order counter and menu screens inside Cafe Cloud 9",
    span: "tall",
  },
  {
    src: "/images/gallery/blue-chairs.jpg",
    alt: "Blue metal chairs around wooden tables at Cafe Cloud 9",
    span: "short",
  },
  {
    src: "/images/gallery/interior-evening.jpg",
    alt: "Evening view of the Cafe Cloud 9 dining room and street-side windows",
    span: "wide",
  },
] as const;

export const REVIEWS = [
  { quote: "Perfect cafe for snacks.", who: "Google review" },
  { quote: "Amazing cafe, the owner is friendly.", who: "Google review" },
  { quote: "Awesome place to hang out with friends.", who: "Google review" },
] as const;

export function rupee(price: number) {
  return `₹${price}`;
}

export function lowestPrice() {
  return Math.min(...MENU.flatMap((category) => category.items.map((item) => item.price)));
}

export function marqueeNames() {
  return MENU.flatMap((category) => category.items.map((item) => item.name));
}

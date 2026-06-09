import CreamyCarbonara from "../assets/creamy-carbonara.jpg";
import Egusi from "../assets/egusi.webp";
import Ogbono from"../assets/ogbona.webp";
import Okra from "../assets/okora.jpg";
import Vegetable from"../assets/vegetable.jpg";
import Poundedyam from "../assets/poundedyam.jpg";
import eba from "../assets/eba.jpg";
import Semo from"../assets/semo.jpg";
import Amala from"../assets/amala.jpg"
import Jollof from"../assets/jollof.jpg"
import Fried from"../assets/friedrice.jpg"
import White from"../assets/whiterice.jpg"
import Coconut from"../assets/coconut.jpg"
import Zobo from"../assets/zobo.jpg"
import Bottled from"../assets/bottle.jpg"
import Freshed from "../assets/fresh.jpg"
const foods = [
  // PASTA
  {
    id: 1,
    name: "Chicken Alfredo",
    category: "Pasta",
    price: 3500,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9",
  },
  {
    id: 2,
    name: "Spaghetti Bolognese",
    category: "Pasta",
    price: 3000,
    image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb",
  },
  {
    id: 3,
    name: "Creamy Carbonara",
    category: "Pasta",
    price: 4000,
    image: CreamyCarbonara,
  },
  {
    id: 4,
    name: "Penne Arrabiata",
    category: "Pasta",
    price: 2800,
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3",
  },

  // SOUP
  {
    id: 5,
    name: "Egusi Soup",
    category: "Soup",
    price: 4000,
    image: Egusi,
  },
  {
    id: 6,
    name: "Ogbono Soup",
    category: "Soup",
    price: 3800,
    image: Ogbono,
  },
  {
    id: 7,
    name: "Okra Soup",
    category: "Soup",
    price: 3500,
    image: Okra,
  },
  {
    id: 8,
    name: "Vegetable Soup",
    category: "Soup",
    price: 3000,
    image: Vegetable,
  },

  // SWALLOW
  {
    id: 9,
    name: "Pounded Yam",
    category: "Swallow",
    price: 2000,
    image: Poundedyam,
  },
  {
    id: 10,
    name: "Eba",
    category: "Swallow",
    price: 1500,
    image: eba,
  },
  {
    id: 11,
    name: "Semo",
    category: "Swallow",
    price: 1500,
    image: Semo,
  },
  {
    id: 12,
    name: "Amala",
    category: "Swallow",
    price: 1800,
    image: Amala,
  },

  // RICE
  {
    id: 13,
    name: "Jollof Rice",
    category: "Rice",
    price: 2500,
    image: Jollof,
  },
  {
    id: 14,
    name: "Fried Rice",
    category: "Rice",
    price: 2700,
    image: Fried,
  },
  {
    id: 15,
    name: "White Rice & Stew",
    category: "Rice",
    price: 2200,
    image: White,
  },
  {
    id: 16,
    name: "Coconut Rice",
    category: "Rice",
    price: 3000,
    image:Coconut ,
  },

  // DRINKS
  {
    id: 17,
    name: "Chapman",
    category: "Drinks",
    price: 1000,
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e",
  },
  {
    id: 18,
    name: "Zobo",
    category: "Drinks",
    price: 800,
    image: Zobo,
  },
  {
    id: 19,
    name: "Bottled Water",
    category: "Drinks",
    price: 500,
    image:Bottled ,
  },
  {
    id: 20,
    name: "Fresh Juice",
    category: "Drinks",
    price: 1200,
    image: Freshed,
  },
];

export default foods;
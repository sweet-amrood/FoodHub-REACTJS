import biryaniImg from "../assets/biryani.png";
import karahiImg from "../assets/karahi.jpeg";
import bbqImg from "../assets/bbq.jpg";
import burgerImg from "../assets/burger.jpeg";
import nihariImg from "../assets/nihari.jpeg";
import pastaImg from "../assets/chinese.jpg";
import savourImg from "../assets/savour.jpeg";
import mazangprathaImg from "../assets/mazangpratha.jpg";
import cheeziousImg from "../assets/cheezious.jpg";
import papajohnsImg from "../assets/papajohns.png";
import mcdonaldsImg from "../assets/mcdonalds.png";
import kfcImg from "../assets/kfc.png";
import subwayImg from "../assets/subway.png";
import yumsImg from "../assets/yums.jpeg";
import haveliImg from "../assets/haveli.jpeg";
import { getAllMenuItems } from "../utils/menuHelpers";

export const restaurantData = [
  {
    slug: "master-biryani",
    name: "Master Biryani",
    image: biryaniImg,
    description: "Specializing in authentic Hyderabadi and Sindhi biryani",
    rating: "★★★★☆ 4.2",
    location: "Mall Road, Lahore",
    menuSections: [
      {
        id: "biryani",
        title: "Biryani",
        icon: "fa-utensils",
        items: [
          { name: "Hyderabadi Biryani", price: "rs.400" },
          { name: "Sindhi Biryani", price: "rs.450" },
          { name: "Tikka Biryani", price: "rs.650" },
          { name: "Biryani full", price: "rs.500" },
          { name: "Biryani Half", price: "rs.250" },
        ],
      },
      {
        id: "sides",
        title: "Sides",
        icon: "fa-leaf",
        items: [{ name: "Raita & Salad", price: "rs.100" }],
      },
      {
        id: "beverages",
        title: "Beverages",
        icon: "fa-glass-water",
        items: [
          { name: "Bottle", price: "rs.60" },
          { name: "Mineral Water", price: "rs.50" },
        ],
      },
    ],
  },
  {
    slug: "butt-karahi",
    name: "butt Karahi",
    image: karahiImg,
    description: "Famous for its rich, flavorful Karahi dishes and traditional Punjabi spices",
    rating: "★★★★☆ 4.6",
    location: "Lakshami Chowk, Lahore",
    menuSections: [
      {
        id: "karahi",
        title: "Karahi",
        icon: "fa-fire",
        items: [
          { name: "Chicken Karahi", price: "rs.2500" },
          { name: "Mutton Karahi", price: "rs.4700" },
          { name: "beef Karahi", price: "rs.3500" },
        ],
      },
      {
        id: "breads",
        title: "Breads & Sides",
        icon: "fa-bread-slice",
        items: [
          { name: "Naan", price: "50" },
          { name: "Raita & Salad", price: "rs.100" },
        ],
      },
      {
        id: "beverages",
        title: "Beverages",
        icon: "fa-glass-water",
        items: [
          { name: "Bottle", price: "rs.60" },
          { name: "Mineral Water", price: "rs.50" },
        ],
      },
    ],
  },
  {
    slug: "grill-badshah",
    name: "Grill Badshah",
    image: bbqImg,
    description: "Known for its royal grilled delicacies and mouth-watering barbecue.",
    rating: "★★★★★ 4.8",
    location: "cantt, Lahore",
    menuSections: [
      {
        id: "bbq",
        title: "BBQ & Grill",
        icon: "fa-fire-burner",
        items: [
          { name: "Tikka", price: "rs.450" },
          { name: "Seekh Kababs", price: "rs.400" },
          { name: "Kastoori Boti", price: "rs.750" },
          { name: "Makhan Tikka", price: "rs.750" },
          { name: "Makhan Kastoori Boti", price: "rs.450" },
          { name: "Makhan Seekh Kababs", price: "rs.700" },
          { name: "Grilled Chicken Piece", price: "rs.850" },
        ],
      },
      {
        id: "breads",
        title: "Breads",
        icon: "fa-bread-slice",
        items: [
          { name: "Naan", price: "50" },
          { name: " Garlic Naan", price: "80" },
        ],
      },
      {
        id: "sides",
        title: "Sides",
        icon: "fa-leaf",
        items: [{ name: "Raita", price: "rs.80" }],
      },
      {
        id: "beverages",
        title: "Beverages",
        icon: "fa-glass-water",
        items: [
          { name: "Bottle", price: "rs.70" },
          { name: "Mineral Water", price: "rs.60" },
        ],
      },
    ],
  },
  {
    slug: "ranchers",
    name: "Ranchers",
    image: burgerImg,
    description: "Serving the finest steaks and grilled and zinger burgres in a cozy, rustic setting.",
    rating: "★★★★☆ 4.4",
    location: "Shalimar Road, Lahore",
    menuSections: [
      {
        id: "burgers",
        title: "Burgers",
        icon: "fa-burger",
        items: [
          { name: "Krunch", price: "rs.399" },
          { name: "Bronco Chicken Burger", price: "rs.599" },
          { name: "Cronco Chicken Burger", price: "rs.599" },
          { name: "Chee Haww Chicken", price: "rs.899" },
          { name: "Mighty Rodeo Chicken", price: "rs.899" },
          { name: "Big Bang", price: "rs.899" },
          { name: "Big Ben", price: "rs.899" },
        ],
      },
      {
        id: "appetizers",
        title: "Fries & Sides",
        icon: "fa-cookie-bite",
        items: [
          { name: "Fries", price: "rs.199" },
          { name: "Curly Fries", price: "rs.349" },
          { name: "Gun Smoked Fries", price: "rs.449" },
          { name: "Waffle Fries", price: "rs.349" },
        ],
      },
      {
        id: "deals",
        title: "Deals",
        icon: "fa-tags",
        items: [
          { name: "Rancheese", price: "rs.699" },
          { name: "Cheeky Fries", price: "rs.649" },
        ],
      },
    ],
  },
  {
    slug: "waris-nihari-house",
    name: "Waris Nihari House",
    image: nihariImg,
    description: "A legendary destination for authentic, slow-cooked Nihari",
    rating: "★★★★☆ 4.5",
    location: "Anarkali, Lahore",
    menuSections: [
      {
        id: "nihari",
        title: "Nihari",
        icon: "fa-utensils",
        items: [
          { name: "Full Nihari", price: "rs.1700" },
          { name: "Half Nihari", price: "rs.900" },
          { name: "Nihari", price: "rs.700" },
          { name: "Full Magz Nihari", price: "rs.2200" },
          { name: "Half Magz Nihari", price: "rs.900" },
          { name: "Full Nalli Nihari", price: "rs.2300" },
          { name: "Half Nalli Nihari", price: "rs.900" },
          { name: "Magz Nihari", price: "rs.1900" },
          { name: "Nalli Nihari", price: "rs.1900" },
        ],
      },
      {
        id: "breads",
        title: "Breads",
        icon: "fa-bread-slice",
        items: [{ name: "Naan", price: "rs.50" }],
      },
      {
        id: "beverages",
        title: "Beverages",
        icon: "fa-glass-water",
        items: [{ name: "Cold Drink", price: "rs.220" }],
      },
    ],
  },
  {
    slug: "novu",
    name: "Novu",
    image: pastaImg,
    description: "A modern eatery offering exquisite Asian fusion cuisine with a creative twist.",
    rating: "★★★★★ 4.8",
    location: "Gulberg, Lahore",
    menuSections: [
      {
        id: "appetizers",
        title: "Appetizers",
        icon: "fa-shrimp",
        items: [
          { name: "Dim Sum", price: "rs.650" },
          { name: "Miso Soup", price: "rs.200" },
          { name: "Edamame", price: "rs.250" },
        ],
      },
      {
        id: "mains",
        title: "Main Course",
        icon: "fa-utensils",
        items: [
          { name: "Sushi Rolls", price: "rs.800" },
          { name: "Ramen", price: "rs.950" },
          { name: "Teriyaki Chicken", price: "rs.700" },
          { name: "Beef Udon", price: "rs.850" },
        ],
      },
      {
        id: "beverages",
        title: "Beverages",
        icon: "fa-mug-hot",
        items: [{ name: "Green Tea", price: "rs.100" }],
      },
    ],
  },
  {
    slug: "savour-foods",
    name: "Savour Foods",
    image: savourImg,
    description: "Serving deliciously flavorful Pakistani cuisine with a variety of traditional dishes.",
    rating: "★★★★★ 4.7",
    location: "Lakshami Chowk, Lahore",
    menuSections: [
      {
        id: "biryani",
        title: "Biryani & Rice",
        icon: "fa-utensils",
        items: [
          { name: "Biryani", price: "rs.450" },
          { name: "Chicken Biryani", price: "rs.550" },
        ],
      },
      {
        id: "karahi",
        title: "Karahi & Curries",
        icon: "fa-fire",
        items: [
          { name: "Mutton Karahi", price: "rs.1200" },
          { name: "Nihari", price: "rs.700" },
        ],
      },
      {
        id: "bbq",
        title: "BBQ & Kebabs",
        icon: "fa-fire-burner",
        items: [
          { name: "Seekh Kebabs", price: "rs.400" },
          { name: "Chapli Kebab", price: "rs.600" },
        ],
      },
      {
        id: "sides",
        title: "Breads & Sides",
        icon: "fa-bread-slice",
        items: [
          { name: "Naan", price: "rs.50" },
          { name: "Garlic Naan", price: "rs.80" },
          { name: "Dahi Bhalla", price: "rs.150" },
        ],
      },
      {
        id: "beverages",
        title: "Beverages",
        icon: "fa-glass-water",
        items: [{ name: "Cold Drink", price: "rs.100" }],
      },
    ],
  },
  {
    slug: "mazang-paratha",
    name: "Mazang Paratha",
    image: mazangprathaImg,
    description: "Famous for its crispy, buttery parathas and a variety of fillings.",
    rating: "★★★★☆ 4.2",
    location: "Jail Road, Lahore",
    menuSections: [
      {
        id: "parathas",
        title: "Parathas",
        icon: "fa-bread-slice",
        items: [
          { name: "Aloo Paratha", price: "rs.150" },
          { name: "Keema Paratha", price: "rs.250" },
          { name: "Chicken Paratha", price: "rs.300" },
          { name: "Paneer Paratha", price: "rs.180" },
          { name: "Gobi Paratha", price: "rs.160" },
        ],
      },
      {
        id: "sides",
        title: "Sides",
        icon: "fa-leaf",
        items: [
          { name: "Raita", price: "rs.50" },
          { name: "Mint Chutney", price: "rs.30" },
        ],
      },
      {
        id: "beverages",
        title: "Beverages",
        icon: "fa-glass-water",
        items: [{ name: "Lassi", price: "rs.120" }],
      },
    ],
  },
  {
    slug: "cheezious",
    name: "cheezious",
    image: cheeziousImg,
    description: "A cheesy haven with gourmet pizzas and loaded cheesy bites.",
    rating: "★★★★★ 4.8",
    location: "shadbagh, Lahore",
    menuSections: [
      {
        id: "pizza",
        title: "Pizza",
        icon: "fa-pizza-slice",
        items: [{ name: "Calzone Chunks (4 pcs)", price: "rs.1150" }],
      },
      {
        id: "appetizers",
        title: "Appetizers",
        icon: "fa-drumstick-bite",
        items: [
          { name: "Cheezy Sticks", price: "rs.630" },
          { name: "Oven Baked Wings", price: "rs.600" },
          { name: "Flaming Wings", price: "rs.650" },
          { name: "Arabic Rolls (4 pcs)", price: "rs.690" },
          { name: "Bihari Rolls (4 pcs)", price: "rs.690" },
        ],
      },
      {
        id: "deals",
        title: "Deals",
        icon: "fa-tags",
        items: [
          { name: "Bazooka", price: "rs.690" },
          { name: "Fries + Regular Drink", price: "rs.930" },
        ],
      },
    ],
  },
  {
    slug: "papa-johns",
    name: "Papa Johns",
    image: papajohnsImg,
    description: "Known for its fresh, hand-crafted pizzas and signature cheese-filled crust.",
    rating: "★★★★☆ 4.2",
    location: "Iqbal Town, Lahore",
    menuSections: [
      {
        id: "pizza",
        title: "Pizza",
        icon: "fa-pizza-slice",
        items: [
          { name: "Cheese Pizza (Small)", price: "rs.799" },
          { name: "Pepperoni Pizza (Small)", price: "rs.899" },
          { name: "Ultimate Meats Pizza (Medium)", price: "rs.1299" },
          { name: "BBQ Chicken Pizza (Large)", price: "rs.1499" },
        ],
      },
      {
        id: "appetizers",
        title: "Appetizers",
        icon: "fa-drumstick-bite",
        items: [
          { name: "Cheesy Breadsticks", price: "rs.499" },
          { name: "Garlic Parmesan Breadsticks", price: "rs.499" },
          { name: "Chicken Wings (6 pcs)", price: "rs.799" },
        ],
      },
      {
        id: "desserts",
        title: "Desserts",
        icon: "fa-ice-cream",
        items: [{ name: "Cinnamon Pull-Apart", price: "rs.599" }],
      },
    ],
  },
  {
    slug: "mc-donalds",
    name: "Mc Donalds",
    image: mcdonaldsImg,
    description: "Offering fast, delicious burgers and fries with quick service worldwide.",
    rating: "★★★★★ 4.9",
    location: "DHA, Lahore",
    menuSections: [
      {
        id: "burgers",
        title: "Burgers",
        icon: "fa-burger",
        items: [
          { name: "Big Mac", price: "rs.982.81" },
          { name: "Quarter Pounder with Cheese", price: "rs.985.23" },
          { name: "McChicken", price: "rs.509" },
          { name: "Chicken Mac", price: "rs.638" },
          { name: "Filet-o-Fish", price: "rs.495" },
        ],
      },
      {
        id: "chicken",
        title: "Chicken",
        icon: "fa-drumstick-bite",
        items: [
          { name: "Spicy McCrispy", price: "rs.612" },
          { name: "Chicken McNuggets (6 pcs)", price: "rs.375" },
        ],
      },
      {
        id: "deals",
        title: "Deals",
        icon: "fa-tags",
        items: [{ name: "McArabia", price: "rs.358" }],
      },
    ],
  },
  {
    slug: "kfc",
    name: "KFC",
    image: kfcImg,
    description: "World-renowned for its crispy fried chicken and finger-licking good meals.",
    rating: "★★★★★ 4.8",
    location: "Mall Road, Lahore",
    menuSections: [
      {
        id: "burgers",
        title: "Burgers",
        icon: "fa-burger",
        items: [
          { name: "Zinger Burger", price: "rs.600" },
          { name: "Zinger Stacker", price: "rs.660" },
          { name: "Kentucky Burger", price: "rs.660" },
          { name: "Mighty Zinger", price: "rs.770" },
        ],
      },
      {
        id: "chicken",
        title: "Chicken",
        icon: "fa-drumstick-bite",
        items: [{ name: "Crispy Chicken", price: "rs.550" }],
      },
      {
        id: "deals",
        title: "Deals & Combos",
        icon: "fa-tags",
        items: [
          { name: "Zinger Combo", price: "rs.910" },
          { name: "Value Bucket (9 pcs)", price: "rs.2050" },
          { name: "Family Festival 3", price: "rs.2590" },
        ],
      },
    ],
  },
  {
    slug: "subway",
    name: "Subway",
    image: subwayImg,
    description: "Customizable, fresh sandwiches made with a variety of fresh ingredients.",
    rating: "★★★★☆ 4.3",
    location: "Mall road, Lahore",
    menuSections: [
      {
        id: "subs",
        title: "Subs & Sandwiches",
        icon: "fa-bread-slice",
        items: [
          { name: "Chicken Tikka Sub (6 inch)", price: "rs.700" },
          { name: "Chicken Fajita Sub (6 inch)", price: "rs.700" },
          { name: "Roasted Chicken Breast Sub (6 inch)", price: "rs.630" },
          { name: "Peri Peri Chicken Sub (6 inch)", price: "rs.700" },
          { name: "Italian B.M.T.® Sub (6 inch)", price: "rs.700" },
          { name: "Veggie Delite® Sub (6 inch)", price: "rs.500" },
          { name: "BBQ Chicken Sub (6 inch)", price: "rs.700" },
          { name: "Chicken Teriyaki Sub (6 inch)", price: "rs.700" },
        ],
      },
    ],
  },
  {
    slug: "yum-chinese-thai",
    name: "Yum Chinese & Thai",
    image: yumsImg,
    description: "Bringing bold flavors with an array of Chinese and Thai specialties.",
    rating: "★★★★☆ 4.4",
    location: "Gulberg, Lahore",
    menuSections: [
      {
        id: "appetizers",
        title: "Appetizers & Seafood",
        icon: "fa-shrimp",
        items: [
          { name: "Honey Lemon Chilli Prawn", price: "rs.2695" },
          { name: "Prawns in Black Bean Sauce", price: "rs.2775" },
          { name: "Szechuan-style Braised Prawns", price: "rs.2775" },
        ],
      },
      {
        id: "mains",
        title: "Main Course",
        icon: "fa-utensils",
        items: [
          { name: "Sesame Honey Chilli Chicken", price: "rs.1795" },
          { name: "Khao Phad Gai (Chicken Fried Rice)", price: "rs.1595" },
          { name: "Khao Phad Goong (Prawn Fried Rice)", price: "rs.1795" },
          { name: "Khao Phad Phak (Vegetable Fried Rice)", price: "rs.1595" },
        ],
      },
      {
        id: "specials",
        title: "Chef Specials",
        icon: "fa-star",
        items: [{ name: "Yum Special Ped (Roasted Duck)", price: "rs.5295" }],
      },
    ],
  },
  {
    slug: "haveli-restaurant",
    name: "Haveli Restaurant",
    image: haveliImg,
    description: "A luxury dining experience offering Mughlai and traditional Pakistani cuisine.",
    rating: "★★★★☆ 4.5",
    location: "Old Lahore, Lahore",
    menuSections: [
      {
        id: "breakfast",
        title: "Breakfast",
        icon: "fa-sun",
        items: [
          { name: "Halwa Puri", price: "rs.395" },
          { name: "Fry Egg", price: "rs.245" },
          { name: "Omelette", price: "rs.295" },
          { name: "Cheese Omelette", price: "rs.345" },
          { name: "Haveli Special Omelette", price: "rs.445" },
        ],
      },
      {
        id: "parathas",
        title: "Parathas & Breads",
        icon: "fa-bread-slice",
        items: [
          { name: "Paratha", price: "rs.245" },
          { name: "Aloo Paratha", price: "rs.295" },
          { name: "Qeema Wala Paratha", price: "rs.345" },
          { name: "Kulcha", price: "rs.295" },
        ],
      },
      {
        id: "curries",
        title: "Curries & Karahi",
        icon: "fa-fire",
        items: [
          { name: "Chicken Channay", price: "rs.395" },
          { name: "Anda Channay", price: "rs.345" },
          { name: "Murgh Channay", price: "rs.445" },
          { name: "Shahi Paneer", price: "rs.545" },
          { name: "Paneer Tikka", price: "rs.545" },
          { name: "Mutter Paneer", price: "rs.545" },
          { name: "Methi Malai Murg", price: "rs.645" },
          { name: "Mutton Karahi", price: "rs.1045" },
          { name: "Mutton Black Pepper Karahi", price: "rs.1145" },
          { name: "Mutton Green Chilli Karahi", price: "rs.1245" },
          { name: "Mutton Saag Karahi", price: "rs.1345" },
        ],
      },
      {
        id: "bbq",
        title: "Kebabs & BBQ",
        icon: "fa-fire-burner",
        items: [
          { name: "Mutton Seekh Kebab", price: "rs.545" },
          { name: "Chicken Seekh Kebab", price: "rs.445" },
        ],
      },
      {
        id: "rice",
        title: "Biryani & Rice",
        icon: "fa-utensils",
        items: [
          { name: "Mutton Biryani", price: "rs.645" },
          { name: "Chicken Biryani", price: "rs.545" },
          { name: "Jangli Pulao", price: "rs.745" },
          { name: "Mutton Pulao", price: "rs.745" },
        ],
      },
      {
        id: "beverages",
        title: "Beverages",
        icon: "fa-glass-water",
        items: [{ name: "Lassi", price: "rs.245" }],
      },
    ],
  },
];

export function getRestaurantBySlug(slug) {
  const restaurant = restaurantData.find((r) => r.slug === slug);
  if (!restaurant) return null;
  return {
    ...restaurant,
    menu: getAllMenuItems(restaurant),
  };
}

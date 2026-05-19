export type Dish = {
  slug: string;
  name: string;
  price: string;
  image: string;
  alt: string;
  description: string;
  details: string;
  ingredients: string[];
};

export const menu: Dish[] = [
  {
    slug: "poulet-roti",
    name: "Poulet Rôti",
    price: "12 000 XAF",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&h=600&fit=crop",
    alt: "Poulet rôti grillé succulent",
    description: "Un plat classique croustillant et parfumé.",
    details: "Poulet rôti mijoté aux épices locales, servi avec des légumes de saison.",
    ingredients: ["Poulet", "Épices", "Légumes", "Huile d'olive"],
  },
  {
    slug: "eru",
    name: "eru",
    price: "9 500 XAF",
    image: "https://invest-time.com/wp-content/uploads/2023/12/eru-860x484.jpg",
    alt: "eru - plat traditionnel camerounais",
    description: "Un plat riche en saveurs et tradition.",
    details: "eru préparé avec du poisson séché, des crevettes et des legumes.",
    ingredients: ["fufu", "Poisson séché", "Crevettes", "legumes"],
  },
  {
    slug: "tilapia-grille",
    name: "Tilapia Grillé",
    price: "14 000 XAF",
    image: "https://thumbs.dreamstime.com/b/tilapia-grill%C3%A9-38554014.jpg",
    alt: "Tilapia grillé frais",
    description: "Poisson grillé à la perfection.",
    details: "Tilapia grillé, assaisonné aux herbes et servi avec du plantain rôti.",
    ingredients: ["Tilapia", "Herbes", "Citron", "Plantain"],
  },
  {
    slug: "koki",
    name: "Koki",
    price: "6 500 XAF",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxWkiD-Od_1p20cLpEnWov5V5r5RsceW2rlw&s",
    alt: "Koki - plat traditionnel camerounais à base de haricots",
    description: "Accompagnement acidulé et croquant.",
    details: "Légumes marinés aux épices, parfaits comme accompagnement frais.",
    ingredients: ["plantain ", "piment", "sel", "Huile"],
  },
  {
    slug: "mbongo",
    name: "Mbongo",
    price: "8 500 XAF",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCHjKGMtB6LS_qw_8iE5pPlWNnQMo142pmTA&s",
    alt: "Mbongo - plat traditionnel camerounais à base de légumes et de viande",
    description: "Accompagnement riche en saveurs et tradition.",
    details: "Mbongo préparé avec de la viande, une sauce épicée et des poivrons.",
    ingredients: ["Viande", "Sauce", "Poivrons", "Oignons"],
  },
  {
    slug: "poisson-braise",
    name: "Poisson Braisé",
    price: "15 000 XAF",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbh-e-h_YTnr7ooXNvfxBhvqS-qtGobx5Zxg&s",
    alt: "Poisson braisé avec légumes",
    description: "Plats fumés et gourmands.",
    details: "Poisson braisé servi avec une sauce épicée et des légumes sautés.",
    ingredients: ["Poisson", "Épices", "Légumes", "Ail"],
  },
  {
    slug: "pate-chaud",
    name: "Pâté Chaud",
    price: "3 500 XAF",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrbmWOVAxv9ClGAX7DMFXx0IbxQIPuh_LByg&s",
    alt: "Pâté chaud croustillant",
    description: "Snack chaud et croustillant.",
    details: "Pâté chaud garni de viande épicée et de légumes frais.",
    ingredients: ["Pâte", "Viande", "Oignons", "Épices"],
  },
  {
    slug: "salade-cesar",
    name: "Salade César",
    price: "7 000 XAF",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiQkFrmM5bFZiH_ZAU9MvIOWNTFMn_zDej6g&s",
    alt: "Salade César gourmande",
    description: "Fraîcheur légère et gourmande.",
    details: "Salade César servie avec poulet grillé, croûtons et parmesan.",
    ingredients: ["Salade", "Poulet", "Parmesan", "Croûtons"],
  },
  {
    slug: "omelette-aux-legumes",
    name: "Omelette aux Légumes",
    price: "8 000 XAF",
    image: "https://s3-eu-west-1.amazonaws.com/images-ca-1-0-1-eu/recipe_photos/original/243442/Omelette_aux_l%C3%A9gumes_et_au_fromage.jpg",
    alt: "Omelette aux légumes fraîches",
    description: "Délicieuse omelette garnie de légumes frais.",
    details: "Omelette aux légumes sautés, servie avec du fromage et une sauce légère.",
    ingredients: ["Oeufs", "Légumes", "Fromage", "Sauce"],
  },
  {
    slug: "pizza-margherita",
    name: "Pizza Margherita",
    price: "11 000 XAF",
    image: "https://pizzeria-vendeuvre.fr/wp-content/uploads/2022/01/pizza-legume.webp",
    alt: "Pizza Margherita classique",
    description: "Classique italien simple et savoureux.",
    details: "Pizza Margherita avec sauce tomate, mozzarella et basilic frais.",
    ingredients: ["Pâte", "Tomate", "Mozzarella", "Basilic"],
  },
  {
    slug: "o kock",
    name: "o kock",
    price: "10 500 XAF",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtLpqriLN2DJVUkmeOknmZqZAtdAjZ_7StyA&s",
    alt: "o kock - plat traditionnel camerounais à base de viande hachée et d'épices",
    description: "o kock classique.",
    details: "o kock préparé avec de la viande hachée, des épices et un accompagnement traditionnel.",
    ingredients: ["manioc", "Viande", "peau", "legumes"],
  },
];

export function findDishBySlug(slug: string) {
  return menu.find((dish) => dish.slug === slug);
}

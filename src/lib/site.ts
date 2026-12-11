export const site = {
  name: "Sacramento BBQ Co.",
  handle: "@sacramentobbqco",
  instagramUrl: "https://www.instagram.com/sacramentobbqco/",
  tagline: "Oak smoke, long nights, meat worth the wait.",
  description:
    "Slow-smoked brisket, ribs and tri-tip from a Sacramento pit crew, for your table, your wedding or your next backyard.",
};

export const contact = {
  email: "hello@sacramentobbq.co",
  location: "Rotating pop-ups around Sacramento",
  serviceArea: "Greater Sacramento and the foothills",
  hours: [
    { days: "Wed – Thu", time: "11am – 7pm" },
    { days: "Fri – Sat", time: "11am – sold out" },
    { days: "Sunday", time: "Catering and private events" },
    { days: "Mon – Tue", time: "Closed for prep" },
  ],
};

export const ticker = [
  "Brisket",
  "Spare ribs",
  "Tri-tip",
  "Pulled pork",
  "Mac & cheese",
  "Slaw",
  "Pickles",
  "Oak smoke",
  "Sold out daily",
];

export type MenuItem = {
  id: string;
  code: string;
  name: string;
  blurb: string;
  price: string;
  image: string;
  alt: string;
};

export const menu: MenuItem[] = [
  {
    id: "brisket",
    code: "01",
    name: "Prime Brisket",
    blurb: "Salt and pepper bark, 14 hours over white oak, a deep pink ring.",
    price: "$34 / lb",
    image: "/images/menu-brisket.jpg",
    alt: "Sliced smoked brisket on a board",
  },
  {
    id: "ribs",
    code: "02",
    name: "Pork Ribs",
    blurb: "Country-style cut, lacquered with a sweet-heat glaze.",
    price: "$28 / half rack",
    image: "/images/menu-ribs.jpg",
    alt: "Smoked country-style pork ribs",
  },
  {
    id: "tritip",
    code: "03",
    name: "Oak-Fired Tri-Tip",
    blurb: "The California cut. Garlic-pepper rub, seared edges, sliced to order.",
    price: "$29 / lb",
    image: "/images/menu-tritip.jpg",
    alt: "Sliced tri-tip with a pink center",
  },
  {
    id: "pulled",
    code: "04",
    name: "Pulled Pork Sandwich",
    blurb: "Hand-pulled shoulder, cider slaw, soft bun, extra sauce on the side.",
    price: "$17",
    image: "/images/menu-pulled-pork.jpg",
    alt: "Pulled pork sandwich",
  },
  {
    id: "mac",
    code: "05",
    name: "Smoked Mac & Cheese",
    blurb: "Sharp cheddar, elbows, a whisper of oak from the top rack.",
    price: "$9",
    image: "/images/menu-mac.jpg",
    alt: "Baked macaroni and cheese",
  },
];

export const gallery = [
  { src: "/images/gallery-meal.jpg", alt: "Brisket, pulled pork, mac and cheese and corn on a blue plate", className: "col-span-2 row-span-2" },
  { src: "/images/gallery-pulling.jpg", alt: "Pork shoulder being pulled by hand", className: "" },
  { src: "/images/gallery-tritip-dinner.jpg", alt: "Tri-tip dinner plate", className: "" },
  { src: "/images/story-texas-plate.jpg", alt: "Central Texas-style brisket tray with sides", className: "col-span-2" },
  { src: "/images/gallery-country-ribs.jpg", alt: "Country-style ribs fresh off the smoker", className: "" },
  { src: "/images/menu-brisket.jpg", alt: "Sliced brisket with a smoke ring", className: "col-span-2" },
  { src: "/images/menu-tritip.jpg", alt: "Sliced tri-tip", className: "" },
];

export const photoCredits = [
  { title: "Ribs from the pit", author: "Thogru", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Ribs_from_the_pit.jpg" },
  { title: "Central Texas Style Barbecue in Pearland, TX", author: "Zach Garner", license: "GFDL", url: "https://commons.wikimedia.org/wiki/File:Central_Texas_Style_Barbecue_in_Pearland,_TX.jpg" },
  { title: "Brisketphoto", author: "Josh Evnin", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Brisketphoto.jpg" },
  { title: "Smoked country style pork ribs", author: "Dennis Brown", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Smoked_country_style_pork_ribs.jpg" },
  { title: "Tri tip", author: "Mark Miller", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Tri_tip.JPG" },
  { title: "Pulled pork sandwich", author: "jeffreyw", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Pulled_pork_sandwich.jpg" },
  { title: "Original Mac n Cheese", author: "Texasfoodgawker", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Original_Mac_n_Cheese_.jpg" },
  { title: "Pulled pork while pulling", author: "Thogru", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Pulled_pork_while_pulling.JPG" },
  { title: "Tri tip dinner", author: "Amadscientist", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Tri_tip_dinner.JPG" },
  { title: "Plate of brisket, BBQ ribs, pulled pork… (Pinkerton's BBQ)", author: "Gatorfan252525", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Plate_of_brisket,_BBQ_ribs,_pulled_pork,_South_Texas_beans_and_pickled_jalape%C3%B1os_from_the_Pinkerton%27s_BBQ_San_Antonio_location.jpg" },
  { title: "Traditional BBQ Meal", author: "Whoisjohngalt", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Traditional_BBQ_Meal.jpg" },
  { title: "CountryStyleRibs", author: "Roboscreech at English Wikipedia", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:CountryStyleRibs.JPG" },
];

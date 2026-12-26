export type MenuCategoryKey = "breakfast" | "lunch" | "coffee";

export type TileColor = "yellow" | "sky" | "coral" | "cobalt";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: MenuCategoryKey;
  image: string;
  tileColor: TileColor;
  tagColor: "yellow" | "cobalt";
  tagRotate: number;
  imageScale?: number;
  imageOffsetY?: number;
}

export interface MenuCategory {
  key: MenuCategoryKey;
  title: string;
  items: MenuItem[];
}

export const TILE_BG: Record<TileColor, string> = {
  yellow: "#f1c840",
  sky: "#a9bfd8",
  coral: "#d95848",
  cobalt: "#0d3f87",
};

export const MENU_ITEMS: MenuItem[] = [
  // Breakfast
  {
    id: "full-otto",
    name: "The full Zip",
    price: 15,
    description: "Scrambled eggs, sausage, potatoes, sourdough",
    category: "breakfast",
    image: "/images/menu/full-otto.webp",
    tileColor: "yellow",
    tagColor: "cobalt",
    tagRotate: -5,
    imageScale: 1.06,
  },
  {
    id: "berry-waffle",
    name: "Berry waffle",
    price: 12,
    description: "Raspberries, blueberries, dark syrup",
    category: "breakfast",
    image: "/images/menu/berry-waffle.webp",
    tileColor: "sky",
    tagColor: "yellow",
    tagRotate: 4,
    imageScale: 1.08,
  },
  {
    id: "two-eggs",
    name: "Two eggs your way",
    price: 9,
    description: "With buttered toast and jam",
    category: "breakfast",
    image: "/images/menu/two-eggs.webp",
    tileColor: "coral",
    tagColor: "yellow",
    tagRotate: -4,
    imageScale: 1.12,
  },
  {
    id: "pancakes",
    name: "Pancakes",
    price: 11,
    description: "A stack of three, cherry sauce",
    category: "breakfast",
    image: "/images/menu/pancakes.webp",
    tileColor: "cobalt",
    tagColor: "yellow",
    tagRotate: 5,
    imageScale: 1.1,
    imageOffsetY: -6,
  },

  // Lunch
  {
    id: "half-burger",
    name: "Half burger and chips",
    price: 13,
    description: "Quarter pound, house pickles, brioche",
    category: "lunch",
    image: "/images/menu/half-burger.webp",
    tileColor: "sky",
    tagColor: "yellow",
    tagRotate: -4,
    imageScale: 1.06,
  },
  {
    id: "tomato-soup",
    name: "Tomato soup",
    price: 8,
    description: "Roasted tomatoes, parsley, croutons",
    category: "lunch",
    image: "/images/menu/tomato-soup.webp",
    tileColor: "cobalt",
    tagColor: "yellow",
    tagRotate: 5,
    imageScale: 1.05,
  },
  {
    id: "chicken-salad",
    name: "Chicken salad",
    price: 14,
    description: "Little gem, radicchio, apple, herbs",
    category: "lunch",
    image: "/images/menu/chicken-salad.webp",
    tileColor: "yellow",
    tagColor: "cobalt",
    tagRotate: -6,
    imageScale: 1.06,
  },
  {
    id: "pickle-dog",
    name: "Pickle dog",
    price: 10,
    description: "Jalapeño, pink onion, mustard",
    category: "lunch",
    image: "/images/menu/pickle-dog.webp",
    tileColor: "coral",
    tagColor: "yellow",
    tagRotate: 4,
    imageScale: 1.08,
  },

  // Coffee and pie
  {
    id: "black-coffee",
    name: "Black coffee",
    price: 3,
    description: "Free refills until we close. Oat or almond milk, 75 cents",
    category: "coffee",
    image: "/images/menu/black-coffee.webp",
    tileColor: "coral",
    tagColor: "yellow",
    tagRotate: -5,
    imageScale: 1.15,
  },
  {
    id: "iced-coffee",
    name: "Iced coffee",
    price: 5,
    description: "Brewed overnight, poured over big ice",
    category: "coffee",
    image: "/images/menu/iced-coffee.webp",
    tileColor: "yellow",
    tagColor: "cobalt",
    tagRotate: 5,
    imageScale: 1.1,
  },
  {
    id: "orange-juice",
    name: "Fresh orange juice",
    price: 6,
    description: "Four oranges, nothing else",
    category: "coffee",
    image: "/images/menu/orange-juice.webp",
    tileColor: "sky",
    tagColor: "yellow",
    tagRotate: -4,
    imageScale: 1.15,
  },
  {
    id: "cherry-pie",
    name: "Cherry pie",
    price: 6,
    description: "Lattice top, baked every morning",
    category: "coffee",
    image: "/images/menu/cherry-pie.webp",
    tileColor: "cobalt",
    tagColor: "yellow",
    tagRotate: 4,
    imageScale: 1.1,
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    key: "breakfast",
    title: "Breakfast",
    items: MENU_ITEMS.filter((i) => i.category === "breakfast"),
  },
  {
    key: "lunch",
    title: "Lunch",
    items: MENU_ITEMS.filter((i) => i.category === "lunch"),
  },
  {
    key: "coffee",
    title: "Coffee and pie",
    items: MENU_ITEMS.filter((i) => i.category === "coffee"),
  },
];

export interface TimelineEntry {
  id: string;
  time: string;
  caption: string;
  image: string;
  alt: string;
}

export const LONG_TABLE_ENTRIES: TimelineEntry[] = [
  {
    id: "6am",
    time: "6 am",
    caption: "The farmers, and the first pot of black coffee.",
    image: "/images/table/black-coffee.webp",
    alt: "Overhead cup of freshly poured black coffee",
  },
  {
    id: "8am",
    time: "8 am",
    caption: "The school run. The full Zip, cut in half and shared.",
    image: "/images/table/scrambled-eggs.webp",
    alt: "The full Zip breakfast plate with scrambled eggs, sausage, potatoes and sourdough",
  },
  {
    id: "10am",
    time: "10 am",
    caption: "Late risers. Two eggs, any way they like them.",
    image: "/images/table/fried-eggs.webp",
    alt: "Two fried eggs with bacon, hashbrowns and toast",
  },
  {
    id: "noon",
    time: "Noon",
    caption: "Main Street closes for lunch. Half burgers all round.",
    image: "/images/table/half-burger.webp",
    alt: "Half burger and golden potato chips on a ceramic plate",
  },
  {
    id: "1pm",
    time: "1 pm",
    caption: "Whoever is passing through, and a bowl of tomato soup.",
    image: "/images/table/tomato-soup.webp",
    alt: "Bowl of roasted tomato soup topped with parsley and croutons",
  },
  {
    id: "3pm",
    time: "3 pm",
    caption: "Last call, and the last slice of cherry pie.",
    image: "/images/table/cherry-pie.webp",
    alt: "Slice of lattice-top cherry pie on a plate",
  },
];

export interface PolaroidItem {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  alt?: string;
  pinColor: "coral" | "sky";
  tilt: number;
  isHeartCard?: boolean;
  offsetY: number;
}

export const POLAROIDS: PolaroidItem[] = [
  {
    id: "last-slice",
    title: "Last slice",
    subtitle: "Gone by two",
    image: "/images/polaroids/last-slice.jpg",
    alt: "A slice of cherry pie on a white plate",
    pinColor: "coral",
    tilt: -5.5,
    offsetY: 16,
  },
  {
    id: "first-pot",
    title: "First pot",
    subtitle: "Weekdays at six",
    image: "/images/polaroids/first-pot.jpg",
    alt: "Pouring fresh black coffee at six in the morning",
    pinColor: "sky",
    tilt: 2.2,
    offsetY: 22,
  },
  {
    id: "good-boy",
    title: "Good boy",
    subtitle: "Waiting for toast",
    image: "/images/polaroids/good-boy.jpg",
    alt: "Small white dog waiting patiently outside Zip's",
    pinColor: "coral",
    tilt: -2.8,
    offsetY: 14,
  },
  {
    id: "save-me-one",
    title: "Save me one",
    subtitle: "The counter at noon",
    image: "/images/polaroids/save-me-one.jpg",
    alt: "Wooden diner stools lined up along the Zip's counter",
    pinColor: "sky",
    tilt: 2.5,
    offsetY: 22,
  },
  {
    id: "yours-next",
    title: "Yours next",
    subtitle: "Tag us and we hang it up",
    pinColor: "coral",
    tilt: -4.2,
    isHeartCard: true,
    offsetY: 10,
  },
];

export const CHAIR_IMAGES = [
  { src: "/images/chairs/chair-yellow.webp", colorName: "yellow" },
  { src: "/images/chairs/chair-coral.webp", colorName: "coral" },
  { src: "/images/chairs/chair-sky.webp", colorName: "sky" },
  { src: "/images/chairs/chair-cobalt.webp", colorName: "cobalt" },
  { src: "/images/chairs/chair-yellow.webp", colorName: "yellow" },
  { src: "/images/chairs/chair-coral.webp", colorName: "coral" },
  { src: "/images/chairs/chair-sky.webp", colorName: "sky" },
  { src: "/images/chairs/chair-cobalt.webp", colorName: "cobalt" },
];

export const RESERVATION_TIMES = [
  "10 am",
  "10:30 am",
  "11 am",
  "11:30 am",
  "12 pm",
  "12:30 pm",
  "1 pm",
  "1:30 pm",
  "2 pm",
];

export function generateReservationDays(count = 42): string[] {
  const days: string[] = [];
  const start = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const formatted = d.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    days.push(i === 0 ? `Today, ${d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}` : formatted);
  }
  return days;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Menu",
    links: [
      { label: "The menu", href: "#menu" },
      { label: "Order for pickup", href: "#dishes" },
      { label: "Catering", href: "#book" },
      { label: "Gift cards", href: "#menu" },
    ],
  },
  {
    heading: "Visit",
    links: [
      { label: "Hours and directions", href: "#visit" },
      { label: "What's on", href: "#on-the-line" },
      { label: "Our story", href: "#our-table" },
      { label: "Questions", href: "#book" },
      { label: "Jobs", href: "#visit" },
    ],
  },
  {
    heading: "Say hello",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/", external: true },
      { label: "Facebook", href: "https://www.facebook.com/", external: true },
      { label: "Email us", href: "mailto:hello@example.com", external: true },
    ],
  },
];

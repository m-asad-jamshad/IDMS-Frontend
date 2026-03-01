export interface NavItemsTypes {
  id: number;
  title: string;
  href: string;
}

export const navItems: NavItemsTypes[] = [
  {
    id: 1,
    title: "Home",
    href: "/",
  },
  {
    id: 2,
    title: "Products",
    href: "/products",
  },
  {
    id: 3,
    title: "Shops",
    href: "/shops",
  },
  {
    id: 4,
    title: "Offers",
    href: "/offers",
  },
  {
    id: 5,
    title: "Become a Seller ",
    href: "/become-seller",
  },
];

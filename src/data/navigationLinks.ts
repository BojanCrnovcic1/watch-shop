import type { NavigationLink } from "../types/navigation";

export const navigationLinks: NavigationLink[] = [
  {
    label: "SHOP",
    href: "/shop",
  },
  {
    label: "OUR STORY",
    href: "/about",
  },
  {
    label: "CONTACT",
    href: "/contact",
  },
];

export const shopCategories: NavigationLink[] = [
  {
    label: "ALL WATCHES",
    href: "/shop",
  },
  {
    label: "MEN'S WATCHES",
    href: "/shop/men",
  },
  {
    label: "WOMEN'S WATCHES",
    href: "/shop/women",
  },
  {
    label: "DIVER WATCHES",
    href: "/shop/diver",
  },
  {
    label: "CHRONOGRAPHS",
    href: "/shop/chronographs",
  },
  {
    label: "LIMITED EDITIONS",
    href: "/shop/limited-editions",
  },
];

export const footerLinks = {
  shop: [
    { label: "All Watches", href: "/shop" },
    { label: "Men's Watches", href: "/shop/men" },
    { label: "Women's Watches", href: "/shop/women" },
    { label: "Limited Editions", href: "/shop/limited-editions" },
  ],
  information: [
    { label: "Our Story", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
  support: [
    { label: "Shipping", href: "/faq" },
    { label: "Returns", href: "/faq" },
    { label: "Warranty", href: "/faq" },
  ],
};

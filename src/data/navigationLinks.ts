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
    href: "/shop?category=sve#catalog",
  },
  {
    label: "MEN'S WATCHES",
    href: "/shop?category=muški#catalog",
  },
  {
    label: "WOMEN'S WATCHES",
    href: "/shop?category=ženski#catalog",
  },
  {
    label: "DIVER WATCHES",
    href: "/shop?category=ronilački#catalog",
  },
  {
    label: "CHRONOGRAPHS",
    href: "/shop?category=hronografi#catalog",
  },
  {
    label: "LIMITED EDITIONS",
    href: "/shop?category=limitirane-serije#catalog",
  },
];

export const footerLinks = {
  shop: [
    { label: "All Watches", href: "/shop?category=sve#catalog" },
    { label: "Men's Watches", href: "/shop?category=muški#catalog" },
    { label: "Women's Watches", href: "/shop?category=ženski#catalog" },
    {
      label: "Limited Editions",
      href: "/shop?category=limitirane-serije#catalog",
    },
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

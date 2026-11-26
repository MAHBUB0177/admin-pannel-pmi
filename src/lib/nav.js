import {
  LayoutDashboard,
  FolderTree,
  Package,
  Boxes,
  TrendingUp,
  CalendarDays,
  Tags,
  Images,
  ShoppingCart,
  Ticket,
  Store,
  UserPlus,
  Inbox,
  Users,
  UserRound,
  Shield,
  KeyRound,
  Globe,
  Home,
  ShoppingBag,
  ScrollText,
  FileText,
  BadgeCheck,
  Scale,
  Mail,
  LogOut,
  Layers,
  CalendarRange,
  Receipt,
  Store as StoreIcon,
  ClipboardList,
  UserCog,
  PanelsTopLeft,
  Settings,
} from "lucide-react";

export const NAV_GROUPS = [
  {
    id: "main",
    label: null,
    icon: LayoutDashboard,
    items: [
      {
        label: "Dashboard",
        href: "/administrative/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    id: "catalog",
    label: "Catalog Management",
    icon: Layers,
    items: [
      {
        label: "Product Categories",
        href: "/administrative/category",
        icon: FolderTree,
      },
      { label: "Products", href: "/administrative/product", icon: Package },
      { label: "Inventory", href: "/administrative/inventory", icon: Boxes },
      {
        label: "Trending Products",
        href: "/administrative/tranding-product",
        icon: TrendingUp,
      },
    ],
  },
  {
    id: "events",
    label: "Events Management",
    icon: CalendarRange,
    items: [
      {
        label: "Event Categories",
        href: "/administrative/event-category",
        icon: Tags,
      },
      { label: "Events", href: "/administrative/event", icon: CalendarDays },
      {
        label: "Event Gallery",
        href: "/administrative/event-gallery",
        icon: Images,
      },
    ],
  },
  {
    id: "orders",
    label: "Orders & Transactions",
    icon: Receipt,
    items: [
      {
        label: "Product Purchases",
        href: "/administrative/order",
        icon: ShoppingCart,
      },
      {
        label: "Ticket Purchases",
        href: "/administrative/purchase",
        icon: Ticket,
      },
    ],
  },
  {
    id: "vendors",
    label: "Vendors & Stores",
    icon: StoreIcon,
    items: [
      {
        label: "Vendor Registrations",
        href: "/administrative/vendor-registration",
        icon: UserPlus,
      },
      { label: "Stores", href: "/administrative/store", icon: Store },
    ],
  },
  {
    id: "requests",
    label: "Requests & Approvals",
    icon: ClipboardList,
    items: [
      {
        label: "Category Requests",
        href: "/administrative/category-request",
        icon: Inbox,
      },
    ],
  },
  {
    id: "users",
    label: "Users & Access Control",
    icon: UserCog,
    items: [
      { label: "Users", href: "/administrative/user", icon: Users },
      { label: "Customers", href: "/administrative/customer", icon: UserRound },
      { label: "Roles", href: "/administrative/role", icon: Shield },
      {
        label: "Permissions",
        href: "/administrative/permission",
        icon: KeyRound,
      },
    ],
  },
  {
    id: "content",
    label: "Content Management",
    icon: PanelsTopLeft,
    items: [
      {
        label: "Website Settings",
        href: "/administrative/settings/website",
        icon: Globe,
      },
      {
        label: "Homepage",
        href: "/administrative/settings/home-page",
        icon: Home,
      },
      {
        label: "Product Page",
        href: "/administrative/settings/product-page",
        icon: ShoppingBag,
      },
      {
        label: "Term Categories",
        href: "/administrative/term-category",
        icon: ScrollText,
      },
      { label: "Terms", href: "/administrative/terms", icon: FileText },
      {
        label: "Compliance Categories",
        href: "/administrative/compliance-category",
        icon: BadgeCheck,
      },
      {
        label: "Compliances",
        href: "/administrative/compliances",
        icon: Scale,
      },
      {
        label: "Compliance Contact",
        href: "/administrative/compliance-contact",
        icon: Mail,
      },
    ],
  },
  {
    id: "system",
    label: "System",
    icon: Settings,
    items: [
      {
        label: "Logout",
        href: null,
        action: "logout",
        icon: LogOut,
      },
    ],
  },
];

export function findNavItem(pathname) {
  for (const group of NAV_GROUPS) {
    for (const item of group.items) {
      if (item.href && pathname.startsWith(item.href)) return item;
    }
  }
  return null;
}

export function findNavGroup(pathname) {
  for (const group of NAV_GROUPS) {
    if (group.items.some((item) => item.href && pathname.startsWith(item.href))) {
      return group;
    }
  }
  return null;
}

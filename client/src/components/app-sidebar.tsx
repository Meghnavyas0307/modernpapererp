import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Factory,
  ClipboardCheck,
  Users,
  Building2,
  Box,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Inventory",
    items: [
      {
        title: "Products",
        url: "/products",
        icon: Package,
      },
      {
        title: "Raw Materials",
        url: "/raw-materials",
        icon: Box,
      },
    ],
  },
  {
    title: "Sales",
    items: [
      {
        title: "Sales Orders",
        url: "/sales-orders",
        icon: ShoppingCart,
      },
      {
        title: "Customers",
        url: "/customers",
        icon: Users,
      },
    ],
  },
  {
    title: "Production",
    items: [
      {
        title: "Production Batches",
        url: "/production",
        icon: Factory,
      },
      {
        title: "Quality Control",
        url: "/quality",
        icon: ClipboardCheck,
      },
    ],
  },
  {
    title: "Procurement",
    items: [
      {
        title: "Purchase Orders",
        url: "/purchase-orders",
        icon: ShoppingCart,
      },
      {
        title: "Suppliers",
        url: "/suppliers",
        icon: Building2,
      },
    ],
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">M</span>
          </div>
          <div>
            <h2 className="text-base font-semibold text-sidebar-foreground">Modern Paper</h2>
            <p className="text-xs text-muted-foreground">ERP System</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {menuItems.map((section) => (
          <SidebarGroup key={section.title}>
            <SidebarGroupLabel className="text-xs font-medium uppercase tracking-wide">
              {section.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.url ? (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={location === section.url}
                      data-testid={`link-${section.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <Link href={section.url}>
                        <section.icon className="w-4 h-4" />
                        <span>{section.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ) : (
                  section.items?.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={location === item.url}
                        data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <Link href={item.url}>
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}

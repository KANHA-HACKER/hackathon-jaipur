import { User, Package, Heart, MapPin, Bell, MessageCircle, Settings, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const dashboardItems = [
  { icon: User, label: "Profile", description: "Manage your account details", to: "#" },
  { icon: Package, label: "Orders", description: "View order history and tracking", to: "#" },
  { icon: Heart, label: "Wishlist", description: "Your saved products", to: "/wishlist" },
  { icon: MapPin, label: "Addresses", description: "Manage delivery addresses", to: "#" },
  { icon: MessageCircle, label: "Messages", description: "Chat with sellers", to: "#" },
  { icon: Bell, label: "Notifications", description: "Order updates and offers", to: "#" },
  { icon: Settings, label: "Settings", description: "Account preferences", to: "#" },
];

const recentOrders = [
  { id: "MSM-2026-001", date: "Feb 18, 2026", status: "Delivered", total: "$45.99", items: 2 },
  { id: "MSM-2026-002", date: "Feb 15, 2026", status: "In Transit", total: "$28.50", items: 1 },
  { id: "MSM-2026-003", date: "Feb 10, 2026", status: "Processing", total: "$103.00", items: 3 },
];

const Dashboard = () => (
  <div className="container mx-auto px-4 py-8">
    {/* Header */}
    <div className="mb-8 flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-full gradient-hero text-xl font-bold text-primary-foreground">
        JD
      </div>
      <div>
        <h1 className="text-xl font-bold text-foreground">Welcome, John Doe</h1>
        <p className="text-sm text-muted-foreground">john.doe@example.com</p>
      </div>
    </div>

    <div className="grid gap-8 lg:grid-cols-3">
      {/* Quick Links */}
      <div className="lg:col-span-1">
        <h2 className="mb-4 text-sm font-semibold text-muted-foreground uppercase">Quick Links</h2>
        <div className="space-y-1.5">
          {dashboardItems.map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
              <Link
                to={item.to}
                className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-muted"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
          <button className="flex w-full items-center gap-3 rounded-xl p-3 text-destructive transition-colors hover:bg-destructive/10">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/10">
              <LogOut className="h-4 w-4" />
            </div>
            <span className="text-sm font-medium">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="lg:col-span-2">
        <h2 className="mb-4 text-sm font-semibold text-muted-foreground uppercase">Recent Orders</h2>
        <div className="space-y-3">
          {recentOrders.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card p-4 shadow-card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">{order.id}</p>
                  <p className="text-xs text-muted-foreground">{order.date} · {order.items} item{order.items > 1 ? "s" : ""}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">{order.total}</p>
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    order.status === "Delivered"
                      ? "bg-success/10 text-success"
                      : order.status === "In Transit"
                      ? "bg-primary/10 text-primary"
                      : "bg-warning/10 text-warning"
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { label: "Total Orders", value: "12" },
            { label: "Wishlist Items", value: "8" },
            { label: "Reviews Given", value: "5" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-4 text-center shadow-card">
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Dashboard;

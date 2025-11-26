import { useQuery } from "@tanstack/react-query";
import { KPICard } from "@/components/kpi-card";
import {
  Package,
  ShoppingCart,
  Factory,
  TrendingUp,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: recentOrders } = useQuery({
    queryKey: ["/api/sales-orders/recent"],
  });

  const { data: productionBatches } = useQuery({
    queryKey: ["/api/production/active"],
  });

  const { data: lowStockItems } = useQuery({
    queryKey: ["/api/inventory/low-stock"],
  });

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Overview of manufacturing operations
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-6 space-y-8">
      {/* Header Section */}
      <div className="animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 text-transparent bg-clip-text mb-2" data-testid="text-page-title">Dashboard</h1>
            <p className="text-base text-muted-foreground">
              Real-time overview of manufacturing operations at Modern Paper, Jinja
            </p>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-stagger">
        <KPICard
          title="Total Products"
          value={stats?.totalProducts || 0}
          icon={Package}
          subtitle="In catalog"
          testId="card-total-products"
        />
        <KPICard
          title="Active Orders"
          value={stats?.activeOrders || 0}
          icon={ShoppingCart}
          subtitle="In progress"
          testId="card-active-orders"
        />
        <KPICard
          title="Production Batches"
          value={stats?.activeBatches || 0}
          icon={Factory}
          subtitle="Currently running"
          testId="card-production-batches"
        />
        <KPICard
          title="Monthly Output"
          value={stats?.monthlyOutput || 0}
          icon={TrendingUp}
          trend={{ value: 12, isPositive: true }}
          testId="card-monthly-output"
        />
      </div>

      {/* Details Section */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-stagger">
        <Card className="glass-card border-0 bg-gradient-to-br from-white/95 to-white/80 dark:from-slate-900/90 dark:to-slate-800/80 backdrop-blur-xl hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 text-transparent bg-clip-text">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            {!recentOrders || recentOrders.length === 0 ? (
              <p className="text-sm text-muted-foreground">No recent orders</p>
            ) : (
              <div className="space-y-3">
                {recentOrders.slice(0, 5).map((order: any) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium font-mono truncate">{order.orderNumber}</p>
                      <p className="text-xs text-muted-foreground truncate">{order.customerName}</p>
                    </div>
                    <Badge variant={
                      order.status === 'completed' ? 'default' :
                      order.status === 'in_production' ? 'secondary' :
                      'outline'
                    } className="ml-2">
                      {order.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="glass-card border-0 bg-gradient-to-br from-white/95 to-white/80 dark:from-slate-900/90 dark:to-slate-800/80 backdrop-blur-xl hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text">Active Production</CardTitle>
          </CardHeader>
          <CardContent>
            {!productionBatches || productionBatches.length === 0 ? (
              <p className="text-sm text-muted-foreground">No active production batches</p>
            ) : (
              <div className="space-y-3">
                {productionBatches.slice(0, 5).map((batch: any) => (
                  <div key={batch.id} className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium font-mono truncate">{batch.batchNumber}</p>
                      <p className="text-xs text-muted-foreground truncate">{batch.productName}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-2">
                      {batch.qualityStatus === 'passed' && (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      )}
                      <Badge variant={batch.status === 'in_progress' ? 'default' : 'secondary'}>
                        {batch.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="glass-card border-0 bg-gradient-to-br from-white/95 to-white/80 dark:from-slate-900/90 dark:to-slate-800/80 backdrop-blur-xl hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 text-transparent bg-clip-text">Low Stock Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!lowStockItems || lowStockItems.length === 0 ? (
              <p className="text-sm text-muted-foreground">All stock levels normal</p>
            ) : (
              <div className="space-y-3">
                {lowStockItems.slice(0, 5).map((item: any) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground font-mono">SKU: {item.sku}</p>
                    </div>
                    <div className="ml-2 text-right">
                      <p className="text-sm font-mono font-semibold text-orange-600">
                        {item.currentStock}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Min: {item.minStockLevel}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import StatsCard from '@/components/StatsCard';
import RevenueChart from '@/components/RevenueChart';
import { ShoppingBag, Users, Package, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const [ordersRes, productsRes, usersRes] = await Promise.all([
        api.get('/orders?limit=1'),
        api.get('/products?limit=1'),
        api.get('/users?limit=1')
      ]);
      return {
        totalOrders: ordersRes.data.pagination.total,
        totalProducts: productsRes.data.pagination.total,
        totalCustomers: usersRes.data.pagination.total
      };
    }
  });

  if (isLoading) {
    return <div className="text-gray-500">Loading dashboard...</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Total Orders"
          value={stats?.totalOrders ?? 0}
          icon={<ShoppingBag className="text-blue-600" />}
          color="blue"
        />
        <StatsCard
          title="Products"
          value={stats?.totalProducts ?? 0}
          icon={<Package className="text-green-600" />}
          color="green"
        />
        <StatsCard
          title="Customers"
          value={stats?.totalCustomers ?? 0}
          icon={<Users className="text-purple-600" />}
          color="purple"
        />
        <StatsCard
          title="Active Tenants"
          value={5}
          icon={<TrendingUp className="text-orange-600" />}
          color="orange"
        />
      </div>

      <RevenueChart />
    </div>
  );
}

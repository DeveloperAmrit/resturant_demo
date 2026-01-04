import { DollarSign, ShoppingBag, Users, TrendingUp } from "lucide-react";

const stats = [
  { name: "Total Revenue", value: "$45,231.89", change: "+20.1%", icon: DollarSign },
  { name: "Active Orders", value: "12", change: "+2", icon: ShoppingBag },
  { name: "New Customers", value: "34", change: "+12%", icon: Users },
  { name: "Growth", value: "18.2%", change: "+4.3%", icon: TrendingUp },
];

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-900 mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-amber-50 rounded-lg">
                  <Icon className="w-6 h-6 text-amber-600" />
                </div>
                <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-stone-500 text-sm font-medium">{stat.name}</h3>
              <p className="text-2xl font-bold text-stone-900 mt-1">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm h-96">
          <h3 className="text-lg font-bold text-stone-900 mb-4">Recent Orders</h3>
          <div className="flex items-center justify-center h-full text-stone-400">
            Chart Placeholder
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm h-96">
          <h3 className="text-lg font-bold text-stone-900 mb-4">Popular Items</h3>
          <div className="flex items-center justify-center h-full text-stone-400">
            Chart Placeholder
          </div>
        </div>
      </div>
    </div>
  );
}

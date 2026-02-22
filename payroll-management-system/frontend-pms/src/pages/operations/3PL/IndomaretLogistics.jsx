import { useState, useEffect, useCallback } from "react";
import { Package, TrendingUp, CheckCircle, Truck, Clock, MapPin, RefreshCw, Loader2, Store, ShoppingCart } from "lucide-react";

export default function IndomaretLogistics() {
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const statistics = {
    total: 892,
    delivered: 756,
    inTransit: 98,
    processing: 38,
    stores: 156,
    totalWeight: 28940.5,
    regions: 8,
    activeRoutes: 24
  };

  const regionData = [
    { name: 'Jakarta & Tangerang', stores: 45, orders: 298, rate: 87 },
    { name: 'Bekasi & Depok', stores: 38, orders: 245, rate: 85 },
    { name: 'Bandung', stores: 28, orders: 178, rate: 89 },
    { name: 'Semarang', stores: 22, orders: 98, rate: 83 },
    { name: 'Surabaya', stores: 23, orders: 73, rate: 91 }
  ];

  const loadData = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date().toLocaleString('id-ID'));
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Store className="w-10 h-10" />
            <div>
              <h2 className="text-2xl font-bold">Indomaret Logistics</h2>
              <p className="text-sm opacity-90">Retail Distribution Network</p>
            </div>
          </div>
          <button
            onClick={loadData}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
            Refresh
          </button>
        </div>
        {lastUpdated && (
          <p className="text-xs opacity-75">Last updated: {lastUpdated}</p>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{statistics.total}</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-red-600 opacity-80" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Active Stores</p>
              <p className="text-2xl font-bold text-orange-600">{statistics.stores}</p>
            </div>
            <Store className="w-8 h-8 text-orange-600 opacity-80" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Regions</p>
              <p className="text-2xl font-bold text-blue-600">{statistics.regions}</p>
            </div>
            <MapPin className="w-8 h-8 text-blue-600 opacity-80" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Delivered</p>
              <p className="text-2xl font-bold text-green-600">{statistics.delivered}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600 opacity-80" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-red-600" />
            Performance by Region
          </h3>
          <div className="space-y-3">
            {regionData.map((region) => (
              <div key={region.name} className="border-l-4 border-red-500 bg-red-50 p-3 rounded-r-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-gray-800 text-sm">{region.name}</h4>
                  <span className="text-sm font-semibold text-red-600">{region.rate}%</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                  <div>
                    <p className="text-xs">Stores: <span className="font-semibold text-gray-900">{region.stores}</span></p>
                  </div>
                  <div>
                    <p className="text-xs">Orders: <span className="font-semibold text-gray-900">{region.orders}</span></p>
                  </div>
                </div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className="bg-red-500 h-1.5 rounded-full"
                    style={{ width: `${region.rate}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Truck className="w-5 h-5 text-orange-600" />
            Logistics Overview
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Active Routes</p>
                <p className="text-2xl font-bold text-orange-600">{statistics.activeRoutes}</p>
              </div>
              <Truck className="w-10 h-10 text-orange-600 opacity-80" />
            </div>
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">In Transit</p>
                <p className="text-2xl font-bold text-blue-600">{statistics.inTransit}</p>
              </div>
              <Clock className="w-10 h-10 text-blue-600 opacity-80" />
            </div>
            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Processing</p>
                <p className="text-2xl font-bold text-yellow-600">{statistics.processing}</p>
              </div>
              <Package className="w-10 h-10 text-yellow-600 opacity-80" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-red-500 to-orange-600 rounded-xl p-6 text-white">
        <h3 className="text-xl font-bold mb-2">Distribution Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <p className="text-sm opacity-90">Avg Delivery Time</p>
            <p className="text-2xl font-bold">1.2 days</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <p className="text-sm opacity-90">On-Time Rate</p>
            <p className="text-2xl font-bold">87%</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <p className="text-sm opacity-90">Store Coverage</p>
            <p className="text-2xl font-bold">92%</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <p className="text-sm opacity-90">Total Weight</p>
            <p className="text-2xl font-bold">{(statistics.totalWeight / 1000).toFixed(1)}t</p>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import { MapPin, Search, Package } from "lucide-react";

export default function OrderTracking({ selectedProject = 'jne' }) {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);

  const getProjectConfig = () => {
    const configs = {
      jne: {
        title: 'JNE Order Tracking',
        description: 'Lacak pesanan JNE Anda secara real-time',
        prefix: 'JNE',
        sampleData: {
          orderNumber: 'JNE123456789',
          status: 'In Transit',
          currentLocation: 'Jakarta Distribution Center',
          destination: 'Surabaya',
          estimatedDelivery: '2024-02-15 14:00',
          history: [
            { time: '2024-02-14 08:00', status: 'Order Created', location: 'Jakarta Warehouse' },
            { time: '2024-02-14 10:30', status: 'Picked Up', location: 'Jakarta Pickup Point' },
            { time: '2024-02-14 14:00', status: 'In Transit', location: 'Jakarta Distribution Center' },
            { time: '2024-02-14 18:00', status: 'Sorting', location: 'Jakarta Hub' },
          ]
        }
      },
      mup: {
        title: 'MUP Order Tracking',
        description: 'Lacak pesanan MUP Distribution secara real-time',
        prefix: 'MUP',
        sampleData: {
          orderNumber: 'MUP987654321',
          status: 'In Transit',
          currentLocation: 'Warehouse Jakarta Utara',
          destination: 'Bekasi',
          estimatedDelivery: '2024-02-15 16:00',
          history: [
            { time: '2024-02-14 07:00', status: 'Order Created', location: 'Warehouse Jakarta Utara' },
            { time: '2024-02-14 09:00', status: 'Picked Up', location: 'Loading Bay 3' },
            { time: '2024-02-14 12:00', status: 'In Transit', location: 'En Route to Bekasi' },
            { time: '2024-02-14 15:00', status: 'Quality Check', location: 'Transit Hub' },
          ]
        }
      },
      indomaret: {
        title: 'Indomaret Order Tracking',
        description: 'Lacak pengiriman Indomaret Logistics secara real-time',
        prefix: 'IDM',
        sampleData: {
          orderNumber: 'IDM456789123',
          status: 'In Transit',
          currentLocation: 'Indomaret DC Jakarta',
          destination: 'Bandung',
          estimatedDelivery: '2024-02-15 10:00',
          history: [
            { time: '2024-02-14 06:00', status: 'Order Created', location: 'Indomaret DC Jakarta' },
            { time: '2024-02-14 08:00', status: 'Picked Up', location: 'Loading Area' },
            { time: '2024-02-14 11:00', status: 'In Transit', location: 'Highway to Bandung' },
            { time: '2024-02-14 16:00', status: 'Sorting', location: 'Bandung Hub' },
          ]
        }
      },
      unilever: {
        title: 'Unilever Order Tracking',
        description: 'Lacak distribusi Unilever secara real-time',
        prefix: 'UNI',
        sampleData: {
          orderNumber: 'UNI789456123',
          status: 'In Transit',
          currentLocation: 'Unilever DC 1',
          destination: 'Semarang',
          estimatedDelivery: '2024-02-15 12:00',
          history: [
            { time: '2024-02-14 05:00', status: 'Order Created', location: 'Unilever DC 1' },
            { time: '2024-02-14 07:00', status: 'Picked Up', location: 'Distribution Center' },
            { time: '2024-02-14 10:00', status: 'In Transit', location: 'Central Java Route' },
            { time: '2024-02-14 14:00', status: 'Quality Check', location: 'Checkpoint' },
          ]
        }
      },
      wings: {
        title: 'Wings Order Tracking',
        description: 'Lacak pengiriman Wings Distribution secara real-time',
        prefix: 'WGS',
        sampleData: {
          orderNumber: 'WGS321654987',
          status: 'In Transit',
          currentLocation: 'Wings Distribution Center',
          destination: 'Yogyakarta',
          estimatedDelivery: '2024-02-15 13:00',
          history: [
            { time: '2024-02-14 06:30', status: 'Order Created', location: 'Wings DC' },
            { time: '2024-02-14 08:30', status: 'Picked Up', location: 'Loading Zone' },
            { time: '2024-02-14 11:30', status: 'In Transit', location: 'South Route' },
            { time: '2024-02-14 15:30', status: 'Sorting', location: 'Regional Hub' },
          ]
        }
      }
    };

    return configs[selectedProject] || configs.jne;
  };

  const config = getProjectConfig();

  const handleTrack = () => {
    if (!trackingNumber) return;

    setTrackingResult({
      ...config.sampleData,
      orderNumber: trackingNumber
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <MapPin className="w-6 h-6 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-800">{config.title}</h1>
        </div>
        <p className="text-gray-600">{config.description}</p>
      </div>

      <div className="mb-8">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={`Masukkan nomor resi ${config.prefix} atau order number...`}
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={handleTrack}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Track Order
          </button>
        </div>
      </div>

      {trackingResult && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm opacity-90">Order Number</p>
                <p className="text-2xl font-bold">{trackingResult.orderNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">Status</p>
                <p className="text-xl font-bold">{trackingResult.status}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
              <div>
                <p className="text-xs opacity-75">Current Location</p>
                <p className="font-semibold">{trackingResult.currentLocation}</p>
              </div>
              <div>
                <p className="text-xs opacity-75">Destination</p>
                <p className="font-semibold">{trackingResult.destination}</p>
              </div>
              <div>
                <p className="text-xs opacity-75">Est. Delivery</p>
                <p className="font-semibold">{trackingResult.estimatedDelivery}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Tracking History</h3>
            <div className="space-y-4">
              {trackingResult.history.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full ${index === trackingResult.history.length - 1 ? 'bg-blue-600' : 'bg-gray-400'}`}></div>
                    {index !== trackingResult.history.length - 1 && (
                      <div className="w-0.5 h-12 bg-gray-300"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-gray-800">{item.status}</p>
                      <p className="text-sm text-gray-500">{item.time}</p>
                    </div>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <MapPin size={14} />
                      {item.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {!trackingResult && (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <Package className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Masukkan Nomor Tracking</h3>
          <p className="text-gray-600">Masukkan nomor resi {config.prefix} atau order number untuk melacak pesanan Anda</p>
        </div>
      )}
    </div>
  );
}
import { useState, useEffect, useCallback } from "react";
import { Truck, User, MapPin, Clock, CheckCircle, Upload, RefreshCw, Loader2, FileSpreadsheet, Trash2, CheckSquare, Square } from "lucide-react";
import * as XLSX from 'xlsx';

const API_URL = 'http://localhost:5000';

export default function DeliveryAssignment({ selectedProject = 'jne' }) {
  const [assignments, setAssignments] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(null);
  const [selectedOrders, setSelectedOrders] = useState(new Set());
  const [isDeleting, setIsDeleting] = useState(false);
  const [statistics, setStatistics] = useState({
    totalDrivers: 0,
    uniqueUsers: 0
  });

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/delivery/${selectedProject}/all`);
      const result = await response.json();
      
      if (result.success) {
        setAssignments(result.data);
        calculateStatistics(result.data);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  }, [selectedProject]);

  const calculateStatistics = (data) => {
    const total = data.length;
    const uniqueUsers = new Set(data.map(d => d.user_id)).size;
    
    setStatistics({
      totalDrivers: total,
      uniqueUsers: uniqueUsers
    });
  };

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    e.target.value = null;

    if (!file) return;

    if (!file.name.match(/\.(xlsx|xls)$/i)) {
      alert('Format file tidak didukung. Silakan pilih file Excel (.xlsx atau .xls)');
      return;
    }

    setIsUploading(true);
    setUploadProgress({ current: 0, total: 1, percentage: 0 });

    try {
      const data = await readExcelFile(file);
      const transformedData = transformDataForUpload(data);

      const response = await fetch(`${API_URL}/api/delivery/${selectedProject}/upload`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: transformedData }),
      });

      const result = await response.json();

      if (result.success) {
        setUploadProgress({ current: 1, total: 1, percentage: 100 });
        alert(`Berhasil mengupload ${result.count} data driver`);
        await loadData();
        
        setTimeout(() => {
          setUploadProgress(null);
        }, 2000);
      } else {
        throw new Error(result.message || 'Upload gagal');
      }
    } catch (error) {
      alert(`Upload gagal: ${error.message}`);
      setUploadProgress(null);
    } finally {
      setIsUploading(false);
    }
  };

  const readExcelFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = e.target.result;
          const workbook = XLSX.read(data, { type: 'binary' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
          resolve(jsonData);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = () => reject(new Error('Gagal membaca file'));
      reader.readAsBinaryString(file);
    });
  };

  const transformDataForUpload = (data) => {
    if (data.length < 2) {
      throw new Error('File Excel kosong atau tidak valid');
    }

    const headers = data[0].map(h => h.toString().toLowerCase().trim());
    const rows = data.slice(1);

    return rows
      .filter(row => row.some(cell => cell && cell.toString().trim()))
      .map(row => {
        const obj = {};
        headers.forEach((header, index) => {
          obj[header] = row[index] || '';
        });
        return {
          user_id: obj.user_id?.toString() || '',
          driver_id: obj.driver_id?.toString() || '',
          driver_name: obj.driver_name?.toString() || '',
          driver_phone: obj.driver_phone?.toString() || ''
        };
      })
      .filter(obj => obj.user_id && obj.driver_id && obj.driver_name);
  };

  const handleDeleteAll = async () => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus semua data?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/delivery/${selectedProject}/all`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        alert('Semua data berhasil dihapus');
        await loadData();
      }
    } catch (error) {
      alert(`Gagal menghapus data: ${error.message}`);
    }
  };

  const handleSelectAll = useCallback(() => {
    if (selectedOrders.size === assignments.length && assignments.length > 0) {
      setSelectedOrders(new Set());
    } else {
      setSelectedOrders(new Set(assignments.map(item => item._id)));
    }
  }, [assignments, selectedOrders.size]);

  const handleSelectOrder = useCallback((orderId) => {
    setSelectedOrders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(orderId)) {
        newSet.delete(orderId);
      } else {
        newSet.add(orderId);
      }
      return newSet;
    });
  }, []);

  const handleBulkDelete = async () => {
    if (selectedOrders.size === 0) {
      alert('Silakan pilih minimal 1 driver untuk dihapus');
      return;
    }

    if (!window.confirm(`Apakah Anda yakin ingin menghapus ${selectedOrders.size} driver(s)?`)) {
      return;
    }

    setIsDeleting(true);

    try {
      const deletePromises = Array.from(selectedOrders).map(orderId =>
        fetch(`${API_URL}/api/delivery/${selectedProject}/${orderId}`, {
          method: 'DELETE'
        })
      );

      await Promise.all(deletePromises);
      
      alert(`Berhasil menghapus ${selectedOrders.size} driver(s)`);
      setSelectedOrders(new Set());
      await loadData();
    } catch (error) {
      console.error('Error deleting drivers:', error);
      alert('Terjadi kesalahan saat menghapus drivers');
    } finally {
      setIsDeleting(false);
    }
  };

  const getProjectTitle = () => {
    const titles = {
      jne: 'JNE',
      mup: 'MUP',
      indomaret: 'Indomaret Logistics',
      unilever: 'Unilever Distribution',
      wings: 'Wings Distribution'
    };
    return titles[selectedProject] || selectedProject.toUpperCase();
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Truck className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-800">{getProjectTitle()} Delivery Assignment</h1>
            </div>
            <p className="text-gray-600">Kelola assignment driver {getProjectTitle()} dan rute pengiriman</p>
          </div>
          
          <div className="flex gap-2">
            {selectedOrders.size > 0 && (
              <button
                onClick={handleBulkDelete}
                disabled={isDeleting}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-sm font-medium"
              >
                {isDeleting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Delete ({selectedOrders.size})
                  </>
                )}
              </button>
            )}
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileUpload}
              className="hidden"
              id={`file-upload-${selectedProject}`}
              disabled={isUploading}
            />
            <label
              htmlFor={`file-upload-${selectedProject}`}
              className={`flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer text-sm font-medium ${
                isUploading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isUploading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload size={16} />
                  Import Excel
                </>
              )}
            </label>

            <button
              onClick={loadData}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
            >
              {isLoading ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
              Refresh
            </button>

            <button
              onClick={handleDeleteAll}
              disabled={assignments.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium disabled:bg-gray-400"
            >
              Delete All
            </button>
          </div>
        </div>
      </div>

      {uploadProgress && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-blue-800">Upload Progress</span>
            <span className="text-sm text-blue-600">{Math.round(uploadProgress.percentage)}%</span>
          </div>
          <div className="w-full bg-blue-200 rounded-full h-3">
            <div 
              className="bg-blue-600 h-3 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${uploadProgress.percentage}%` }}
            ></div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-700 text-sm font-medium">Total Drivers</p>
              <p className="text-2xl font-bold text-blue-600">{statistics.totalDrivers}</p>
            </div>
            <User className="w-8 h-8 text-blue-600 opacity-80" />
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-700 text-sm font-medium">Unique Users</p>
              <p className="text-2xl font-bold text-green-600">{statistics.uniqueUsers}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600 opacity-80" />
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-800">Driver Assignments ({assignments.length})</h3>
        </div>
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
            </div>
          ) : assignments.length > 0 ? (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left">
                    <button
                      onClick={handleSelectAll}
                      className="flex items-center justify-center w-5 h-5 text-blue-600 hover:text-blue-700"
                    >
                      {selectedOrders.size === assignments.length && assignments.length > 0 ? (
                        <CheckSquare size={20} />
                      ) : (
                        <Square size={20} />
                      )}
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Driver ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Driver Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {assignments.map((assignment) => (
                  <tr key={assignment._id || `${assignment.user_id}-${assignment.driver_id}`} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleSelectOrder(assignment._id)}
                        className="flex items-center justify-center w-5 h-5 text-blue-600 hover:text-blue-700"
                      >
                        {selectedOrders.has(assignment._id) ? (
                          <CheckSquare size={20} />
                        ) : (
                          <Square size={20} />
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{assignment.user_id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{assignment.driver_id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{assignment.driver_name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{assignment.driver_phone}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-12">
              <FileSpreadsheet className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No data available</h3>
              <p className="mt-1 text-sm text-gray-500">Upload Excel file untuk melihat data driver</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
import React, { useState, useEffect } from "react";
import { User } from "../../types";
import { ShieldCheckIcon } from "@heroicons/react/24/outline";

interface UserPermissionsModalProps {
  isOpen: boolean;
  user: User;
  onClose: () => void;
  onSave: (userId: string, permissions: User["permissions"]) => void;
}

const UserPermissionsModal: React.FC<UserPermissionsModalProps> = ({
  isOpen,
  user,
  onClose,
  onSave
}) => {
  const [permissions, setPermissions] = useState(user.permissions || {
    canViewAllData: false,
    canEditInAssignedRegions: false,
    canCreateInAssignedRegions: false,
    canDeleteInAssignedRegions: false,
    canExportData: false,
    canShareData: false,
    toolsAccess: {
      distanceMeasurement: false,
      polygonDrawing: false,
      elevationAnalysis: false,
      infrastructureManagement: false
    }
  });

  useEffect(() => {
    if (user.permissions) {
      setPermissions(user.permissions);
    }
  }, [user]);

  const handleSave = () => {
    onSave(user.id, permissions);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <ShieldCheckIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Edit Permissions</h2>
                <p className="text-sm text-gray-500">
                  {user.name} - {user.email}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          {/* Data Permissions */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Permissions</h3>
            <div className="space-y-3">
              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={permissions.canViewAllData}
                  onChange={(e) =>
                    setPermissions({ ...permissions, canViewAllData: e.target.checked })
                  }
                  className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">View All Data</div>
                  <div className="text-sm text-gray-600">
                    Can view data beyond assigned regions
                  </div>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={permissions.canEditInAssignedRegions}
                  onChange={(e) =>
                    setPermissions({ ...permissions, canEditInAssignedRegions: e.target.checked })
                  }
                  className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Edit in Assigned Regions</div>
                  <div className="text-sm text-gray-600">
                    Can edit data in assigned regions only
                  </div>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={permissions.canCreateInAssignedRegions}
                  onChange={(e) =>
                    setPermissions({ ...permissions, canCreateInAssignedRegions: e.target.checked })
                  }
                  className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Create in Assigned Regions</div>
                  <div className="text-sm text-gray-600">
                    Can create new data in assigned regions
                  </div>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={permissions.canDeleteInAssignedRegions}
                  onChange={(e) =>
                    setPermissions({ ...permissions, canDeleteInAssignedRegions: e.target.checked })
                  }
                  className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Delete in Assigned Regions</div>
                  <div className="text-sm text-gray-600">
                    Can delete data in assigned regions
                  </div>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={permissions.canExportData}
                  onChange={(e) =>
                    setPermissions({ ...permissions, canExportData: e.target.checked })
                  }
                  className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Export Data</div>
                  <div className="text-sm text-gray-600">
                    Can export data to various formats
                  </div>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={permissions.canShareData}
                  onChange={(e) =>
                    setPermissions({ ...permissions, canShareData: e.target.checked })
                  }
                  className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Share Data</div>
                  <div className="text-sm text-gray-600">
                    Can share data with other users
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* GIS Tools Access */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">GIS Tools Access</h3>
            <div className="space-y-3">
              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={permissions.toolsAccess.distanceMeasurement}
                  onChange={(e) =>
                    setPermissions({
                      ...permissions,
                      toolsAccess: {
                        ...permissions.toolsAccess,
                        distanceMeasurement: e.target.checked
                      }
                    })
                  }
                  className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Distance Measurement Tool</div>
                  <div className="text-sm text-gray-600">
                    Measure distances between points on map
                  </div>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={permissions.toolsAccess.polygonDrawing}
                  onChange={(e) =>
                    setPermissions({
                      ...permissions,
                      toolsAccess: {
                        ...permissions.toolsAccess,
                        polygonDrawing: e.target.checked
                      }
                    })
                  }
                  className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Polygon Drawing Tool</div>
                  <div className="text-sm text-gray-600">
                    Draw and edit polygons on map
                  </div>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={permissions.toolsAccess.elevationAnalysis}
                  onChange={(e) =>
                    setPermissions({
                      ...permissions,
                      toolsAccess: {
                        ...permissions.toolsAccess,
                        elevationAnalysis: e.target.checked
                      }
                    })
                  }
                  className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Elevation Analysis Tool</div>
                  <div className="text-sm text-gray-600">
                    Analyze elevation profiles and terrain
                  </div>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={permissions.toolsAccess.infrastructureManagement}
                  onChange={(e) =>
                    setPermissions({
                      ...permissions,
                      toolsAccess: {
                        ...permissions.toolsAccess,
                        infrastructureManagement: e.target.checked
                      }
                    })
                  }
                  className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Infrastructure Management</div>
                  <div className="text-sm text-gray-600">
                    Manage infrastructure data and assets
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Save Permissions
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserPermissionsModal;
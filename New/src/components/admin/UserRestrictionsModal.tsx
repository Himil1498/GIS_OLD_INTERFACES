import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";
import { updateUserRestrictions } from "../../store/slices/userManagementSlice";
import { User } from "../../types";
import { MapPinIcon } from "@heroicons/react/24/outline";

interface UserRestrictionsModalProps {
  isOpen: boolean;
  user: User;
  onClose: () => void;
}

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Jammu and Kashmir"
];

const UserRestrictionsModal: React.FC<UserRestrictionsModalProps> = ({
  isOpen,
  user,
  onClose
}) => {
  const dispatch = useDispatch<AppDispatch>();

  const [assignedStates, setAssignedStates] = useState<string[]>(user.assignedStates || []);
  const [restrictions, setRestrictions] = useState(user.restrictions || {
    strictGeofencing: true,
    allowNearBorder: false,
    borderTolerance: 10
  });

  useEffect(() => {
    setAssignedStates(user.assignedStates || []);
    setRestrictions(user.restrictions || {
      strictGeofencing: true,
      allowNearBorder: false,
      borderTolerance: 10
    });
  }, [user]);

  const handleStateToggle = (state: string) => {
    setAssignedStates(prev =>
      prev.includes(state)
        ? prev.filter(s => s !== state)
        : [...prev, state]
    );
  };

  const handleSelectAll = () => {
    setAssignedStates(INDIAN_STATES);
  };

  const handleClearAll = () => {
    setAssignedStates([]);
  };

  const handleSave = () => {
    dispatch(updateUserRestrictions({
      userId: user.id,
      assignedStates,
      restrictions
    }));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <MapPinIcon className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Geographic Restrictions</h2>
                <p className="text-sm text-gray-500">
                  {user.name} - Assign states and set restrictions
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
          {/* Assigned States */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Assigned States ({assignedStates.length} selected)
              </h3>
              <div className="flex space-x-2">
                <button
                  onClick={handleSelectAll}
                  className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                >
                  Select All
                </button>
                <button
                  onClick={handleClearAll}
                  className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                >
                  Clear All
                </button>
              </div>
            </div>

            {/* Selected States Display */}
            {assignedStates.length > 0 && (
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex flex-wrap gap-2">
                  {assignedStates.map((state) => (
                    <span
                      key={state}
                      className="inline-flex items-center px-3 py-1 text-sm bg-blue-600 text-white rounded-full"
                    >
                      {state}
                      <button
                        onClick={() => handleStateToggle(state)}
                        className="ml-2 hover:text-blue-200"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* State Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {INDIAN_STATES.map((state) => (
                <label
                  key={state}
                  className={`flex items-center space-x-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    assignedStates.includes(state)
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={assignedStates.includes(state)}
                    onChange={() => handleStateToggle(state)}
                    className="text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-900">{state}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Geographic Restrictions */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Geographic Restrictions</h3>

            <div className="space-y-4">
              <label className="flex items-start space-x-3 cursor-pointer p-4 rounded-lg bg-red-50 border border-red-200">
                <input
                  type="checkbox"
                  checked={restrictions.strictGeofencing}
                  onChange={(e) =>
                    setRestrictions({ ...restrictions, strictGeofencing: e.target.checked })
                  }
                  className="mt-1 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Strict Geofencing</div>
                  <div className="text-sm text-gray-600 mt-1">
                    User <strong>cannot</strong> work outside assigned regions at all.
                    All map interactions will be blocked outside these boundaries.
                  </div>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                <input
                  type="checkbox"
                  checked={restrictions.allowNearBorder}
                  onChange={(e) =>
                    setRestrictions({ ...restrictions, allowNearBorder: e.target.checked })
                  }
                  className="mt-1 text-yellow-600 focus:ring-yellow-500 border-gray-300 rounded"
                />
                <div>
                  <div className="font-medium text-gray-900">Allow Near Border Work</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Allow user to work near region borders within the specified tolerance distance.
                    Useful for cross-border projects.
                  </div>
                </div>
              </label>

              <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Border Tolerance (kilometers)
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="0"
                    max="50"
                    step="5"
                    value={restrictions.borderTolerance}
                    onChange={(e) =>
                      setRestrictions({ ...restrictions, borderTolerance: parseInt(e.target.value) })
                    }
                    className="flex-1"
                  />
                  <div className="flex items-center">
                    <input
                      type="number"
                      min="0"
                      max="50"
                      value={restrictions.borderTolerance}
                      onChange={(e) =>
                        setRestrictions({
                          ...restrictions,
                          borderTolerance: Math.min(50, Math.max(0, parseInt(e.target.value) || 0))
                        })
                      }
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-center"
                    />
                    <span className="ml-2 text-sm text-gray-600">km</span>
                  </div>
                </div>
                <p className="mt-2 text-xs text-gray-600">
                  Distance from region border where user can work. Set to 0 for no tolerance.
                </p>
              </div>
            </div>
          </div>

          {/* Summary Box */}
          <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Summary</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• <strong>{assignedStates.length}</strong> states assigned</li>
              <li>• Strict geofencing: <strong>{restrictions.strictGeofencing ? "Enabled" : "Disabled"}</strong></li>
              <li>• Border work: <strong>{restrictions.allowNearBorder ? "Allowed" : "Not Allowed"}</strong></li>
              <li>• Border tolerance: <strong>{restrictions.borderTolerance} km</strong></li>
            </ul>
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
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Save Restrictions
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserRestrictionsModal;
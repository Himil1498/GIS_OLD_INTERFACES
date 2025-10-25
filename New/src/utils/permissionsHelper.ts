import { User } from "../types";

// Default permissions structure based on role
export const getDefaultPermissions = (role: User["role"]): User["permissions"] => {
  switch (role) {
    case "admin":
      return {
        canViewAllData: true,
        canEditInAssignedRegions: true,
        canCreateInAssignedRegions: true,
        canDeleteInAssignedRegions: true,
        canExportData: true,
        canShareData: true,
        toolsAccess: {
          distanceMeasurement: true,
          polygonDrawing: true,
          elevationAnalysis: true,
          infrastructureManagement: true
        }
      };
    case "manager":
      return {
        canViewAllData: true,
        canEditInAssignedRegions: true,
        canCreateInAssignedRegions: true,
        canDeleteInAssignedRegions: false,
        canExportData: true,
        canShareData: true,
        toolsAccess: {
          distanceMeasurement: true,
          polygonDrawing: true,
          elevationAnalysis: true,
          infrastructureManagement: true
        }
      };
    case "technician":
      return {
        canViewAllData: false,
        canEditInAssignedRegions: true,
        canCreateInAssignedRegions: true,
        canDeleteInAssignedRegions: false,
        canExportData: false,
        canShareData: false,
        toolsAccess: {
          distanceMeasurement: true,
          polygonDrawing: true,
          elevationAnalysis: true,
          infrastructureManagement: true
        }
      };
    case "viewer":
      return {
        canViewAllData: false,
        canEditInAssignedRegions: false,
        canCreateInAssignedRegions: false,
        canDeleteInAssignedRegions: false,
        canExportData: false,
        canShareData: false,
        toolsAccess: {
          distanceMeasurement: true,
          polygonDrawing: false,
          elevationAnalysis: true,
          infrastructureManagement: false
        }
      };
    default:
      return {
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
      };
  }
};

export const getDefaultRestrictions = (): User["restrictions"] => {
  return {
    strictGeofencing: true,
    allowNearBorder: false,
    borderTolerance: 10
  };
};
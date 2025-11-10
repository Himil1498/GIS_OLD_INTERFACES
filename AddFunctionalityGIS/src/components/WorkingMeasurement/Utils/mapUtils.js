/**
 * Map utility functions for WorkingMeasurementMap
 */

// Distance calculation (Haversine formula)
export const calculateDistance = (point1, point2) => {
  const R = 6371000; // Earth's radius in meters
  const lat1Rad = (point1.lat * Math.PI) / 180;
  const lat2Rad = (point2.lat * Math.PI) / 180;
  const deltaLatRad = ((point2.lat - point1.lat) * Math.PI) / 180;
  const deltaLngRad = ((point2.lng - point1.lng) * Math.PI) / 180;

  const a = Math.sin(deltaLatRad / 2) * Math.sin(deltaLatRad / 2) +
            Math.cos(lat1Rad) * Math.cos(lat2Rad) *
            Math.sin(deltaLngRad / 2) * Math.sin(deltaLngRad / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Format distance
export const formatDistance = (distanceInMeters) => {
  if (distanceInMeters >= 1000) {
    const km = distanceInMeters / 1000;
    return `${km.toFixed(2)} km`;
  } else {
    return `${distanceInMeters.toFixed(1)} m`;
  }
};

// Calculate polygon area using Shoelace formula
export const calculatePolygonArea = (points) => {
  if (points.length < 3) return 0;
  
  let area = 0;
  const n = points.length;
  
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    area += points[i].lat * points[j].lng;
    area -= points[j].lat * points[i].lng;
  }
  
  area = Math.abs(area) / 2;
  
  // Convert to square meters (approximate)
  const metersPerDegree = 111319.9; // meters per degree at equator
  return area * metersPerDegree * metersPerDegree;
};

// Format area
export const formatArea = (areaInSquareMeters) => {
  if (areaInSquareMeters >= 1000000) {
    const km2 = areaInSquareMeters / 1000000;
    return `${km2.toFixed(2)} km²`;
  } else if (areaInSquareMeters >= 10000) {
    const hectares = areaInSquareMeters / 10000;
    return `${hectares.toFixed(2)} ha`;
  } else {
    return `${areaInSquareMeters.toFixed(1)} m²`;
  }
};

// Calculate polygon perimeter
export const calculatePolygonPerimeter = (points) => {
  if (points.length < 2) return 0;
  
  let perimeter = 0;
  
  // Calculate distance for each edge
  for (let i = 0; i < points.length; i++) {
    const currentPoint = points[i];
    const nextPoint = points[(i + 1) % points.length]; // Wrap around to first point
    perimeter += calculateDistance(currentPoint, nextPoint);
  }
  
  return perimeter;
};

// Create distance label as a custom overlay
export const createDistanceLabel = (point1, point2, distance, map) => {
  const midPoint = {
    lat: (point1.lat + point2.lat) / 2,
    lng: (point1.lng + point2.lng) / 2
  };
  
  // Create a custom marker with distance text
  const label = new window.google.maps.Marker({
    position: midPoint,
    map: map,
    icon: {
      url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="80" height="20" viewBox="0 0 80 20">
          <rect width="80" height="20" rx="10" fill="white" stroke="#FF5722" stroke-width="1" fill-opacity="0.9"/>
          <text x="40" y="14" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#FF5722">
            ${formatDistance(distance)}
          </text>
        </svg>
      `)}`,
      anchor: new window.google.maps.Point(40, 10),
      scaledSize: new window.google.maps.Size(80, 20)
    },
    zIndex: 50, // Above polylines but below markers
  });
  
  return label;
};

// Get map type ID from base map type
export const getMapTypeId = (baseMapType) => {
  switch (baseMapType) {
    case 'street':
      return window.google.maps.MapTypeId.ROADMAP;
    case 'terrain':
      return window.google.maps.MapTypeId.TERRAIN;
    case 'satellite':
    default:
      return window.google.maps.MapTypeId.HYBRID;
  }
};

// Helper function to serialize location objects without circular references
export const safeSerialize = (obj) => {
  const { marker, infoWindow, ...safeObj } = obj;
  return safeObj;
};

// Create tower icon variants
export const createTowerIconVariant = (variant) => {
  // Variants: 'pop' (blue), 'sub' (teal), 'imported' (purple)
  const palette = {
    pop: { base: '#1E88E5', dark: '#1565C0' },
    sub: { base: '#26A69A', dark: '#00897B' },
    imported: { base: '#9C27B0', dark: '#673AB7' }
  };
  const { base: color, dark } = palette[variant] || palette.imported;
  
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
      <defs>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="2" dy="3" stdDeviation="3" flood-color="rgba(0,0,0,0.5)"/>
        </filter>
      </defs>
      
      <!-- White background circle for visibility -->
      <circle cx="20" cy="20" r="18" fill="white" stroke="${dark}" stroke-width="2" filter="url(#shadow)"/>
      
      <!-- Tower base -->
      <rect x="18" y="25" width="4" height="10" fill="${color}" stroke="white" stroke-width="1"/>
      
      <!-- Tower sections -->
      <rect x="16" y="20" width="8" height="5" fill="${color}" stroke="white" stroke-width="1"/>
      <rect x="14" y="15" width="12" height="5" fill="${color}" stroke="white" stroke-width="1"/>
      
      <!-- Antenna -->
      <line x1="20" y1="15" x2="20" y2="8" stroke="${color}" stroke-width="2"/>
      <circle cx="20" cy="8" r="2" fill="${color}"/>
      
      <!-- Signal waves -->
      <path d="M 12 12 Q 20 8 28 12" stroke="${color}" stroke-width="1" fill="none" opacity="0.6"/>
      <path d="M 10 15 Q 20 10 30 15" stroke="${color}" stroke-width="1" fill="none" opacity="0.4"/>
    </svg>
  `)}`;
};

// Create KML info window content
export const createKMLInfoWindow = (name, description, lat, lng, layerType, extended = {}) => {
  const coordinates = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  
  // Build extended data section
  let extendedSection = '';
  const extendedKeys = Object.keys(extended).filter(key => 
    key !== 'name' && key !== 'description' && extended[key]
  );
  
  if (extendedKeys.length > 0) {
    extendedSection = `
      <div style="margin-top: 8px; border-top: 1px solid #eee; padding-top: 8px;">
        <div style="font-weight: bold; font-size: 12px; color: #666; margin-bottom: 4px;">Additional Information:</div>
        ${extendedKeys.map(key => `
          <div style="font-size: 11px; margin-bottom: 2px;">
            <strong>${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</strong> 
            ${extended[key]}
          </div>
        `).join('')}
      </div>
    `;
  }
  
  return `
    <div style="max-width: 300px; font-family: 'Segoe UI', sans-serif;">
      <div style="background: linear-gradient(135deg, #1976d2, #42a5f5); color: white; padding: 8px 12px; margin: -8px -12px 8px -12px; border-radius: 4px 4px 0 0;">
        <div style="font-weight: bold; font-size: 14px;">${layerType} Location</div>
        <div style="font-size: 12px; opacity: 0.9;">${name}</div>
      </div>
      
      ${description ? `<div style="margin-bottom: 8px; font-size: 12px; color: #666;">${description}</div>` : ''}
      
      <div style="display: flex; align-items: center; margin-bottom: 4px;">
        <span style="color: #1976d2; margin-right: 6px;">📍</span>
        <span style="font-size: 11px; color: #666;">Coordinates:</span>
        <span style="font-size: 11px; margin-left: 4px; font-family: monospace;">${coordinates}</span>
      </div>
      
      ${extendedSection}
      
      <div style="margin-top: 8px; text-align: center;">
        <button onclick="navigator.clipboard.writeText('${coordinates}')" 
                style="background: #1976d2; color: white; border: none; padding: 4px 8px; border-radius: 3px; font-size: 11px; cursor: pointer;">
          Copy Coordinates
        </button>
      </div>
    </div>
  `;
};

// Create detailed info window for imported markers
export const createDetailedInfoWindow = (data, type, lat, lng) => {
  const coordinates = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  const name = data.name || data.title || 'Imported Location';
  
  // Build data fields
  const fields = Object.keys(data)
    .filter(key => key !== 'name' && key !== 'title' && data[key])
    .slice(0, 8); // Limit to prevent overflow
  
  const fieldsSection = fields.length > 0 ? `
    <div style="margin-top: 8px; border-top: 1px solid #eee; padding-top: 8px;">
      <div style="font-weight: bold; font-size: 12px; color: #666; margin-bottom: 4px;">Data Fields:</div>
      ${fields.map(key => `
        <div style="font-size: 11px; margin-bottom: 2px; display: flex;">
          <strong style="min-width: 60px;">${key}:</strong>
          <span style="margin-left: 4px; word-break: break-all;">${data[key]}</span>
        </div>
      `).join('')}
    </div>
  ` : '';
  
  return `
    <div style="max-width: 300px; font-family: 'Segoe UI', sans-serif;">
      <div style="background: linear-gradient(135deg, #9c27b0, #ba68c8); color: white; padding: 8px 12px; margin: -8px -12px 8px -12px; border-radius: 4px 4px 0 0;">
        <div style="font-weight: bold; font-size: 14px;">${type}</div>
        <div style="font-size: 12px; opacity: 0.9;">${name}</div>
      </div>
      
      <div style="display: flex; align-items: center; margin-bottom: 4px;">
        <span style="color: #9c27b0; margin-right: 6px;">📍</span>
        <span style="font-size: 11px; color: #666;">Coordinates:</span>
        <span style="font-size: 11px; margin-left: 4px; font-family: monospace;">${coordinates}</span>
      </div>
      
      ${fieldsSection}
      
      <div style="margin-top: 8px; text-align: center;">
        <button onclick="navigator.clipboard.writeText('${coordinates}')" 
                style="background: #9c27b0; color: white; border: none; padding: 4px 8px; border-radius: 3px; font-size: 11px; cursor: pointer;">
          Copy Coordinates
        </button>
      </div>
    </div>
  `;
};

// Extract KML Extended Data
export const extractKMLExtendedData = (placemark) => {
  const data = {};
  
  // Get basic name and description
  const nameElement = placemark.getElementsByTagName('name')[0];
  const descElement = placemark.getElementsByTagName('description')[0];
  
  data.name = nameElement ? nameElement.textContent : '';
  data.description = descElement ? descElement.textContent : '';
  
  // Get ExtendedData
  const extendedDataElements = placemark.getElementsByTagName('ExtendedData')[0];
  if (extendedDataElements) {
    const dataElements = extendedDataElements.getElementsByTagName('Data');
    for (let i = 0; i < dataElements.length; i++) {
      const dataElement = dataElements[i];
      const name = dataElement.getAttribute('name');
      const valueElement = dataElement.getElementsByTagName('value')[0];
      if (name && valueElement) {
        data[name.toLowerCase()] = valueElement.textContent;
      }
    }
  }
  
  return data;
};

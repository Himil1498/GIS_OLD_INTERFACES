# Project: Regional Management System

## Overview

This is a web-based Regional Management System that provides tools for geographical data visualization, measurement, and analysis. The application features user authentication, interactive maps, and various geospatial tools.

## Project Structure

```
├── src/
│   ├── assets/                   # Static assets
│   │   ├── back.jpg             # Background images
│   │   ├── india.json           # India boundary data
│   │   ├── login.jpg            # Login page background
│   │   └── logo*.jpg            # Application logos
│   │
│   ├── Components/               # React components
│   │   ├── Tabs/                # Tab components
│   │   │   └── [Tab components]
│   │   │
│   │   ├── AddInfra.jsx         # Infrastructure management
│   │   ├── AddUser.jsx          # User creation form
│   │   ├── AdminRoute.jsx       # Admin route protection
│   │   ├── AllToolContainer.jsx # Container for all tools
│   │   ├── AllinOne.jsx         # Combined tools view
│   │   ├── CreateUser.jsx       # User creation interface
│   │   ├── Dashboard.jsx        # Main dashboard
│   │   ├── ElevationViewer.jsx  # Terrain elevation tool
│   │   ├── ForgotPassword.jsx   # Password recovery
│   │   ├── LeftImage.jsx        # Sidebar image component
│   │   ├── LogIn.jsx            # Login form
│   │   ├── MapContainer.jsx     # Main map component
│   │   ├── MapMeasurement.jsx   # Measurement tools
│   │   ├── NavbarLayout.jsx     # Navigation layout
│   │   ├── Network.jsx          # Network visualization
│   │   ├── PolygonDraw.jsx      # Drawing tools
│   │   ├── Profile.jsx          # User profile
│   │   ├── ProtectedRoute.jsx   # Route protection
│   │   ├── RegionExplorer.jsx   # Region exploration
│   │   ├── RegionalManagement.jsx # Regional data management
│   │   ├── SearchPlace.jsx      # Location search
│   │   ├── SignUp.jsx           # User registration
│   │   ├── UserManagement.jsx   # User management
│   │   └── useGoogleMaps.js     # Google Maps hooks
│   │
│   ├── App.css                  # Global styles
│   ├── App.jsx                  # Main application component
│   ├── index.css                # Base styles
│   └── main.jsx                 # Application entry point
│
## Component Hierarchy

### Component Tree
```

App (Root Component)
├── useGoogleMaps (Custom Hook)
├── useIndiaBoundary (Custom Hook)
├── useGoogleMapWithIndia (Custom Hook)
└── Tabs/
└── DistanceMeasurementTab (UI Component)

```

### Component Descriptions

#### 1. `App` (Parent Component)
- **Type**: Main/Container Component
- **Purpose**: The root component that serves as the container for the entire application.
- **Children**:
  - Uses `useGoogleMaps` hook for Google Maps initialization
  - Renders the `DistanceMeasurementTab` component
- **Key Features**:
  - Manages the overall application state
  - Handles routing (if any)
  - Provides context/props to child components

#### 2. `useGoogleMaps` (Custom Hook)
- **Type**: Utility Hook
- **Purpose**: Handles loading and initialization of Google Maps JavaScript API
- **Dependencies**: None (parent component)
- **Key Features**:
  - Dynamically loads Google Maps API
  - Manages loading state
  - Handles API key configuration

#### 3. `useIndiaBoundary` (Custom Hook)
- **Type**: Utility Hook
- **Purpose**: Manages India's geographical boundary data and provides location validation
- **Dependencies**:
  - `map` object (from Google Maps)
  - Google Maps Geometry library
- **Key Features**:
  - Loads India boundary data from GeoJSON
  - Provides `isInsideIndia` function to validate coordinates
  - Creates invisible polygons for boundary checking

#### 4. `useGoogleMapWithIndia` (Custom Hook)
- **Type**: Custom Hook
- **Purpose**: Integrates Google Maps with India-specific functionality
- **Dependencies**:
  - `useGoogleMaps` hook
  - `useIndiaBoundary` hook
- **Key Features**:
  - Combines Google Maps with India boundary validation
  - Provides enhanced map functionality specific to India
  - Manages map instance and related state

#### 5. `DistanceMeasurementTab` (UI Component)
- **Type**: Presentational/Container Component
- **Purpose**: Implements distance measurement functionality on the map
- **Dependencies**:
  - `useGoogleMapWithIndia` hook
- **Key Features**:
  - Renders the map interface
  - Handles user interactions for measuring distances
  - Displays measurement results

### Data Flow:
1. `App` initializes and renders `DistanceMeasurementTab`
2. `DistanceMeasurementTab` uses `useGoogleMapWithIndia` hook
3. `useGoogleMapWithIndia` internally uses both `useGoogleMaps` and `useIndiaBoundary` hooks
4. User interactions in `DistanceMeasurementTab` trigger callbacks that use the functionality provided by the hooks

├── .gitignore                   # Git ignore file
├── EXPLANATION.md               # This documentation file
├── README.md                    # Project setup instructions
├── eslint.config.js             # ESLint configuration
├── index.html                   # HTML template
├── package-lock.json            # Dependency lock file
├── package.json                 # Project dependencies
└── vite.config.js               # Vite configuration
```

## How It Works

### 1. Authentication

- Users can sign up, log in, and reset passwords
- Role-based access control (Admin/Regular users)
- Protected routes for authenticated users

### 2. Core Features

#### Map Interface

- Interactive map using Google Maps API
- Displays Indian states and districts using GeoJSON data
- Responsive design for different screen sizes

#### Measurement Tools

- Distance measurement between points
- Area calculation for polygons
- Elevation viewer for terrain analysis

#### Region Exploration

- View detailed information about Indian states and districts
- Search and navigate to specific locations
- Visualize geographical boundaries

#### User Management (Admin Only)

- Create and manage user accounts
- Assign roles and permissions
- View user activity

### 3. Technical Stack

- **Frontend**: React.js with Material-UI
- **Maps**: Google Maps JavaScript API
- **State Management**: React Context API
- **Routing**: React Router
- **Styling**: CSS Modules and Material-UI theming

## Data Flow

```mermaid
graph TD
    A[User Authentication] -->|JWT Token| B[Protected Routes]
    B --> C[Map Interface]
    C --> D[Load GeoJSON Data]
    D --> E[Render Map with Overlays]
    E --> F[User Interactions]
    F -->|Draw/Measure| G[Update State]
    G --> E
    F -->|Search| H[Filter/Highlight Regions]
    H --> E
```

## Setting Up Development Environment

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with your Google Maps API key:
   ```
   VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Key Files

- `src/App.jsx`: Main application component with routing
- `src/Components/MapContainer.jsx`: Core map rendering logic
- `src/Components/useGoogleMaps.js`: Custom hook for Google Maps integration
- `src/Components/useIndiaBoundary.js`: Handles India boundary data
- `public/*.geojson`: Geographical data for Indian states and districts

## Measurement Tools

The application includes powerful measurement capabilities for geographical analysis:

### Distance Measurement

- **Component**: `DistanceMeasurementTab.jsx`
- **Features**:
  - Measure distances between multiple points
  - Calculate total distance along a path
  - Visualize measurements on the map
  - Respects regional access boundaries

### Key Hooks

#### `useIndiaBoundary`

- **Purpose**: Validates if points are within India's boundaries
- **Usage**:
  ```javascript
  const { isInsideIndia } = useIndiaBoundary(map);
  ```

#### `useRegionAccess`

- **Purpose**: Manages access to specific regions
- **Usage**:
  ```javascript
  const { ready, isInsideAllowedArea, fitMapToAllowedRegions } =
    useRegionAccess(map);
  ```
  - `ready`: Boolean indicating if region data is loaded
  - `isInsideAllowedArea`: Function to check if a point is within accessible regions
  - `fitMapToAllowedRegions`: Function to adjust map view to show accessible regions

### Implementation Example

```javascript
export default function DistanceMeasurementTab({ map }) {
  const { isInsideIndia } = useIndiaBoundary(map);
  const { ready, isInsideAllowedArea } = useRegionAccess(map);

  // State management for measurements
  const [measuring, setMeasuring] = useState(false);
  const [measurementPoints, setMeasurementPoints] = useState([]);
  const [totalDistance, setTotalDistance] = useState(0);

  // Measurement logic here...
}
```

## Development Setup

### Prerequisites

- Node.js (v16 or later)
- npm (v8 or later) or yarn
- Google Maps API key

### Installation

1. **Create a new Vite + React project**

   ```bash
   npm create vite@latest regional-management-system -- --template react
   cd regional-management-system
   ```

2. **Install required dependencies**

   ```bash
   # Core dependencies
   npm install @mui/material @emotion/react @emotion/styled
   npm install @mui/icons-material
   npm install react-router-dom
   npm install @react-google-maps/api

   # Additional utilities
   npm install xlsx file-saver @zip.js/zip.js jszip chart.js react-chartjs-2 @zip.js/zip.js

   # Development dependencies
   npm install -D @vitejs/plugin-react eslint eslint-plugin-react
   ```

3. **Environment Setup**
   Create a `.env` file in the project root:

   ```env
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   ```

4. **Available Scripts**

   ```bash
   # Start development server
   npm run dev

   # Build for production
   npm run build

   # Preview production build
   npm run preview

   # Lint code
   npm run lint
   ```

## Contributing

1. Create a new branch for your feature
2. Make your changes
3. Write tests if applicable
4. Submit a pull request

## Map Rendering and Custom Regions

### Map Rendering Architecture

The application uses a layered approach for map rendering:

1. **Base Map Layer**

   - Rendered using Google Maps JavaScript API
   - Centered on India by default (22.5°N, 78.9°E)
   - Uses hybrid view (satellite + labels)
   - Implemented in `MapContainer.jsx`

2. **Component Structure**

   ```
   MapContainer (Base map)
   ├── RegionExplorer (Region visualization)
   ├── PolygonDraw (Custom region creation)
   └── MapMeasurement (Measurement tools)
   ```

3. **Rendering Flow**
   - The `MapContainer` initializes the Google Map
   - Child components subscribe to map events and add their overlays
   - State changes trigger re-renders of relevant components

### Custom Regions for Normal Users

#### How It Works

1. **Region Definition**

   - Users can define custom regions using polygon drawing tools
   - Regions are stored as GeoJSON features
   - Each region has associated metadata (name, description, access controls)

2. **Access Control**

   - Implemented via `useRegionAccess` hook
   - Users are assigned to specific regions by administrators
   - Region access is checked before rendering sensitive data

3. **Key Components**

   - `PolygonDraw.jsx`: Handles custom region creation
   - `useRegionAccess.js`: Manages region-based access control
   - `RegionExplorer.jsx`: Visualizes regions on the map

4. **User Experience**

   - Normal users can only view and interact with their assigned regions
   - Attempts to access restricted areas show an access denied message
   - Users can measure and analyze data within their accessible regions

5. **Technical Implementation**
   - Uses Google Maps DrawingManager for polygon creation
   - Region data is validated against GeoJSON standards
   - Spatial queries determine if a point/area is within accessible regions
   - Region boundaries are cached for performance

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 [Your Organization/Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

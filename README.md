# Silver River Motor Company

## Project Overview

Silver River Motor Company is a modern vehicle sales and management platform built with Next.js and Tailwind CSS. The application provides a comprehensive solution for vehicle search, purchase management, and user authentication with a focus on responsive design and user experience.

## Tech Stack

- **Framework**: Next.js 16.0.1 (Turbopack)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React, React Icons
- **UI Components**: Custom built with Tailwind CSS

## Project Structure

```
project-final/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── (auth)/          # Authentication pages (Login/Signup)
│   │   ├── (dashboard)/     # Dashboard pages (Dashboard/DashboardPurchase)
│   │   ├── (marketing)/     # Marketing pages (Home, Vehicle search, etc.)
│   │   ├── globals.css      # Global styles
│   │   ├── layout.jsx       # Root layout
│   │   └── font.js          # Font configuration
│   ├── components/          # Reusable React components
│   │   ├── Layout/          # Layout components
│   │   ├── header/          # Header component
│   │   ├── footer/          # Footer component
│   │   ├── forms/           # Authentication forms
│   │   ├── search/          # Vehicle search components
│   │   └── ui/              # UI components
│   ├── data/                # Application data
│   └── assets/              # Static assets and images
├── public/                  # Public assets
├── package.json             # Project dependencies
├── next.config.mjs          # Next.js configuration
└── tailwind.config.js       # Tailwind CSS configuration
```

## Pages Structure

### Authentication Pages (No Headers/Footers)
- **Login** - `/Login` - User authentication page
- **Signup** - `/Signup` - User registration page

### Dashboard Pages (With Sidebar Navigation)  
- **Dashboard** - `/Dashboard` - Main dashboard with statistics and charts
- **Dashboard Purchase** - `/DashboardPurchase` - Purchase management with data tables

### Marketing Pages (With Headers/Footers)
- **Home** - `/` - Main landing page with featured vehicles and search
- **Vehicle Detail** - `/Vehicle-detail` - Detailed vehicle information page
- **Car Detail Search** - `/Cardetailsearch` - Advanced vehicle search functionality

## Key Features

### Authentication System
- Login and Signup pages with form validation
- Secure authentication flow
- Home navigation button on all auth pages

### Dashboard Management
- Comprehensive dashboard with statistics cards
- Purchase management with data tables and filtering
- PDF export functionality
- Date range selection
- Search and filter capabilities

### Vehicle Search
- Advanced filtering system with multiple criteria
- Grid and list view options
- Sorting functionality
- Pagination system
- Breadcrumb navigation

### Navigation
- Responsive header with navigation dropdown
- Sidebar navigation for dashboard pages
- Consistent navigation across all pages
- Mobile-friendly design

### Layout System
- Marketing pages include headers and footers
- Auth and dashboard pages have minimal layouts
- Responsive design for all screen sizes
- Consistent styling across all pages

## How the Project Works

### Authentication Flow
1. Users can access the site and browse marketing pages
2. Authentication pages (Login/Signup) have clean layouts without headers/footers
3. Dashboard pages require authentication and provide management features

### Dashboard Functionality
1. Dashboard provides key statistics and visualizations
2. Dashboard Purchase page offers purchase management with filtering, search, and data display
3. Both dashboard pages include navigation back to home

### Search Functionality
1. Users can search for vehicles using multiple filters
2. Results displayed in grid or list view as per user preference
3. Breadcrumb navigation helps maintain context

## File Organization

### Layout Strategy
- **Root Layout** (`app/layout.jsx`): Contains global HTML structure with fonts
- **Marketing Layout** (`app/(marketing)/layout.jsx`): Includes header and footer components
- **Auth Layout** (`app/(auth)/layout.jsx`): Minimal layout without header/footer
- **Dashboard Layout** (`app/(dashboard)/layout.jsx`): Minimal layout with sidebar support

### Component Architecture
- **Header Component**: Includes navigation dropdown, logo, and auth buttons
- **Sidebar Component**: Navigation for dashboard pages
- **Layout Components**: Structured components for different sections
- **UI Components**: Reusable Tailwind-based UI elements

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
1. Clone the repository
2. Navigate to project directory
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

## Responsive Design

The application is fully responsive and adapts to different screen sizes:
- Mobile-first approach with appropriate breakpoints
- Flexible grid layouts
- Touch-friendly navigation
- Optimized forms and tables for mobile screens

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

# Hero.IO - App Store Platform

A modern and responsive app store platform built with React that allows users to browse, search, install, and manage applications.

## 🚀 Live Demo

[View Live Site](https://appstorebyshovon.netlify.app/) <!-- Add your deployment link here -->

## 📋 Description

Hero.IO is a comprehensive app store web application where users can:

- Browse trending and all available apps
- Search apps with real-time filtering
- View detailed app information including ratings, downloads, and reviews
- Install and uninstall apps
- Sort installed apps by downloads
- View interactive rating charts

The application features a clean, modern UI with smooth animations and responsive design that works seamlessly across all devices.

## ✨ Key Features

- **Home Page**: Hero section with trending apps showcase
- **All Apps Page**: Browse all 20 apps with live search functionality
- **App Details Page**: Detailed view with statistics and interactive rating charts
- **Installed Apps Page**: Manage installed applications with sorting options
- **LocalStorage Integration**: Persistent app installation data
- **Loading States**: Smooth transitions with custom loaders
- **Toast Notifications**: User-friendly feedback for actions
- **Error Handling**: Custom 404 and app not found pages
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## 🛠️ Technologies Used

### Frontend Framework & Libraries

- **React** (v18+) - JavaScript library for building user interfaces
- **React Router** (v7) - Client-side routing and navigation
- **Vite** - Fast build tool and development server

### UI & Styling

- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Tailwind CSS component library
- **React Icons** - Icon library (Font Awesome icons)

### Data Visualization

- **Recharts** - Composable charting library for React
- Interactive horizontal bar charts for rating visualization

### State Management & Notifications

- **React Toastify** - Toast notification system
- **LocalStorage API** - Client-side data persistence

## 📦 NPM Packages

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router": "^7.0.2",
    "react-icons": "^5.4.0",
    "recharts": "^2.15.0",
    "react-toastify": "^10.0.6"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.17",
    "daisyui": "^4.12.14",
    "vite": "^6.0.5",
    "eslint": "^9.17.0"
  }
}
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone https://github.com/SarwarMorshad/hero-io.git
cd hero-io
```

2. Install dependencies

```bash
npm install
```

3. Run the development server

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## 📁 Project Structure

```
hero-io/
├── public/
│   └── appData.json          # App data (20 apps)
├── src/
│   ├── assets/               # Images and static files
│   ├── components/           # Reusable components
│   │   ├── App/              # App card component
│   │   ├── Banner/           # Hero section
│   │   ├── Footer/           # Footer component
│   │   ├── Header/           # Navigation bar
│   │   ├── Loader/           # Loading animation
│   │   ├── StatsSection/     # Statistics section
│   │   └── TrendingApps/     # Trending apps grid
│   ├── pages/                # Page components
│   │   ├── AllApps/          # All apps with search
│   │   ├── AppDetails/       # Single app details
│   │   ├── AppNotFound/      # 404 for apps
│   │   ├── ErrorPage/        # Error page
│   │   ├── Home/             # Landing page
│   │   ├── InstalledApps/    # Installed apps list
│   │   └── Root/             # Root layout
│   ├── Routes/               # Route configuration
│   ├── utils/                # Utility functions
│   │   └── addToDB.js        # LocalStorage helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## 🎨 Design Features

- **Purple Gradient Theme**: Consistent branding with purple gradients
- **Card-Based Layout**: Clean card designs for app listings
- **Smooth Animations**: Loading states and transitions
- **Interactive Charts**: Recharts for rating visualization
- **Responsive Grid**: Mobile-first responsive design
- **Toast Notifications**: User feedback for actions

## 💾 Data Persistence

The app uses LocalStorage to persist:

- Installed apps list
- User preferences
- App installation state

## 🔍 Search Functionality

- **Live Search**: Real-time filtering as you type
- **Case-Insensitive**: Search works regardless of letter case
- **Debounced**: Optimized performance with 300ms delay

## 📊 Sorting Options

Installed apps can be sorted by:

- Downloads (High to Low)
- Downloads (Low to High)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 👨‍💻 Author

**Sarwar Morshad**

- GitHub: [@SarwarMorshad](https://github.com/SarwarMorshad)

## 🙏 Acknowledgments

- Design inspiration from modern app stores
- Icons from React Icons
- Charts powered by Recharts
- UI components from DaisyUI

---

Made with ❤️ by Sarwar Morshad

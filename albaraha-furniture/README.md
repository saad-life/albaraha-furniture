# Albaraha Furniture Website

A modern, responsive website for Albaraha Furniture, a luxury furniture store in Dubai. The website is built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Multi-language Support**: Full English and Arabic language support with RTL layout
- **Responsive Design**: Mobile-first approach ensuring compatibility across all devices
- **Modern UI**: Clean, elegant design with animations and transitions
- **Authentication**: User registration and login functionality
- **User Dashboard**: Order history and account management
- **Gallery**: Filterable product gallery with categories
- **Contact Form**: Easy-to-use contact form with Google Maps integration

## Tech Stack

- **Frontend Framework**: React with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Backend/Auth**: Supabase
- **State Management**: React Context API and React Query
- **Routing**: React Router
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd albaraha-furniture
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Create a `.env` file in the root directory and add your Supabase credentials
```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

4. Start the development server
```bash
npm run dev
# or
yarn dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Building for Production

```bash
npm run build
# or
yarn build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
├── public/            # Static assets
├── src/
│   ├── components/    # Reusable UI components
│   ├── contexts/      # React context providers
│   ├── data/          # Static data and content
│   ├── pages/         # Page components
│   ├── App.tsx        # Main application component
│   ├── main.tsx       # Application entry point
│   └── index.css      # Global styles
├── index.html         # HTML template
├── vite.config.ts     # Vite configuration
├── tailwind.config.js # Tailwind CSS configuration
└── tsconfig.json      # TypeScript configuration
```

## Deployment

This project can be deployed to any static hosting service like Vercel, Netlify, or GitHub Pages.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

Albaraha Furniture LLC - Dubai, Deira, Naif Rd

Email: info@albarahafurniture.com
Phone: +971 4 123 4567
WhatsApp: +971 50 123 4567
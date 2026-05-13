# Refurbished Electronics Shopping Agent - Frontend

Frontend React application for the AI-powered refurbished electronics shopping platform.

## Features

- Modern React application with hooks
- Responsive design with Tailwind CSS
- AI-powered chatbot interface
- Product browsing and filtering
- Shopping cart and wishlist
- User authentication
- Admin dashboard
- Dark/light mode support

## Tech Stack

- React 18
- React Router for navigation
- Tailwind CSS for styling
- Axios for API calls
- Framer Motion for animations
- React Hot Toast for notifications
- Lucide React for icons

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   ├── ProtectedRoute.jsx
│   └── AdminRoute.jsx
├── context/            # React context providers
│   ├── AuthContext.jsx
│   └── CartContext.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetails.jsx
│   ├── Chatbot.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Cart.jsx
│   ├── Wishlist.jsx
│   ├── Profile.jsx
│   ├── Checkout.jsx
│   └── AdminDashboard.jsx
├── hooks/              # Custom hooks
├── utils/              # Utility functions
├── App.jsx             # Main app component
├── main.jsx            # App entry point
└── index.css           # Global styles
```

## Environment Variables

No environment variables are required for the frontend as it proxies API calls to the backend.

## Deployment

The application can be built for production using:

```bash
npm run build
```

The built files will be in the `dist` directory and can be served by any static hosting service.
# Refurbished Electronics Shopping Agent

A complete AI-powered chatbot web application for discovering, comparing, and buying refurbished electronic products.

## 🚀 Features

### Core Features
- **AI Conversational Shopping Assistant** - Natural language chatbot for product recommendations
- **Product Discovery** - Browse smartphones, laptops, tablets, smartwatches, headphones, gaming consoles, and cameras
- **Quality Grading System** - A, B, C grading with detailed condition reports
- **Smart Recommendations** - Budget-based and personalized product suggestions
- **Advanced Filtering** - Filter by category, brand, condition, price, and more
- **Real-time Search** - Semantic product search with AI assistance

### User Features
- **User Authentication** - Secure JWT-based authentication
- **Shopping Cart** - Add, update, and manage cart items
- **Wishlist** - Save favorite products for later
- **Order History** - Track past purchases
- **Product Reviews** - Read and write reviews
- **Responsive Design** - Works on desktop, tablet, and mobile

### Admin Features
- **Product Management** - Add, edit, delete products
- **User Management** - View and manage users
- **Order Management** - Process and track orders
- **Analytics Dashboard** - Sales and performance metrics

### AI Features
- **Intelligent Chatbot** - Powered by OpenAI GPT
- **Product Recommendations** - Based on budget, preferences, and usage
- **Review Summarization** - AI-generated review summaries
- **Intent Detection** - Understands user shopping intent

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Framer Motion** - Animation library
- **React Hot Toast** - Toast notifications
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **OpenAI API** - AI chatbot functionality

### Additional Services
- **Stripe** - Payment processing
- **Cloudinary** - Image hosting and optimization

## 📁 Project Structure

```
refurbished-electronics-agent/
├── backend/                    # Backend Node.js application
│   ├── controllers/           # Route controllers
│   ├── models/               # MongoDB models
│   ├── routes/               # API routes
│   ├── middleware/           # Custom middleware
│   ├── utils/                # Utility functions
│   ├── scripts/              # Database scripts
│   ├── config/               # Configuration files
│   ├── public/               # Static files
│   ├── server.js             # Main server file
│   ├── package.json
│   └── README.md
├── frontend/                  # Frontend React application
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React context
│   │   ├── hooks/           # Custom hooks
│   │   ├── utils/           # Utility functions
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
└── README.md                 # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd refurbished-electronics-agent
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your API keys
   npm run seed  # Seed database with sample data
   npm run dev   # Start backend server on port 5000
   ```

3. **Setup Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev   # Start frontend on port 3000
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Environment Variables

Create `.env` files in both backend and frontend directories.

**Backend (.env)**
```env
MONGODB_URI=mongodb://localhost:27017/refurbished-electronics
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
PORT=5000
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Product Endpoints
- `GET /api/products` - Get products with filtering
- `GET /api/products/:id` - Get product details
- `GET /api/products/recommendations` - Get recommendations

### Chat Endpoints
- `POST /api/chat` - Send message to AI chatbot
- `GET /api/chat/:sessionId` - Get chat history

### Cart Endpoints
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/:productId` - Remove from cart

## 🤖 AI Chatbot Features

The AI chatbot can help users with:
- Product recommendations based on budget
- Comparing refurbished vs new products
- Explaining condition grades (A, B, C)
- Finding best value deals
- Answering questions about warranties and battery health
- Providing product information and specifications

## 🔧 Development

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend linting
cd frontend
npm run lint
```

### Building for Production
```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

## 🚀 Deployment

### Backend Deployment
- Deploy to Heroku, DigitalOcean, AWS, or similar
- Set environment variables in deployment platform
- Ensure MongoDB connection string is set

### Frontend Deployment
- Build the frontend: `npm run build`
- Deploy `dist` folder to Netlify, Vercel, or similar
- Configure API proxy or update API base URL

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support or questions, please open an issue in the repository.
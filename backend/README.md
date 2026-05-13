# Refurbished Electronics Shopping Agent - Backend

Backend API for the AI-powered refurbished electronics shopping platform.

## Features

- User authentication with JWT
- Product management with search and filtering
- AI-powered chatbot for product recommendations
- Shopping cart and wishlist functionality
- Order management
- Admin dashboard
- Payment integration with Stripe
- Image upload with Cloudinary

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- OpenAI API for AI features
- Stripe for payments
- Cloudinary for image uploads

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your API keys
4. Start MongoDB locally or use MongoDB Atlas
5. Seed the database:
   ```bash
   npm run seed
   ```
6. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/recommendations` - Get product recommendations
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Chat
- `POST /api/chat` - Send message to AI chatbot
- `GET /api/chat/:sessionId` - Get chat history

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/:productId` - Remove item from cart

### Wishlist
- `GET /api/wishlist` - Get user's wishlist
- `POST /api/wishlist/add/:productId` - Add product to wishlist
- `DELETE /api/wishlist/:productId` - Remove from wishlist

### Orders
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/orders` - Get all orders

## Environment Variables

See `.env.example` for required environment variables.

## Running Tests

```bash
npm test
```

## Deployment

The application can be deployed to services like Heroku, DigitalOcean, or AWS.

Make sure to set environment variables in your deployment platform.
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { getPriceDisplay, convertToINR } from '../utils/currency';

const Cart = () => {
  const { cart, updateCartItem, removeFromCart, clearCart, getCartTotal } = useCart();

  if (cart.items.length === 0) {
    return (
      <div className="text-center py-12">
        <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-gray-600 mb-6">Add some products to get started!</p>
        <Link to="/products" className="btn btn-primary">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map(item => (
            <div key={item.product._id} className="card flex items-center space-x-4">
              <img
                src={item.product.images?.[0] || '/placeholder.jpg'}
                alt={item.product.name}
                className="w-20 h-20 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h3 className="font-semibold">{item.product.name}</h3>
                <p className="text-gray-600">{getPriceDisplay(item.product.price).current}</p>
                <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  item.product.condition === 'A' ? 'bg-green-100 text-green-800' :
                  item.product.condition === 'B' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  Grade {item.product.condition}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateCartItem(item.product._id, item.quantity - 1)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateCartItem(item.product._id, item.quantity + 1)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="text-right">
                <p className="font-semibold">{getPriceDisplay(item.product.price * item.quantity).current}</p>
                <button
                  onClick={() => removeFromCart(item.product._id)}
                  className="text-red-600 hover:text-red-800 mt-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="btn btn-secondary"
          >
            Clear Cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span>Subtotal ({cart.items.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
              <span>{getPriceDisplay(getCartTotal()).current}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>{getPriceDisplay(getCartTotal() * 0.08).current}</span>
            </div>
          </div>

          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>{getPriceDisplay(getCartTotal() * 1.08).current}</span>
            </div>
          </div>

          <Link to="/checkout" className="w-full btn btn-primary block text-center">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
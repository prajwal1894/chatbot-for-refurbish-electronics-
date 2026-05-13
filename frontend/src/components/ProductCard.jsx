import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Heart, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { getPriceDisplay } from '../utils/currency';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    await addToCart(product._id);
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }

    try {
      if (isWishlisted) {
        await axios.delete(`/api/wishlist/${product._id}`);
        setIsWishlisted(false);
        toast.success('Removed from wishlist');
      } else {
        await axios.post(`/api/wishlist/add/${product._id}`);
        setIsWishlisted(true);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  const getConditionColor = (condition) => {
    switch (condition) {
      case 'A': return 'bg-green-100 text-green-800';
      case 'B': return 'bg-yellow-100 text-yellow-800';
      case 'C': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="card group hover:shadow-lg transition-shadow duration-200">
      <Link to={`/products/${product._id}`}>
        <div className="relative">
          <img
            src={product.images[0] || '/placeholder.jpg'}
            alt={product.name}
            className="w-full h-48 object-cover rounded-t-lg"
          />
          <button
            onClick={handleWishlist}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
            />
          </button>
          <div className={`absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-medium ${getConditionColor(product.condition)}`}>
            Grade {product.condition}
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
          <p className="text-gray-600 text-sm mb-2">{product.brand} • {product.category}</p>

          <div className="flex items-center mb-2">
            <span className="text-2xl font-bold text-primary-600">
              {getPriceDisplay(product.price).current}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through ml-2">
                {getPriceDisplay(product.originalPrice).original}
              </span>
            )}
          </div>

          <div className="flex items-center text-sm text-gray-600 mb-2">
            <span>⭐ {product.rating?.toFixed(1) || 'N/A'}</span>
            <span className="mx-2">•</span>
            <span>{product.reviewCount || 0} reviews</span>
          </div>

          <div className="text-sm text-gray-600">
            <span>Warranty: {product.warranty} months</span>
            {product.batteryHealth && (
              <>
                <span className="mx-2">•</span>
                <span>Battery: {product.batteryHealth}%</span>
              </>
            )}
          </div>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <button
          onClick={handleAddToCart}
          className="w-full btn btn-primary flex items-center justify-center"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
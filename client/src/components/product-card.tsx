import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Star, ShoppingCart } from "lucide-react";
import { Product } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { getCurrentUser } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const currentUser = getCurrentUser();

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      if (!currentUser) throw new Error("Please login to add items to cart");
      
      return apiRequest("POST", "/api/cart", {
        userId: currentUser.id,
        productId: product.id,
        quantity: 1,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to Cart",
        description: `${product.name} has been added to your cart.`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const toggleWishlistMutation = useMutation({
    mutationFn: async () => {
      if (!currentUser) throw new Error("Please login to manage wishlist");
      
      if (isWishlisted) {
        return apiRequest("DELETE", `/api/wishlist/${currentUser.id}/${product.id}`);
      } else {
        return apiRequest("POST", "/api/wishlist", {
          userId: currentUser.id,
          productId: product.id,
        });
      }
    },
    onSuccess: () => {
      setIsWishlisted(!isWishlisted);
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
      toast({
        title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist",
        description: `${product.name} has been ${isWishlisted ? "removed from" : "added to"} your wishlist.`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCartMutation.mutate();
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlistMutation.mutate();
  };

  return (
    <Link href={`/products/${product.id}`}>
      <div className="product-card bg-card rounded-lg overflow-hidden border border-border cursor-pointer" data-testid={`card-product-${product.id}`}>
        <div className="relative">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-64 object-cover"
            data-testid={`img-product-${product.id}`}
          />
          <Button
            variant="outline"
            size="sm"
            className="absolute top-3 right-3 bg-background rounded-full p-2 shadow-md hover:bg-muted transition-colors"
            onClick={handleToggleWishlist}
            disabled={toggleWishlistMutation.isPending}
            data-testid={`button-wishlist-${product.id}`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current text-red-500" : "text-muted-foreground"}`} />
          </Button>
          {product.hallmark && (
            <Badge className="absolute bottom-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-semibold" data-testid={`badge-hallmark-${product.id}`}>
              BIS Hallmark
            </Badge>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold mb-2 line-clamp-2" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg font-bold text-primary" data-testid={`text-price-${product.id}`}>
              ₹ {parseFloat(product.price).toLocaleString()}
            </span>
            <div className="flex items-center text-sm text-muted-foreground">
              <Star className="w-4 h-4 text-yellow-400 mr-1 fill-current" />
              <span data-testid={`text-rating-${product.id}`}>{product.rating}</span>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button 
              className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              onClick={handleAddToCart}
              disabled={addToCartMutation.isPending}
              data-testid={`button-quick-buy-${product.id}`}
            >
              {addToCartMutation.isPending ? "Adding..." : "Quick Buy"}
            </Button>
            <Button 
              variant="outline"
              className="px-3 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
              onClick={handleAddToCart}
              disabled={addToCartMutation.isPending}
              data-testid={`button-add-cart-${product.id}`}
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

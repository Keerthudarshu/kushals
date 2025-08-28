import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, ArrowLeft, Star } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { getCurrentUser } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

const Wishlist = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const currentUser = getCurrentUser();

  const { data: wishlistItems = [], isLoading } = useQuery({
    queryKey: ["/api/wishlist", currentUser?.id],
    enabled: !!currentUser,
  });

  const removeFromWishlistMutation = useMutation({
    mutationFn: async (productId: string) => {
      if (!currentUser) throw new Error("User not found");
      return apiRequest("DELETE", `/api/wishlist/${currentUser.id}/${productId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
      toast({
        title: "Removed from Wishlist",
        description: "Item has been removed from your wishlist.",
      });
    },
  });

  const addToCartMutation = useMutation({
    mutationFn: async (productId: string) => {
      if (!currentUser) throw new Error("Please login to add items to cart");
      
      return apiRequest("POST", "/api/cart", {
        userId: currentUser.id,
        productId,
        quantity: 1,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to Cart",
        description: "Item has been added to your cart.",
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

  const handleRemoveFromWishlist = (productId: string) => {
    removeFromWishlistMutation.mutate(productId);
  };

  const handleAddToCart = (productId: string) => {
    addToCartMutation.mutate(productId);
  };

  if (!currentUser) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold mb-4" data-testid="text-login-required">Please Login to View Wishlist</h1>
        <p className="text-muted-foreground mb-6">You need to be logged in to access your wishlist.</p>
        <Link href="/login">
          <Button className="bg-primary text-primary-foreground" data-testid="button-login">
            Login Now
          </Button>
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-48"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <div className="w-full h-64 bg-muted rounded-t-lg"></div>
                <CardContent className="p-4 space-y-2">
                  <div className="h-4 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                  <div className="h-8 bg-muted rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-serif" data-testid="text-wishlist-title">My Wishlist</h1>
          <p className="text-muted-foreground" data-testid="text-wishlist-count">
            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved for later
          </p>
        </div>
        <Link href="/products">
          <Button variant="outline" data-testid="button-continue-shopping">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Shopping
          </Button>
        </Link>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-4" data-testid="text-empty-wishlist">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6">
            Save items you love to your wishlist and shop them later.
          </p>
          <Link href="/products">
            <Button className="bg-primary text-primary-foreground" data-testid="button-start-shopping">
              Start Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="wishlist-grid">
          {wishlistItems.map((item) => (
            <Card key={item.id} className="product-card overflow-hidden border border-border" data-testid={`wishlist-item-${item.id}`}>
              <div className="relative">
                <Link href={`/products/${item.product.id}`}>
                  <img 
                    src={item.product.images[0]} 
                    alt={item.product.name}
                    className="w-full h-64 object-cover cursor-pointer hover:opacity-80 transition-opacity"
                    data-testid={`img-wishlist-item-${item.id}`}
                  />
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-3 right-3 bg-background/80 rounded-full p-2 shadow-md hover:bg-background"
                  onClick={() => handleRemoveFromWishlist(item.product.id)}
                  disabled={removeFromWishlistMutation.isPending}
                  data-testid={`button-remove-wishlist-${item.id}`}
                >
                  <Heart className="w-4 h-4 fill-current text-red-500" />
                </Button>
                {item.product.hallmark && (
                  <Badge className="absolute bottom-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-semibold" data-testid={`badge-hallmark-${item.id}`}>
                    BIS Hallmark
                  </Badge>
                )}
              </div>
              <CardContent className="p-4">
                <Link href={`/products/${item.product.id}`}>
                  <h3 className="font-semibold mb-2 line-clamp-2 hover:text-primary transition-colors cursor-pointer" data-testid={`text-item-name-${item.id}`}>
                    {item.product.name}
                  </h3>
                </Link>
                <p className="text-sm text-muted-foreground mb-2" data-testid={`text-item-material-${item.id}`}>
                  {item.product.material}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-primary" data-testid={`text-item-price-${item.id}`}>
                    ₹ {parseFloat(item.product.price).toLocaleString()}
                  </span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Star className="w-4 h-4 text-yellow-400 mr-1 fill-current" />
                    <span data-testid={`text-item-rating-${item.id}`}>{item.product.rating}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-sm"
                    onClick={() => handleAddToCart(item.product.id)}
                    disabled={addToCartMutation.isPending}
                    data-testid={`button-add-to-cart-${item.id}`}
                  >
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Recommendations */}
      {wishlistItems.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold font-serif mb-6 text-center" data-testid="text-recommendations-title">
            You might also like
          </h2>
          <div className="text-center">
            <Link href="/products">
              <Button variant="outline" data-testid="button-discover-more">
                Discover More Jewelry
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Trust Indicators */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="p-6 bg-muted rounded-lg">
          <Heart className="w-8 h-8 mx-auto text-primary mb-2" />
          <h3 className="font-semibold mb-2">Save Your Favorites</h3>
          <p className="text-sm text-muted-foreground">
            Keep track of items you love and get notified of price drops
          </p>
        </div>
        <div className="p-6 bg-muted rounded-lg">
          <ShoppingCart className="w-8 h-8 mx-auto text-primary mb-2" />
          <h3 className="font-semibold mb-2">Quick Add to Cart</h3>
          <p className="text-sm text-muted-foreground">
            Add wishlist items to cart with just one click
          </p>
        </div>
        <div className="p-6 bg-muted rounded-lg">
          <Star className="w-8 h-8 mx-auto text-primary mb-2" />
          <h3 className="font-semibold mb-2">Share with Friends</h3>
          <p className="text-sm text-muted-foreground">
            Get opinions from friends on your jewelry choices
          </p>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;

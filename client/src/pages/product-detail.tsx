import { useState } from "react";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, Star, ShoppingCart, ArrowLeft, Truck, RotateCcw, Shield } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { getCurrentUser } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { Product, CartItem, WishlistItem } from "@shared/schema";

const ProductDetail = () => {
  const [, params] = useRoute("/products/:id");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const currentUser = getCurrentUser();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", params?.id],
    enabled: !!params?.id,
  });

  const { data: relatedProducts = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
    select: (data: Product[]) => data.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4),
    enabled: !!product?.category,
  });

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      if (!currentUser) throw new Error("Please login to add items to cart");
      if (!product) throw new Error("Product not found");
      
      return apiRequest("POST", "/api/cart", {
        userId: currentUser.id,
        productId: product.id,
        quantity,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to Cart",
        description: `${product?.name} has been added to your cart.`,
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

  const addToWishlistMutation = useMutation({
    mutationFn: async () => {
      if (!currentUser) throw new Error("Please login to manage wishlist");
      if (!product) throw new Error("Product not found");
      
      return apiRequest("POST", "/api/wishlist", {
        userId: currentUser.id,
        productId: product.id,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
      toast({
        title: "Added to Wishlist",
        description: `${product?.name} has been added to your wishlist.`,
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

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="w-full h-96 bg-muted rounded-lg animate-pulse"></div>
            <div className="flex space-x-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-20 h-20 bg-muted rounded-lg animate-pulse"></div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="h-8 bg-muted rounded animate-pulse"></div>
            <div className="h-6 bg-muted rounded w-2/3 animate-pulse"></div>
            <div className="h-12 bg-muted rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4" data-testid="text-product-not-found">Product not found</h1>
        <Link href="/products">
          <Button data-testid="button-back-to-products">Back to Products</Button>
        </Link>
      </div>
    );
  }

  const filteredRelatedProducts = relatedProducts.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-primary" data-testid="breadcrumb-home">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-primary" data-testid="breadcrumb-products">Products</Link>
        <span>/</span>
        <span className="text-foreground" data-testid="breadcrumb-current">{product.name}</span>
      </div>

      {/* Back Button */}
      <Link href="/products">
        <Button variant="outline" className="mb-6" data-testid="button-back">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Images */}
        <div>
          <div className="mb-4">
            <img 
              src={product.images[selectedImage]} 
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
              data-testid="img-product-main"
            />
          </div>
          <div className="flex space-x-2 overflow-x-auto">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                  selectedImage === index ? 'border-primary' : 'border-border'
                }`}
                data-testid={`button-image-${index}`}
              >
                <img 
                  src={image} 
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold font-serif mb-2" data-testid="text-product-title">
              {product.name}
            </h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                <span className="font-semibold" data-testid="text-product-rating">{product.rating}</span>
                <span className="text-muted-foreground ml-1" data-testid="text-product-reviews">
                  ({product.reviews} reviews)
                </span>
              </div>
              {product.hallmark && (
                <Badge className="bg-primary text-primary-foreground" data-testid="badge-hallmark">
                  BIS Hallmark
                </Badge>
              )}
            </div>
            <div className="text-3xl font-bold text-primary mb-4" data-testid="text-product-price">
              ₹ {parseFloat(product.price).toLocaleString()}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Material</h3>
              <p className="text-muted-foreground" data-testid="text-product-material">{product.material}</p>
            </div>
            {product.weight && (
              <div>
                <h3 className="font-semibold mb-2">Weight</h3>
                <p className="text-muted-foreground" data-testid="text-product-weight">{product.weight}</p>
              </div>
            )}
          </div>

          {/* Quantity and Actions */}
          <div className="space-y-4">
            <div>
              <label className="font-semibold mb-2 block">Quantity</label>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  data-testid="button-quantity-decrease"
                >
                  -
                </Button>
                <span className="px-4 py-2 border border-border rounded-lg" data-testid="text-quantity">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  data-testid="button-quantity-increase"
                >
                  +
                </Button>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button 
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => addToCartMutation.mutate()}
                disabled={addToCartMutation.isPending}
                data-testid="button-add-to-cart"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                {addToCartMutation.isPending ? "Adding..." : "Add to Cart"}
              </Button>
              <Button 
                variant="outline"
                onClick={() => addToWishlistMutation.mutate()}
                disabled={addToWishlistMutation.isPending}
                data-testid="button-add-to-wishlist"
              >
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="space-y-3 pt-6 border-t border-border">
            <div className="flex items-center text-sm text-muted-foreground">
              <Truck className="w-4 h-4 mr-2" />
              Free shipping on orders above ₹499
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <RotateCcw className="w-4 h-4 mr-2" />
              15-day hassle-free returns
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Shield className="w-4 h-4 mr-2" />
              100% authentic products
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <Tabs defaultValue="description" className="mb-12">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="description" data-testid="tab-description">Description</TabsTrigger>
          <TabsTrigger value="specifications" data-testid="tab-specifications">Specifications</TabsTrigger>
          <TabsTrigger value="care" data-testid="tab-care">Care Instructions</TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground leading-relaxed" data-testid="text-product-description">
                {product.description}
              </p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="specifications" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-semibold">Material:</span>
                  <span data-testid="spec-material">{product.material}</span>
                </div>
                {product.weight && (
                  <div className="flex justify-between">
                    <span className="font-semibold">Weight:</span>
                    <span data-testid="spec-weight">{product.weight}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="font-semibold">Collection:</span>
                  <span data-testid="spec-collection">{product.collection}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Category:</span>
                  <span data-testid="spec-category">{product.category}</span>
                </div>
                {product.hallmark && (
                  <div className="flex justify-between">
                    <span className="font-semibold">Hallmark:</span>
                    <span className="text-primary font-semibold" data-testid="spec-hallmark">BIS Certified</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="care" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-3 text-muted-foreground">
                <p>• Store in a cool, dry place away from direct sunlight</p>
                <p>• Clean with a soft cloth after each use</p>
                <p>• Avoid contact with perfumes, lotions, and chemicals</p>
                <p>• Remove before swimming, bathing, or exercising</p>
                <p>• Use a jewelry cleaning solution for deeper cleaning</p>
                <p>• Store each piece separately to prevent scratching</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      {filteredRelatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold font-serif mb-6" data-testid="text-related-title">
            Related Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="related-products-grid">
            {filteredRelatedProducts.map((relatedProduct) => (
              <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`}>
                <Card className="product-card cursor-pointer" data-testid={`related-product-${relatedProduct.id}`}>
                  <div className="relative">
                    <img 
                      src={relatedProduct.images[0]} 
                      alt={relatedProduct.name}
                      className="w-full h-48 object-cover"
                    />
                    {relatedProduct.hallmark && (
                      <Badge className="absolute bottom-2 left-2 bg-primary text-primary-foreground">
                        BIS Hallmark
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2 line-clamp-2">{relatedProduct.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-primary">
                        ₹ {parseFloat(relatedProduct.price).toLocaleString()}
                      </span>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Star className="w-3 h-3 text-yellow-400 fill-current mr-1" />
                        {relatedProduct.rating}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;

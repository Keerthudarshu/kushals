import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Plus, Minus } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { getCurrentUser } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { CartItem, Product } from "@shared/schema";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartSidebar = ({ isOpen, onClose }: CartSidebarProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const currentUser = getCurrentUser();

  const { data: cartItems = [], isLoading } = useQuery<(CartItem & { product: Product })[]>({
    queryKey: ["/api/cart", currentUser?.id],
    enabled: !!currentUser && isOpen,
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ itemId, quantity }: { itemId: string; quantity: number }) => {
      return apiRequest("PUT", `/api/cart/${itemId}`, { quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (itemId: string) => {
      return apiRequest("DELETE", `/api/cart/${itemId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Item Removed",
        description: "Item has been removed from your cart.",
      });
    },
  });

  const total = cartItems.reduce((sum, item) => sum + (parseFloat(item.product.price) * item.quantity), 0);

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItemMutation.mutate(itemId);
    } else {
      updateQuantityMutation.mutate({ itemId, quantity: newQuantity });
    }
  };

  const handleCheckout = () => {
    if (!currentUser) {
      toast({
        title: "Login Required",
        description: "Please login to proceed to checkout.",
        variant: "destructive",
      });
      return;
    }
    window.location.href = "/checkout";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50" data-testid="cart-overlay">
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background shadow-lg">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-lg font-semibold" data-testid="text-cart-title">Shopping Cart</h3>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            data-testid="button-close-cart"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="text-center py-8" data-testid="text-cart-loading">Loading...</div>
          ) : cartItems.length === 0 ? (
            <div className="text-center py-8" data-testid="text-cart-empty">
              <p className="text-muted-foreground">Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-4" data-testid={`cart-item-${item.id}`}>
                <img 
                  src={item.product.images[0]} 
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-lg"
                  data-testid={`img-cart-item-${item.id}`}
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-sm" data-testid={`text-cart-item-name-${item.id}`}>
                    {item.product.name}
                  </h4>
                  <p className="text-muted-foreground text-sm" data-testid={`text-cart-item-price-${item.id}`}>
                    ₹ {parseFloat(item.product.price).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-8 h-8 rounded-full p-0"
                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    disabled={updateQuantityMutation.isPending}
                    data-testid={`button-decrease-${item.id}`}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="w-8 text-center" data-testid={`text-quantity-${item.id}`}>
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-8 h-8 rounded-full p-0"
                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    disabled={updateQuantityMutation.isPending}
                    data-testid={`button-increase-${item.id}`}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
        
        {cartItems.length > 0 && (
          <div className="border-t border-border p-4">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold">Total:</span>
              <span className="font-bold text-lg text-primary" data-testid="text-cart-total">
                ₹ {total.toLocaleString()}
              </span>
            </div>
            <Button 
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              onClick={handleCheckout}
              data-testid="button-checkout"
            >
              Proceed to Checkout
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;

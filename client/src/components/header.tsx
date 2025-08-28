import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Menu, 
  MapPin,
  RotateCcw
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "@/lib/auth";
import CartSidebar from "@/components/cart-sidebar";
import { CartItem, WishlistItem, Product } from "@shared/schema";

const Header = () => {
  const [location] = useLocation();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const currentUser = getCurrentUser();

  const { data: cartItems = [] } = useQuery<(CartItem & { product: Product })[]>({
    queryKey: ["/api/cart", currentUser?.id],
    enabled: !!currentUser,
  });

  const { data: wishlistItems = [] } = useQuery<(WishlistItem & { product: Product })[]>({
    queryKey: ["/api/wishlist", currentUser?.id],
    enabled: !!currentUser,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground text-sm py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span>Free Shipping Anywhere in India for orders above Rs 499</span>
          </div>
          <div className="flex items-center space-x-4 text-xs">
            <Link href="/stores" className="hover:underline flex items-center" data-testid="link-stores">
              <MapPin className="w-3 h-3 mr-1" />
              Locate Stores
            </Link>
            <Link href="/returns" className="hover:underline flex items-center" data-testid="link-returns">
              <RotateCcw className="w-3 h-3 mr-1" />
              Returns Center
            </Link>
            <span className="flex items-center">
              <strong>100 Stores</strong> In India
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-background border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="flex items-center" data-testid="link-home">
                <img 
                  src="/attached_assets/logo_4_290x_1756380876668.png" 
                  alt="Kushals" 
                  className="h-8"
                />
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/" className={`text-foreground hover:text-primary transition-colors ${location === "/" ? "text-primary" : ""}`} data-testid="nav-home">
                  Home
                </Link>
                <Link href="/products" className={`text-foreground hover:text-primary transition-colors ${location.startsWith("/products") ? "text-primary" : ""}`} data-testid="nav-products">
                  Products
                </Link>
                <Link href="/products?collection=antique" className="text-foreground hover:text-primary transition-colors" data-testid="nav-antique">
                  Antique
                </Link>
                <Link href="/products?collection=kundan" className="text-foreground hover:text-primary transition-colors" data-testid="nav-kundan">
                  Kundan
                </Link>
                <Link href="/products?collection=sterling-silver" className="text-foreground hover:text-primary transition-colors" data-testid="nav-silver">
                  Sterling Silver
                </Link>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <form onSubmit={handleSearch} className="hidden md:flex items-center bg-muted rounded-lg px-3 py-2">
                <Search className="text-muted-foreground w-4 h-4 mr-2" />
                <Input 
                  type="text" 
                  placeholder="Search jewelry..." 
                  className="bg-transparent border-none outline-none text-sm w-64 p-0 focus-visible:ring-0" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search"
                />
              </form>
              
              <Link href="/wishlist" className="text-foreground hover:text-primary transition-colors relative" data-testid="button-wishlist">
                <Heart className="w-5 h-5" />
                {wishlistItems.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center p-0" data-testid="badge-wishlist-count">
                    {wishlistItems.length}
                  </Badge>
                )}
              </Link>
              
              {currentUser ? (
                <Link href="/account" className="text-foreground hover:text-primary transition-colors" data-testid="button-account">
                  <User className="w-5 h-5" />
                </Link>
              ) : (
                <Link href="/login" className="text-foreground hover:text-primary transition-colors" data-testid="button-login">
                  <User className="w-5 h-5" />
                </Link>
              )}
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-foreground hover:text-primary transition-colors relative p-2"
                onClick={() => setIsCartOpen(true)}
                data-testid="button-cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartItems.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center p-0" data-testid="badge-cart-count">
                    {cartItems.length}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;

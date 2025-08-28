import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "@/components/product-card";
import { Users, Tag, RotateCcw, Smartphone } from "lucide-react";

const Home = () => {
  const { data: featuredProducts = [], isLoading } = useQuery({
    queryKey: ["/api/products/featured"],
  });

  const categories = [
    {
      name: "Necklaces",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      href: "/products?category=necklaces"
    },
    {
      name: "Earrings", 
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      href: "/products?category=earrings"
    },
    {
      name: "Bangles",
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", 
      href: "/products?category=bangles"
    },
    {
      name: "Finger Rings",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      href: "/products?category=rings"
    }
  ];

  const collections = [
    {
      name: "Antique Collections",
      description: "Time-worn, lustrous elegance",
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      href: "/products?collection=antique"
    },
    {
      name: "92.5 Sterling Silver", 
      description: "Ultimate luxury and style",
      image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      href: "/products?collection=sterling-silver"
    },
    {
      name: "Kundan Jewellery",
      description: "Traditional, opulent gemstone setting", 
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      href: "/products?collection=kundan"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <div className="absolute inset-0 hero-gradient flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-primary-foreground">
            <h2 className="text-4xl md:text-6xl font-bold font-serif mb-4" data-testid="text-hero-title">
              Elevated Everyday
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
              Transform Your Daily Looks with Premium Sterling Silver Jewelry
            </p>
            <Link href="/products">
              <Button className="bg-background text-primary px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors" data-testid="button-explore-collection">
                Explore Collection
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-8 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="trust-badge rounded-lg p-6 text-center" data-testid="trust-badge-customers">
              <div className="text-3xl text-primary mb-3">
                <Users className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="font-bold text-lg mb-2">20 Lakh+ Happy Customers</h3>
              <p className="text-muted-foreground text-sm">We're India's largest fashion & silver jewelry brand</p>
            </div>
            <div className="trust-badge rounded-lg p-6 text-center" data-testid="trust-badge-hallmark">
              <div className="text-3xl text-primary mb-3">
                <Tag className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="font-bold text-lg mb-2">BIS Hallmark Certified</h3>
              <p className="text-muted-foreground text-sm">Trust in the purity of our 92.5 Silver jewelry</p>
            </div>
            <div className="trust-badge rounded-lg p-6 text-center" data-testid="trust-badge-returns">
              <div className="text-3xl text-primary mb-3">
                <RotateCcw className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="font-bold text-lg mb-2">15 Day Free Returns</h3>
              <p className="text-muted-foreground text-sm">Shop confidently with hassle-free returns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold font-serif text-center mb-12" data-testid="text-categories-title">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.name} href={category.href}>
                <div className="category-card rounded-lg overflow-hidden cursor-pointer" data-testid={`category-card-${category.name.toLowerCase().replace(/\s+/g, '-')}`}>
                  <img 
                    src={category.image} 
                    alt={`${category.name} Collection`} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4 bg-card">
                    <h3 className="font-semibold text-center">{category.name}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Highlights */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold font-serif text-center mb-12" data-testid="text-collections-title">
            Featured Collections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection) => (
              <div key={collection.name} className="bg-card rounded-lg overflow-hidden" data-testid={`collection-card-${collection.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                <img 
                  src={collection.image} 
                  alt={collection.name} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{collection.name}</h3>
                  <p className="text-muted-foreground mb-4">{collection.description}</p>
                  <Link href={collection.href}>
                    <Button variant="link" className="text-primary font-semibold p-0 hover:underline" data-testid={`button-explore-${collection.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                      Explore →
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold font-serif" data-testid="text-featured-title">Featured Products</h2>
            <div className="flex space-x-4">
              <Button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold" data-testid="button-filter-active">
                All Products
              </Button>
            </div>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-card rounded-lg overflow-hidden border border-border animate-pulse">
                  <div className="w-full h-64 bg-muted"></div>
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-muted rounded"></div>
                    <div className="h-4 bg-muted rounded w-2/3"></div>
                    <div className="h-8 bg-muted rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="featured-products-grid">
              {featuredProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-8">
            <Link href="/products">
              <Button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors" data-testid="button-view-all">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* App Promotion */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h2 className="text-3xl font-bold font-serif mb-4" data-testid="text-app-title">Download Kushal's App</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" data-testid="text-app-subtitle">
            Get exclusive app-only offers and shop your favorite jewelry on the go
          </p>
          <div className="flex justify-center space-x-4">
            <Button className="bg-background text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors flex items-center" data-testid="button-google-play">
              <Smartphone className="w-5 h-5 mr-2" />
              Google Play
            </Button>
            <Button className="bg-background text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors flex items-center" data-testid="button-app-store">
              <Smartphone className="w-5 h-5 mr-2" />
              App Store
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

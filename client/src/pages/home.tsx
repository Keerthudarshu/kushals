import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "@/components/product-card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@shared/schema";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { data: featuredProducts = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/featured"],
  });

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
      title: "Jewellery For Catch-ups,",
      subtitle: "Your Way,",
      highlight: "Everyday",
      buttonText: "DISCOVER",
      buttonLink: "/products"
    },
    {
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
      title: "Elegant Silver",
      subtitle: "Collections,",
      highlight: "Premium",
      buttonText: "EXPLORE",
      buttonLink: "/products?collection=sterling-silver"
    },
    {
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
      title: "Traditional Kundan",
      subtitle: "Jewelry,",
      highlight: "Timeless",
      buttonText: "SHOP NOW",
      buttonLink: "/products?collection=kundan"
    }
  ];

  const collections = [
    {
      name: "Everyday Elevated",
      description: "Transform Your Daily Looks",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
      href: "/products?collection=trendy"
    },
    {
      name: "92.5 Sterling Silver", 
      description: "Ultimate luxury and style",
      image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
      href: "/products?collection=sterling-silver"
    },
    {
      name: "Bridal Trousseau",
      description: "Celebrate New Beginnings In Style", 
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
      href: "/products?collection=kundan"
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div>
      {/* Hero Section with Image Slider */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <div className="relative w-full h-full">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={`Hero slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30" />
              <div className="absolute inset-0 flex items-center">
                <div className="container mx-auto px-4">
                  <div className="max-w-2xl text-white">
                    <h1 className="text-4xl md:text-6xl font-light mb-2" data-testid="text-hero-title">
                      {slide.title}
                    </h1>
                    <h2 className="text-4xl md:text-6xl font-light mb-2" data-testid="text-hero-subtitle">
                      {slide.subtitle}
                    </h2>
                    <h3 className="text-4xl md:text-6xl font-light text-red-400 mb-8" data-testid="text-hero-highlight">
                      <em>{slide.highlight}</em>
                    </h3>
                    <Link href={slide.buttonLink}>
                      <Button className="bg-white text-black px-8 py-3 rounded-sm font-semibold hover:bg-gray-100 transition-colors" data-testid="button-hero-cta">
                        {slide.buttonText}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Slide Navigation */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white bg-black bg-opacity-20 hover:bg-opacity-40 rounded-full p-2 transition-all"
          data-testid="button-slide-prev"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white bg-black bg-opacity-20 hover:bg-opacity-40 rounded-full p-2 transition-all"
          data-testid="button-slide-next"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
              data-testid={`slide-indicator-${index}`}
            />
          ))}
        </div>
      </section>

      {/* Navigation Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Occasions', 'Design', 'Products', 'For You'].map((category) => (
              <div key={category} className="text-center">
                <h3 className="text-lg font-semibold text-gray-600 mb-4">{category}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {collections.map((collection) => (
              <div key={collection.name} className="relative group overflow-hidden rounded-lg" data-testid={`collection-card-${collection.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                <img 
                  src={collection.image} 
                  alt={collection.name} 
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-end p-6">
                  <h3 className="text-white text-2xl font-bold mb-2">{collection.name}</h3>
                  <p className="text-white text-sm mb-4">{collection.description}</p>
                  <Link href={collection.href}>
                    <Button className="bg-white text-black px-6 py-2 rounded-sm font-semibold hover:bg-gray-100 transition-colors" data-testid={`button-explore-${collection.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                      Explore
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 100 Stores Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-6xl md:text-8xl font-bold text-black mb-2" data-testid="text-stores-count">
                100
                <span className="text-lg md:text-xl font-normal block mt-2">
                  STORES<br />ACROSS INDIA
                </span>
              </h2>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Kushals Store" 
                className="w-full h-64 md:h-80 object-cover rounded-lg"
                data-testid="img-store"
              />
            </div>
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
    </div>
  );
};

export default Home;

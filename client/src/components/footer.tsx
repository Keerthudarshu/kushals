import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold font-serif text-primary mb-4">Kushal's</h3>
            <p className="text-muted-foreground mb-4">
              India's largest fashion & silver jewelry brand with over 20 lakh satisfied customers.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary" data-testid="link-facebook">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary" data-testid="link-instagram">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary" data-testid="link-twitter">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary" data-testid="link-youtube">
                <Youtube className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/products?category=necklaces" className="hover:text-primary transition-colors" data-testid="link-necklaces">Necklaces</Link></li>
              <li><Link href="/products?category=earrings" className="hover:text-primary transition-colors" data-testid="link-earrings">Earrings</Link></li>
              <li><Link href="/products?category=bangles" className="hover:text-primary transition-colors" data-testid="link-bangles">Bangles</Link></li>
              <li><Link href="/products?category=rings" className="hover:text-primary transition-colors" data-testid="link-rings">Finger Rings</Link></li>
              <li><Link href="/products?category=bracelets" className="hover:text-primary transition-colors" data-testid="link-bracelets">Bracelets</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Collections</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/products?collection=antique" className="hover:text-primary transition-colors" data-testid="link-antique">Antique</Link></li>
              <li><Link href="/products?collection=kundan" className="hover:text-primary transition-colors" data-testid="link-kundan">Kundan</Link></li>
              <li><Link href="/products?collection=zircon" className="hover:text-primary transition-colors" data-testid="link-zircon">Zircon</Link></li>
              <li><Link href="/products?collection=sterling-silver" className="hover:text-primary transition-colors" data-testid="link-sterling-silver">Sterling Silver</Link></li>
              <li><Link href="/products?collection=trendy" className="hover:text-primary transition-colors" data-testid="link-trendy">Trendy</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/contact" className="hover:text-primary transition-colors" data-testid="link-contact">Contact Us</Link></li>
              <li><Link href="/returns" className="hover:text-primary transition-colors" data-testid="link-returns-policy">Returns</Link></li>
              <li><Link href="/size-guide" className="hover:text-primary transition-colors" data-testid="link-size-guide">Size Guide</Link></li>
              <li><Link href="/care" className="hover:text-primary transition-colors" data-testid="link-care">Care Instructions</Link></li>
              <li><Link href="/stores" className="hover:text-primary transition-colors" data-testid="link-store-locator">Store Locator</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 mt-8 text-center text-muted-foreground">
          <p>&copy; 2024 Kushal's Retail Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

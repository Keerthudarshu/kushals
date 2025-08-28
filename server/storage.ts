import { type User, type InsertUser, type Product, type InsertProduct, type CartItem, type InsertCartItem, type WishlistItem, type InsertWishlistItem, type Order, type InsertOrder } from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  validateUser(email: string, password: string): Promise<User | null>;

  // Product methods
  getProducts(filters?: { category?: string; collection?: string; search?: string }): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  getFeaturedProducts(): Promise<Product[]>;

  // Cart methods
  getCartItems(userId: string): Promise<(CartItem & { product: Product })[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(userId: string): Promise<boolean>;

  // Wishlist methods
  getWishlistItems(userId: string): Promise<(WishlistItem & { product: Product })[]>;
  addToWishlist(item: InsertWishlistItem): Promise<WishlistItem>;
  removeFromWishlist(userId: string, productId: string): Promise<boolean>;

  // Order methods
  createOrder(order: InsertOrder): Promise<Order>;
  getOrders(userId: string): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private wishlistItems: Map<string, WishlistItem>;
  private orders: Map<string, Order>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.wishlistItems = new Map();
    this.orders = new Map();
    this.initializeProducts();
  }

  private initializeProducts() {
    const sampleProducts: Product[] = [
      {
        id: "140347",
        name: "Sterling Silver Oxidized Stud Earrings",
        description: "Elegant oxidized sterling silver stud earrings with intricate traditional patterns. Perfect for daily wear and special occasions.",
        price: "1240.00",
        category: "earrings",
        collection: "sterling-silver",
        material: "92.5 Sterling Silver",
        weight: "12g",
        images: ["https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.8",
        reviews: 45,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "140470",
        name: "Silver Temple Jhumka Earrings",
        description: "Traditional temple design jhumka earrings in oxidized silver finish. Features intricate carvings and dangling bells.",
        price: "2390.00",
        category: "earrings",
        collection: "temple",
        material: "92.5 Sterling Silver",
        weight: "18g",
        images: ["https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.6",
        reviews: 32,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "145004",
        name: "Contemporary Silver Drop Earrings",
        description: "Modern drop earrings with geometric patterns in polished silver finish. Lightweight and comfortable for all-day wear.",
        price: "1230.00",
        category: "earrings",
        collection: "trendy",
        material: "92.5 Sterling Silver",
        weight: "10g",
        images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.9",
        reviews: 67,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "145022",
        name: "Antique Silver Chandelier Earrings",
        description: "Grand chandelier earrings with antique finish and detailed filigree work. Perfect for weddings and special events.",
        price: "3950.00",
        category: "earrings",
        collection: "antique",
        material: "92.5 Sterling Silver",
        weight: "25g",
        images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.7",
        reviews: 28,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "147824",
        name: "Layered Silver Chain Necklace",
        description: "Multi-layered chain necklace in premium sterling silver. Features different chain patterns for a modern layered look.",
        price: "16800.00",
        category: "necklaces",
        collection: "sterling-silver",
        material: "92.5 Sterling Silver",
        weight: "85g",
        images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.8",
        reviews: 15,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "163029",
        name: "Kundan Choker Necklace",
        description: "Traditional Kundan choker with uncut diamonds and colored stones. Handcrafted with gold foil backing.",
        price: "24500.00",
        category: "necklaces",
        collection: "kundan",
        material: "92.5 Sterling Silver with Kundan",
        weight: "120g",
        images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.9",
        reviews: 22,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "173904",
        name: "Zircon Stud Earrings",
        description: "Sparkling zircon stud earrings in sterling silver setting. Brilliant cut zircons for maximum sparkle.",
        price: "1890.00",
        category: "earrings",
        collection: "zircon",
        material: "92.5 Sterling Silver with Zircon",
        weight: "8g",
        images: ["https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.5",
        reviews: 58,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "172439",
        name: "Traditional Silver Bangles Set",
        description: "Set of 4 traditional silver bangles with oxidized finish and ethnic patterns. Perfect for festive occasions.",
        price: "5600.00",
        category: "bangles",
        collection: "antique",
        material: "92.5 Sterling Silver",
        weight: "45g",
        images: ["https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.6",
        reviews: 41,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "165430",
        name: "Statement Silver Ring",
        description: "Bold statement ring with intricate carved patterns. Adjustable size for comfortable fit.",
        price: "2100.00",
        category: "rings",
        collection: "trendy",
        material: "92.5 Sterling Silver",
        weight: "15g",
        images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.4",
        reviews: 33,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "169715",
        name: "Zircon Cluster Earrings",
        description: "Elegant cluster earrings featuring multiple zircons in floral pattern. Perfect for parties and celebrations.",
        price: "3200.00",
        category: "earrings",
        collection: "zircon",
        material: "92.5 Sterling Silver with Zircon",
        weight: "14g",
        images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.7",
        reviews: 39,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "177272",
        name: "Layered Zircon Necklace",
        description: "Multi-strand necklace with zircon pendants. Features graduated lengths for elegant layering effect.",
        price: "8900.00",
        category: "necklaces",
        collection: "zircon",
        material: "92.5 Sterling Silver with Zircon",
        weight: "35g",
        images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.8",
        reviews: 26,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "180372",
        name: "Zircon Tennis Bracelet",
        description: "Classic tennis bracelet with continuous line of zircons. Secure clasp with safety chain.",
        price: "12400.00",
        category: "bracelets",
        collection: "zircon",
        material: "92.5 Sterling Silver with Zircon",
        weight: "28g",
        images: ["https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.9",
        reviews: 18,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "169709",
        name: "Zircon Cocktail Ring",
        description: "Bold cocktail ring with large central zircon surrounded by smaller stones. Eye-catching design.",
        price: "4200.00",
        category: "rings",
        collection: "zircon",
        material: "92.5 Sterling Silver with Zircon",
        weight: "18g",
        images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.6",
        reviews: 24,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "170238",
        name: "Kundan Chandelier Earrings",
        description: "Elaborate Kundan chandelier earrings with multiple tiers and colorful stones. Traditional bridal jewelry.",
        price: "18500.00",
        category: "earrings",
        collection: "kundan",
        material: "92.5 Sterling Silver with Kundan",
        weight: "42g",
        images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.8",
        reviews: 31,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "164036",
        name: "Royal Kundan Necklace Set",
        description: "Complete necklace set with Kundan work and matching earrings. Perfect for weddings and festivals.",
        price: "45000.00",
        category: "necklaces",
        collection: "kundan",
        material: "92.5 Sterling Silver with Kundan",
        weight: "180g",
        images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.9",
        reviews: 12,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "164140",
        name: "Kundan Bangle Pair",
        description: "Pair of Kundan bangles with intricate work and colored stones. Traditional design with modern finish.",
        price: "15600.00",
        category: "bangles",
        collection: "kundan",
        material: "92.5 Sterling Silver with Kundan",
        weight: "55g",
        images: ["https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.7",
        reviews: 27,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "164047",
        name: "Kundan Maang Tikka",
        description: "Traditional maang tikka with Kundan work and dangling pearls. Essential bridal accessory.",
        price: "8500.00",
        category: "maang-tikka",
        collection: "kundan",
        material: "92.5 Sterling Silver with Kundan",
        weight: "25g",
        images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.8",
        reviews: 19,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "176813",
        name: "Sterling Silver Chain Bracelet",
        description: "Delicate chain bracelet in sterling silver with adjustable clasp. Perfect for layering or wearing alone.",
        price: "3200.00",
        category: "bracelets",
        collection: "sterling-silver",
        material: "92.5 Sterling Silver",
        weight: "12g",
        images: ["https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.5",
        reviews: 44,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "182922",
        name: "Silver Stackable Rings Set",
        description: "Set of 3 stackable rings in different patterns. Mix and match for personalized styling.",
        price: "4800.00",
        category: "rings",
        collection: "sterling-silver",
        material: "92.5 Sterling Silver",
        weight: "20g",
        images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.6",
        reviews: 52,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      },
      {
        id: "174881",
        name: "Trendy Geometric Earrings",
        description: "Modern geometric design earrings with clean lines and contemporary appeal. Perfect for office wear.",
        price: "1650.00",
        category: "earrings",
        collection: "trendy",
        material: "92.5 Sterling Silver",
        weight: "9g",
        images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        rating: "4.4",
        reviews: 61,
        inStock: true,
        hallmark: true,
        createdAt: new Date(),
      }
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    const user: User = {
      ...insertUser,
      id,
      password: hashedPassword,
      phone: insertUser.phone ?? null,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    
    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : null;
  }

  async getProducts(filters?: { category?: string; collection?: string; search?: string }): Promise<Product[]> {
    let products = Array.from(this.products.values());
    
    if (filters?.category) {
      products = products.filter(p => p.category === filters.category);
    }
    
    if (filters?.collection) {
      products = products.filter(p => p.collection === filters.collection);
    }
    
    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
      );
    }
    
    return products;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      weight: insertProduct.weight ?? null,
      rating: insertProduct.rating ?? null,
      reviews: insertProduct.reviews ?? null,
      inStock: insertProduct.inStock ?? null,
      hallmark: insertProduct.hallmark ?? null,
      createdAt: new Date(),
    };
    this.products.set(id, product);
    return product;
  }

  async getFeaturedProducts(): Promise<Product[]> {
    const products = Array.from(this.products.values());
    return products.slice(0, 8);
  }

  async getCartItems(userId: string): Promise<(CartItem & { product: Product })[]> {
    const items = Array.from(this.cartItems.values()).filter(item => item.userId === userId);
    const itemsWithProducts = [];
    
    for (const item of items) {
      const product = this.products.get(item.productId);
      if (product) {
        itemsWithProducts.push({ ...item, product });
      }
    }
    
    return itemsWithProducts;
  }

  async addToCart(insertItem: InsertCartItem): Promise<CartItem> {
    const id = randomUUID();
    const item: CartItem = {
      ...insertItem,
      id,
      size: insertItem.size ?? null,
      quantity: insertItem.quantity ?? 1,
      createdAt: new Date(),
    };
    this.cartItems.set(id, item);
    return item;
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;
    
    const updatedItem = { ...item, quantity };
    this.cartItems.set(id, updatedItem);
    return updatedItem;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(userId: string): Promise<boolean> {
    const items = Array.from(this.cartItems.entries()).filter(([_, item]) => item.userId === userId);
    items.forEach(([id]) => this.cartItems.delete(id));
    return true;
  }

  async getWishlistItems(userId: string): Promise<(WishlistItem & { product: Product })[]> {
    const items = Array.from(this.wishlistItems.values()).filter(item => item.userId === userId);
    const itemsWithProducts = [];
    
    for (const item of items) {
      const product = this.products.get(item.productId);
      if (product) {
        itemsWithProducts.push({ ...item, product });
      }
    }
    
    return itemsWithProducts;
  }

  async addToWishlist(insertItem: InsertWishlistItem): Promise<WishlistItem> {
    const id = randomUUID();
    const item: WishlistItem = {
      ...insertItem,
      id,
      createdAt: new Date(),
    };
    this.wishlistItems.set(id, item);
    return item;
  }

  async removeFromWishlist(userId: string, productId: string): Promise<boolean> {
    const item = Array.from(this.wishlistItems.entries()).find(([_, item]) => 
      item.userId === userId && item.productId === productId
    );
    
    if (item) {
      return this.wishlistItems.delete(item[0]);
    }
    
    return false;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      status: insertOrder.status ?? "pending",
      createdAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrders(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(order => order.userId === userId);
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }
}

export const storage = new MemStorage();

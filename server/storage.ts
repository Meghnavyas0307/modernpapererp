import {
  type Product,
  type InsertProduct,
  type RawMaterial,
  type InsertRawMaterial,
  type Inventory,
  type InsertInventory,
  type Customer,
  type InsertCustomer,
  type Supplier,
  type InsertSupplier,
  type SalesOrder,
  type InsertSalesOrder,
  type SalesOrderItem,
  type InsertSalesOrderItem,
  type PurchaseOrder,
  type InsertPurchaseOrder,
  type PurchaseOrderItem,
  type InsertPurchaseOrderItem,
  type ProductionBatch,
  type InsertProductionBatch,
  type QualityTest,
  type InsertQualityTest,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;

  // Raw Materials
  getRawMaterials(): Promise<RawMaterial[]>;
  getRawMaterial(id: string): Promise<RawMaterial | undefined>;
  createRawMaterial(material: InsertRawMaterial): Promise<RawMaterial>;
  updateRawMaterial(id: string, material: Partial<InsertRawMaterial>): Promise<RawMaterial | undefined>;
  deleteRawMaterial(id: string): Promise<boolean>;

  // Inventory
  getInventory(): Promise<Inventory[]>;
  getInventoryByProduct(productId: string): Promise<Inventory | undefined>;
  updateInventory(productId: string, quantity: number): Promise<Inventory>;

  // Customers
  getCustomers(): Promise<Customer[]>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer | undefined>;
  deleteCustomer(id: string): Promise<boolean>;

  // Suppliers
  getSuppliers(): Promise<Supplier[]>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: string, supplier: Partial<InsertSupplier>): Promise<Supplier | undefined>;
  deleteSupplier(id: string): Promise<boolean>;

  // Sales Orders
  getSalesOrders(): Promise<SalesOrder[]>;
  getSalesOrder(id: string): Promise<SalesOrder | undefined>;
  createSalesOrder(order: InsertSalesOrder): Promise<SalesOrder>;
  updateSalesOrder(id: string, order: Partial<InsertSalesOrder>): Promise<SalesOrder | undefined>;
  deleteSalesOrder(id: string): Promise<boolean>;

  // Purchase Orders
  getPurchaseOrders(): Promise<PurchaseOrder[]>;
  getPurchaseOrder(id: string): Promise<PurchaseOrder | undefined>;
  createPurchaseOrder(order: InsertPurchaseOrder): Promise<PurchaseOrder>;
  updatePurchaseOrder(id: string, order: Partial<InsertPurchaseOrder>): Promise<PurchaseOrder | undefined>;
  deletePurchaseOrder(id: string): Promise<boolean>;

  // Production Batches
  getProductionBatches(): Promise<ProductionBatch[]>;
  getProductionBatch(id: string): Promise<ProductionBatch | undefined>;
  createProductionBatch(batch: InsertProductionBatch): Promise<ProductionBatch>;
  updateProductionBatch(id: string, batch: Partial<InsertProductionBatch>): Promise<ProductionBatch | undefined>;
  deleteProductionBatch(id: string): Promise<boolean>;

  // Quality Tests
  getQualityTests(): Promise<QualityTest[]>;
  getQualityTest(id: string): Promise<QualityTest | undefined>;
  createQualityTest(test: InsertQualityTest): Promise<QualityTest>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private rawMaterials: Map<string, RawMaterial>;
  private inventory: Map<string, Inventory>;
  private customers: Map<string, Customer>;
  private suppliers: Map<string, Supplier>;
  private salesOrders: Map<string, SalesOrder>;
  private purchaseOrders: Map<string, PurchaseOrder>;
  private productionBatches: Map<string, ProductionBatch>;
  private qualityTests: Map<string, QualityTest>;

  constructor() {
    this.products = new Map();
    this.rawMaterials = new Map();
    this.inventory = new Map();
    this.customers = new Map();
    this.suppliers = new Map();
    this.salesOrders = new Map();
    this.purchaseOrders = new Map();
    this.productionBatches = new Map();
    this.qualityTests = new Map();
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    
    // Initialize inventory for this product
    const inventoryId = randomUUID();
    const inventory: Inventory = {
      id: inventoryId,
      productId: id,
      currentStock: 0,
      location: "main_warehouse",
      lastUpdated: new Date(),
    };
    this.inventory.set(id, inventory);
    
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updated = { ...product, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Raw Materials
  async getRawMaterials(): Promise<RawMaterial[]> {
    return Array.from(this.rawMaterials.values());
  }

  async getRawMaterial(id: string): Promise<RawMaterial | undefined> {
    return this.rawMaterials.get(id);
  }

  async createRawMaterial(insertMaterial: InsertRawMaterial): Promise<RawMaterial> {
    const id = randomUUID();
    const material: RawMaterial = { ...insertMaterial, id };
    this.rawMaterials.set(id, material);
    return material;
  }

  async updateRawMaterial(id: string, updates: Partial<InsertRawMaterial>): Promise<RawMaterial | undefined> {
    const material = this.rawMaterials.get(id);
    if (!material) return undefined;
    
    const updated = { ...material, ...updates };
    this.rawMaterials.set(id, updated);
    return updated;
  }

  async deleteRawMaterial(id: string): Promise<boolean> {
    return this.rawMaterials.delete(id);
  }

  // Inventory
  async getInventory(): Promise<Inventory[]> {
    return Array.from(this.inventory.values());
  }

  async getInventoryByProduct(productId: string): Promise<Inventory | undefined> {
    return this.inventory.get(productId);
  }

  async updateInventory(productId: string, quantity: number): Promise<Inventory> {
    let inv = this.inventory.get(productId);
    if (!inv) {
      const id = randomUUID();
      inv = {
        id,
        productId,
        currentStock: quantity,
        location: "main_warehouse",
        lastUpdated: new Date(),
      };
    } else {
      inv = {
        ...inv,
        currentStock: quantity,
        lastUpdated: new Date(),
      };
    }
    this.inventory.set(productId, inv);
    return inv;
  }

  // Customers
  async getCustomers(): Promise<Customer[]> {
    return Array.from(this.customers.values());
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    return this.customers.get(id);
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const customer: Customer = { ...insertCustomer, id };
    this.customers.set(id, customer);
    return customer;
  }

  async updateCustomer(id: string, updates: Partial<InsertCustomer>): Promise<Customer | undefined> {
    const customer = this.customers.get(id);
    if (!customer) return undefined;
    
    const updated = { ...customer, ...updates };
    this.customers.set(id, updated);
    return updated;
  }

  async deleteCustomer(id: string): Promise<boolean> {
    return this.customers.delete(id);
  }

  // Suppliers
  async getSuppliers(): Promise<Supplier[]> {
    return Array.from(this.suppliers.values());
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    return this.suppliers.get(id);
  }

  async createSupplier(insertSupplier: InsertSupplier): Promise<Supplier> {
    const id = randomUUID();
    const supplier: Supplier = { ...insertSupplier, id };
    this.suppliers.set(id, supplier);
    return supplier;
  }

  async updateSupplier(id: string, updates: Partial<InsertSupplier>): Promise<Supplier | undefined> {
    const supplier = this.suppliers.get(id);
    if (!supplier) return undefined;
    
    const updated = { ...supplier, ...updates };
    this.suppliers.set(id, updated);
    return updated;
  }

  async deleteSupplier(id: string): Promise<boolean> {
    return this.suppliers.delete(id);
  }

  // Sales Orders
  async getSalesOrders(): Promise<SalesOrder[]> {
    return Array.from(this.salesOrders.values());
  }

  async getSalesOrder(id: string): Promise<SalesOrder | undefined> {
    return this.salesOrders.get(id);
  }

  async createSalesOrder(insertOrder: InsertSalesOrder): Promise<SalesOrder> {
    const id = randomUUID();
    const order: SalesOrder = {
      ...insertOrder,
      id,
      orderDate: new Date(),
    };
    this.salesOrders.set(id, order);
    return order;
  }

  async updateSalesOrder(id: string, updates: Partial<InsertSalesOrder>): Promise<SalesOrder | undefined> {
    const order = this.salesOrders.get(id);
    if (!order) return undefined;
    
    const updated = { ...order, ...updates };
    this.salesOrders.set(id, updated);
    return updated;
  }

  async deleteSalesOrder(id: string): Promise<boolean> {
    return this.salesOrders.delete(id);
  }

  // Purchase Orders
  async getPurchaseOrders(): Promise<PurchaseOrder[]> {
    return Array.from(this.purchaseOrders.values());
  }

  async getPurchaseOrder(id: string): Promise<PurchaseOrder | undefined> {
    return this.purchaseOrders.get(id);
  }

  async createPurchaseOrder(insertOrder: InsertPurchaseOrder): Promise<PurchaseOrder> {
    const id = randomUUID();
    const order: PurchaseOrder = {
      ...insertOrder,
      id,
      orderDate: new Date(),
    };
    this.purchaseOrders.set(id, order);
    return order;
  }

  async updatePurchaseOrder(id: string, updates: Partial<InsertPurchaseOrder>): Promise<PurchaseOrder | undefined> {
    const order = this.purchaseOrders.get(id);
    if (!order) return undefined;
    
    const updated = { ...order, ...updates };
    this.purchaseOrders.set(id, updated);
    return updated;
  }

  async deletePurchaseOrder(id: string): Promise<boolean> {
    return this.purchaseOrders.delete(id);
  }

  // Production Batches
  async getProductionBatches(): Promise<ProductionBatch[]> {
    return Array.from(this.productionBatches.values());
  }

  async getProductionBatch(id: string): Promise<ProductionBatch | undefined> {
    return this.productionBatches.get(id);
  }

  async createProductionBatch(insertBatch: InsertProductionBatch): Promise<ProductionBatch> {
    const id = randomUUID();
    const batch: ProductionBatch = { ...insertBatch, id };
    this.productionBatches.set(id, batch);
    return batch;
  }

  async updateProductionBatch(id: string, updates: Partial<InsertProductionBatch>): Promise<ProductionBatch | undefined> {
    const batch = this.productionBatches.get(id);
    if (!batch) return undefined;
    
    const updated = { ...batch, ...updates };
    this.productionBatches.set(id, updated);
    return updated;
  }

  async deleteProductionBatch(id: string): Promise<boolean> {
    return this.productionBatches.delete(id);
  }

  // Quality Tests
  async getQualityTests(): Promise<QualityTest[]> {
    return Array.from(this.qualityTests.values());
  }

  async getQualityTest(id: string): Promise<QualityTest | undefined> {
    return this.qualityTests.get(id);
  }

  async createQualityTest(insertTest: InsertQualityTest): Promise<QualityTest> {
    const id = randomUUID();
    const test: QualityTest = {
      ...insertTest,
      id,
      testDate: new Date(),
    };
    this.qualityTests.set(id, test);
    return test;
  }
}

export let storage: IStorage = new MemStorage();

export async function initializeStorage() {
  try {
    if (process.env.DATABASE_URL) {
      const { DatabaseStorage } = await import("./db-storage.js");
      storage = new DatabaseStorage();
      console.log("Database storage initialized");
    }
  } catch (error) {
    console.warn("Database initialization failed, using in-memory storage:", error);
    storage = new MemStorage();
  }
}

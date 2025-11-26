import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";
import * as schema from "@shared/schema";
import type {
  Product,
  InsertProduct,
  RawMaterial,
  InsertRawMaterial,
  Inventory,
  InsertInventory,
  Customer,
  InsertCustomer,
  Supplier,
  InsertSupplier,
  SalesOrder,
  InsertSalesOrder,
  PurchaseOrder,
  InsertPurchaseOrder,
  ProductionBatch,
  InsertProductionBatch,
  QualityTest,
  InsertQualityTest,
} from "@shared/schema";
import type { IStorage } from "./storage";
import { randomUUID } from "crypto";

const db = drizzle(process.env.DATABASE_URL!);

export class DatabaseStorage implements IStorage {
  // Products
  async getProducts(): Promise<Product[]> {
    return db.select().from(schema.products);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const result = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.id, id));
    return result[0];
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const result = await db
      .insert(schema.products)
      .values({ ...insertProduct, id } as any)
      .returning();
    
    // Initialize inventory for this product
    const inventoryId = randomUUID();
    await db.insert(schema.inventory).values({
      id: inventoryId,
      productId: id,
      currentStock: 0,
      location: "main_warehouse",
    } as any);
    
    return result[0] as Product;
  }

  async updateProduct(
    id: string,
    updates: Partial<InsertProduct>
  ): Promise<Product | undefined> {
    const result = await db
      .update(schema.products)
      .set(updates as any)
      .where(eq(schema.products.id, id))
      .returning();
    return result[0];
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await db
      .delete(schema.products)
      .where(eq(schema.products.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Raw Materials
  async getRawMaterials(): Promise<RawMaterial[]> {
    return db.select().from(schema.rawMaterials);
  }

  async getRawMaterial(id: string): Promise<RawMaterial | undefined> {
    const result = await db
      .select()
      .from(schema.rawMaterials)
      .where(eq(schema.rawMaterials.id, id));
    return result[0];
  }

  async createRawMaterial(insertMaterial: InsertRawMaterial): Promise<RawMaterial> {
    const id = randomUUID();
    const result = await db
      .insert(schema.rawMaterials)
      .values({ ...insertMaterial, id } as any)
      .returning();
    return result[0] as RawMaterial;
  }

  async updateRawMaterial(
    id: string,
    updates: Partial<InsertRawMaterial>
  ): Promise<RawMaterial | undefined> {
    const result = await db
      .update(schema.rawMaterials)
      .set(updates as any)
      .where(eq(schema.rawMaterials.id, id))
      .returning();
    return result[0];
  }

  async deleteRawMaterial(id: string): Promise<boolean> {
    const result = await db
      .delete(schema.rawMaterials)
      .where(eq(schema.rawMaterials.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Inventory
  async getInventory(): Promise<Inventory[]> {
    return db.select().from(schema.inventory);
  }

  async getInventoryByProduct(productId: string): Promise<Inventory | undefined> {
    const result = await db
      .select()
      .from(schema.inventory)
      .where(eq(schema.inventory.productId, productId));
    return result[0];
  }

  async updateInventory(productId: string, quantity: number): Promise<Inventory> {
    const existing = await this.getInventoryByProduct(productId);
    
    if (!existing) {
      const id = randomUUID();
      const result = await db
        .insert(schema.inventory)
        .values({
          id,
          productId,
          currentStock: quantity,
          location: "main_warehouse",
        } as any)
        .returning();
      return result[0] as Inventory;
    } else {
      const result = await db
        .update(schema.inventory)
        .set({ currentStock: quantity } as any)
        .where(eq(schema.inventory.productId, productId))
        .returning();
      return result[0] as Inventory;
    }
  }

  // Customers
  async getCustomers(): Promise<Customer[]> {
    return db.select().from(schema.customers);
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    const result = await db
      .select()
      .from(schema.customers)
      .where(eq(schema.customers.id, id));
    return result[0];
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const result = await db
      .insert(schema.customers)
      .values({ ...insertCustomer, id } as any)
      .returning();
    return result[0] as Customer;
  }

  async updateCustomer(
    id: string,
    updates: Partial<InsertCustomer>
  ): Promise<Customer | undefined> {
    const result = await db
      .update(schema.customers)
      .set(updates as any)
      .where(eq(schema.customers.id, id))
      .returning();
    return result[0];
  }

  async deleteCustomer(id: string): Promise<boolean> {
    const result = await db
      .delete(schema.customers)
      .where(eq(schema.customers.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Suppliers
  async getSuppliers(): Promise<Supplier[]> {
    return db.select().from(schema.suppliers);
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    const result = await db
      .select()
      .from(schema.suppliers)
      .where(eq(schema.suppliers.id, id));
    return result[0];
  }

  async createSupplier(insertSupplier: InsertSupplier): Promise<Supplier> {
    const id = randomUUID();
    const result = await db
      .insert(schema.suppliers)
      .values({ ...insertSupplier, id } as any)
      .returning();
    return result[0] as Supplier;
  }

  async updateSupplier(
    id: string,
    updates: Partial<InsertSupplier>
  ): Promise<Supplier | undefined> {
    const result = await db
      .update(schema.suppliers)
      .set(updates as any)
      .where(eq(schema.suppliers.id, id))
      .returning();
    return result[0];
  }

  async deleteSupplier(id: string): Promise<boolean> {
    const result = await db
      .delete(schema.suppliers)
      .where(eq(schema.suppliers.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Sales Orders
  async getSalesOrders(): Promise<SalesOrder[]> {
    return db.select().from(schema.salesOrders);
  }

  async getSalesOrder(id: string): Promise<SalesOrder | undefined> {
    const result = await db
      .select()
      .from(schema.salesOrders)
      .where(eq(schema.salesOrders.id, id));
    return result[0];
  }

  async createSalesOrder(insertOrder: InsertSalesOrder): Promise<SalesOrder> {
    const id = randomUUID();
    const result = await db
      .insert(schema.salesOrders)
      .values({ ...insertOrder, id } as any)
      .returning();
    return result[0] as SalesOrder;
  }

  async updateSalesOrder(
    id: string,
    updates: Partial<InsertSalesOrder>
  ): Promise<SalesOrder | undefined> {
    const result = await db
      .update(schema.salesOrders)
      .set(updates as any)
      .where(eq(schema.salesOrders.id, id))
      .returning();
    return result[0];
  }

  async deleteSalesOrder(id: string): Promise<boolean> {
    const result = await db
      .delete(schema.salesOrders)
      .where(eq(schema.salesOrders.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Purchase Orders
  async getPurchaseOrders(): Promise<PurchaseOrder[]> {
    return db.select().from(schema.purchaseOrders);
  }

  async getPurchaseOrder(id: string): Promise<PurchaseOrder | undefined> {
    const result = await db
      .select()
      .from(schema.purchaseOrders)
      .where(eq(schema.purchaseOrders.id, id));
    return result[0];
  }

  async createPurchaseOrder(insertOrder: InsertPurchaseOrder): Promise<PurchaseOrder> {
    const id = randomUUID();
    const result = await db
      .insert(schema.purchaseOrders)
      .values({ ...insertOrder, id } as any)
      .returning();
    return result[0] as PurchaseOrder;
  }

  async updatePurchaseOrder(
    id: string,
    updates: Partial<InsertPurchaseOrder>
  ): Promise<PurchaseOrder | undefined> {
    const result = await db
      .update(schema.purchaseOrders)
      .set(updates as any)
      .where(eq(schema.purchaseOrders.id, id))
      .returning();
    return result[0];
  }

  async deletePurchaseOrder(id: string): Promise<boolean> {
    const result = await db
      .delete(schema.purchaseOrders)
      .where(eq(schema.purchaseOrders.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Production Batches
  async getProductionBatches(): Promise<ProductionBatch[]> {
    return db.select().from(schema.productionBatches);
  }

  async getProductionBatch(id: string): Promise<ProductionBatch | undefined> {
    const result = await db
      .select()
      .from(schema.productionBatches)
      .where(eq(schema.productionBatches.id, id));
    return result[0];
  }

  async createProductionBatch(insertBatch: InsertProductionBatch): Promise<ProductionBatch> {
    const id = randomUUID();
    const result = await db
      .insert(schema.productionBatches)
      .values({ ...insertBatch, id } as any)
      .returning();
    return result[0] as ProductionBatch;
  }

  async updateProductionBatch(
    id: string,
    updates: Partial<InsertProductionBatch>
  ): Promise<ProductionBatch | undefined> {
    const result = await db
      .update(schema.productionBatches)
      .set(updates as any)
      .where(eq(schema.productionBatches.id, id))
      .returning();
    return result[0];
  }

  async deleteProductionBatch(id: string): Promise<boolean> {
    const result = await db
      .delete(schema.productionBatches)
      .where(eq(schema.productionBatches.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Quality Tests
  async getQualityTests(): Promise<QualityTest[]> {
    return db.select().from(schema.qualityTests);
  }

  async getQualityTest(id: string): Promise<QualityTest | undefined> {
    const result = await db
      .select()
      .from(schema.qualityTests)
      .where(eq(schema.qualityTests.id, id));
    return result[0];
  }

  async createQualityTest(insertTest: InsertQualityTest): Promise<QualityTest> {
    const id = randomUUID();
    const result = await db
      .insert(schema.qualityTests)
      .values({ ...insertTest, id } as any)
      .returning();
    return result[0] as QualityTest;
  }
}

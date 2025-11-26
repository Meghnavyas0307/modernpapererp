import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertProductSchema,
  insertRawMaterialSchema,
  insertCustomerSchema,
  insertSupplierSchema,
  insertSalesOrderSchema,
  insertPurchaseOrderSchema,
  insertProductionBatchSchema,
  insertQualityTestSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard Stats
  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const products = await storage.getProducts();
      const salesOrders = await storage.getSalesOrders();
      const batches = await storage.getProductionBatches();
      
      const activeOrders = salesOrders.filter(o => 
        o.status === 'pending' || o.status === 'confirmed' || o.status === 'in_production'
      ).length;
      
      const activeBatches = batches.filter(b => 
        b.status === 'scheduled' || b.status === 'in_progress'
      ).length;
      
      const now = new Date();
      const completedBatches = batches.filter(b => {
        if (b.status !== 'completed' || !b.endDate) return false;
        const endDate = new Date(b.endDate);
        return endDate.getMonth() === now.getMonth() && endDate.getFullYear() === now.getFullYear();
      });
      
      const monthlyOutput = completedBatches.reduce((sum, b) => sum + (b.actualQuantity || 0), 0);
      
      res.json({
        totalProducts: products.length,
        activeOrders,
        activeBatches,
        monthlyOutput,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
  });

  // Recent orders for dashboard
  app.get("/api/sales-orders/recent", async (req, res) => {
    try {
      const orders = await storage.getSalesOrders();
      const customers = await storage.getCustomers();
      
      const ordersWithCustomers = orders.map(order => {
        const customer = customers.find(c => c.id === order.customerId);
        return {
          ...order,
          customerName: customer?.name || 'Unknown',
        };
      });
      
      const recent = ordersWithCustomers
        .sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime())
        .slice(0, 5);
      
      res.json(recent);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recent orders" });
    }
  });

  // Active production batches for dashboard
  app.get("/api/production/active", async (req, res) => {
    try {
      const batches = await storage.getProductionBatches();
      const products = await storage.getProducts();
      
      const batchesWithProducts = batches.map(batch => {
        const product = products.find(p => p.id === batch.productId);
        return {
          ...batch,
          productName: product?.name || 'Unknown',
        };
      });
      
      const active = batchesWithProducts
        .filter(b => b.status === 'in_progress' || b.status === 'scheduled')
        .slice(0, 5);
      
      res.json(active);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch active batches" });
    }
  });

  // Low stock items for dashboard
  app.get("/api/inventory/low-stock", async (req, res) => {
    try {
      const products = await storage.getProducts();
      const inventory = await storage.getInventory();
      const rawMaterials = await storage.getRawMaterials();
      
      const lowStockProducts = products
        .map(product => {
          const inv = inventory.find(i => i.productId === product.id);
          return {
            id: product.id,
            name: product.name,
            sku: product.sku,
            currentStock: inv?.currentStock || 0,
            minStockLevel: product.minStockLevel,
          };
        })
        .filter(item => item.currentStock < item.minStockLevel);
      
      const lowStockMaterials = rawMaterials
        .filter(m => parseFloat(m.currentStock) < parseFloat(m.minStockLevel))
        .map(m => ({
          id: m.id,
          name: m.name,
          sku: m.sku,
          currentStock: parseFloat(m.currentStock),
          minStockLevel: parseFloat(m.minStockLevel),
        }));
      
      res.json([...lowStockProducts, ...lowStockMaterials].slice(0, 5));
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch low stock items" });
    }
  });

  // Products
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const data = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(data);
      res.status(201).json(product);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid product data" });
    }
  });

  app.patch("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.updateProduct(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(400).json({ error: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  // Inventory
  app.get("/api/inventory", async (req, res) => {
    try {
      const inventory = await storage.getInventory();
      res.json(inventory);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch inventory" });
    }
  });

  // Raw Materials
  app.get("/api/raw-materials", async (req, res) => {
    try {
      const materials = await storage.getRawMaterials();
      res.json(materials);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch raw materials" });
    }
  });

  app.post("/api/raw-materials", async (req, res) => {
    try {
      const data = insertRawMaterialSchema.parse(req.body);
      const material = await storage.createRawMaterial(data);
      res.status(201).json(material);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid raw material data" });
    }
  });

  app.patch("/api/raw-materials/:id", async (req, res) => {
    try {
      const material = await storage.updateRawMaterial(req.params.id, req.body);
      if (!material) {
        return res.status(404).json({ error: "Raw material not found" });
      }
      res.json(material);
    } catch (error) {
      res.status(400).json({ error: "Failed to update raw material" });
    }
  });

  app.delete("/api/raw-materials/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteRawMaterial(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Raw material not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete raw material" });
    }
  });

  // Customers
  app.get("/api/customers", async (req, res) => {
    try {
      const customers = await storage.getCustomers();
      res.json(customers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch customers" });
    }
  });

  app.post("/api/customers", async (req, res) => {
    try {
      const data = insertCustomerSchema.parse(req.body);
      const customer = await storage.createCustomer(data);
      res.status(201).json(customer);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid customer data" });
    }
  });

  app.patch("/api/customers/:id", async (req, res) => {
    try {
      const customer = await storage.updateCustomer(req.params.id, req.body);
      if (!customer) {
        return res.status(404).json({ error: "Customer not found" });
      }
      res.json(customer);
    } catch (error) {
      res.status(400).json({ error: "Failed to update customer" });
    }
  });

  app.delete("/api/customers/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteCustomer(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Customer not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete customer" });
    }
  });

  // Suppliers
  app.get("/api/suppliers", async (req, res) => {
    try {
      const suppliers = await storage.getSuppliers();
      res.json(suppliers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch suppliers" });
    }
  });

  app.post("/api/suppliers", async (req, res) => {
    try {
      const data = insertSupplierSchema.parse(req.body);
      const supplier = await storage.createSupplier(data);
      res.status(201).json(supplier);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid supplier data" });
    }
  });

  app.patch("/api/suppliers/:id", async (req, res) => {
    try {
      const supplier = await storage.updateSupplier(req.params.id, req.body);
      if (!supplier) {
        return res.status(404).json({ error: "Supplier not found" });
      }
      res.json(supplier);
    } catch (error) {
      res.status(400).json({ error: "Failed to update supplier" });
    }
  });

  app.delete("/api/suppliers/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSupplier(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Supplier not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete supplier" });
    }
  });

  // Sales Orders
  app.get("/api/sales-orders", async (req, res) => {
    try {
      const orders = await storage.getSalesOrders();
      const customers = await storage.getCustomers();
      
      const ordersWithCustomers = orders.map(order => {
        const customer = customers.find(c => c.id === order.customerId);
        return {
          ...order,
          customerName: customer?.name || 'Unknown',
        };
      });
      
      res.json(ordersWithCustomers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch sales orders" });
    }
  });

  app.post("/api/sales-orders", async (req, res) => {
    try {
      const data = insertSalesOrderSchema.parse(req.body);
      const order = await storage.createSalesOrder(data);
      res.status(201).json(order);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid sales order data" });
    }
  });

  app.patch("/api/sales-orders/:id", async (req, res) => {
    try {
      const order = await storage.updateSalesOrder(req.params.id, req.body);
      if (!order) {
        return res.status(404).json({ error: "Sales order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(400).json({ error: "Failed to update sales order" });
    }
  });

  app.delete("/api/sales-orders/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSalesOrder(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Sales order not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete sales order" });
    }
  });

  // Purchase Orders
  app.get("/api/purchase-orders", async (req, res) => {
    try {
      const orders = await storage.getPurchaseOrders();
      const suppliers = await storage.getSuppliers();
      
      const ordersWithSuppliers = orders.map(order => {
        const supplier = suppliers.find(s => s.id === order.supplierId);
        return {
          ...order,
          supplierName: supplier?.name || 'Unknown',
        };
      });
      
      res.json(ordersWithSuppliers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch purchase orders" });
    }
  });

  app.post("/api/purchase-orders", async (req, res) => {
    try {
      const data = insertPurchaseOrderSchema.parse(req.body);
      const order = await storage.createPurchaseOrder(data);
      res.status(201).json(order);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid purchase order data" });
    }
  });

  app.patch("/api/purchase-orders/:id", async (req, res) => {
    try {
      const order = await storage.updatePurchaseOrder(req.params.id, req.body);
      if (!order) {
        return res.status(404).json({ error: "Purchase order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(400).json({ error: "Failed to update purchase order" });
    }
  });

  app.delete("/api/purchase-orders/:id", async (req, res) => {
    try {
      const deleted = await storage.deletePurchaseOrder(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Purchase order not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete purchase order" });
    }
  });

  // Production Batches
  app.get("/api/production", async (req, res) => {
    try {
      const batches = await storage.getProductionBatches();
      const products = await storage.getProducts();
      
      const batchesWithProducts = batches.map(batch => {
        const product = products.find(p => p.id === batch.productId);
        return {
          ...batch,
          productName: product?.name || 'Unknown',
        };
      });
      
      res.json(batchesWithProducts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch production batches" });
    }
  });

  app.post("/api/production", async (req, res) => {
    try {
      const data = insertProductionBatchSchema.parse(req.body);
      const batch = await storage.createProductionBatch(data);
      res.status(201).json(batch);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid production batch data" });
    }
  });

  app.patch("/api/production/:id", async (req, res) => {
    try {
      const batch = await storage.updateProductionBatch(req.params.id, req.body);
      if (!batch) {
        return res.status(404).json({ error: "Production batch not found" });
      }
      res.json(batch);
    } catch (error) {
      res.status(400).json({ error: "Failed to update production batch" });
    }
  });

  app.delete("/api/production/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProductionBatch(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Production batch not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete production batch" });
    }
  });

  // Quality Tests
  app.get("/api/quality-tests", async (req, res) => {
    try {
      const tests = await storage.getQualityTests();
      const batches = await storage.getProductionBatches();
      
      const testsWithBatches = tests.map(test => {
        const batch = batches.find(b => b.id === test.batchId);
        return {
          ...test,
          batchNumber: batch?.batchNumber || 'Unknown',
        };
      });
      
      res.json(testsWithBatches);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch quality tests" });
    }
  });

  app.post("/api/quality-tests", async (req, res) => {
    try {
      const data = insertQualityTestSchema.parse(req.body);
      const test = await storage.createQualityTest(data);
      res.status(201).json(test);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid quality test data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

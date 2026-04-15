import { test, expect } from '@playwright/test';
import { getApiContext } from '../../utils/apiClient';
import { ProductsService } from '../../services/products.service';
import { createProductData } from '../../utils/dataFactory';
import { ProductSchema } from '../../schemas/product.schema';

test.describe('Products API', () => {
  let service: ProductsService;

  test.beforeEach(async () => {
    const request = await getApiContext();
    service = new ProductsService(request);
  });

  test('GET all products', async () => {
    const res = await service.getAllProducts();
    expect(res.status()).toBe(200);

    const body = await res.json();

    body.products.forEach((product: any) => {
      const parsed = ProductSchema.safeParse(product);
      expect(parsed.success).toBe(true);
    });
  });

  test('GET product by ID', async () => {
    const res = await service.getProductById(1);
    expect(res.status()).toBe(200);

    const body = await res.json();

    const parsed = ProductSchema.safeParse(body);
    expect(parsed.success).toBe(true);
  });

  test('GET product by invalid ID', async () => {
    const res = await service.getProductById(999999);
    expect(res.status()).toBe(404);
  });

  test('POST create product', async () => {
    const product = createProductData();

    const res = await service.createProduct(product);
    expect(res.status()).toBe(201);

    const body = await res.json();

    const parsed = ProductSchema.safeParse(body);
    expect(parsed.success).toBe(true);
  });

  test('POST create product - empty body', async () => {
    const res = await service.createProduct({});
    expect(res.status()).toBe(201);
  });

  test('POST create product - missing title', async () => {
    const res = await service.createProduct({
      price: 100,
    });

    expect(res.status()).toBe(201);
  });

  test('PUT update product', async () => {
    const res = await service.updateProduct(1, {
      title: 'Updated Product',
    });

    expect(res.status()).toBe(200);

    const body = await res.json();

    const parsed = ProductSchema.safeParse(body);
    expect(parsed.success).toBe(true);
  });

  test('PUT update product - invalid ID', async () => {
    const res = await service.updateProduct(999999, {
      title: 'Invalid Update',
    });

    expect(res.status()).toBe(404);
  });

  test('PUT update product - empty body', async () => {
    const res = await service.updateProduct(1, {});
    expect(res.status()).toBe(200);
  });

  test('DELETE product', async () => {
    const res = await service.deleteProduct(1);
    expect(res.status()).toBe(200);
  });

  test('DELETE product - invalid ID', async () => {
    const res = await service.deleteProduct(999999);
    expect(res.status()).toBe(404);
  });

  test('Update existing product', async () => {
    const res = await service.updateProduct(1, {
      title: 'Updated Flow Product',
    });

    const body = await res.json();

    expect(res.status()).toBe(200);
    expect(body.title).toBe('Updated Flow Product');
  });

  test('GET products response time', async () => {
    const start = Date.now();

    const res = await service.getAllProducts();

    const duration = Date.now() - start;

    expect(res.status()).toBe(200);
    expect(duration).toBeLessThan(1000);
  });

  test('POST product response time', async () => {
    const start = Date.now();

    const res = await service.createProduct(createProductData());

    const duration = Date.now() - start;

    expect(res.status()).toBe(201);
    expect(duration).toBeLessThan(1000);
  });
});
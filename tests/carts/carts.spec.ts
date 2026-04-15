import { test, expect } from '@playwright/test';
import { getApiContext } from '../../utils/apiClient';
import { CartsService } from '../../services/carts.service';
import { createCartData } from '../../utils/dataFactory';
import { CartSchema } from '../../schemas/cart.schema';

test.describe('Carts API', () => {
  let service: CartsService;

  test.beforeEach(async () => {
    const request = await getApiContext();
    service = new CartsService(request);
  });

  test('GET user carts', async () => {
    const res = await service.getUserCarts(1);
    expect(res.status()).toBe(200);

    const body = await res.json();

    body.carts.forEach((cart: any) => {
      const parsed = CartSchema.safeParse(cart);
      expect(parsed.success).toBe(true);
    });
  });

  test('GET user carts - invalid user', async () => {
    const res = await service.getUserCarts(999999);
    expect(res.status()).toBe(404);
  });

  test('POST add cart', async () => {
    const cart = createCartData();

    const res = await service.addCart(cart);
    expect(res.status()).toBe(201);

    const body = await res.json();

    const parsed = CartSchema.safeParse(body);
    expect(parsed.success).toBe(true);
  });

  test('POST add cart - invalid product id', async () => {
    const res = await service.addCart({
      userId: 1,
      products: [{ id: 999999, quantity: 1 }],
    });

    expect(res.status()).toBe(201);
  });

  test('POST add cart - missing products', async () => {
    const res = await service.addCart({
      userId: 1,
    });

    expect(res.status()).toBe(400);
  });

  test('POST add cart - empty products array', async () => {
    const res = await service.addCart({
      userId: 1,
      products: [],
    });

    expect(res.status()).toBe(400);
  });

  test('PUT update cart', async () => {
    const res = await service.updateCart(1, {
      products: [{ id: 1, quantity: 5 }],
    });

    expect(res.status()).toBe(200);

    const body = await res.json();

    const parsed = CartSchema.safeParse(body);
    expect(parsed.success).toBe(true);
  });

  test('PUT update cart - invalid cart id', async () => {
    const res = await service.updateCart(999999, {
      products: [{ id: 1, quantity: 1 }],
    });

    expect(res.status()).toBe(404);
  });

  test('PUT update cart - empty body', async () => {
    const res = await service.updateCart(1, {});
    expect(res.status()).toBe(200);
  });

  test('DELETE cart', async () => {
    const res = await service.deleteCart(1);
    expect(res.status()).toBe(200);
  });

  test('DELETE cart - invalid id', async () => {
    const res = await service.deleteCart(999999);
    expect(res.status()).toBe(404);
  });

  test('Update existing cart', async () => {
    const res = await service.updateCart(1, {
      products: [{ id: 1, quantity: 3 }],
    });

    const body = await res.json();

    expect(res.status()).toBe(200);
    expect(body.products[0].quantity).toBe(3);
  });

  test('GET carts response time', async () => {
    const start = Date.now();

    const res = await service.getUserCarts(1);

    const duration = Date.now() - start;

    expect(res.status()).toBe(200);
    expect(duration).toBeLessThan(1000);
  });

  test('POST cart response time', async () => {
    const start = Date.now();

    const res = await service.addCart(createCartData());

    const duration = Date.now() - start;

    expect(res.status()).toBe(201);
    expect(duration).toBeLessThan(1000);
  });
});
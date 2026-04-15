import { faker } from '@faker-js/faker';

export const createProductData = () => ({
  title: faker.commerce.productName(),
  description: faker.commerce.productDescription(),
  price: Number(faker.commerce.price({ min: 10, max: 1000 })),
  brand: faker.company.name(),
  category: faker.commerce.department(),
});

export const createCartData = () => ({
  userId: faker.number.int({ min: 1, max: 10 }),
  products: [
    {
      id: faker.number.int({ min: 1, max: 100 }),
      quantity: faker.number.int({ min: 1, max: 5 }),
    },
  ],
});
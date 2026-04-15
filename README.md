# Playwright E-commerce API Testing

This project is designed for comprehensive testing of an e-commerce API using Playwright. It focuses on both functional API testing and performance evaluation to ensure the API's reliability, speed, and scalability.

## Technologies Used

- **Playwright**: For API testing and automation
- **Node.js**: Runtime environment
- **TypeScript**: For type-safe test scripts
- **Allure**: For detailed test reporting and visualization
- **k6**: For performance testing and load simulation


## How to use

1. Install dependencies: `npm install`
2. Run API tests: `npx playwright test`
3. Run performance tests: `k6 run performance/ecommerce-flow.k6.js`
4. Generate reports for API testing: `npx allure generate allure-results --clean`

## Project Structure

- `tests/`: API test suites
- `performance/`: Performance test scripts
- `fixtures/`: Test data and mock responses
- `schemas/`: JSON schemas for validation
- `services/`: API service wrappers
- `utils/`: Helper utilities for testing
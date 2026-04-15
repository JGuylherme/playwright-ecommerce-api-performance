export class ProductsService {
  constructor(private request: any) { }

  async getAllProducts() {
    return this.request.get('/products');
  }

  async getProductById(id: number) {
    return this.request.get(`/products/${id}`);
  }

  async createProduct(data: any) {
    return this.request.post('/products/add', { data });
  }

  async updateProduct(id: number, data: any) {
    return this.request.put(`/products/${id}`, { data });
  }

  async deleteProduct(id: number) {
    return this.request.delete(`/products/${id}`);
  }
}
export class CartsService {
  constructor(private request: any) { }

  async getUserCarts(userId: number) {
    return this.request.get(`/carts/user/${userId}`);
  }

  async addCart(data: any) {
    return this.request.post('/carts/add', { data });
  }

  async updateCart(id: number, data: any) {
    return this.request.put(`/carts/${id}`, { data });
  }

  async deleteCart(id: number) {
    return this.request.delete(`/carts/${id}`);
  }
}
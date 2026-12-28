
class ApiClient {
  constructor(request, baseURL, token = null) {
    this.request = request;
    this.baseURL = baseURL;
    this.token = token;
  }

  getHeaders() {
    if (!this.token) {
      return {};
    }

    return {
      Authorization: `Bearer ${this.token}`,
    };
  }

  async get(endpoint, options = {}) {
    return this.request.get(`${this.baseURL}${endpoint}`, {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    });
  }

  async post(endpoint, data, options = {}) {
    return this.request.post(`${this.baseURL}${endpoint}`, {
      ...options,
      data,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    });
  }

  async put(endpoint, data, options = {}) {
    return this.request.put(`${this.baseURL}${endpoint}`, {
      ...options,
      data,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    });
  }

  async patch(endpoint, data, options = {}) {
    return this.request.patch(`${this.baseURL}${endpoint}`, {
      ...options,
      data,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    });
  }

  async delete(endpoint, options = {}) {
    return this.request.delete(`${this.baseURL}${endpoint}`, {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    });
  }

  async login(email, password) {
    return this.post('/users/login', { email, password });
  }

  async getCurrentCustomer() {
    return this.get('/users/me');
  }
}

module.exports = { ApiClient };

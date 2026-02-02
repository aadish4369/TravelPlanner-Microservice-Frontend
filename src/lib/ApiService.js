// API Service for session-based authentication
// Inspired by axios-based service but using fetch for session cookies

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export default class ApiService {
  constructor(baseUrl = API_BASE_URL) {
    this.hostUrl = baseUrl;
  }

  getHeaders() {
    return {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    };
  }

  postHeaders() {
    return {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    };
  }

  deleteHeaders() {
    return {
      Accept: 'application/json',
    };
  }

  putFileHeaders() {
    return {};
  }

  postFileHeaders() {
    return {};
  }

  async successCallback(response) {
    const data = await response.json();
    
    if (!response.ok) {
      const error = {
        statusCode: response.status,
        status: data.status || 'error',
        statusMessage: data.statusMessage || data.message || 'An error occurred',
        data: data.data || {},
      };
      throw error;
    }

    return data;
  }

  async errorCallback(error) {
    // If it's already a formatted error from successCallback, rethrow it
    if (error.statusCode) {
      throw error;
    }

    // Handle network errors or other issues
    if (error.response) {
      const { status, data } = error.response;
      if (status === 401 && typeof window !== 'undefined' && window.location.pathname !== '/login') {
        // Redirect to login on 401
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        const err = new Error();
        err.data = data;
        throw err;
      } else if (status === 403 || status === 500) {
        const err = new Error();
        err.data = data;
        throw err;
      }
    } else if (error.message) {
      // Network error or other error
      throw {
        statusCode: 500,
        status: 'error',
        statusMessage: error.message || 'Network error. Please check your connection.',
        data: {},
      };
    } else {
      throw {
        statusCode: 500,
        status: 'error',
        statusMessage: 'An error occurred!',
        data: {},
      };
    }
  }

  deserializeError(errorData) {
    if (Array.isArray(errorData)) {
      return errorData.map((item) => item.message || 'Unknown error occurred');
    } else if (typeof errorData === 'object' && errorData !== null) {
      return Object.values(errorData).map(
        (message) => message || 'Unknown error occurred'
      );
    } else {
      return [];
    }
  }

  async get(endPoint) {
    const url = `${this.hostUrl}${endPoint}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: this.getHeaders(),
        credentials: 'include', // Include cookies for session management
      });
      return await this.successCallback(response);
    } catch (error) {
      return await this.errorCallback(error);
    }
  }

  async delete(endPoint) {
    const url = `${this.hostUrl}${endPoint}`;
    try {
      const response = await fetch(url, {
        method: 'DELETE',
        headers: this.deleteHeaders(),
        credentials: 'include',
      });
      return await this.successCallback(response);
    } catch (error) {
      return await this.errorCallback(error);
    }
  }

  async post(endPoint, data) {
    const url = `${this.hostUrl}${endPoint}`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: this.postHeaders(),
        credentials: 'include',
        body: JSON.stringify(data || {}),
      });
      return await this.successCallback(response);
    } catch (error) {
      return await this.errorCallback(error);
    }
  }

  async put(endPoint, data) {
    const url = `${this.hostUrl}${endPoint}`;
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: this.postHeaders(),
        credentials: 'include',
        body: JSON.stringify(data || {}),
      });
      return await this.successCallback(response);
    } catch (error) {
      return await this.errorCallback(error);
    }
  }

  async putFile(endPoint, formData) {
    const url = `${this.hostUrl}${endPoint}`;
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: this.putFileHeaders(),
        credentials: 'include',
        body: formData,
      });
      return await this.successCallback(response);
    } catch (error) {
      return await this.errorCallback(error);
    }
  }

  async postFile(endPoint, formData) {
    const url = `${this.hostUrl}${endPoint}`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: this.postFileHeaders(),
        credentials: 'include',
        body: formData,
      });
      return await this.successCallback(response);
    } catch (error) {
      return await this.errorCallback(error);
    }
  }

  async multiFetch(apiList) {
    try {
      const resultList = await Promise.all(
        apiList.map((apiConfig) => fetch(apiConfig.url, {
          method: apiConfig.method || 'GET',
          headers: apiConfig.headers || this.getHeaders(),
          credentials: 'include',
          body: apiConfig.body ? JSON.stringify(apiConfig.body) : undefined,
        }))
      );
      return resultList.map((result) => this.successCallback(result));
    } catch (error) {
      return await this.errorCallback(error);
    }
  }
}

import {ApiResponseErrors} from '../constants/apiConstants';
import {DataFailed, DataSuccess} from '../resources/DataState';
import FetchUtils from '../utils/FetchUtils';

class HttpRequestHandler {
  private baseURL: string;
  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  async get<T>(endpoint: string, accessToken?: string) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(accessToken && {Authorization: `Bearer ${accessToken}`}),
        },
      });
      return await this.handleResponse<T>(response);
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async post<T>(
    requestBody: any,
    endpoint: string,
    accessToken?: string,
    headers: Record<string, string> = {},
  ) {
    try {
      const reqHeaders = FetchUtils.buildHeaders(accessToken, headers);
      const contentType = reqHeaders['Content-Type'] || '';
      const shouldStringifyBody =
        contentType.toLowerCase() === 'application/json';

      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: reqHeaders,
        body: shouldStringifyBody ? JSON.stringify(requestBody) : requestBody,
      });

      return await this.handleResponse<T>(response);
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async put<T>({
    requestBody,
    endpoint,
    accessToken,
  }: {
    requestBody: any;
    endpoint: string;
    accessToken?: string;
  }) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(accessToken && {Authorization: `Bearer ${accessToken}`}),
        },
        body: JSON.stringify(requestBody),
      });
      return await this.handleResponse<T>(response);
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async patch<T>({
    requestBody,
    endpoint,
    accessToken,
  }: {
    requestBody: any;
    endpoint: string;
    accessToken?: string;
  }) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(accessToken && {Authorization: `Bearer ${accessToken}`}),
        },
        body: JSON.stringify(requestBody),
      });
      return await this.handleResponse<T>(response);
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async delete<T>({
    endpoint,
    requestBody = {},
    accessToken = '',
    customHeaders = {},
  }: {
    endpoint: string;
    requestBody?: any;
    accessToken?: string;
    customHeaders?: Record<string, string>;
  }) {
    try {
      const headers = FetchUtils.buildHeaders(accessToken, customHeaders);
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'DELETE',
        headers: headers,
        body: JSON.stringify(requestBody),
      });
      return await this.handleResponse<T>(response);
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async handleResponse<T>(response: Response) {
    try {
      const data = await response.json();
      if (response.status === 200) {
        return new DataSuccess<T>(data);
      }

      if (response.status === 401) {
        return new DataFailed(ApiResponseErrors.Unauthorized, data?.code);
      }

      if (response.status === 400) {
        return new DataFailed(ApiResponseErrors.BadRequest, data?.code);
      }

      if (response.status === 404) {
        return new DataFailed(ApiResponseErrors.NotFound, data?.code);
      }

      return new DataFailed(ApiResponseErrors.Unknown, data?.code);
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }
}
export {HttpRequestHandler};

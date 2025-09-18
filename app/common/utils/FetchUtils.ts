class FetchUtils {
  static buildHeaders(
    accessToken?: string,
    customHeaders: Record<string, string> = {},
  ) {
    let defaultHeaders: HeadersInit_ = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    if (accessToken) {
      defaultHeaders.Authorization = `Bearer ${accessToken}`;
    }

    return {...defaultHeaders, ...customHeaders};
  }

  static buildQueryParams(params: Record<string, any>) {
    const queryParams: Record<string, string> = {};
    Object.keys(params).forEach(key => {
      const value = params[key];
      if (value !== undefined) {
        queryParams[key] = value.toString();
      }
    });

    return Object.keys(queryParams).length > 0
      ? `${new URLSearchParams(queryParams).toString()}`
      : '';
  }
}

export default FetchUtils;

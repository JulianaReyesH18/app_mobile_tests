const URLRegexp =
  /^(https?:\/\/)([\w.-]+)(:\d+)?(\/[^\s]*)?(\?[^\s]*)?(#[^\s]*)?$/;

export const isValidUrl = (url: string) => {
  return URLRegexp.test(url);
};

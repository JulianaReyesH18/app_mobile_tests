export default interface AuthenticatedRequest<T> {
  accessToken: string;
  data: T;
  userId?: number;
}

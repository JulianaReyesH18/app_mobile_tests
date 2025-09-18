export interface UseCase<Type, Param> {
  execute(params: Param): Promise<Type>;
}

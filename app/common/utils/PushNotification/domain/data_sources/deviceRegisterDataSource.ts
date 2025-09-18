export interface DeviceRegisterDataSource {
  register(): Promise<void>;
  checkRegister(): boolean;
}

interface DeviceRegisterRepository {
  register(): Promise<void>;
  checkRegister(): boolean;
}

export default DeviceRegisterRepository;

import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockAuthService {
  MockAuthService(this._state);

  final AppState _state;

  bool requestOtp(String phone) => _state.requestOtp(phone);
  bool verifyOtp(String otp) => _state.verifyOtp(otp);
  void setRole(AccountType role) => _state.setAuthMode(role);
  void logout() => _state.logout();
}

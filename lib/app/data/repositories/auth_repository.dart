import '../../core/services/mock_auth_service.dart';
import '../../core/services/mock_user_service.dart';
import '../models/auth/auth_user_model.dart';
import '../models/auth/role_type.dart';

class AuthRepository {
  AuthRepository(this._service, [MockUserService? userService])
    : _userService = userService;

  final MockAuthService _service;
  final MockUserService? _userService;

  bool requestOtp(String phone) => _service.requestOtp(phone);
  bool verifyOtp(String otp) => _service.verifyOtp(otp);
  void setRole(RoleType role) => _service.setRole(role);
  AuthUserModel? get currentUser => _userService?.currentUser;
  void logout() => _service.logout();
}

import 'package:get/get.dart';

import '../../../data/models/auth/role_type.dart';
import '../../../data/repositories/auth_repository.dart';

class AuthController extends GetxController {
  AuthController() : _repository = Get.find<AuthRepository>();

  final AuthRepository _repository;
  final role = RoleType.business.obs;

  void setRole(RoleType value) {
    role.value = value;
    _repository.setRole(value);
  }
}

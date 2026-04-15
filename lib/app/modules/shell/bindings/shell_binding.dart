import 'package:get/get.dart';

import '../controller/business_shell_controller.dart';
import '../controller/user_shell_controller.dart';

class ShellBinding extends Bindings {
  @override
  void dependencies() {
    Get.lazyPut(() => UserShellController());
    Get.lazyPut(() => BusinessShellController());
  }
}

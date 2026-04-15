import 'package:get/get.dart';

import '../controller/shared_with_controller.dart';

class SharedWithBinding extends Bindings {
  @override
  void dependencies() {
    Get.lazyPut(() => SharedWithController());
  }
}

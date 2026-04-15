import 'package:get/get.dart';

import '../controller/business_profile_controller.dart';

class BusinessProfileBinding extends Bindings {
  @override
  void dependencies() {
    Get.lazyPut(() => BusinessProfileController());
  }
}

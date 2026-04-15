import 'package:get/get.dart';

import '../controller/business_dashboard_controller.dart';

class BusinessDashboardBinding extends Bindings {
  @override
  void dependencies() {
    Get.lazyPut(() => BusinessDashboardController());
  }
}

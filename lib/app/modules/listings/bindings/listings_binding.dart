import 'package:get/get.dart';

import '../controller/listings_controller.dart';

class ListingsBinding extends Bindings {
  @override
  void dependencies() {
    Get.lazyPut(() => ListingsController());
  }
}

import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class HomeController extends GetxController {
  final AppState _state = Get.find<AppState>();

  int get businessCount => _state.businesses.length;
  int get listingCount => _state.myProducts.length;
  List<String> get categories => _state.allCategories;
}

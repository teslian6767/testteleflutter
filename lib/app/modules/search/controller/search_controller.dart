import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class SearchController extends GetxController {
  final AppState _state = Get.find<AppState>();
  final query = ''.obs;

  void setQuery(String value) => query.value = value;

  int get businessCount => _state.businesses.length;
  int get listingCount => _state.myProducts.length;
}

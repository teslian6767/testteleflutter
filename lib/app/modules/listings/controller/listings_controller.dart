import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class ListingsController extends GetxController {
  final AppState _state = Get.find<AppState>();

  int get count => _state.myProducts.length;
  List<String> get categories => _state.allCategories;
}

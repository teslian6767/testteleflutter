import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class BusinessProfileController extends GetxController {
  final AppState _state = Get.find<AppState>();

  String get fallbackBusinessId => _state.businesses.first.id;
}

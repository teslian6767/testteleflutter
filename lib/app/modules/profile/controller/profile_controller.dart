import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class ProfileController extends GetxController {
  final AppState _state = Get.find<AppState>();

  String get name => _state.currentUser.name;
}

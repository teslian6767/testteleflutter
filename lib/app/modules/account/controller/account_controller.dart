import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class AccountController extends GetxController {
  final AppState _state = Get.find<AppState>();

  int get unread => _state.unreadNotificationsCount;
}

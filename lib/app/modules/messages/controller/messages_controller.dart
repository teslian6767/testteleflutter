import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class MessagesController extends GetxController {
  final AppState _state = Get.find<AppState>();

  int get inboxCount => _state.threads.length;
  int get activeCount => _state.activeConversationCount;
}

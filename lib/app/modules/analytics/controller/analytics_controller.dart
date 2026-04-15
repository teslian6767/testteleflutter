import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class AnalyticsController extends GetxController {
  final AppState _state = Get.find<AppState>();

  int get listings => _state.myProducts.length;
  int get chats => _state.threads.length;
  double get pipeline => _state.leadsPipelineValue;
}

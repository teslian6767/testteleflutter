import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class NetworkController extends GetxController {
  final AppState _state = Get.find<AppState>();

  int get connectedCount => _state.connectedBusinesses.length;
  int get requestCount => _state.receivedRequests.length;
}

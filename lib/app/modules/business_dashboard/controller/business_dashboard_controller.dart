import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class BusinessDashboardController extends GetxController {
  final AppState _state = Get.find<AppState>();

  int get listings => _state.myProducts.length;
  int get leads => _state.leads.length;
  int get conversations => _state.threads.length;
  double get pipelineValue => _state.leadsPipelineValue;
}

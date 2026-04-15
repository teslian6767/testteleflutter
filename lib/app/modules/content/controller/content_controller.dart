import 'package:get/get.dart';

import '../../../../state/app_state.dart';

class ContentController extends GetxController {
  final AppState _state = Get.find<AppState>();

  int get count => _state.contentPieces.length;
}

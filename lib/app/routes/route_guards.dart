import 'package:flutter/widgets.dart';
import 'package:get/get.dart';

import '../../state/app_state.dart';
import 'app_routes.dart';

class AuthGuard extends GetMiddleware {
  @override
  RouteSettings? redirect(String? route) {
    final state = Get.find<AppState>();
    if (!state.isAuthenticated) {
      return const RouteSettings(name: AppRoutes.login);
    }
    return null;
  }
}

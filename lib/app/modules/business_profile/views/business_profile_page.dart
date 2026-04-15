import 'package:flutter/material.dart';
import 'package:get/get.dart';

import '../../../../state/app_state.dart';
import '../../../../ui/screens/main/management_screens.dart';

class BusinessProfilePage extends StatelessWidget {
  const BusinessProfilePage({super.key});

  @override
  Widget build(BuildContext context) {
    final state = Get.find<AppState>();
    final id =
        Get.parameters['id'] ??
        Get.arguments as String? ??
        state.businesses.first.id;
    return BusinessProfileScreen(businessId: id);
  }
}

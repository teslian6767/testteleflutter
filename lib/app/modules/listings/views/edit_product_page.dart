import 'package:flutter/material.dart';
import 'package:get/get.dart';

import '../../../../state/app_state.dart';
import '../../../../ui/screens/main/management_screens.dart';

class EditProductPage extends StatelessWidget {
  const EditProductPage({super.key});

  @override
  Widget build(BuildContext context) {
    final state = Get.find<AppState>();
    final id =
        Get.parameters['id'] ??
        Get.arguments as String? ??
        state.myProducts.first.id;
    return ProductEditorScreen(existingProduct: state.productById(id));
  }
}

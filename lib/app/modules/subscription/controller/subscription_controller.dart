import 'package:get/get.dart';

import '../../../data/repositories/subscription_repository.dart';

class SubscriptionController extends GetxController {
  SubscriptionController() : _repository = Get.find<SubscriptionRepository>();

  final SubscriptionRepository _repository;

  String get currentPlanName => _repository.currentPlan.name;
}

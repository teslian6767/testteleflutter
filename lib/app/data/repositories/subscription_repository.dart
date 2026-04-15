import '../../core/services/mock_subscription_service.dart';
import '../../../data/models.dart';

class SubscriptionRepository {
  SubscriptionRepository(this._service);

  final MockSubscriptionService _service;

  SubscriptionPlan get currentPlan => _service.currentPlan;
  List<SubscriptionPlan> get plans => _service.plans;
  void select(String id) => _service.select(id);
}

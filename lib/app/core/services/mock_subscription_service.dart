import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockSubscriptionService {
  MockSubscriptionService(this._state);

  final AppState _state;

  SubscriptionPlan get currentPlan => _state.currentPlan;
  List<SubscriptionPlan> get plans => _state.plans;
  void select(String id) => _state.selectPlan(id);
}

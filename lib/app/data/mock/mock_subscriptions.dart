import '../../../state/app_state.dart';

import '../models/business/subscription_summary_model.dart';

List<SubscriptionSummaryModel> mockSubscriptions() {
  final state = AppState();
  return state.plans
      .map(
        (plan) => SubscriptionSummaryModel(
          planName: plan.name,
          priceLabel: '\$${plan.price.toStringAsFixed(0)}/mo',
          featureHighlights: plan.features,
        ),
      )
      .toList();
}

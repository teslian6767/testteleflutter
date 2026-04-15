class SubscriptionSummaryModel {
  const SubscriptionSummaryModel({
    required this.planName,
    required this.priceLabel,
    required this.featureHighlights,
  });

  final String planName;
  final String priceLabel;
  final List<String> featureHighlights;
}

class OfferModel {
  const OfferModel({
    required this.id,
    required this.title,
    required this.description,
    required this.discountLabel,
    required this.expiresAt,
  });

  final String id;
  final String title;
  final String description;
  final String discountLabel;
  final DateTime expiresAt;
}

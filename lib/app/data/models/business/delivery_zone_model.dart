class DeliveryZoneModel {
  const DeliveryZoneModel({
    required this.name,
    required this.etaLabel,
    required this.deliveryFee,
  });

  final String name;
  final String etaLabel;
  final double deliveryFee;
}

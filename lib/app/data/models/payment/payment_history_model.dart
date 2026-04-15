class PaymentHistoryModel {
  const PaymentHistoryModel({
    required this.id,
    required this.label,
    required this.amount,
    required this.paidAt,
  });

  final String id;
  final String label;
  final double amount;
  final DateTime paidAt;
}

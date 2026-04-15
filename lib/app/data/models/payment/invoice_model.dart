class InvoiceModel {
  const InvoiceModel({
    required this.id,
    required this.invoiceNumber,
    required this.total,
    required this.createdAt,
  });

  final String id;
  final String invoiceNumber;
  final double total;
  final DateTime createdAt;
}

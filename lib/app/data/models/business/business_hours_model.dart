class BusinessHoursModel {
  const BusinessHoursModel({
    required this.day,
    required this.open,
    required this.close,
    this.isClosed = false,
  });

  final String day;
  final String open;
  final String close;
  final bool isClosed;
}

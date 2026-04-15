class CreditWalletModel {
  const CreditWalletModel({
    required this.balance,
    required this.usedThisMonth,
    required this.nextTopUpDate,
  });

  final int balance;
  final int usedThisMonth;
  final DateTime nextTopUpDate;
}

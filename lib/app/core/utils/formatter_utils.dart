import 'package:intl/intl.dart';

class FormatterUtils {
  static String currency(num value) =>
      NumberFormat.simpleCurrency().format(value);
  static String compact(num value) => NumberFormat.compact().format(value);
  static String phone(String value) {
    final digits = value.replaceAll(RegExp(r'\D'), '');
    if (digits.length != 10) {
      return value;
    }
    return '(${digits.substring(0, 3)}) ${digits.substring(3, 6)}-${digits.substring(6)}';
  }
}

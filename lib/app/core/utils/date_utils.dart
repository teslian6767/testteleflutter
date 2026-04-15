import 'package:intl/intl.dart';

class AppDateUtils {
  static String short(DateTime value) => DateFormat('MMM d').format(value);
  static String long(DateTime value) => DateFormat('MMM d, y').format(value);
  static String time(DateTime value) => DateFormat('h:mm a').format(value);
}

import 'package:get/get.dart';

class ChatController extends GetxController {
  final threadId = ''.obs;

  void setThreadId(String value) => threadId.value = value;
}

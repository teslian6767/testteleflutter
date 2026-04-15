import 'package:get/get.dart';

class OnboardingController extends GetxController {
  final index = 0.obs;

  void next() => index.value++;
  void previous() => index.value--;
}

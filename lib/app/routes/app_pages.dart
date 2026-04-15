import 'package:get/get.dart';

import '../modules/auth/views/login_page.dart';
import '../modules/onboarding/views/onboarding_page.dart';
import '../modules/shell/views/business_shell_page.dart';
import '../modules/shell/views/user_shell_page.dart';
import '../modules/splash/views/splash_page.dart';
import 'app_routes.dart';

class AppPages {
  static final pages = <GetPage<dynamic>>[
    GetPage(name: AppRoutes.splash, page: SplashPage.new),
    GetPage(name: AppRoutes.onboarding, page: OnboardingPage.new),
    GetPage(name: AppRoutes.login, page: LoginPage.new),
    GetPage(name: AppRoutes.userShell, page: UserShellPage.new),
    GetPage(name: AppRoutes.businessShell, page: BusinessShellPage.new),
  ];
}

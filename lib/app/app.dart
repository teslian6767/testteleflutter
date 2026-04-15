import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:provider/provider.dart';

import '../data/models.dart';
import '../state/app_state.dart';
import 'bindings/app_binding.dart';
import 'core/services/local_storage_service.dart';
import 'core/theme/app_theme.dart';
import 'modules/auth/views/login_page.dart';
import 'modules/onboarding/views/onboarding_page.dart';
import 'modules/shell/views/business_shell_page.dart';
import 'modules/shell/views/user_shell_page.dart';
import 'modules/splash/views/splash_page.dart';
import 'routes/app_pages.dart';

class AppView extends StatelessWidget {
  const AppView({super.key});

  @override
  Widget build(BuildContext context) {
    AppBinding().dependencies();
    return ChangeNotifierProvider.value(
      value: Get.find<AppState>(),
      child: GetMaterialApp(
        debugShowCheckedModeBanner: false,
        title: 'MyTelephone',
        theme: buildLightTheme(),
        darkTheme: buildDarkTheme(),
        getPages: AppPages.pages,
        home: const _AppBootstrap(),
      ),
    );
  }
}

class _AppBootstrap extends StatefulWidget {
  const _AppBootstrap();

  @override
  State<_AppBootstrap> createState() => _AppBootstrapState();
}

class _AppBootstrapState extends State<_AppBootstrap> {
  _LaunchState _launchState = _LaunchState.splash;

  @override
  void initState() {
    super.initState();
    Future<void>.delayed(const Duration(milliseconds: 1200), () {
      if (!mounted) {
        return;
      }
      final storage = Get.find<LocalStorageService>();
      setState(() {
        _launchState = storage.hasSeenOnboarding
            ? _LaunchState.ready
            : _LaunchState.onboarding;
      });
    });
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<AppState>(
      builder: (context, appState, _) {
        Widget child;
        switch (_launchState) {
          case _LaunchState.splash:
            child = const SplashPage();
          case _LaunchState.onboarding:
            child = OnboardingPage(
              onComplete: () {
                Get.find<LocalStorageService>().markOnboardingSeen();
                setState(() => _launchState = _LaunchState.ready);
              },
            );
          case _LaunchState.ready:
            if (!appState.isAuthenticated) {
              child = const LoginPage();
            } else if (appState.currentUser.accountType ==
                AccountType.business) {
              child = const BusinessShellPage();
            } else {
              child = const UserShellPage();
            }
        }
        return AnimatedSwitcher(
          duration: const Duration(milliseconds: 320),
          switchInCurve: Curves.easeOutCubic,
          switchOutCurve: Curves.easeInCubic,
          child: child,
        );
      },
    );
  }
}

enum _LaunchState { splash, onboarding, ready }

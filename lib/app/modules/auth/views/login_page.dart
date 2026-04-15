import 'package:flutter/material.dart';

import '../../../../ui/screens/auth/auth_flow.dart';

class LoginPage extends StatelessWidget {
  const LoginPage({super.key});

  @override
  Widget build(BuildContext context) {
    return const AuthFlowScreen(initialStage: AuthStage.login);
  }
}

import 'package:flutter/material.dart';

import '../../../../ui/screens/auth/auth_flow.dart';

class SignupPage extends StatelessWidget {
  const SignupPage({super.key});

  @override
  Widget build(BuildContext context) {
    return const AuthFlowScreen(initialStage: AuthStage.chooseAccount);
  }
}

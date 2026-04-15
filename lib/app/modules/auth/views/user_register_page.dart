import 'package:flutter/material.dart';

import '../../../../ui/screens/auth/auth_flow.dart';

class UserRegisterPage extends StatelessWidget {
  const UserRegisterPage({super.key});

  @override
  Widget build(BuildContext context) {
    return const AuthFlowScreen(initialStage: AuthStage.personal);
  }
}

import 'package:flutter/material.dart';

import '../../../../ui/screens/auth/auth_flow.dart';

class BusinessRegisterPage extends StatelessWidget {
  const BusinessRegisterPage({super.key});

  @override
  Widget build(BuildContext context) {
    return const AuthFlowScreen(initialStage: AuthStage.business);
  }
}

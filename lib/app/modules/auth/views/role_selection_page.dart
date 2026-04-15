import 'package:flutter/material.dart';

import '../../../../ui/screens/auth/auth_flow.dart';

class RoleSelectionPage extends StatelessWidget {
  const RoleSelectionPage({super.key});

  @override
  Widget build(BuildContext context) {
    return const AuthFlowScreen(initialStage: AuthStage.chooseAccount);
  }
}

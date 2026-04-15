import 'package:flutter/material.dart';

import '../../../../ui/screens/auth/auth_flow.dart';

class OtpVerificationPage extends StatelessWidget {
  const OtpVerificationPage({super.key});

  @override
  Widget build(BuildContext context) {
    return const AuthFlowScreen(initialStage: AuthStage.otp);
  }
}

import 'package:flutter/material.dart';

import 'app/app.dart';

void main() {
  runApp(const MyTelephoneApp());
}

class MyTelephoneApp extends StatelessWidget {
  const MyTelephoneApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const AppView();
  }
}

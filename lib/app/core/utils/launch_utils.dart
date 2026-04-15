import 'package:flutter/material.dart';

class LaunchUtils {
  static void showStub(BuildContext context, String label) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('$label is wired as a demo action in this build.'),
      ),
    );
  }
}

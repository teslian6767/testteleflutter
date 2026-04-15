import 'package:flutter/material.dart';

class AppStatModel {
  const AppStatModel({
    required this.label,
    required this.value,
    required this.color,
  });

  final String label;
  final String value;
  final Color color;
}

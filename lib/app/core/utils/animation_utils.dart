import 'package:flutter/material.dart';

class AnimationUtils {
  static Curve get entranceCurve => Curves.easeOutCubic;
  static Duration get short => const Duration(milliseconds: 280);
  static Duration get medium => const Duration(milliseconds: 420);
}

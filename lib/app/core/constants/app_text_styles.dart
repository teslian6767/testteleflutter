import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'app_colors.dart';

class AppTextStyles {
  static TextStyle get hero => GoogleFonts.sora(
    fontSize: 34,
    fontWeight: FontWeight.w800,
    color: AppColors.ink,
  );

  static TextStyle get title => GoogleFonts.sora(
    fontSize: 22,
    fontWeight: FontWeight.w700,
    color: AppColors.ink,
  );

  static TextStyle get body => GoogleFonts.plusJakartaSans(
    fontSize: 14,
    height: 1.6,
    color: AppColors.muted,
  );

  static TextStyle get caption => GoogleFonts.plusJakartaSans(
    fontSize: 12,
    fontWeight: FontWeight.w600,
    color: AppColors.muted,
  );
}

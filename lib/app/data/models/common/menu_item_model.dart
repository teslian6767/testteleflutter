import 'package:flutter/material.dart';

class MenuItemModel {
  const MenuItemModel({
    required this.title,
    required this.subtitle,
    required this.icon,
  });

  final String title;
  final String subtitle;
  final IconData icon;
}

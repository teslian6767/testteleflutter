class Validators {
  static String? phone(String? value) {
    final digits = value?.replaceAll(RegExp(r'\D'), '') ?? '';
    if (digits.length < 10) {
      return 'Enter a valid phone number';
    }
    return null;
  }

  static String? requiredField(String? value, {String label = 'Field'}) {
    if ((value ?? '').trim().isEmpty) {
      return '$label is required';
    }
    return null;
  }
}

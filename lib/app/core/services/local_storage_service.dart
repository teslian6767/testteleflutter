class LocalStorageService {
  bool _hasSeenOnboarding = false;
  final Map<String, Object?> _cache = {};

  bool get hasSeenOnboarding => _hasSeenOnboarding;

  void markOnboardingSeen() {
    _hasSeenOnboarding = true;
  }

  T? read<T>(String key) => _cache[key] as T?;

  void write<T>(String key, T value) {
    _cache[key] = value;
  }
}

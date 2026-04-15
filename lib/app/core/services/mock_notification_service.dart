import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockNotificationService {
  MockNotificationService(this._state);

  final AppState _state;

  List<NotificationEntry> getAll() => _state.notifications;
  int get unreadCount => _state.unreadNotificationsCount;
  void markRead(String id) => _state.markNotificationRead(id);
  void markAllRead() => _state.markAllNotificationsRead();
}

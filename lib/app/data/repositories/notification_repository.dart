import '../../core/services/mock_notification_service.dart';
import '../models/notification/app_notification_model.dart';

class NotificationRepository {
  NotificationRepository(this._service);

  final MockNotificationService _service;

  List<AppNotificationModel> getAll() => _service.getAll();
  int get unreadCount => _service.unreadCount;
  void markRead(String id) => _service.markRead(id);
  void markAllRead() => _service.markAllRead();
}

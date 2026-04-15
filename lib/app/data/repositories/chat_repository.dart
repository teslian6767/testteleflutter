import '../../core/services/mock_chat_service.dart';
import '../models/chat/conversation_model.dart';

class ChatRepository {
  ChatRepository(this._service);

  final MockChatService _service;

  List<ConversationModel> getThreads() => _service.getThreads();
  ConversationModel byId(String id) => _service.byId(id);
  void send(String threadId, String text) => _service.send(threadId, text);
  void archive(String id) => _service.archive(id);
  void moveToInbox(String id) => _service.inbox(id);
}

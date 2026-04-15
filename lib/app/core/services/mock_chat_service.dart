import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockChatService {
  MockChatService(this._state);

  final AppState _state;

  List<ConversationThread> getThreads() => _state.threads;
  ConversationThread byId(String id) => _state.threadById(id);
  void send(String threadId, String text) =>
      _state.sendMessage(threadId: threadId, text: text);
  void archive(String id) => _state.archiveThread(id);
  void inbox(String id) => _state.moveThreadToInbox(id);
}

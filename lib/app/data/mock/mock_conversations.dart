import '../../../state/app_state.dart';
import '../models/chat/conversation_model.dart';

List<ConversationModel> mockConversations() => AppState().threads;

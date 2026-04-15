import '../../../state/app_state.dart';
import '../models/chat/message_model.dart';

List<MessageModel> mockMessages() => AppState().threads.first.messages;

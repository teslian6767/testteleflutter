import '../../../state/app_state.dart';
import '../models/auth/auth_user_model.dart';

List<AuthUserModel> mockUsers() => [AppState().currentUser];

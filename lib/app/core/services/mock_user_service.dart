import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockUserService {
  MockUserService(this._state);

  final AppState _state;

  UserProfile get currentUser => _state.currentUser;
  void updateProfile(UserProfile profile) => _state.updateProfile(profile);
}

import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockBusinessService {
  MockBusinessService(this._state);

  final AppState _state;

  List<Business> getAll() => _state.businesses;
  Business byId(String id) => _state.businessById(id);
  void toggleConnection(String id) => _state.toggleBusinessConnection(id);
}

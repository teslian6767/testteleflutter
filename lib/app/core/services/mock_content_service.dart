import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockContentService {
  MockContentService(this._state);

  final AppState _state;

  List<ContentPiece> getAll() => _state.contentPieces;
  void save(ContentPiece piece) => _state.saveContent(piece);
}

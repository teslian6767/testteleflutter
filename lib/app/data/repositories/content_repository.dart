import '../../core/services/mock_content_service.dart';
import '../models/content/content_item_model.dart';

class ContentRepository {
  ContentRepository(this._service);

  final MockContentService _service;

  List<ContentItemModel> getAll() => _service.getAll();
  void save(ContentItemModel item) => _service.save(item);
}

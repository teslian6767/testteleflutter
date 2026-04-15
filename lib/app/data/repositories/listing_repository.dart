import '../../core/services/mock_listing_service.dart';
import '../models/listing/listing_model.dart';

class ListingRepository {
  ListingRepository(this._service);

  final MockListingService _service;

  List<ListingModel> getAll() => _service.getAll();
  ListingModel byId(String id) => _service.byId(id);
  void save(ListingModel item) => _service.save(item);
  List<String> get categories => _service.categories;
  void addCategory(String category) => _service.addCategory(category);
}

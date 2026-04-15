import '../../core/services/mock_search_service.dart';
import '../../../data/models.dart';

class SearchRepository {
  SearchRepository(this._service);

  final MockSearchService _service;

  List<Business> businesses(String query) => _service.searchBusinesses(query);
  List<Product> listings(String query) => _service.searchListings(query);
}

import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockSearchService {
  MockSearchService(this._state);

  final AppState _state;

  List<Business> searchBusinesses(String query) {
    final value = query.toLowerCase();
    return _state.businesses
        .where(
          (business) =>
              business.name.toLowerCase().contains(value) ||
              business.category.toLowerCase().contains(value) ||
              business.location.toLowerCase().contains(value),
        )
        .toList();
  }

  List<Product> searchListings(String query) {
    final value = query.toLowerCase();
    return _state.myProducts
        .where(
          (product) =>
              product.name.toLowerCase().contains(value) ||
              product.description.toLowerCase().contains(value) ||
              product.category.toLowerCase().contains(value),
        )
        .toList();
  }
}

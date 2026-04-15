import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockListingService {
  MockListingService(this._state);

  final AppState _state;

  List<Product> getAll() => _state.myProducts;
  Product byId(String id) => _state.productById(id);
  void save(Product product) => _state.saveProduct(product);
  List<String> get categories => _state.allCategories;
  void addCategory(String category) => _state.addCategory(category);
}

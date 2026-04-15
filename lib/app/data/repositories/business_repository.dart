import '../../core/services/mock_business_service.dart';
import '../models/business/business_profile_model.dart';

class BusinessRepository {
  BusinessRepository(this._service);

  final MockBusinessService _service;

  List<BusinessProfileModel> getAll() => _service.getAll();
  BusinessProfileModel byId(String id) => _service.byId(id);
  void toggleConnection(String id) => _service.toggleConnection(id);
}

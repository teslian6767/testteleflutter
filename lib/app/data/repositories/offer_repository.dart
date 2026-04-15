import '../../core/services/mock_offer_service.dart';
import '../models/offer/offer_model.dart';

class OfferRepository {
  OfferRepository(this._service);

  final MockOfferService _service;

  List<OfferModel> getAll() => _service.getAll();
  void save(OfferModel offer) => _service.save(offer);
}

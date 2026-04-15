import '../../data/models/offer/offer_model.dart';
import '../../data/mock/mock_offers.dart';

class MockOfferService {
  MockOfferService([List<OfferModel>? offers])
    : _offers = offers ?? mockOffers();

  final List<OfferModel> _offers;

  List<OfferModel> getAll() => List.unmodifiable(_offers);

  void save(OfferModel offer) {
    final index = _offers.indexWhere((item) => item.id == offer.id);
    if (index == -1) {
      _offers.insert(0, offer);
    } else {
      _offers[index] = offer;
    }
  }
}

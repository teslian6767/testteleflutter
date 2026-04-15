import '../models/offer/offer_model.dart';

List<OfferModel> mockOffers() => [
  OfferModel(
    id: 'offer-1',
    title: 'Starter Launch Credit',
    description: 'Get 20 extra intro credits for your first catalog campaign.',
    discountLabel: '20 credits',
    expiresAt: DateTime(2026, 5, 1),
  ),
  OfferModel(
    id: 'offer-2',
    title: 'Scale Plan Upgrade',
    description:
        'Unlock analytics and shared catalogs at a reduced launch rate.',
    discountLabel: 'Save 15%',
    expiresAt: DateTime(2026, 5, 14),
  ),
];

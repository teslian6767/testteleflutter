import 'package:get/get.dart';

import '../../../data/models/offer/offer_model.dart';
import '../../../data/repositories/offer_repository.dart';

class OffersController extends GetxController {
  OffersController() : _repository = Get.find<OfferRepository>();

  final OfferRepository _repository;

  List<OfferModel> get offers => _repository.getAll();
}

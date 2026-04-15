import '../../core/services/mock_payment_service.dart';
import '../models/payment/payment_method_model.dart';

class PaymentRepository {
  PaymentRepository(this._service);

  final MockPaymentService _service;

  List<PaymentMethodModel> getAll() => _service.getAll();
  void setDefault(String id) => _service.setDefault(id);
  void add({
    required String brand,
    required String label,
    required String last4,
    required String expiry,
  }) {
    _service.add(brand: brand, label: label, last4: last4, expiry: expiry);
  }
}

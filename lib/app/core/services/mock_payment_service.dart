import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockPaymentService {
  MockPaymentService(this._state);

  final AppState _state;

  List<PaymentMethod> getAll() => _state.paymentMethods;
  void setDefault(String id) => _state.setDefaultPaymentMethod(id);
  void add({
    required String brand,
    required String label,
    required String last4,
    required String expiry,
  }) {
    _state.addPaymentMethod(
      brand: brand,
      label: label,
      last4: last4,
      expiry: expiry,
    );
  }
}

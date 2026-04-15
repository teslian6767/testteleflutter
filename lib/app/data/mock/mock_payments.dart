import '../../../state/app_state.dart';
import '../models/payment/payment_method_model.dart';

List<PaymentMethodModel> mockPayments() => AppState().paymentMethods;

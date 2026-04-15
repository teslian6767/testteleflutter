import 'package:get/get.dart';

import '../../state/app_state.dart';
import '../core/services/local_storage_service.dart';
import '../core/services/mock_auth_service.dart';
import '../core/services/mock_business_service.dart';
import '../core/services/mock_chat_service.dart';
import '../core/services/mock_content_service.dart';
import '../core/services/mock_lead_service.dart';
import '../core/services/mock_listing_service.dart';
import '../core/services/mock_notification_service.dart';
import '../core/services/mock_offer_service.dart';
import '../core/services/mock_payment_service.dart';
import '../core/services/mock_search_service.dart';
import '../core/services/mock_subscription_service.dart';
import '../core/services/mock_user_service.dart';
import '../data/repositories/auth_repository.dart';
import '../data/repositories/business_repository.dart';
import '../data/repositories/chat_repository.dart';
import '../data/repositories/content_repository.dart';
import '../data/repositories/lead_repository.dart';
import '../data/repositories/listing_repository.dart';
import '../data/repositories/notification_repository.dart';
import '../data/repositories/offer_repository.dart';
import '../data/repositories/payment_repository.dart';
import '../data/repositories/search_repository.dart';
import '../data/repositories/subscription_repository.dart';

class AppBinding extends Bindings {
  @override
  void dependencies() {
    if (!Get.isRegistered<AppState>()) {
      Get.put<AppState>(AppState(), permanent: true);
    }
    if (!Get.isRegistered<LocalStorageService>()) {
      Get.put(LocalStorageService(), permanent: true);
    }
    if (!Get.isRegistered<MockAuthService>()) {
      Get.put(MockAuthService(Get.find<AppState>()), permanent: true);
      Get.put(MockUserService(Get.find<AppState>()), permanent: true);
      Get.put(MockBusinessService(Get.find<AppState>()), permanent: true);
      Get.put(MockListingService(Get.find<AppState>()), permanent: true);
      Get.put(MockChatService(Get.find<AppState>()), permanent: true);
      Get.put(MockLeadService(Get.find<AppState>()), permanent: true);
      Get.put(MockContentService(Get.find<AppState>()), permanent: true);
      Get.put(MockNotificationService(Get.find<AppState>()), permanent: true);
      Get.put(MockSubscriptionService(Get.find<AppState>()), permanent: true);
      Get.put(MockPaymentService(Get.find<AppState>()), permanent: true);
      Get.put(MockOfferService(), permanent: true);
      Get.put(MockSearchService(Get.find<AppState>()), permanent: true);
      Get.put(
        AuthRepository(
          Get.find<MockAuthService>(),
          Get.find<MockUserService>(),
        ),
        permanent: true,
      );
      Get.put(
        BusinessRepository(Get.find<MockBusinessService>()),
        permanent: true,
      );
      Get.put(
        ListingRepository(Get.find<MockListingService>()),
        permanent: true,
      );
      Get.put(ChatRepository(Get.find<MockChatService>()), permanent: true);
      Get.put(LeadRepository(Get.find<MockLeadService>()), permanent: true);
      Get.put(
        ContentRepository(Get.find<MockContentService>()),
        permanent: true,
      );
      Get.put(
        NotificationRepository(Get.find<MockNotificationService>()),
        permanent: true,
      );
      Get.put(
        SubscriptionRepository(Get.find<MockSubscriptionService>()),
        permanent: true,
      );
      Get.put(
        PaymentRepository(Get.find<MockPaymentService>()),
        permanent: true,
      );
      Get.put(OfferRepository(Get.find<MockOfferService>()), permanent: true);
      Get.put(SearchRepository(Get.find<MockSearchService>()), permanent: true);
    }
  }
}

import 'dart:math';

import 'package:flutter/material.dart';

import '../data/models.dart';

class AppState extends ChangeNotifier {
  AppState()
    : _currentUser = _seedBusinessUser(),
      _businesses = _seedBusinesses(),
      _products = _seedProducts(),
      _connectionRequests = [],
      _threads = [],
      _callLogs = [],
      _leads = _seedLeads(),
      _contentPieces = _seedContent(),
      _sharedWith = _seedSharedWith(),
      _notifications = _seedNotifications(),
      _paymentMethods = _seedPaymentMethods(),
      _plans = _seedPlans(),
      _supportTopics = _seedSupportTopics() {
    _connectionRequests.addAll(_seedConnectionRequests(_businesses));
    _threads.addAll(_seedThreads(_businesses));
    _callLogs.addAll(_seedCallLogs(_businesses));
  }

  bool _isAuthenticated = false;
  String _pendingPhone = '';
  UserProfile _currentUser;
  AccountType _authMode = AccountType.business;
  final List<Business> _businesses;
  final List<Product> _products;
  final List<ConnectionRequest> _connectionRequests;
  final List<ConversationThread> _threads;
  final List<CallLog> _callLogs;
  final List<LeadOpportunity> _leads;
  final List<ContentPiece> _contentPieces;
  final List<SharedContact> _sharedWith;
  final List<NotificationEntry> _notifications;
  final List<PaymentMethod> _paymentMethods;
  final List<SubscriptionPlan> _plans;
  final List<SupportTopic> _supportTopics;
  final List<String> _customCategories = [];

  String _selectedPlanId = 'growth';
  bool pushAlerts = true;
  bool emailAlerts = true;
  bool leadAlerts = true;
  bool marketingAlerts = false;
  bool profileVisible = true;
  bool phoneVisible = false;
  bool twoFactorEnabled = true;

  bool get isAuthenticated => _isAuthenticated;
  String get pendingPhone => _pendingPhone;
  UserProfile get currentUser => _currentUser;
  AccountType get authMode => _authMode;
  List<Business> get businesses => List.unmodifiable(_businesses);
  List<Product> get myProducts => List.unmodifiable(_products);
  List<LeadOpportunity> get leads => List.unmodifiable(_leads);
  List<ContentPiece> get contentPieces => List.unmodifiable(_contentPieces);
  List<ConversationThread> get threads => List.unmodifiable(_threads);
  List<CallLog> get callLogs => List.unmodifiable(_callLogs);
  List<SharedContact> get sharedWith => List.unmodifiable(_sharedWith);
  List<NotificationEntry> get notifications =>
      List.unmodifiable(_notifications);
  List<PaymentMethod> get paymentMethods => List.unmodifiable(_paymentMethods);
  List<SubscriptionPlan> get plans => List.unmodifiable(_plans);
  List<SupportTopic> get supportTopics => List.unmodifiable(_supportTopics);
  List<String> get customCategories => List.unmodifiable(_customCategories);
  List<String> get allCategories => List.unmodifiable(
    {
      ..._businesses.map((business) => business.category),
      ..._products.map((product) => product.category),
      ..._currentUser.sellsCategories,
      ..._currentUser.purchasesCategories,
      ..._customCategories,
    }.toList()..sort(),
  );

  List<ConnectionRequest> get receivedRequests => List.unmodifiable(
    _connectionRequests.where((request) => request.received),
  );
  List<ConnectionRequest> get sentRequests => List.unmodifiable(
    _connectionRequests.where((request) => !request.received),
  );
  List<Business> get connectedBusinesses =>
      List.unmodifiable(_businesses.where((business) => business.connected));
  List<Business> get buyersNetwork =>
      List.unmodifiable(connectedBusinesses.take(2));
  List<Business> get sellersNetwork =>
      List.unmodifiable(connectedBusinesses.skip(2));
  List<Product> get featuredProducts =>
      List.unmodifiable(_products.where((product) => product.featured).take(3));
  SubscriptionPlan get currentPlan =>
      _plans.firstWhere((plan) => plan.id == _selectedPlanId);
  int get unreadNotificationsCount =>
      _notifications.where((entry) => !entry.isRead).length;
  int get activeConversationCount => _threads
      .where((thread) => thread.activeUntil?.isAfter(DateTime.now()) ?? false)
      .length;
  double get leadsPipelineValue =>
      _leads.fold(0, (total, lead) => total + lead.value);

  void setAuthMode(AccountType type) {
    _authMode = type;
    notifyListeners();
  }

  bool requestOtp(String phone) {
    final digits = phone.replaceAll(RegExp(r'\D'), '');
    if (digits.length < 10) {
      return false;
    }
    _pendingPhone = digits;
    notifyListeners();
    return true;
  }

  bool verifyOtp(String otp) {
    if (otp.trim() != '123456') {
      return false;
    }
    _currentUser = _authMode == AccountType.business
        ? _seedBusinessUser()
        : _seedPersonalUser();
    _isAuthenticated = true;
    _pendingPhone = '';
    addNotification(
      title: 'Signed in successfully',
      body:
          '${_authMode.label} workspace is ready with synced demo data and working flows.',
      color: const Color(0xFF4F46E5),
    );
    notifyListeners();
    return true;
  }

  void registerBusiness({
    required String name,
    required String company,
    required String email,
    required String phone,
    required String category,
    required String location,
    required String bio,
  }) {
    _currentUser = _currentUser.copyWith(
      accountType: AccountType.business,
      name: name,
      company: company,
      email: email,
      phone: phone,
      category: category,
      location: location,
      bio: bio,
    );
    _isAuthenticated = true;
    addNotification(
      title: 'Business profile created',
      body: 'Your company page is live and ready to share.',
      color: const Color(0xFF10B981),
    );
    notifyListeners();
  }

  void registerPersonal({
    required String name,
    required String email,
    required String phone,
    required String location,
  }) {
    _currentUser = _currentUser.copyWith(
      accountType: AccountType.personal,
      name: name,
      company: '$name Consulting',
      email: email,
      phone: phone,
      category: 'Independent Consultant',
      location: location,
      bio: 'Business development consultant focused on supplier partnerships.',
    );
    _isAuthenticated = true;
    addNotification(
      title: 'Personal profile created',
      body: 'You can now explore businesses and start conversations.',
      color: const Color(0xFF0EA5E9),
    );
    notifyListeners();
  }

  void logout() {
    _isAuthenticated = false;
    _pendingPhone = '';
    notifyListeners();
  }

  Business businessById(String id) =>
      _businesses.firstWhere((business) => business.id == id);

  Product productById(String id) =>
      _products.firstWhere((product) => product.id == id);

  ConversationThread threadById(String id) =>
      _threads.firstWhere((thread) => thread.id == id);

  void toggleBusinessConnection(String businessId) {
    final index = _businesses.indexWhere(
      (business) => business.id == businessId,
    );
    if (index == -1) {
      return;
    }
    final business = _businesses[index];
    final updated = business.copyWith(connected: !business.connected);
    _businesses[index] = updated;
    if (updated.connected) {
      ensureThreadForBusiness(updated);
      addNotification(
        title: 'Connected with ${updated.name}',
        body: 'You can now message them directly and share products.',
        color: const Color(0xFF16A34A),
      );
    }
    notifyListeners();
  }

  void acceptRequest(String requestId) {
    final requestIndex = _connectionRequests.indexWhere(
      (request) => request.id == requestId,
    );
    if (requestIndex == -1) {
      return;
    }
    final request = _connectionRequests.removeAt(requestIndex);
    final businessIndex = _businesses.indexWhere(
      (business) => business.id == request.business.id,
    );
    if (businessIndex != -1) {
      _businesses[businessIndex] = _businesses[businessIndex].copyWith(
        connected: true,
      );
      ensureThreadForBusiness(_businesses[businessIndex]);
    }
    addNotification(
      title: 'Request accepted',
      body: 'You are now connected with ${request.business.name}.',
      color: const Color(0xFF16A34A),
    );
    notifyListeners();
  }

  void declineRequest(String requestId) {
    final requestIndex = _connectionRequests.indexWhere(
      (request) => request.id == requestId,
    );
    if (requestIndex == -1) {
      return;
    }
    final request = _connectionRequests.removeAt(requestIndex);
    addNotification(
      title: 'Request dismissed',
      body: 'You removed ${request.business.name} from pending requests.',
      color: const Color(0xFFEF4444),
    );
    notifyListeners();
  }

  ConversationThread ensureThreadForBusiness(Business business) {
    final existingIndex = _threads.indexWhere(
      (thread) => thread.business.id == business.id,
    );
    if (existingIndex != -1) {
      return _threads[existingIndex];
    }
    final thread = ConversationThread(
      id: 'thread-${business.id}-${DateTime.now().millisecondsSinceEpoch}',
      business: business,
      subject: 'New business conversation',
      preview: 'Thanks for connecting. How can we collaborate?',
      updatedAt: DateTime.now(),
      unreadCount: 0,
      folder: ThreadFolder.inbox,
      messages: [
        MessageBubble(
          id: 'message-${business.id}-hello',
          text: 'Thanks for connecting. How can we collaborate?',
          isMine: false,
          sentAt: DateTime.now().subtract(const Duration(minutes: 10)),
        ),
      ],
    );
    _threads.insert(0, thread);
    notifyListeners();
    return thread;
  }

  void sendMessage({
    required String threadId,
    required String text,
    bool fromMe = true,
  }) {
    final index = _threads.indexWhere((thread) => thread.id == threadId);
    if (index == -1 || text.trim().isEmpty) {
      return;
    }
    final thread = _threads[index];
    final message = MessageBubble(
      id: 'msg-${DateTime.now().microsecondsSinceEpoch}',
      text: text.trim(),
      isMine: fromMe,
      sentAt: DateTime.now(),
    );
    final updatedMessages = [...thread.messages, message];
    _threads[index] = thread.copyWith(
      preview: text.trim(),
      updatedAt: message.sentAt,
      unreadCount: fromMe ? 0 : thread.unreadCount + 1,
      folder: thread.folder == ThreadFolder.archived
          ? ThreadFolder.inbox
          : thread.folder,
      activeUntil: DateTime.now().add(const Duration(hours: 4)),
      messages: updatedMessages,
    );
    _threads.sort((a, b) => b.updatedAt.compareTo(a.updatedAt));
    notifyListeners();
    if (fromMe) {
      _scheduleDummyReply(threadId, text.trim());
    }
  }

  void archiveThread(String threadId) {
    _moveThread(threadId, ThreadFolder.archived);
  }

  void moveThreadToInbox(String threadId) {
    _moveThread(threadId, ThreadFolder.inbox);
  }

  void markThreadRead(String threadId) {
    final index = _threads.indexWhere((thread) => thread.id == threadId);
    if (index == -1) {
      return;
    }
    _threads[index] = _threads[index].copyWith(unreadCount: 0);
    notifyListeners();
  }

  void startCall(
    Business business, {
    bool inApp = true,
    bool incoming = false,
  }) {
    _callLogs.insert(
      0,
      CallLog(
        id: 'call-${DateTime.now().microsecondsSinceEpoch}',
        business: business,
        time: DateTime.now(),
        inApp: inApp,
        incoming: incoming,
      ),
    );
    final thread = ensureThreadForBusiness(business);
    final index = _threads.indexWhere((item) => item.id == thread.id);
    if (index != -1) {
      _threads[index] = _threads[index].copyWith(
        activeUntil: DateTime.now().add(const Duration(hours: 2)),
        updatedAt: DateTime.now(),
        preview: 'Call started ${inApp ? 'in app' : 'by phone'}',
      );
    }
    notifyListeners();
  }

  void saveProduct(Product product) {
    _maybeTrackCategory(product.category);
    final index = _products.indexWhere((item) => item.id == product.id);
    if (index == -1) {
      _products.insert(0, product);
      addNotification(
        title: 'Product added',
        body: '${product.name} is ready to share with your network.',
        color: const Color(0xFF0EA5E9),
      );
    } else {
      _products[index] = product;
      addNotification(
        title: 'Product updated',
        body: '${product.name} details were refreshed.',
        color: const Color(0xFF4F46E5),
      );
    }
    notifyListeners();
  }

  void saveLead(LeadOpportunity lead) {
    final index = _leads.indexWhere((item) => item.id == lead.id);
    if (index == -1) {
      _leads.insert(0, lead);
      addNotification(
        title: 'Lead added',
        body: '${lead.company} entered your pipeline.',
        color: const Color(0xFFF59E0B),
      );
    } else {
      _leads[index] = lead;
    }
    notifyListeners();
  }

  void updateLeadStage(String id, LeadStage stage) {
    final index = _leads.indexWhere((lead) => lead.id == id);
    if (index == -1) {
      return;
    }
    _leads[index] = _leads[index].copyWith(stage: stage);
    notifyListeners();
  }

  void saveContent(ContentPiece piece) {
    final index = _contentPieces.indexWhere((item) => item.id == piece.id);
    if (index == -1) {
      _contentPieces.insert(0, piece);
    } else {
      _contentPieces[index] = piece;
    }
    notifyListeners();
  }

  void updateProfile(UserProfile profile) {
    _currentUser = profile;
    addNotification(
      title: 'Profile updated',
      body: 'Your business information has been saved.',
      color: const Color(0xFF4F46E5),
    );
    notifyListeners();
  }

  void toggleNotificationSetting(String key) {
    switch (key) {
      case 'push':
        pushAlerts = !pushAlerts;
      case 'email':
        emailAlerts = !emailAlerts;
      case 'lead':
        leadAlerts = !leadAlerts;
      case 'marketing':
        marketingAlerts = !marketingAlerts;
    }
    notifyListeners();
  }

  void togglePrivacySetting(String key) {
    switch (key) {
      case 'profileVisible':
        profileVisible = !profileVisible;
      case 'phoneVisible':
        phoneVisible = !phoneVisible;
      case 'twoFactor':
        twoFactorEnabled = !twoFactorEnabled;
    }
    notifyListeners();
  }

  void markNotificationRead(String id) {
    final index = _notifications.indexWhere((entry) => entry.id == id);
    if (index == -1) {
      return;
    }
    _notifications[index] = _notifications[index].copyWith(isRead: true);
    notifyListeners();
  }

  void markAllNotificationsRead() {
    for (var index = 0; index < _notifications.length; index++) {
      _notifications[index] = _notifications[index].copyWith(isRead: true);
    }
    notifyListeners();
  }

  void setDefaultPaymentMethod(String id) {
    for (var index = 0; index < _paymentMethods.length; index++) {
      _paymentMethods[index] = _paymentMethods[index].copyWith(
        isDefault: _paymentMethods[index].id == id,
      );
    }
    notifyListeners();
  }

  void addPaymentMethod({
    required String brand,
    required String label,
    required String last4,
    required String expiry,
  }) {
    final palette = [
      const Color(0xFF5B4CF0),
      const Color(0xFF0EA5E9),
      const Color(0xFFEF4444),
      const Color(0xFF111827),
    ];
    _paymentMethods.add(
      PaymentMethod(
        id: 'pm-${DateTime.now().millisecondsSinceEpoch}',
        brand: brand,
        label: label,
        last4: last4,
        expiry: expiry,
        isDefault: _paymentMethods.isEmpty,
        color: palette[Random().nextInt(palette.length)],
      ),
    );
    notifyListeners();
  }

  void selectPlan(String planId) {
    _selectedPlanId = planId;
    addNotification(
      title: 'Plan updated',
      body: 'You switched to ${currentPlan.name}.',
      color: const Color(0xFF5B4CF0),
    );
    notifyListeners();
  }

  void addNotification({
    required String title,
    required String body,
    required Color color,
  }) {
    _notifications.insert(
      0,
      NotificationEntry(
        id: 'notification-${DateTime.now().microsecondsSinceEpoch}',
        title: title,
        body: body,
        time: DateTime.now(),
        isRead: false,
        color: color,
      ),
    );
  }

  void _moveThread(String threadId, ThreadFolder folder) {
    final index = _threads.indexWhere((thread) => thread.id == threadId);
    if (index == -1) {
      return;
    }
    _threads[index] = _threads[index].copyWith(folder: folder, unreadCount: 0);
    notifyListeners();
  }

  void addCategory(String category) {
    final trimmed = category.trim();
    if (trimmed.isEmpty) {
      return;
    }
    _maybeTrackCategory(trimmed);
    final alreadyInProfile =
        _currentUser.sellsCategories.any(
          (item) => item.toLowerCase() == trimmed.toLowerCase(),
        ) ||
        _currentUser.purchasesCategories.any(
          (item) => item.toLowerCase() == trimmed.toLowerCase(),
        );
    if (!alreadyInProfile) {
      if (_currentUser.accountType == AccountType.business) {
        _currentUser = _currentUser.copyWith(
          sellsCategories: [..._currentUser.sellsCategories, trimmed],
        );
      } else {
        _currentUser = _currentUser.copyWith(
          purchasesCategories: [..._currentUser.purchasesCategories, trimmed],
        );
      }
    }
    addNotification(
      title: 'Category added',
      body: '$trimmed is now available in filters and listing forms.',
      color: const Color(0xFF0EA5E9),
    );
    notifyListeners();
  }

  void _maybeTrackCategory(String category) {
    final trimmed = category.trim();
    if (trimmed.isEmpty) {
      return;
    }
    final exists = _customCategories.any(
      (item) => item.toLowerCase() == trimmed.toLowerCase(),
    );
    if (!exists &&
        !{
          ..._businesses.map((business) => business.category.toLowerCase()),
          ..._products.map((product) => product.category.toLowerCase()),
          ..._currentUser.sellsCategories.map((item) => item.toLowerCase()),
          ..._currentUser.purchasesCategories.map((item) => item.toLowerCase()),
        }.contains(trimmed.toLowerCase())) {
      _customCategories.add(trimmed);
    }
  }

  void _scheduleDummyReply(String threadId, String outgoingText) {
    Future<void>.delayed(const Duration(milliseconds: 900), () {
      final index = _threads.indexWhere((thread) => thread.id == threadId);
      if (index == -1) {
        return;
      }
      final thread = _threads[index];
      final reply = _buildDummyReply(thread.business.name, outgoingText);
      final message = MessageBubble(
        id: 'msg-${DateTime.now().microsecondsSinceEpoch}',
        text: reply,
        isMine: false,
        sentAt: DateTime.now(),
      );
      _threads[index] = thread.copyWith(
        preview: reply,
        updatedAt: message.sentAt,
        unreadCount: thread.unreadCount + 1,
        folder: ThreadFolder.active,
        activeUntil: DateTime.now().add(const Duration(hours: 4)),
        messages: [...thread.messages, message],
      );
      _threads.sort((a, b) => b.updatedAt.compareTo(a.updatedAt));
      notifyListeners();
    });
  }

  String _buildDummyReply(String businessName, String outgoingText) {
    final lower = outgoingText.toLowerCase();
    if (lower.contains('price') || lower.contains('quote')) {
      return 'We can share a sample quote today. What quantity should we price for?';
    }
    if (lower.contains('call') || lower.contains('meet')) {
      return 'Tomorrow afternoon works for us. Send a time and we will confirm.';
    }
    if (lower.contains('catalog') || lower.contains('listing')) {
      return 'We can review your listing and suggest the best categories for buyers.';
    }
    if (lower.contains('delivery') || lower.contains('ship')) {
      return 'Standard and express delivery are both available for this request.';
    }
    return 'Thanks for reaching out to $businessName. We are interested and can continue with the details here.';
  }
}

UserProfile _seedBusinessUser() {
  return const UserProfile(
    id: 'user-1',
    accountType: AccountType.business,
    name: 'John Anderson',
    email: 'john.anderson@business.com',
    phone: '+1 (555) 123-4567',
    company: 'Anderson Enterprises',
    category: 'Retail & Wholesale',
    location: 'New York, NY',
    bio:
        'Experienced business owner building premium supplier and retail partnerships across North America.',
    avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=600&fit=crop',
    banner:
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400&h=700&fit=crop',
    sellsCategories: ['Electronics', 'Office Supplies', 'Furniture'],
    purchasesCategories: ['Raw Materials', 'Packaging', 'Equipment'],
  );
}

UserProfile _seedPersonalUser() {
  return const UserProfile(
    id: 'user-2',
    accountType: AccountType.personal,
    name: 'John Anderson',
    email: 'john.personal@demo.com',
    phone: '+1 (555) 987-6543',
    company: 'John Anderson Consulting',
    category: 'Independent Consultant',
    location: 'Austin, TX',
    bio:
        'Independent business growth consultant connecting brands, suppliers, and buyer networks with a practical hands-on approach.',
    avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop',
    banner:
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&h=700&fit=crop',
    sellsCategories: ['Consulting', 'Outreach', 'Lead Generation'],
    purchasesCategories: ['Electronics', 'Furniture', 'Packaging'],
  );
}

List<Business> _seedBusinesses() {
  return const [
    Business(
      id: 'biz-1',
      name: 'Tech Solutions Inc',
      category: 'Electronics',
      type: 'Wholesaler',
      description:
          'Leading supplier of electronic components and workplace devices.',
      location: 'San Francisco, CA',
      image:
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      phone: '+1 415 555 0134',
      deliveryOptions: ['Standard', 'Express'],
      rating: 4.8,
      productsCount: 38,
      connected: true,
      priorityTag: 'Hot buyer',
    ),
    Business(
      id: 'biz-2',
      name: 'Green Supplies Co',
      category: 'Office Supplies',
      type: 'Shop',
      description:
          'Eco-friendly office supplies and sustainable packaging kits.',
      location: 'Portland, OR',
      image:
          'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
      phone: '+1 503 555 0199',
      deliveryOptions: ['Standard'],
      rating: 4.6,
      productsCount: 26,
      connected: true,
      priorityTag: 'Repeat partner',
    ),
    Business(
      id: 'biz-3',
      name: 'Furniture Direct',
      category: 'Furniture',
      type: 'Manufacturer',
      description: 'Quality office and commercial furniture for modern teams.',
      location: 'Chicago, IL',
      image:
          'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop',
      phone: '+1 312 555 0155',
      deliveryOptions: ['Standard', 'Express'],
      rating: 4.9,
      productsCount: 41,
      connected: false,
      priorityTag: 'High volume',
    ),
    Business(
      id: 'biz-4',
      name: 'Industrial Materials Ltd',
      category: 'Raw Materials',
      type: 'Exporter',
      description:
          'Bulk raw materials, industrial components, and contract sourcing.',
      location: 'Houston, TX',
      image:
          'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop',
      phone: '+1 713 555 0107',
      deliveryOptions: ['Express'],
      rating: 4.5,
      productsCount: 52,
      connected: true,
      priorityTag: 'Fast ship',
    ),
    Business(
      id: 'biz-5',
      name: 'Pack Masters',
      category: 'Packaging',
      type: 'Wholesaler',
      description: 'Custom packaging systems for retail, gifting, and exports.',
      location: 'Los Angeles, CA',
      image:
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      phone: '+1 213 555 0172',
      deliveryOptions: ['Standard'],
      rating: 4.4,
      productsCount: 21,
      connected: false,
      priorityTag: 'Recommended',
    ),
    Business(
      id: 'biz-6',
      name: 'Equipment Hub',
      category: 'Equipment',
      type: 'Shop',
      description:
          'Industrial and commercial equipment supplier with nationwide support.',
      location: 'Boston, MA',
      image:
          'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      phone: '+1 617 555 0111',
      deliveryOptions: ['Standard', 'Express'],
      rating: 4.7,
      productsCount: 34,
      connected: false,
      priorityTag: 'Trending',
    ),
    Business(
      id: 'biz-7',
      name: 'Global Traders',
      category: 'Import / Export',
      type: 'Importer',
      description:
          'International sourcing partner for cross-border opportunities.',
      location: 'Miami, FL',
      image:
          'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=800&h=600&fit=crop',
      phone: '+1 305 555 0138',
      deliveryOptions: ['Express'],
      rating: 4.8,
      productsCount: 28,
      connected: false,
      priorityTag: 'Global reach',
    ),
    Business(
      id: 'biz-8',
      name: 'Urban Retail Group',
      category: 'Retail',
      type: 'Distributor',
      description:
          'Regional retail chain looking for high-margin catalog partners.',
      location: 'Seattle, WA',
      image:
          'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
      phone: '+1 206 555 0148',
      deliveryOptions: ['Standard', 'Express'],
      rating: 4.9,
      productsCount: 64,
      connected: true,
      priorityTag: 'Top account',
    ),
  ];
}

List<Product> _seedProducts() {
  return const [
    Product(
      id: 'prod-1',
      name: 'Wireless Mouse',
      price: 29.99,
      description:
          'Ergonomic wireless mouse with long battery life and quiet clicks.',
      image:
          'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&h=600&fit=crop',
      businessId: 'user-1',
      category: 'Electronics',
      inventory: 120,
      featured: true,
      shareable: true,
    ),
    Product(
      id: 'prod-2',
      name: 'Office Chair',
      price: 249.99,
      description: 'Supportive ergonomic chair with breathable mesh back.',
      image:
          'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&h=600&fit=crop',
      businessId: 'user-1',
      category: 'Furniture',
      inventory: 46,
      featured: true,
      shareable: true,
    ),
    Product(
      id: 'prod-3',
      name: 'LED Desk Lamp',
      price: 45.00,
      description: 'Adjustable LED lamp with three color temperatures.',
      image:
          'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=600&fit=crop',
      businessId: 'user-1',
      category: 'Electronics',
      inventory: 90,
      featured: true,
      shareable: true,
    ),
    Product(
      id: 'prod-4',
      name: 'Standing Desk',
      price: 399.99,
      description: 'Height-adjustable standing desk for collaborative offices.',
      image:
          'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800&h=600&fit=crop',
      businessId: 'user-1',
      category: 'Furniture',
      inventory: 22,
      featured: false,
      shareable: true,
    ),
    Product(
      id: 'prod-5',
      name: 'Notebook Set',
      price: 19.99,
      description:
          'Premium notebook set with recycled paper and soft-touch covers.',
      image:
          'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800&h=600&fit=crop',
      businessId: 'user-1',
      category: 'Office Supplies',
      inventory: 200,
      featured: false,
      shareable: true,
    ),
    Product(
      id: 'prod-6',
      name: 'USB-C Hub',
      price: 69.99,
      description: 'Multi-port USB-C hub with HDMI, Ethernet, and SD reader.',
      image:
          'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800&h=600&fit=crop',
      businessId: 'user-1',
      category: 'Electronics',
      inventory: 76,
      featured: false,
      shareable: true,
    ),
  ];
}

List<ConnectionRequest> _seedConnectionRequests(List<Business> businesses) {
  return [
    ConnectionRequest(
      id: 'req-1',
      business: businesses[2],
      message:
          'Would love to connect and explore potential furniture sourcing opportunities.',
      date: DateTime(2026, 4, 1),
      received: true,
    ),
    ConnectionRequest(
      id: 'req-2',
      business: businesses[4],
      message:
          'Interested in your packaging catalog and reusable material options.',
      date: DateTime(2026, 4, 2),
      received: true,
    ),
    ConnectionRequest(
      id: 'req-3',
      business: businesses[6],
      message: 'We can introduce you to import partners in Southeast Asia.',
      date: DateTime(2026, 4, 3),
      received: false,
    ),
  ];
}

List<ConversationThread> _seedThreads(List<Business> businesses) {
  return [
    ConversationThread(
      id: 'thread-1',
      business: businesses[0],
      subject: 'Bulk Order Inquiry',
      preview: 'Can you share your best pricing for 100 units this month?',
      updatedAt: DateTime(2026, 4, 10, 10, 30),
      unreadCount: 2,
      folder: ThreadFolder.inbox,
      activeUntil: DateTime.now().add(const Duration(hours: 2)),
      messages: [
        MessageBubble(
          id: 'thread-1-a',
          text:
              'Hi John, we are interested in ordering 100 units of the wireless mouse.',
          isMine: false,
          sentAt: DateTime(2026, 4, 10, 9, 15),
        ),
        MessageBubble(
          id: 'thread-1-b',
          text:
              'Absolutely. I can share tiered pricing and shipping lead times.',
          isMine: true,
          sentAt: DateTime(2026, 4, 10, 9, 18),
        ),
      ],
    ),
    ConversationThread(
      id: 'thread-2',
      business: businesses[1],
      subject: 'Partnership Opportunity',
      preview:
          'We would like to discuss a recurring office-supplies partnership.',
      updatedAt: DateTime(2026, 4, 9, 15, 50),
      unreadCount: 0,
      folder: ThreadFolder.active,
      activeUntil: DateTime.now().add(const Duration(hours: 6)),
      messages: [
        MessageBubble(
          id: 'thread-2-a',
          text: 'Could we schedule a quick call tomorrow afternoon?',
          isMine: false,
          sentAt: DateTime(2026, 4, 9, 15, 40),
        ),
      ],
    ),
    ConversationThread(
      id: 'thread-3',
      business: businesses[3],
      subject: 'Material Sourcing',
      preview: 'Thanks for the quote. We will circle back next week.',
      updatedAt: DateTime(2026, 4, 5, 11, 20),
      unreadCount: 0,
      folder: ThreadFolder.archived,
      messages: [
        MessageBubble(
          id: 'thread-3-a',
          text: 'Thanks for the quote. We will circle back next week.',
          isMine: false,
          sentAt: DateTime(2026, 4, 5, 11, 20),
        ),
      ],
    ),
  ];
}

List<CallLog> _seedCallLogs(List<Business> businesses) {
  return [
    CallLog(
      id: 'call-1',
      business: businesses[0],
      time: DateTime(2026, 4, 10, 10, 30),
      inApp: true,
      incoming: false,
    ),
    CallLog(
      id: 'call-2',
      business: businesses[1],
      time: DateTime(2026, 4, 10, 9, 15),
      inApp: false,
      incoming: true,
    ),
    CallLog(
      id: 'call-3',
      business: businesses[3],
      time: DateTime(2026, 4, 8, 14),
      inApp: true,
      incoming: false,
    ),
  ];
}

List<LeadOpportunity> _seedLeads() {
  return [
    LeadOpportunity(
      id: 'lead-1',
      title: 'Enterprise supply contract',
      company: 'Metro Offices',
      contact: 'Sarah Johnson',
      email: 'sarah@metrooffices.com',
      value: 12500,
      stage: LeadStage.qualified,
      nextStep: 'Send proposal deck by Friday',
      createdAt: DateTime(2026, 4, 2),
      note: 'Interested in quarterly restocking across 18 locations.',
      avatar:
          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    ),
    LeadOpportunity(
      id: 'lead-2',
      title: 'Workspace upgrade project',
      company: 'Studio Collective',
      contact: 'Emma Thompson',
      email: 'emma@studiocollective.co',
      value: 8800,
      stage: LeadStage.proposal,
      nextStep: 'Review pricing revisions',
      createdAt: DateTime(2026, 3, 29),
      note: 'Combining standing desks, chairs, and accessories.',
      avatar:
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop',
    ),
    LeadOpportunity(
      id: 'lead-3',
      title: 'Wholesale gadget restock',
      company: 'Prime Cart',
      contact: 'Michael Chen',
      email: 'mchen@primecart.com',
      value: 5400,
      stage: LeadStage.newLead,
      nextStep: 'Intro call next Tuesday',
      createdAt: DateTime(2026, 4, 5),
      note: 'Looking for monthly electronics bundles.',
      avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    ),
    LeadOpportunity(
      id: 'lead-4',
      title: 'Corporate gifting rollout',
      company: 'Northwind Group',
      contact: 'Priya Sharma',
      email: 'priya@northwind.io',
      value: 18200,
      stage: LeadStage.won,
      nextStep: 'Finalize onboarding checklist',
      createdAt: DateTime(2026, 3, 18),
      note: 'Won due to fast turnaround and custom packaging.',
      avatar:
          'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    ),
  ];
}

List<ContentPiece> _seedContent() {
  return [
    ContentPiece(
      id: 'content-1',
      title: 'Spring workspace essentials',
      type: 'Carousel',
      status: ContentStatus.published,
      summary: 'A polished retail-ready showcase of top office upgrades.',
      thumbnail:
          'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop',
      channels: ['Instagram', 'LinkedIn'],
      views: 1480,
      shares: 34,
      lastEdited: DateTime(2026, 4, 9),
    ),
    ContentPiece(
      id: 'content-2',
      title: 'Wholesale buyer onboarding email',
      type: 'Email',
      status: ContentStatus.draft,
      summary: 'High-conversion welcome sequence for new B2B buyers.',
      thumbnail:
          'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
      channels: ['Email'],
      views: 0,
      shares: 0,
      lastEdited: DateTime(2026, 4, 10),
    ),
    ContentPiece(
      id: 'content-3',
      title: 'Founder story spotlight',
      type: 'Short video',
      status: ContentStatus.scheduled,
      summary:
          'Brand trust piece highlighting manufacturing quality and service.',
      thumbnail:
          'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop',
      channels: ['Instagram', 'YouTube'],
      views: 620,
      shares: 18,
      lastEdited: DateTime(2026, 4, 8),
    ),
  ];
}

List<SharedContact> _seedSharedWith() {
  return [
    SharedContact(
      id: 'share-1',
      name: 'Sarah Johnson',
      company: 'Tech Solutions Ltd',
      avatar:
          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
      sharedItems: 12,
      lastShared: DateTime(2026, 4, 9),
      types: ['Products', 'Content'],
    ),
    SharedContact(
      id: 'share-2',
      name: 'Michael Chen',
      company: 'Global Traders Inc',
      avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
      sharedItems: 8,
      lastShared: DateTime(2026, 4, 7),
      types: ['Products'],
    ),
    SharedContact(
      id: 'share-3',
      name: 'Priya Sharma',
      company: 'Metro Wholesale',
      avatar:
          'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
      sharedItems: 15,
      lastShared: DateTime(2026, 4, 6),
      types: ['Products', 'Content', 'Leads'],
    ),
  ];
}

List<NotificationEntry> _seedNotifications() {
  return [
    NotificationEntry(
      id: 'notification-1',
      title: 'New buyer inquiry',
      body: 'Tech Solutions asked for a fresh pricing quote.',
      time: DateTime(2026, 4, 10, 10, 30),
      isRead: false,
      color: Color(0xFF5B4CF0),
    ),
    NotificationEntry(
      id: 'notification-2',
      title: 'Lead moved to proposal',
      body: 'Studio Collective advanced to the proposal stage.',
      time: DateTime(2026, 4, 9, 8, 45),
      isRead: false,
      color: Color(0xFFF59E0B),
    ),
    NotificationEntry(
      id: 'notification-3',
      title: 'Content scheduled',
      body: 'Founder story spotlight will publish tomorrow morning.',
      time: DateTime(2026, 4, 8, 17, 10),
      isRead: true,
      color: Color(0xFF0EA5E9),
    ),
  ];
}

List<PaymentMethod> _seedPaymentMethods() {
  return const [
    PaymentMethod(
      id: 'pm-1',
      brand: 'Visa',
      label: 'Business Visa',
      last4: '4821',
      expiry: '09/28',
      isDefault: true,
      color: Color(0xFF111827),
    ),
    PaymentMethod(
      id: 'pm-2',
      brand: 'Mastercard',
      label: 'Team Card',
      last4: '1044',
      expiry: '03/27',
      isDefault: false,
      color: Color(0xFF5B4CF0),
    ),
  ];
}

List<SubscriptionPlan> _seedPlans() {
  return const [
    SubscriptionPlan(
      id: 'starter',
      name: 'Starter',
      price: 29,
      summary: 'For solo operators building their first dependable pipeline.',
      features: [
        '50 contacts / month',
        'Basic product catalog',
        'Email support',
      ],
      badge: 'Good entry',
    ),
    SubscriptionPlan(
      id: 'growth',
      name: 'Growth',
      price: 79,
      summary: 'For growing teams that want stronger outreach and automation.',
      features: [
        'Unlimited products',
        'Lead board',
        'Priority messaging',
        'Shared content',
      ],
      badge: 'Current plan',
    ),
    SubscriptionPlan(
      id: 'scale',
      name: 'Scale',
      price: 149,
      summary: 'For larger operations managing a serious partner network.',
      features: [
        'Advanced analytics',
        'Team seats',
        'Priority support',
        'Custom onboarding',
      ],
      badge: 'Most popular',
    ),
  ];
}

List<SupportTopic> _seedSupportTopics() {
  return const [
    SupportTopic(
      id: 'faq-1',
      question: 'How do credits work for conversations?',
      answer:
          'Credits unlock premium introductions, direct calls, and expedited visibility for your shared catalog.',
    ),
    SupportTopic(
      id: 'faq-2',
      question: 'Can I share only part of my catalog?',
      answer:
          'Yes. Every product and content asset can be marked shareable or private using local-only controls in this demo app.',
    ),
    SupportTopic(
      id: 'faq-3',
      question: 'Do notification settings sync across devices?',
      answer:
          'In this dummy-data version they stay local to the app session, but the settings flow is fully wired for future backend integration.',
    ),
  ];
}

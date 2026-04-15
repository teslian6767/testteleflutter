import 'package:flutter/material.dart';

enum SearchMode { businesses, products }

enum AccountType { business, personal }

extension AccountTypeLabel on AccountType {
  String get label {
    switch (this) {
      case AccountType.business:
        return 'Business';
      case AccountType.personal:
        return 'User';
    }
  }

  String get description {
    switch (this) {
      case AccountType.business:
        return 'Catalog, leads, and team-ready workspace';
      case AccountType.personal:
        return 'Personal outreach and independent networking';
    }
  }
}

enum LeadStage { newLead, qualified, proposal, won }

extension LeadStageLabel on LeadStage {
  String get label {
    switch (this) {
      case LeadStage.newLead:
        return 'New';
      case LeadStage.qualified:
        return 'Qualified';
      case LeadStage.proposal:
        return 'Proposal';
      case LeadStage.won:
        return 'Won';
    }
  }

  Color get color {
    switch (this) {
      case LeadStage.newLead:
        return const Color(0xFF4F46E5);
      case LeadStage.qualified:
        return const Color(0xFF0EA5E9);
      case LeadStage.proposal:
        return const Color(0xFFF59E0B);
      case LeadStage.won:
        return const Color(0xFF10B981);
    }
  }
}

enum ContentStatus { draft, scheduled, published }

extension ContentStatusLabel on ContentStatus {
  String get label {
    switch (this) {
      case ContentStatus.draft:
        return 'Draft';
      case ContentStatus.scheduled:
        return 'Scheduled';
      case ContentStatus.published:
        return 'Published';
    }
  }

  Color get color {
    switch (this) {
      case ContentStatus.draft:
        return const Color(0xFFF59E0B);
      case ContentStatus.scheduled:
        return const Color(0xFF6366F1);
      case ContentStatus.published:
        return const Color(0xFF10B981);
    }
  }
}

enum ThreadFolder { inbox, active, archived }

class UserProfile {
  const UserProfile({
    required this.id,
    required this.accountType,
    required this.name,
    required this.email,
    required this.phone,
    required this.company,
    required this.category,
    required this.location,
    required this.bio,
    required this.avatar,
    required this.banner,
    required this.sellsCategories,
    required this.purchasesCategories,
  });

  final String id;
  final AccountType accountType;
  final String name;
  final String email;
  final String phone;
  final String company;
  final String category;
  final String location;
  final String bio;
  final String avatar;
  final String banner;
  final List<String> sellsCategories;
  final List<String> purchasesCategories;

  UserProfile copyWith({
    AccountType? accountType,
    String? name,
    String? email,
    String? phone,
    String? company,
    String? category,
    String? location,
    String? bio,
    String? avatar,
    String? banner,
    List<String>? sellsCategories,
    List<String>? purchasesCategories,
  }) {
    return UserProfile(
      id: id,
      accountType: accountType ?? this.accountType,
      name: name ?? this.name,
      email: email ?? this.email,
      phone: phone ?? this.phone,
      company: company ?? this.company,
      category: category ?? this.category,
      location: location ?? this.location,
      bio: bio ?? this.bio,
      avatar: avatar ?? this.avatar,
      banner: banner ?? this.banner,
      sellsCategories: sellsCategories ?? this.sellsCategories,
      purchasesCategories: purchasesCategories ?? this.purchasesCategories,
    );
  }
}

class Business {
  const Business({
    required this.id,
    required this.name,
    required this.category,
    required this.type,
    required this.description,
    required this.location,
    required this.image,
    required this.phone,
    required this.deliveryOptions,
    required this.rating,
    required this.productsCount,
    required this.connected,
    required this.priorityTag,
  });

  final String id;
  final String name;
  final String category;
  final String type;
  final String description;
  final String location;
  final String image;
  final String phone;
  final List<String> deliveryOptions;
  final double rating;
  final int productsCount;
  final bool connected;
  final String priorityTag;

  Business copyWith({
    String? name,
    String? category,
    String? type,
    String? description,
    String? location,
    String? image,
    String? phone,
    List<String>? deliveryOptions,
    double? rating,
    int? productsCount,
    bool? connected,
    String? priorityTag,
  }) {
    return Business(
      id: id,
      name: name ?? this.name,
      category: category ?? this.category,
      type: type ?? this.type,
      description: description ?? this.description,
      location: location ?? this.location,
      image: image ?? this.image,
      phone: phone ?? this.phone,
      deliveryOptions: deliveryOptions ?? this.deliveryOptions,
      rating: rating ?? this.rating,
      productsCount: productsCount ?? this.productsCount,
      connected: connected ?? this.connected,
      priorityTag: priorityTag ?? this.priorityTag,
    );
  }
}

class Product {
  const Product({
    required this.id,
    required this.name,
    required this.price,
    required this.description,
    required this.image,
    required this.businessId,
    required this.category,
    required this.inventory,
    required this.featured,
    required this.shareable,
  });

  final String id;
  final String name;
  final double price;
  final String description;
  final String image;
  final String businessId;
  final String category;
  final int inventory;
  final bool featured;
  final bool shareable;

  Product copyWith({
    String? name,
    double? price,
    String? description,
    String? image,
    String? businessId,
    String? category,
    int? inventory,
    bool? featured,
    bool? shareable,
  }) {
    return Product(
      id: id,
      name: name ?? this.name,
      price: price ?? this.price,
      description: description ?? this.description,
      image: image ?? this.image,
      businessId: businessId ?? this.businessId,
      category: category ?? this.category,
      inventory: inventory ?? this.inventory,
      featured: featured ?? this.featured,
      shareable: shareable ?? this.shareable,
    );
  }
}

class ConnectionRequest {
  const ConnectionRequest({
    required this.id,
    required this.business,
    required this.message,
    required this.date,
    required this.received,
  });

  final String id;
  final Business business;
  final String message;
  final DateTime date;
  final bool received;
}

class LeadOpportunity {
  const LeadOpportunity({
    required this.id,
    required this.title,
    required this.company,
    required this.contact,
    required this.email,
    required this.value,
    required this.stage,
    required this.nextStep,
    required this.createdAt,
    required this.note,
    required this.avatar,
  });

  final String id;
  final String title;
  final String company;
  final String contact;
  final String email;
  final double value;
  final LeadStage stage;
  final String nextStep;
  final DateTime createdAt;
  final String note;
  final String avatar;

  LeadOpportunity copyWith({
    String? title,
    String? company,
    String? contact,
    String? email,
    double? value,
    LeadStage? stage,
    String? nextStep,
    DateTime? createdAt,
    String? note,
    String? avatar,
  }) {
    return LeadOpportunity(
      id: id,
      title: title ?? this.title,
      company: company ?? this.company,
      contact: contact ?? this.contact,
      email: email ?? this.email,
      value: value ?? this.value,
      stage: stage ?? this.stage,
      nextStep: nextStep ?? this.nextStep,
      createdAt: createdAt ?? this.createdAt,
      note: note ?? this.note,
      avatar: avatar ?? this.avatar,
    );
  }
}

class ContentPiece {
  const ContentPiece({
    required this.id,
    required this.title,
    required this.type,
    required this.status,
    required this.summary,
    required this.thumbnail,
    required this.channels,
    required this.views,
    required this.shares,
    required this.lastEdited,
  });

  final String id;
  final String title;
  final String type;
  final ContentStatus status;
  final String summary;
  final String thumbnail;
  final List<String> channels;
  final int views;
  final int shares;
  final DateTime lastEdited;

  ContentPiece copyWith({
    String? title,
    String? type,
    ContentStatus? status,
    String? summary,
    String? thumbnail,
    List<String>? channels,
    int? views,
    int? shares,
    DateTime? lastEdited,
  }) {
    return ContentPiece(
      id: id,
      title: title ?? this.title,
      type: type ?? this.type,
      status: status ?? this.status,
      summary: summary ?? this.summary,
      thumbnail: thumbnail ?? this.thumbnail,
      channels: channels ?? this.channels,
      views: views ?? this.views,
      shares: shares ?? this.shares,
      lastEdited: lastEdited ?? this.lastEdited,
    );
  }
}

class MessageBubble {
  const MessageBubble({
    required this.id,
    required this.text,
    required this.isMine,
    required this.sentAt,
  });

  final String id;
  final String text;
  final bool isMine;
  final DateTime sentAt;
}

class ConversationThread {
  const ConversationThread({
    required this.id,
    required this.business,
    required this.subject,
    required this.preview,
    required this.updatedAt,
    required this.unreadCount,
    required this.folder,
    required this.messages,
    this.activeUntil,
  });

  final String id;
  final Business business;
  final String subject;
  final String preview;
  final DateTime updatedAt;
  final int unreadCount;
  final ThreadFolder folder;
  final DateTime? activeUntil;
  final List<MessageBubble> messages;

  ConversationThread copyWith({
    Business? business,
    String? subject,
    String? preview,
    DateTime? updatedAt,
    int? unreadCount,
    ThreadFolder? folder,
    DateTime? activeUntil,
    List<MessageBubble>? messages,
  }) {
    return ConversationThread(
      id: id,
      business: business ?? this.business,
      subject: subject ?? this.subject,
      preview: preview ?? this.preview,
      updatedAt: updatedAt ?? this.updatedAt,
      unreadCount: unreadCount ?? this.unreadCount,
      folder: folder ?? this.folder,
      activeUntil: activeUntil ?? this.activeUntil,
      messages: messages ?? this.messages,
    );
  }
}

class CallLog {
  const CallLog({
    required this.id,
    required this.business,
    required this.time,
    required this.inApp,
    required this.incoming,
  });

  final String id;
  final Business business;
  final DateTime time;
  final bool inApp;
  final bool incoming;
}

class SharedContact {
  const SharedContact({
    required this.id,
    required this.name,
    required this.company,
    required this.avatar,
    required this.sharedItems,
    required this.lastShared,
    required this.types,
  });

  final String id;
  final String name;
  final String company;
  final String avatar;
  final int sharedItems;
  final DateTime lastShared;
  final List<String> types;
}

class NotificationEntry {
  const NotificationEntry({
    required this.id,
    required this.title,
    required this.body,
    required this.time,
    required this.isRead,
    required this.color,
  });

  final String id;
  final String title;
  final String body;
  final DateTime time;
  final bool isRead;
  final Color color;

  NotificationEntry copyWith({
    String? title,
    String? body,
    DateTime? time,
    bool? isRead,
    Color? color,
  }) {
    return NotificationEntry(
      id: id,
      title: title ?? this.title,
      body: body ?? this.body,
      time: time ?? this.time,
      isRead: isRead ?? this.isRead,
      color: color ?? this.color,
    );
  }
}

class PaymentMethod {
  const PaymentMethod({
    required this.id,
    required this.brand,
    required this.label,
    required this.last4,
    required this.expiry,
    required this.isDefault,
    required this.color,
  });

  final String id;
  final String brand;
  final String label;
  final String last4;
  final String expiry;
  final bool isDefault;
  final Color color;

  PaymentMethod copyWith({
    String? brand,
    String? label,
    String? last4,
    String? expiry,
    bool? isDefault,
    Color? color,
  }) {
    return PaymentMethod(
      id: id,
      brand: brand ?? this.brand,
      label: label ?? this.label,
      last4: last4 ?? this.last4,
      expiry: expiry ?? this.expiry,
      isDefault: isDefault ?? this.isDefault,
      color: color ?? this.color,
    );
  }
}

class SubscriptionPlan {
  const SubscriptionPlan({
    required this.id,
    required this.name,
    required this.price,
    required this.summary,
    required this.features,
    required this.badge,
  });

  final String id;
  final String name;
  final double price;
  final String summary;
  final List<String> features;
  final String badge;
}

class SupportTopic {
  const SupportTopic({
    required this.id,
    required this.question,
    required this.answer,
  });

  final String id;
  final String question;
  final String answer;
}

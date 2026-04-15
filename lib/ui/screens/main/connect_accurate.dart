import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../../core/app_theme.dart';
import '../../../data/models.dart';
import '../../../state/app_state.dart';
import '../../widgets/app_widgets.dart';
import 'management_screens.dart';
import 'messages_accurate.dart';

class AccurateConnectScreen extends StatefulWidget {
  const AccurateConnectScreen({super.key});

  @override
  State<AccurateConnectScreen> createState() => _AccurateConnectScreenState();
}

class _AccurateConnectScreenState extends State<AccurateConnectScreen> {
  final _searchController = TextEditingController();
  SearchMode _mode = SearchMode.businesses;
  String _location = 'All';
  String _category = 'All';
  String _type = 'All';
  String _delivery = 'All';

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  Future<void> _showCallDialog(BuildContext context, Business business) async {
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Choose Call Option'),
        content: const Text('Select how you want to call this business.'),
        actions: [
          TextButton(
            onPressed: () {
              context.read<AppState>().startCall(business, inApp: true);
              Navigator.of(context).pop();
            },
            child: const Text('MyTelephone'),
          ),
          FilledButton(
            onPressed: () {
              context.read<AppState>().startCall(business, inApp: false);
              Navigator.of(context).pop();
            },
            child: const Text('Phone'),
          ),
        ],
      ),
    );
  }

  Future<void> _showMessageDialog(
    BuildContext context,
    Business business,
  ) async {
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Choose Message Option'),
        content: const Text('Select how you want to message this business.'),
        actions: [
          TextButton(
            onPressed: () {
              Navigator.of(context).pop();
              final thread = context.read<AppState>().ensureThreadForBusiness(
                business,
              );
              pushPage(context, ChatScreen(threadId: thread.id));
            },
            child: const Text('MyTelephone'),
          ),
          FilledButton(
            onPressed: () {
              Navigator.of(context).pop();
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  content: Text('Opening WhatsApp for ${business.name}...'),
                ),
              );
            },
            child: const Text('WhatsApp'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final locations = [
      'All',
      ...{...appState.businesses.map((item) => item.location)},
    ];
    final categories = ['All', ...appState.allCategories];
    final types = [
      'All',
      ...{...appState.businesses.map((item) => item.type)},
    ];
    final deliveries = [
      'All',
      ...{...appState.businesses.expand((item) => item.deliveryOptions)},
    ];
    final query = _searchController.text.toLowerCase();

    final businesses = appState.businesses.where((business) {
      final matchesSearch =
          business.name.toLowerCase().contains(query) ||
          business.category.toLowerCase().contains(query) ||
          business.location.toLowerCase().contains(query);
      final matchesLocation =
          _location == 'All' || business.location == _location;
      final matchesCategory =
          _category == 'All' || business.category == _category;
      final matchesType = _type == 'All' || business.type == _type;
      final matchesDelivery =
          _delivery == 'All' || business.deliveryOptions.contains(_delivery);
      return matchesSearch &&
          matchesLocation &&
          matchesCategory &&
          matchesType &&
          matchesDelivery;
    }).toList();

    final products = appState.myProducts.where((product) {
      final matchesSearch =
          product.name.toLowerCase().contains(query) ||
          product.description.toLowerCase().contains(query);
      final matchesCategory =
          _category == 'All' || product.category == _category;
      return matchesSearch && matchesCategory;
    }).toList();

    return PageContainer(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SurfaceCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      height: 52,
                      width: 52,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(18),
                        gradient: AppColors.brandGradient,
                      ),
                      child: const Icon(
                        Icons.auto_awesome_rounded,
                        color: Colors.white,
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'MyTelephone',
                            style: Theme.of(context).textTheme.headlineSmall
                                ?.copyWith(fontWeight: FontWeight.w800),
                          ),
                          Text(
                            'Connect with businesses worldwide',
                            style: Theme.of(context).textTheme.bodyMedium
                                ?.copyWith(color: AppColors.muted),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 18),
                Row(
                  children: [
                    GestureDetector(
                      onTap: () {
                        setState(() {
                          _mode = _mode == SearchMode.businesses
                              ? SearchMode.products
                              : SearchMode.businesses;
                        });
                      },
                      child: AnimatedContainer(
                        duration: const Duration(milliseconds: 220),
                        height: 26,
                        width: 50,
                        padding: const EdgeInsets.all(3),
                        decoration: BoxDecoration(
                          color: _mode == SearchMode.products
                              ? AppColors.secondary
                              : const Color(0xFFD1D5DB),
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Align(
                          alignment: _mode == SearchMode.products
                              ? Alignment.centerRight
                              : Alignment.centerLeft,
                          child: Container(
                            height: 20,
                            width: 20,
                            decoration: const BoxDecoration(
                              color: Colors.white,
                              shape: BoxShape.circle,
                            ),
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: SearchTextField(
                        controller: _searchController,
                        hintText: _mode == SearchMode.businesses
                            ? 'Search businesses, phone no....'
                            : 'Search products...',
                        onChanged: (_) => setState(() {}),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 14),
                LayoutBuilder(
                  builder: (context, constraints) {
                    final locationField = DropdownButtonFormField<String>(
                      initialValue: _location,
                      items: locations
                          .map(
                            (location) => DropdownMenuItem(
                              value: location,
                              child: Text(location),
                            ),
                          )
                          .toList(),
                      onChanged: (value) =>
                          setState(() => _location = value ?? 'All'),
                      decoration: InputDecoration(
                        filled: true,
                        fillColor: AppColors.primary,
                        prefixIcon: const Icon(
                          Icons.location_on_outlined,
                          color: Colors.white,
                        ),
                        border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(18),
                          borderSide: BorderSide.none,
                        ),
                        enabledBorder: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(18),
                          borderSide: BorderSide.none,
                        ),
                      ),
                      iconEnabledColor: Colors.white,
                      style: const TextStyle(
                        color: Colors.white,
                        fontWeight: FontWeight.w700,
                      ),
                    );

                    final filterButton = ElevatedButton.icon(
                      onPressed: () => showModalBottomSheet<void>(
                        context: context,
                        useSafeArea: true,
                        isScrollControlled: true,
                        builder: (context) => StatefulBuilder(
                          builder: (context, setModalState) => Padding(
                            padding: const EdgeInsets.all(20),
                            child: Column(
                              mainAxisSize: MainAxisSize.min,
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  'Filters',
                                  style: Theme.of(context)
                                      .textTheme
                                      .headlineSmall
                                      ?.copyWith(fontWeight: FontWeight.w800),
                                ),
                                const SizedBox(height: 16),
                                _InlineFilterGroup(
                                  title: 'Business Type',
                                  options: types,
                                  selected: _type,
                                  onSelected: (value) =>
                                      setModalState(() => _type = value),
                                ),
                                const SizedBox(height: 16),
                                _InlineFilterGroup(
                                  title: 'Category',
                                  options: categories,
                                  selected: _category,
                                  onSelected: (value) =>
                                      setModalState(() => _category = value),
                                ),
                                const SizedBox(height: 16),
                                _InlineFilterGroup(
                                  title: 'Delivery',
                                  options: deliveries,
                                  selected: _delivery,
                                  onSelected: (value) =>
                                      setModalState(() => _delivery = value),
                                ),
                                const SizedBox(height: 18),
                                Row(
                                  children: [
                                    Expanded(
                                      child: OutlinedButton(
                                        onPressed: () {
                                          setState(() {
                                            _type = 'All';
                                            _category = 'All';
                                            _delivery = 'All';
                                          });
                                          Navigator.of(context).pop();
                                        },
                                        child: const Text('Clear All'),
                                      ),
                                    ),
                                    const SizedBox(width: 12),
                                    Expanded(
                                      child: ElevatedButton(
                                        onPressed: () {
                                          setState(() {});
                                          Navigator.of(context).pop();
                                        },
                                        child: const Text('Apply Filters'),
                                      ),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                          ),
                        ),
                      ),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: const Color(0xFF1E3A8A),
                      ),
                      icon: const Icon(Icons.filter_alt_outlined),
                      label: const Text('Filter'),
                    );

                    if (constraints.maxWidth < 560) {
                      return Column(
                        children: [
                          locationField,
                          const SizedBox(height: 12),
                          SizedBox(width: double.infinity, child: filterButton),
                        ],
                      );
                    }

                    return Row(
                      children: [
                        Expanded(child: locationField),
                        const SizedBox(width: 12),
                        Expanded(child: filterButton),
                      ],
                    );
                  },
                ),
                const SizedBox(height: 14),
                Wrap(
                  spacing: 10,
                  runSpacing: 10,
                  children: [
                    FilledButton.tonalIcon(
                      onPressed: () =>
                          pushPage(context, const ProductEditorScreen()),
                      icon: const Icon(Icons.playlist_add_rounded),
                      label: const Text('Add listing'),
                    ),
                    FilledButton.tonalIcon(
                      onPressed: () =>
                          pushPage(context, const CategoriesScreen()),
                      icon: const Icon(Icons.category_outlined),
                      label: const Text('Categories'),
                    ),
                    FilledButton.tonalIcon(
                      onPressed: () =>
                          pushPage(context, const AccurateMessagesScreen()),
                      icon: const Icon(Icons.chat_bubble_outline_rounded),
                      label: const Text('Messages'),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          if (_mode == SearchMode.businesses) ...[
            _AccurateSection(
              title: 'Recommended For You',
              subtitle:
                  'Business cards with connect, call, and message actions.',
              child: _AccurateBusinessGrid(
                businesses: businesses.take(4).toList(),
                onCall: (business) => _showCallDialog(context, business),
                onMessage: (business) => _showMessageDialog(context, business),
              ),
            ),
            if (businesses.skip(4).isNotEmpty) ...[
              const SizedBox(height: 20),
              _AccurateSection(
                title: 'Recommended Connections',
                subtitle:
                    'Additional matching businesses from your current filters.',
                child: _AccurateBusinessGrid(
                  businesses: businesses.skip(4).take(4).toList(),
                  onCall: (business) => _showCallDialog(context, business),
                  onMessage: (business) =>
                      _showMessageDialog(context, business),
                ),
              ),
            ],
          ] else
            _AccurateSection(
              title: 'Recommended Listings',
              subtitle:
                  'Searchable product cards with full detail and edit flow.',
              child: _AccurateListingGrid(products: products),
            ),
        ],
      ),
    );
  }
}

class _AccurateSection extends StatelessWidget {
  const _AccurateSection({
    required this.title,
    required this.subtitle,
    required this.child,
  });

  final String title;
  final String subtitle;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return SurfaceCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: Theme.of(
              context,
            ).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 8),
          Text(
            subtitle,
            style: Theme.of(
              context,
            ).textTheme.bodyMedium?.copyWith(color: AppColors.muted),
          ),
          const SizedBox(height: 18),
          child,
        ],
      ),
    );
  }
}

class _InlineFilterGroup extends StatelessWidget {
  const _InlineFilterGroup({
    required this.title,
    required this.options,
    required this.selected,
    required this.onSelected,
  });

  final String title;
  final List<String> options;
  final String selected;
  final ValueChanged<String> onSelected;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(title, style: const TextStyle(fontWeight: FontWeight.w700)),
        const SizedBox(height: 10),
        Wrap(
          spacing: 10,
          runSpacing: 10,
          children: options
              .map(
                (option) => InkWell(
                  onTap: () => onSelected(option),
                  child: StatusPill(
                    label: option,
                    color: AppColors.primary,
                    selected: option == selected,
                  ),
                ),
              )
              .toList(),
        ),
      ],
    );
  }
}

class _AccurateBusinessGrid extends StatelessWidget {
  const _AccurateBusinessGrid({
    required this.businesses,
    required this.onCall,
    required this.onMessage,
  });

  final List<Business> businesses;
  final ValueChanged<Business> onCall;
  final ValueChanged<Business> onMessage;

  @override
  Widget build(BuildContext context) {
    if (businesses.isEmpty) {
      return const EmptyState(
        icon: Icons.search_off_rounded,
        title: 'No businesses found',
        subtitle: 'Try another search or reset the active filters.',
      );
    }

    return LayoutBuilder(
      builder: (context, constraints) {
        final crossAxisCount = constraints.maxWidth > 980
            ? 3
            : constraints.maxWidth > 360
            ? 2
            : 1;
        return GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: businesses.length,
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: crossAxisCount,
            crossAxisSpacing: 16,
            mainAxisSpacing: 16,
            childAspectRatio: constraints.maxWidth > 800 ? 0.82 : 0.74,
          ),
          itemBuilder: (context, index) => _AccurateBusinessCard(
            business: businesses[index],
            onCall: onCall,
            onMessage: onMessage,
          ),
        );
      },
    );
  }
}

class _AccurateBusinessCard extends StatelessWidget {
  const _AccurateBusinessCard({
    required this.business,
    required this.onCall,
    required this.onMessage,
  });

  final Business business;
  final ValueChanged<Business> onCall;
  final ValueChanged<Business> onMessage;

  @override
  Widget build(BuildContext context) {
    return SurfaceCard(
      padding: EdgeInsets.zero,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AsyncImage(
            url: business.image,
            height: 144,
            width: double.infinity,
            borderRadius: const BorderRadius.vertical(top: Radius.circular(28)),
          ),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  business.name,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.w800,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  business.category,
                  style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                    color: AppColors.muted,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                if (business.type.isNotEmpty)
                  Text(
                    business.type,
                    style: Theme.of(
                      context,
                    ).textTheme.bodySmall?.copyWith(color: AppColors.muted),
                  ),
                const SizedBox(height: 12),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 12,
                    vertical: 10,
                  ),
                  decoration: BoxDecoration(
                    color: const Color(0xFFEFF6FF),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Row(
                    children: [
                      const Icon(
                        Icons.location_on_outlined,
                        size: 16,
                        color: Color(0xFF2563EB),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          business.location,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: Theme.of(context).textTheme.bodySmall
                              ?.copyWith(
                                color: const Color(0xFF1D4ED8),
                                fontWeight: FontWeight.w700,
                              ),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: ElevatedButton(
                        onPressed: () {
                          context.read<AppState>().toggleBusinessConnection(
                            business.id,
                          );
                        },
                        style: ElevatedButton.styleFrom(
                          minimumSize: const Size(0, 42),
                          padding: EdgeInsets.zero,
                          backgroundColor: const Color(0xFF2563EB),
                        ),
                        child: Icon(
                          business.connected
                              ? Icons.person_add_disabled_rounded
                              : Icons.person_add_alt_1_rounded,
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: ElevatedButton(
                        onPressed: () => onCall(business),
                        style: ElevatedButton.styleFrom(
                          minimumSize: const Size(0, 42),
                          padding: EdgeInsets.zero,
                          backgroundColor: const Color(0xFF16A34A),
                        ),
                        child: const Icon(Icons.call_outlined),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: ElevatedButton(
                        onPressed: () => onMessage(business),
                        style: ElevatedButton.styleFrom(
                          minimumSize: const Size(0, 42),
                          padding: EdgeInsets.zero,
                          backgroundColor: const Color(0xFF7C3AED),
                        ),
                        child: const Icon(Icons.chat_bubble_outline_rounded),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _AccurateListingGrid extends StatelessWidget {
  const _AccurateListingGrid({required this.products});

  final List<Product> products;

  @override
  Widget build(BuildContext context) {
    if (products.isEmpty) {
      return const EmptyState(
        icon: Icons.inventory_2_outlined,
        title: 'No listings found',
        subtitle: 'Try another category or add a new listing.',
      );
    }

    return LayoutBuilder(
      builder: (context, constraints) {
        final crossAxisCount = constraints.maxWidth > 900
            ? 3
            : constraints.maxWidth > 420
            ? 2
            : 1;
        return GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: products.length,
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: crossAxisCount,
            crossAxisSpacing: 16,
            mainAxisSpacing: 16,
            childAspectRatio: 0.84,
          ),
          itemBuilder: (context, index) {
            final product = products[index];
            return SurfaceCard(
              onTap: () =>
                  pushPage(context, ProductDetailScreen(productId: product.id)),
              padding: EdgeInsets.zero,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  AsyncImage(
                    url: product.image,
                    height: 164,
                    width: double.infinity,
                    borderRadius: const BorderRadius.vertical(
                      top: Radius.circular(28),
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        StatusPill(
                          label: product.category,
                          color: AppColors.secondary,
                        ),
                        const SizedBox(height: 10),
                        Text(
                          product.name,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: Theme.of(context).textTheme.titleMedium
                              ?.copyWith(fontWeight: FontWeight.w800),
                        ),
                        const SizedBox(height: 8),
                        Text(
                          formatMoney(product.price),
                          style: Theme.of(context).textTheme.titleLarge
                              ?.copyWith(fontWeight: FontWeight.w800),
                        ),
                        const SizedBox(height: 8),
                        Text(
                          product.description,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: Theme.of(context).textTheme.bodySmall
                              ?.copyWith(color: AppColors.muted),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            );
          },
        );
      },
    );
  }
}

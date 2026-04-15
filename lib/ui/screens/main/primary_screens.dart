import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../../core/app_theme.dart';
import '../../../data/models.dart';
import '../../../state/app_state.dart';
import '../../widgets/app_widgets.dart';
import '../settings/settings_screens.dart';
import 'management_screens.dart';

class ConnectScreen extends StatefulWidget {
  const ConnectScreen({super.key});

  @override
  State<ConnectScreen> createState() => _ConnectScreenState();
}

class _ConnectScreenState extends State<ConnectScreen> {
  final _searchController = TextEditingController();
  SearchMode _mode = SearchMode.businesses;
  String _location = 'All';
  String _category = 'All';

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final locations = [
      'All',
      ...{...appState.businesses.map((item) => item.location)},
    ];
    final categories = ['All', ...appState.allCategories];
    final query = _searchController.text.trim().toLowerCase();

    final filteredBusinesses = appState.businesses.where((business) {
      final matchesQuery =
          business.name.toLowerCase().contains(query) ||
          business.category.toLowerCase().contains(query) ||
          business.location.toLowerCase().contains(query) ||
          business.type.toLowerCase().contains(query);
      final matchesLocation =
          _location == 'All' || business.location == _location;
      final matchesCategory =
          _category == 'All' || business.category == _category;
      return matchesQuery && matchesLocation && matchesCategory;
    }).toList();

    final filteredProducts = appState.myProducts.where((product) {
      final matchesQuery =
          product.name.toLowerCase().contains(query) ||
          product.description.toLowerCase().contains(query);
      final matchesCategory =
          _category == 'All' || product.category == _category;
      return matchesQuery && matchesCategory;
    }).toList();

    return PageContainer(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AnimatedEntrance(
            child: SurfaceCard(
              padding: const EdgeInsets.all(24),
              color: const Color(0xFF0F172A),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Container(
                        height: 58,
                        width: 58,
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(18),
                          gradient: AppColors.brandGradient,
                        ),
                        child: const Icon(
                          Icons.hub_rounded,
                          color: Colors.white,
                          size: 28,
                        ),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'MyTelephone',
                              style: Theme.of(context).textTheme.headlineSmall
                                  ?.copyWith(
                                    color: Colors.white,
                                    fontWeight: FontWeight.w800,
                                  ),
                            ),
                            Text(
                              'Responsive discovery, listings, chats, and categories',
                              style: Theme.of(context).textTheme.bodyMedium
                                  ?.copyWith(color: Colors.white70),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),
                  Text(
                    'Search businesses, browse live categories, add listings, and open working dummy conversations from one home screen.',
                    style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                      color: Colors.white70,
                      height: 1.6,
                    ),
                  ),
                  const SizedBox(height: 20),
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
                            pushPage(context, const ConversationsScreen()),
                        icon: const Icon(Icons.forum_outlined),
                        label: const Text('Dummy chat'),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),
                  LayoutBuilder(
                    builder: (context, constraints) {
                      final searchField = SearchTextField(
                        controller: _searchController,
                        hintText: _mode == SearchMode.businesses
                            ? 'Search businesses'
                            : 'Search listings',
                        onChanged: (_) => setState(() {}),
                      );
                      final modeSwitch = SingleChildScrollView(
                        scrollDirection: Axis.horizontal,
                        child: SegmentedButton<SearchMode>(
                          showSelectedIcon: false,
                          segments: const [
                            ButtonSegment<SearchMode>(
                              value: SearchMode.businesses,
                              icon: Icon(Icons.apartment_rounded),
                              label: Text('Businesses'),
                            ),
                            ButtonSegment<SearchMode>(
                              value: SearchMode.products,
                              icon: Icon(Icons.inventory_2_outlined),
                              label: Text('Listings'),
                            ),
                          ],
                          selected: {_mode},
                          onSelectionChanged: (selection) =>
                              setState(() => _mode = selection.first),
                        ),
                      );
                      if (constraints.maxWidth < 760) {
                        return Column(
                          children: [
                            searchField,
                            const SizedBox(height: 12),
                            Align(
                              alignment: Alignment.centerLeft,
                              child: modeSwitch,
                            ),
                          ],
                        );
                      }
                      return Row(
                        children: [
                          Expanded(child: searchField),
                          const SizedBox(width: 12),
                          modeSwitch,
                        ],
                      );
                    },
                  ),
                  const SizedBox(height: 16),
                  Text(
                    'Location',
                    style: Theme.of(context).textTheme.bodySmall?.copyWith(
                      color: Colors.white70,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 10,
                    runSpacing: 10,
                    children: locations
                        .take(6)
                        .map(
                          (location) => InkWell(
                            onTap: () => setState(() => _location = location),
                            borderRadius: BorderRadius.circular(999),
                            child: StatusPill(
                              label: location,
                              color: AppColors.secondary,
                              selected: _location == location,
                            ),
                          ),
                        )
                        .toList(),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    'Category',
                    style: Theme.of(context).textTheme.bodySmall?.copyWith(
                      color: Colors.white70,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 10,
                    runSpacing: 10,
                    children: categories
                        .take(8)
                        .map(
                          (category) => InkWell(
                            onTap: () => setState(() => _category = category),
                            borderRadius: BorderRadius.circular(999),
                            child: StatusPill(
                              label: category,
                              color: AppColors.accent,
                              selected: _category == category,
                            ),
                          ),
                        )
                        .toList(),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 20),
          _SectionBlock(
            title: 'Browse categories',
            subtitle:
                'All categories are wired to search, listing creation, and filtering.',
            action: FilledButton.tonal(
              onPressed: () => pushPage(context, const CategoriesScreen()),
              child: const Text('View all'),
            ),
            child: Wrap(
              spacing: 12,
              runSpacing: 12,
              children: appState.allCategories
                  .take(10)
                  .map(
                    (category) => InkWell(
                      onTap: () => setState(() => _category = category),
                      borderRadius: BorderRadius.circular(999),
                      child: StatusPill(
                        label: category,
                        color: AppColors.primary,
                        selected: _category == category,
                      ),
                    ),
                  )
                  .toList(),
            ),
          ),
          const SizedBox(height: 20),
          if (_mode == SearchMode.businesses) ...[
            _SectionBlock(
              title: 'Recommended connections',
              subtitle:
                  'Businesses ranked by fit, delivery, and category alignment.',
              action: FilledButton.tonal(
                onPressed: () => pushPage(context, const NetworkScreen()),
                child: const Text('View all'),
              ),
              child: _BusinessGrid(
                businesses: filteredBusinesses.take(4).toList(),
              ),
            ),
            const SizedBox(height: 20),
            _SectionBlock(
              title: 'Sell to',
              subtitle: 'High-intent buyer accounts that match your listings.',
              action: FilledButton.tonal(
                onPressed: () => pushPage(context, const NetworkScreen()),
                child: const Text('View all'),
              ),
              child: _BusinessGrid(
                businesses: filteredBusinesses.skip(2).take(4).toList(),
              ),
            ),
          ] else ...[
            _SectionBlock(
              title: 'Listings',
              subtitle:
                  'Responsive product cards with edit, detail, and add-listing flows.',
              action: Wrap(
                spacing: 10,
                runSpacing: 10,
                children: [
                  FilledButton.tonal(
                    onPressed: () => pushPage(context, const ProductsScreen()),
                    child: const Text('View all'),
                  ),
                  FilledButton.tonal(
                    onPressed: () =>
                        pushPage(context, const ProductEditorScreen()),
                    child: const Text('Add listing'),
                  ),
                ],
              ),
              child: _ListingGrid(products: filteredProducts),
            ),
          ],
        ],
      ),
    );
  }
}

class NetworkScreen extends StatefulWidget {
  const NetworkScreen({super.key});

  @override
  State<NetworkScreen> createState() => _NetworkScreenState();
}

class _NetworkScreenState extends State<NetworkScreen> {
  final _searchController = TextEditingController();
  String _folder = 'All';

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final folders = ['All', 'Buyers', 'Sellers', 'Requests'];
    List<Business> businesses = switch (_folder) {
      'Buyers' => appState.buyersNetwork,
      'Sellers' => appState.sellersNetwork,
      _ => appState.connectedBusinesses,
    };
    final query = _searchController.text.toLowerCase();
    businesses = businesses
        .where(
          (business) =>
              business.name.toLowerCase().contains(query) ||
              business.category.toLowerCase().contains(query) ||
              business.location.toLowerCase().contains(query),
        )
        .toList();

    return PageContainer(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AnimatedEntrance(
            child: LayoutBuilder(
              builder: (context, constraints) {
                final connectionTile = MetricTile(
                  label: 'Connections',
                  value: '${appState.connectedBusinesses.length}',
                  color: const Color(0xFF5B4CF0),
                  icon: Icons.groups_rounded,
                );
                final pendingTile = MetricTile(
                  label: 'Pending',
                  value: '${appState.receivedRequests.length}',
                  color: const Color(0xFF0EA5E9),
                  icon: Icons.schedule_rounded,
                );
                if (constraints.maxWidth < 640) {
                  return Column(
                    children: [
                      connectionTile,
                      const SizedBox(height: 14),
                      pendingTile,
                    ],
                  );
                }
                return Row(
                  children: [
                    Expanded(child: connectionTile),
                    const SizedBox(width: 14),
                    Expanded(child: pendingTile),
                  ],
                );
              },
            ),
          ),
          const SizedBox(height: 20),
          SurfaceCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const SectionHeading(
                  title: 'Network',
                  subtitle:
                      'Accepted connections, segmented folders, and working request actions.',
                ),
                const SizedBox(height: 18),
                SearchTextField(
                  controller: _searchController,
                  hintText: 'Search connections',
                  onChanged: (_) => setState(() {}),
                ),
                const SizedBox(height: 14),
                Wrap(
                  spacing: 10,
                  runSpacing: 10,
                  children: folders
                      .map(
                        (folder) => InkWell(
                          onTap: () => setState(() => _folder = folder),
                          borderRadius: BorderRadius.circular(999),
                          child: StatusPill(
                            label: folder,
                            color: AppColors.primary,
                            selected: _folder == folder,
                          ),
                        ),
                      )
                      .toList(),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          if (_folder == 'Requests')
            Column(
              children: [
                ...appState.receivedRequests.map(
                  (request) => Padding(
                    padding: const EdgeInsets.only(bottom: 14),
                    child: SurfaceCard(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            request.business.name,
                            style: Theme.of(context).textTheme.titleLarge
                                ?.copyWith(fontWeight: FontWeight.w700),
                          ),
                          const SizedBox(height: 6),
                          Text(
                            request.message,
                            style: Theme.of(context).textTheme.bodyMedium
                                ?.copyWith(color: AppColors.muted),
                          ),
                          const SizedBox(height: 14),
                          LayoutBuilder(
                            builder: (context, constraints) {
                              final decline = OutlinedButton(
                                onPressed: () => context
                                    .read<AppState>()
                                    .declineRequest(request.id),
                                child: const Text('Decline'),
                              );
                              final accept = ElevatedButton(
                                onPressed: () => context
                                    .read<AppState>()
                                    .acceptRequest(request.id),
                                child: const Text('Accept'),
                              );
                              if (constraints.maxWidth < 420) {
                                return Column(
                                  children: [
                                    SizedBox(
                                      width: double.infinity,
                                      child: decline,
                                    ),
                                    const SizedBox(height: 10),
                                    SizedBox(
                                      width: double.infinity,
                                      child: accept,
                                    ),
                                  ],
                                );
                              }
                              return Row(
                                children: [
                                  Expanded(child: decline),
                                  const SizedBox(width: 12),
                                  Expanded(child: accept),
                                ],
                              );
                            },
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
                ...appState.sentRequests.map(
                  (request) => Padding(
                    padding: const EdgeInsets.only(bottom: 14),
                    child: SurfaceCard(
                      color: const Color(0xFFF8FAFC),
                      child: ListTile(
                        contentPadding: EdgeInsets.zero,
                        title: Text(request.business.name),
                        subtitle: Text(
                          'Sent - ${formatShortDate(request.date)}',
                        ),
                        trailing: const StatusPill(
                          label: 'Pending',
                          color: AppColors.warning,
                          selected: true,
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            )
          else if (businesses.isEmpty)
            const EmptyState(
              icon: Icons.groups_outlined,
              title: 'No connections found',
              subtitle: 'Try another folder or search term.',
            )
          else
            ...businesses.asMap().entries.map(
              (entry) => Padding(
                padding: const EdgeInsets.only(bottom: 14),
                child: AnimatedEntrance(
                  delay: entry.key * 30,
                  child: _BusinessListTile(business: entry.value),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class ConversationsScreen extends StatefulWidget {
  const ConversationsScreen({super.key});

  @override
  State<ConversationsScreen> createState() => _ConversationsScreenState();
}

class _ConversationsScreenState extends State<ConversationsScreen> {
  final _searchController = TextEditingController();
  String _folder = 'Inbox';

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final query = _searchController.text.toLowerCase();
    final threads = appState.threads.where((thread) {
      final folderMatches = switch (_folder) {
        'Active' => thread.folder == ThreadFolder.active,
        'Archived' => thread.folder == ThreadFolder.archived,
        _ => thread.folder == ThreadFolder.inbox,
      };
      final queryMatches =
          thread.business.name.toLowerCase().contains(query) ||
          thread.preview.toLowerCase().contains(query) ||
          thread.subject.toLowerCase().contains(query);
      return folderMatches && queryMatches;
    }).toList();

    return PageContainer(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AnimatedEntrance(
            child: SurfaceCard(
              color: AppColors.primary.withValues(alpha: 0.07),
              child: LayoutBuilder(
                builder: (context, constraints) {
                  final details = Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Conversation center',
                        style: Theme.of(context).textTheme.headlineSmall
                            ?.copyWith(fontWeight: FontWeight.w800),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        '${appState.activeConversationCount} active conversations - ${appState.callLogs.length} recent calls',
                        style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                          color: AppColors.muted,
                        ),
                      ),
                    ],
                  );
                  final callsButton = FilledButton.tonalIcon(
                    onPressed: () => setState(() => _folder = 'Calls'),
                    icon: const Icon(Icons.call_outlined),
                    label: const Text('Calls'),
                  );
                  if (constraints.maxWidth < 640) {
                    return Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        details,
                        const SizedBox(height: 14),
                        callsButton,
                      ],
                    );
                  }
                  return Row(
                    children: [
                      Expanded(child: details),
                      callsButton,
                    ],
                  );
                },
              ),
            ),
          ),
          const SizedBox(height: 20),
          SurfaceCard(
            child: Column(
              children: [
                SearchTextField(
                  controller: _searchController,
                  hintText: 'Search messages',
                  onChanged: (_) => setState(() {}),
                ),
                const SizedBox(height: 14),
                Wrap(
                  spacing: 10,
                  runSpacing: 10,
                  children: ['Inbox', 'Active', 'Calls', 'Archived']
                      .map(
                        (folder) => InkWell(
                          onTap: () => setState(() => _folder = folder),
                          borderRadius: BorderRadius.circular(999),
                          child: StatusPill(
                            label: folder,
                            color: folder == 'Calls'
                                ? AppColors.secondary
                                : AppColors.primary,
                            selected: _folder == folder,
                          ),
                        ),
                      )
                      .toList(),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          if (_folder == 'Calls')
            ...appState.callLogs.map(
              (log) => Padding(
                padding: const EdgeInsets.only(bottom: 14),
                child: SurfaceCard(
                  child: ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: CircleAvatar(
                      backgroundColor:
                          (log.inApp ? AppColors.primary : AppColors.secondary)
                              .withValues(alpha: 0.12),
                      child: Icon(
                        log.incoming
                            ? Icons.call_received_rounded
                            : Icons.call_made_rounded,
                        color: log.inApp
                            ? AppColors.primary
                            : AppColors.secondary,
                      ),
                    ),
                    title: Text(log.business.name),
                    subtitle: Text(
                      '${log.inApp ? 'In app' : 'Phone'} - ${formatShortDate(log.time)}',
                    ),
                  ),
                ),
              ),
            )
          else if (threads.isEmpty)
            const EmptyState(
              icon: Icons.forum_outlined,
              title: 'No conversations here',
              subtitle: 'Start a new chat from the home tab or switch folders.',
            )
          else
            ...threads.asMap().entries.map(
              (entry) => Padding(
                padding: const EdgeInsets.only(bottom: 14),
                child: AnimatedEntrance(
                  delay: entry.key * 30,
                  child: _ThreadCard(thread: entry.value),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class YouScreen extends StatelessWidget {
  const YouScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final profile = appState.currentUser;
    return PageContainer(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AnimatedEntrance(
            child: SurfaceCard(
              padding: EdgeInsets.zero,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  AsyncImage(
                    url: profile.banner,
                    height: 190,
                    width: double.infinity,
                    borderRadius: const BorderRadius.vertical(
                      top: Radius.circular(28),
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.all(24),
                    child: LayoutBuilder(
                      builder: (context, constraints) {
                        final details = Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Wrap(
                                spacing: 10,
                                runSpacing: 10,
                                children: [
                                  Text(
                                    profile.name,
                                    style: Theme.of(context)
                                        .textTheme
                                        .headlineSmall
                                        ?.copyWith(fontWeight: FontWeight.w800),
                                  ),
                                  StatusPill(
                                    label: profile.accountType.label,
                                    color:
                                        profile.accountType ==
                                            AccountType.business
                                        ? AppColors.primary
                                        : AppColors.secondary,
                                    selected: true,
                                  ),
                                ],
                              ),
                              const SizedBox(height: 6),
                              Text(
                                '${profile.company} - ${profile.location}',
                                style: Theme.of(context).textTheme.bodyMedium
                                    ?.copyWith(color: AppColors.muted),
                              ),
                            ],
                          ),
                        );
                        final editButton = FilledButton.tonal(
                          onPressed: () =>
                              pushPage(context, const EditProfileScreen()),
                          child: const Text('Edit'),
                        );
                        if (constraints.maxWidth < 640) {
                          return Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  CircleAvatar(
                                    radius: 36,
                                    backgroundImage: NetworkImage(
                                      profile.avatar,
                                    ),
                                  ),
                                  const SizedBox(width: 16),
                                  details,
                                ],
                              ),
                              const SizedBox(height: 16),
                              editButton,
                            ],
                          );
                        }
                        return Row(
                          children: [
                            CircleAvatar(
                              radius: 36,
                              backgroundImage: NetworkImage(profile.avatar),
                            ),
                            const SizedBox(width: 16),
                            details,
                            editButton,
                          ],
                        );
                      },
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 20),
          LayoutBuilder(
            builder: (context, constraints) {
              final tiles = [
                MetricTile(
                  label: 'Connections',
                  value: '${appState.connectedBusinesses.length}',
                  color: const Color(0xFF5B4CF0),
                  icon: Icons.groups_rounded,
                  onTap: () => pushPage(context, const NetworkScreen()),
                ),
                MetricTile(
                  label: 'Listings',
                  value: '${appState.myProducts.length}',
                  color: const Color(0xFF0EA5E9),
                  icon: Icons.inventory_2_outlined,
                  onTap: () => pushPage(context, const ProductsScreen()),
                ),
                MetricTile(
                  label: 'Leads',
                  value: '${appState.leads.length}',
                  color: const Color(0xFF10B981),
                  icon: Icons.trending_up_rounded,
                  onTap: () => pushPage(context, const LeadsScreen()),
                ),
              ];
              final crossAxisCount = constraints.maxWidth > 920
                  ? 3
                  : constraints.maxWidth > 620
                  ? 2
                  : 1;
              return GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: tiles.length,
                gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: crossAxisCount,
                  crossAxisSpacing: 14,
                  mainAxisSpacing: 14,
                  childAspectRatio: 1.35,
                ),
                itemBuilder: (context, index) => tiles[index],
              );
            },
          ),
          const SizedBox(height: 20),
          SurfaceCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const SectionHeading(
                  title: 'Manage',
                  subtitle:
                      'Jump into listings, categories, leads, and content.',
                ),
                const SizedBox(height: 18),
                Wrap(
                  spacing: 12,
                  runSpacing: 12,
                  children: [
                    _QuickAction(
                      label: 'Add Listing',
                      icon: Icons.playlist_add_rounded,
                      onTap: () =>
                          pushPage(context, const ProductEditorScreen()),
                    ),
                    _QuickAction(
                      label: 'Products',
                      icon: Icons.inventory_2_outlined,
                      onTap: () => pushPage(context, const ProductsScreen()),
                    ),
                    _QuickAction(
                      label: 'Categories',
                      icon: Icons.category_outlined,
                      onTap: () => pushPage(context, const CategoriesScreen()),
                    ),
                    _QuickAction(
                      label: 'Leads',
                      icon: Icons.trending_up_rounded,
                      onTap: () => pushPage(context, const LeadsScreen()),
                    ),
                    _QuickAction(
                      label: 'Content',
                      icon: Icons.auto_awesome_mosaic_outlined,
                      onTap: () => pushPage(context, const ContentHubScreen()),
                    ),
                    _QuickAction(
                      label: 'Shared',
                      icon: Icons.share_outlined,
                      onTap: () => pushPage(context, const SharedWithScreen()),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          _SectionBlock(
            title: 'Featured listings',
            subtitle: 'Your top catalog items, ready to open or edit.',
            action: FilledButton.tonal(
              onPressed: () => pushPage(context, const ProductsScreen()),
              child: const Text('View all'),
            ),
            child: Column(
              children: appState.featuredProducts
                  .map(
                    (product) => Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: SurfaceCard(
                        onTap: () => pushPage(
                          context,
                          ProductDetailScreen(productId: product.id),
                        ),
                        child: LayoutBuilder(
                          builder: (context, constraints) {
                            final image = AsyncImage(
                              url: product.image,
                              height: 84,
                              width: 84,
                            );
                            final content = Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    product.name,
                                    style: const TextStyle(
                                      fontWeight: FontWeight.w700,
                                    ),
                                  ),
                                  const SizedBox(height: 6),
                                  Text(
                                    product.category,
                                    style: Theme.of(
                                      context,
                                    ).textTheme.bodySmall,
                                  ),
                                ],
                              ),
                            );
                            final price = Text(formatMoney(product.price));
                            if (constraints.maxWidth < 420) {
                              return Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  image,
                                  const SizedBox(height: 12),
                                  Row(children: [content, price]),
                                ],
                              );
                            }
                            return Row(
                              children: [
                                image,
                                const SizedBox(width: 14),
                                content,
                                price,
                              ],
                            );
                          },
                        ),
                      ),
                    ),
                  )
                  .toList(),
            ),
          ),
        ],
      ),
    );
  }
}

class AccountScreen extends StatelessWidget {
  const AccountScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return PageContainer(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const AnimatedEntrance(
            child: SectionHeading(
              title: 'Account Settings',
              subtitle:
                  'Profile, billing, notifications, privacy, help, and terms.',
            ),
          ),
          const SizedBox(height: 20),
          _AccountTile(
            title: 'Edit Profile',
            subtitle: 'Update your business or user information',
            icon: Icons.person_outline_rounded,
            color: const Color(0xFF5B4CF0),
            onTap: () => pushPage(context, const EditProfileScreen()),
          ),
          _AccountTile(
            title: 'Subscription',
            subtitle: 'Manage your current plan',
            icon: Icons.workspace_premium_outlined,
            color: const Color(0xFF0EA5E9),
            onTap: () => pushPage(context, const SubscriptionScreen()),
          ),
          _AccountTile(
            title: 'Payment Methods',
            subtitle: 'Manage cards and payment options',
            icon: Icons.credit_card_outlined,
            color: const Color(0xFFF59E0B),
            onTap: () => pushPage(context, const PaymentMethodsScreen()),
          ),
          _AccountTile(
            title: 'Notifications',
            subtitle: 'Choose what you want to hear about',
            icon: Icons.notifications_outlined,
            color: const Color(0xFF10B981),
            onTap: () => pushPage(context, const NotificationsScreen()),
          ),
          _AccountTile(
            title: 'Privacy & Security',
            subtitle: 'Profile visibility and access controls',
            icon: Icons.lock_outline_rounded,
            color: const Color(0xFF7C3AED),
            onTap: () => pushPage(context, const PrivacySecurityScreen()),
          ),
          _AccountTile(
            title: 'Help & Support',
            subtitle: 'FAQs and support contact flow',
            icon: Icons.help_outline_rounded,
            color: const Color(0xFF0891B2),
            onTap: () => pushPage(context, const HelpSupportScreen()),
          ),
          _AccountTile(
            title: 'Terms & Conditions',
            subtitle: 'Review the local demo app terms',
            icon: Icons.description_outlined,
            color: const Color(0xFF6B7280),
            onTap: () => pushPage(context, const TermsScreen()),
          ),
          const SizedBox(height: 18),
          OutlinedButton.icon(
            onPressed: () => context.read<AppState>().logout(),
            icon: const Icon(Icons.logout_rounded),
            style: OutlinedButton.styleFrom(foregroundColor: AppColors.danger),
            label: const Text('Log out'),
          ),
        ],
      ),
    );
  }
}

class _SectionBlock extends StatelessWidget {
  const _SectionBlock({
    required this.title,
    required this.subtitle,
    required this.child,
    this.action,
  });

  final String title;
  final String subtitle;
  final Widget child;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    return SurfaceCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SectionHeading(title: title, subtitle: subtitle, action: action),
          const SizedBox(height: 18),
          child,
        ],
      ),
    );
  }
}

class _BusinessGrid extends StatelessWidget {
  const _BusinessGrid({required this.businesses});

  final List<Business> businesses;

  @override
  Widget build(BuildContext context) {
    if (businesses.isEmpty) {
      return const EmptyState(
        icon: Icons.search_off_rounded,
        title: 'Nothing matched',
        subtitle: 'Try widening the search or resetting the filters.',
      );
    }
    return LayoutBuilder(
      builder: (context, constraints) {
        final crossAxisCount = constraints.maxWidth > 920
            ? 2
            : constraints.maxWidth > 620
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
            childAspectRatio: 1.15,
          ),
          itemBuilder: (context, index) => AnimatedEntrance(
            delay: index * 30,
            child: _BusinessCard(business: businesses[index]),
          ),
        );
      },
    );
  }
}

class _ListingGrid extends StatelessWidget {
  const _ListingGrid({required this.products});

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
            : constraints.maxWidth > 620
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
            childAspectRatio: 0.86,
          ),
          itemBuilder: (context, index) {
            final product = products[index];
            return AnimatedEntrance(
              delay: index * 30,
              child: SurfaceCard(
                onTap: () => pushPage(
                  context,
                  ProductDetailScreen(productId: product.id),
                ),
                padding: const EdgeInsets.all(0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    AsyncImage(
                      url: product.image,
                      height: 180,
                      width: double.infinity,
                      borderRadius: const BorderRadius.vertical(
                        top: Radius.circular(28),
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.all(18),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          StatusPill(
                            label: product.category,
                            color: AppColors.secondary,
                          ),
                          const SizedBox(height: 12),
                          Text(
                            product.name,
                            style: Theme.of(context).textTheme.titleLarge
                                ?.copyWith(fontWeight: FontWeight.w700),
                          ),
                          const SizedBox(height: 8),
                          Text(
                            formatMoney(product.price),
                            style: Theme.of(context).textTheme.titleLarge
                                ?.copyWith(fontWeight: FontWeight.w800),
                          ),
                          const SizedBox(height: 10),
                          Text(
                            product.description,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                            style: Theme.of(context).textTheme.bodyMedium
                                ?.copyWith(color: AppColors.muted),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        );
      },
    );
  }
}

class _BusinessCard extends StatelessWidget {
  const _BusinessCard({required this.business});

  final Business business;

  @override
  Widget build(BuildContext context) {
    return SurfaceCard(
      padding: const EdgeInsets.all(0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AsyncImage(
            url: business.image,
            height: 180,
            width: double.infinity,
            borderRadius: const BorderRadius.vertical(top: Radius.circular(28)),
          ),
          Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    StatusPill(
                      label: business.category,
                      color: AppColors.secondary,
                    ),
                    StatusPill(
                      label: business.priorityTag,
                      color: AppColors.accent,
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Text(
                  business.name,
                  style: Theme.of(
                    context,
                  ).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 8),
                Text(
                  business.description,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: Theme.of(
                    context,
                  ).textTheme.bodyMedium?.copyWith(color: AppColors.muted),
                ),
                const SizedBox(height: 14),
                LayoutBuilder(
                  builder: (context, constraints) {
                    final viewButton = FilledButton.tonal(
                      onPressed: () => pushPage(
                        context,
                        BusinessProfileScreen(businessId: business.id),
                      ),
                      child: const Text('View'),
                    );
                    final connectButton = ElevatedButton(
                      onPressed: () {
                        context.read<AppState>().toggleBusinessConnection(
                          business.id,
                        );
                      },
                      child: Text(business.connected ? 'Connected' : 'Connect'),
                    );
                    if (constraints.maxWidth < 320) {
                      return Column(
                        children: [
                          SizedBox(width: double.infinity, child: viewButton),
                          const SizedBox(height: 10),
                          SizedBox(
                            width: double.infinity,
                            child: connectButton,
                          ),
                        ],
                      );
                    }
                    return Row(
                      children: [
                        Expanded(child: viewButton),
                        const SizedBox(width: 10),
                        Expanded(child: connectButton),
                      ],
                    );
                  },
                ),
                const SizedBox(height: 10),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    OutlinedButton.icon(
                      onPressed: () {
                        final thread = context
                            .read<AppState>()
                            .ensureThreadForBusiness(business);
                        pushPage(context, ChatScreen(threadId: thread.id));
                      },
                      icon: const Icon(Icons.chat_bubble_outline_rounded),
                      label: const Text('Chat'),
                    ),
                    OutlinedButton.icon(
                      onPressed: () {
                        context.read<AppState>().startCall(business);
                        ScaffoldMessenger.of(context).showSnackBar(
                          SnackBar(
                            content: Text('Calling ${business.name}...'),
                          ),
                        );
                      },
                      icon: const Icon(Icons.call_outlined),
                      label: const Text('Call'),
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

class _BusinessListTile extends StatelessWidget {
  const _BusinessListTile({required this.business});

  final Business business;

  @override
  Widget build(BuildContext context) {
    return SurfaceCard(
      onTap: () =>
          pushPage(context, BusinessProfileScreen(businessId: business.id)),
      child: LayoutBuilder(
        builder: (context, constraints) {
          final button = FilledButton.tonal(
            onPressed: () {
              final thread = context.read<AppState>().ensureThreadForBusiness(
                business,
              );
              pushPage(context, ChatScreen(threadId: thread.id));
            },
            child: const Text('Chat'),
          );
          final details = Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  business.name,
                  style: const TextStyle(fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 4),
                Text(
                  '${business.category} - ${business.location}',
                  style: Theme.of(
                    context,
                  ).textTheme.bodyMedium?.copyWith(color: AppColors.muted),
                ),
              ],
            ),
          );
          if (constraints.maxWidth < 480) {
            return Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    CircleAvatar(
                      radius: 32,
                      backgroundImage: NetworkImage(business.image),
                    ),
                    const SizedBox(width: 14),
                    details,
                  ],
                ),
                const SizedBox(height: 12),
                button,
              ],
            );
          }
          return Row(
            children: [
              CircleAvatar(
                radius: 32,
                backgroundImage: NetworkImage(business.image),
              ),
              const SizedBox(width: 14),
              details,
              button,
            ],
          );
        },
      ),
    );
  }
}

class _ThreadCard extends StatelessWidget {
  const _ThreadCard({required this.thread});

  final ConversationThread thread;

  @override
  Widget build(BuildContext context) {
    return SurfaceCard(
      onTap: () {
        context.read<AppState>().markThreadRead(thread.id);
        pushPage(context, ChatScreen(threadId: thread.id));
      },
      child: Row(
        children: [
          CircleAvatar(
            radius: 28,
            backgroundImage: NetworkImage(thread.business.image),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  thread.business.name,
                  style: const TextStyle(fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 6),
                Text(
                  thread.preview,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: Theme.of(
                    context,
                  ).textTheme.bodyMedium?.copyWith(color: AppColors.muted),
                ),
              ],
            ),
          ),
          const SizedBox(width: 12),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              PopupMenuButton<String>(
                onSelected: (value) {
                  if (value == 'archive') {
                    context.read<AppState>().archiveThread(thread.id);
                  } else if (value == 'inbox') {
                    context.read<AppState>().moveThreadToInbox(thread.id);
                  }
                },
                itemBuilder: (context) => [
                  if (thread.folder != ThreadFolder.archived)
                    const PopupMenuItem(
                      value: 'archive',
                      child: Text('Archive'),
                    ),
                  if (thread.folder == ThreadFolder.archived)
                    const PopupMenuItem(
                      value: 'inbox',
                      child: Text('Move to inbox'),
                    ),
                ],
              ),
              Text(
                formatShortDate(thread.updatedAt),
                style: Theme.of(context).textTheme.bodySmall,
              ),
              if (thread.unreadCount > 0) ...[
                const SizedBox(height: 8),
                CircleAvatar(
                  radius: 12,
                  backgroundColor: AppColors.primary,
                  child: Text(
                    '${thread.unreadCount}',
                    style: const TextStyle(color: Colors.white, fontSize: 12),
                  ),
                ),
              ],
            ],
          ),
        ],
      ),
    );
  }
}

class _QuickAction extends StatelessWidget {
  const _QuickAction({
    required this.label,
    required this.icon,
    required this.onTap,
  });

  final String label;
  final IconData icon;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(22),
      child: Container(
        width: 160,
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(22),
          border: Border.all(color: const Color(0xFFE5E7EB)),
        ),
        child: Column(
          children: [
            CircleAvatar(
              backgroundColor: AppColors.primary.withValues(alpha: 0.12),
              child: Icon(icon, color: AppColors.primary),
            ),
            const SizedBox(height: 12),
            Text(label, style: const TextStyle(fontWeight: FontWeight.w700)),
          ],
        ),
      ),
    );
  }
}

class _AccountTile extends StatelessWidget {
  const _AccountTile({
    required this.title,
    required this.subtitle,
    required this.icon,
    required this.color,
    required this.onTap,
  });

  final String title;
  final String subtitle;
  final IconData icon;
  final Color color;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 14),
      child: SurfaceCard(
        onTap: onTap,
        child: Row(
          children: [
            CircleAvatar(
              backgroundColor: color.withValues(alpha: 0.12),
              child: Icon(icon, color: color),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 4),
                  Text(subtitle, style: Theme.of(context).textTheme.bodySmall),
                ],
              ),
            ),
            const Icon(Icons.chevron_right_rounded),
          ],
        ),
      ),
    );
  }
}

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../../core/app_theme.dart';
import '../../../data/models.dart';
import '../../../state/app_state.dart';
import '../../widgets/app_widgets.dart';

class DetailScaffold extends StatelessWidget {
  const DetailScaffold({
    super.key,
    required this.title,
    required this.child,
    this.actions,
    this.floatingActionButton,
  });

  final String title;
  final Widget child;
  final List<Widget>? actions;
  final Widget? floatingActionButton;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(title), actions: actions),
      floatingActionButton: floatingActionButton,
      body: PageContainer(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 40),
        child: child,
      ),
    );
  }
}

class BusinessProfileScreen extends StatelessWidget {
  const BusinessProfileScreen({super.key, required this.businessId});

  final String businessId;

  @override
  Widget build(BuildContext context) {
    final business = context.watch<AppState>().businessById(businessId);
    return DetailScaffold(
      title: business.name,
      actions: [
        IconButton(
          onPressed: () {
            final thread = context.read<AppState>().ensureThreadForBusiness(
              business,
            );
            pushPage(context, ChatScreen(threadId: thread.id));
          },
          icon: const Icon(Icons.chat_bubble_outline_rounded),
        ),
      ],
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
                    url: business.image,
                    height: 240,
                    width: double.infinity,
                    borderRadius: const BorderRadius.vertical(
                      top: Radius.circular(28),
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.all(24),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Wrap(
                          spacing: 10,
                          runSpacing: 10,
                          children: [
                            StatusPill(
                              label: business.type,
                              color: AppColors.primary,
                            ),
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
                        const SizedBox(height: 20),
                        Text(
                          business.name,
                          style: Theme.of(context).textTheme.headlineMedium
                              ?.copyWith(fontWeight: FontWeight.w800),
                        ),
                        const SizedBox(height: 12),
                        Text(
                          business.description,
                          style: Theme.of(context).textTheme.bodyLarge
                              ?.copyWith(color: AppColors.muted, height: 1.6),
                        ),
                        const SizedBox(height: 24),
                        Wrap(
                          spacing: 16,
                          runSpacing: 16,
                          children: [
                            _InfoChip(
                              icon: Icons.location_on_outlined,
                              label: business.location,
                            ),
                            _InfoChip(
                              icon: Icons.phone_outlined,
                              label: business.phone,
                            ),
                            _InfoChip(
                              icon: Icons.star_rounded,
                              label: '${business.rating} rating',
                            ),
                            _InfoChip(
                              icon: Icons.inventory_2_outlined,
                              label: '${business.productsCount} products',
                            ),
                          ],
                        ),
                        const SizedBox(height: 24),
                        Wrap(
                          spacing: 12,
                          runSpacing: 12,
                          children: [
                            ElevatedButton.icon(
                              onPressed: () {
                                context
                                    .read<AppState>()
                                    .toggleBusinessConnection(business.id);
                              },
                              icon: Icon(
                                business.connected
                                    ? Icons.check_circle_rounded
                                    : Icons.person_add_alt_1_rounded,
                              ),
                              label: Text(
                                business.connected
                                    ? 'Connected'
                                    : 'Connect now',
                              ),
                            ),
                            OutlinedButton.icon(
                              onPressed: () {
                                context.read<AppState>().startCall(business);
                                ScaffoldMessenger.of(context).showSnackBar(
                                  SnackBar(
                                    content: Text(
                                      'Calling ${business.name}...',
                                    ),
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
            ),
          ),
        ],
      ),
    );
  }
}

class ChatScreen extends StatefulWidget {
  const ChatScreen({super.key, required this.threadId});

  final String threadId;

  @override
  State<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final _messageController = TextEditingController();

  @override
  void dispose() {
    _messageController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final thread = appState.threadById(widget.threadId);
    return DetailScaffold(
      title: thread.business.name,
      actions: [
        IconButton(
          onPressed: () {
            context.read<AppState>().startCall(thread.business);
            ScaffoldMessenger.of(context).showSnackBar(
              SnackBar(
                content: Text('Started call with ${thread.business.name}'),
              ),
            );
          },
          icon: const Icon(Icons.call_outlined),
        ),
      ],
      child: Column(
        children: [
          AnimatedEntrance(
            child: SurfaceCard(
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 28,
                    backgroundImage: NetworkImage(thread.business.image),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          thread.subject,
                          style: Theme.of(context).textTheme.titleLarge
                              ?.copyWith(fontWeight: FontWeight.w700),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          '${thread.business.category} • ${thread.business.location}',
                          style: Theme.of(context).textTheme.bodyMedium
                              ?.copyWith(color: AppColors.muted),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 20),
          SurfaceCard(
            padding: const EdgeInsets.all(0),
            child: Column(
              children: [
                ListView.separated(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  padding: const EdgeInsets.all(20),
                  itemBuilder: (context, index) {
                    final message = thread.messages[index];
                    return Align(
                      alignment: message.isMine
                          ? Alignment.centerRight
                          : Alignment.centerLeft,
                      child: ConstrainedBox(
                        constraints: const BoxConstraints(maxWidth: 420),
                        child: Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 16,
                            vertical: 14,
                          ),
                          decoration: BoxDecoration(
                            color: message.isMine
                                ? AppColors.primary
                                : const Color(0xFFF3F4F6),
                            borderRadius: BorderRadius.only(
                              topLeft: const Radius.circular(20),
                              topRight: const Radius.circular(20),
                              bottomLeft: Radius.circular(
                                message.isMine ? 20 : 8,
                              ),
                              bottomRight: Radius.circular(
                                message.isMine ? 8 : 20,
                              ),
                            ),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                message.text,
                                style: Theme.of(context).textTheme.bodyMedium
                                    ?.copyWith(
                                      color: message.isMine
                                          ? Colors.white
                                          : AppColors.ink,
                                    ),
                              ),
                              const SizedBox(height: 8),
                              Text(
                                formatShortDate(message.sentAt),
                                style: Theme.of(context).textTheme.bodySmall
                                    ?.copyWith(
                                      color: message.isMine
                                          ? Colors.white70
                                          : AppColors.muted,
                                    ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    );
                  },
                  separatorBuilder: (context, index) =>
                      const SizedBox(height: 12),
                  itemCount: thread.messages.length,
                ),
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
                  child: Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _messageController,
                          minLines: 1,
                          maxLines: 4,
                          decoration: const InputDecoration(
                            hintText: 'Type your message',
                            prefixIcon: Icon(Icons.chat_outlined),
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      FilledButton(
                        onPressed: () {
                          if (_messageController.text.trim().isEmpty) {
                            return;
                          }
                          context.read<AppState>().sendMessage(
                            threadId: widget.threadId,
                            text: _messageController.text,
                          );
                          _messageController.clear();
                        },
                        child: const Icon(Icons.send_rounded),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class ProductsScreen extends StatefulWidget {
  const ProductsScreen({super.key});

  @override
  State<ProductsScreen> createState() => _ProductsScreenState();
}

class _ProductsScreenState extends State<ProductsScreen> {
  final _searchController = TextEditingController();
  String _selectedCategory = 'All';

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final products = context.watch<AppState>().myProducts;
    final categories = {'All', ...products.map((product) => product.category)};
    final filtered = products.where((product) {
      final query = _searchController.text.toLowerCase();
      final matchesQuery =
          product.name.toLowerCase().contains(query) ||
          product.description.toLowerCase().contains(query);
      final matchesCategory =
          _selectedCategory == 'All' || product.category == _selectedCategory;
      return matchesQuery && matchesCategory;
    }).toList();

    return DetailScaffold(
      title: 'All Products',
      actions: [
        IconButton(
          onPressed: () => pushPage(context, const ProductEditorScreen()),
          icon: const Icon(Icons.add_circle_outline_rounded),
        ),
        IconButton(
          onPressed: () => pushPage(context, const CategoriesScreen()),
          icon: const Icon(Icons.category_outlined),
        ),
      ],
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AnimatedEntrance(
            child: SurfaceCard(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  SectionHeading(
                    title: '${products.length} products',
                    subtitle:
                        'Manage your catalog, edit pricing, and share items with your network.',
                    action: Wrap(
                      spacing: 10,
                      runSpacing: 10,
                      children: [
                        FilledButton.tonalIcon(
                          onPressed: () =>
                              pushPage(context, const CategoriesScreen()),
                          icon: const Icon(Icons.category_outlined),
                          label: const Text('Categories'),
                        ),
                        FilledButton.tonalIcon(
                          onPressed: () =>
                              pushPage(context, const ProductEditorScreen()),
                          icon: const Icon(Icons.add_rounded),
                          label: const Text('Add listing'),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 20),
                  SearchTextField(
                    controller: _searchController,
                    hintText: 'Search products',
                    onChanged: (_) => setState(() {}),
                  ),
                  const SizedBox(height: 14),
                  Wrap(
                    spacing: 10,
                    runSpacing: 10,
                    children: categories
                        .map(
                          (category) => InkWell(
                            onTap: () =>
                                setState(() => _selectedCategory = category),
                            borderRadius: BorderRadius.circular(999),
                            child: StatusPill(
                              label: category,
                              color: AppColors.primary,
                              selected: _selectedCategory == category,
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
          LayoutBuilder(
            builder: (context, constraints) {
              final crossAxisCount = constraints.maxWidth > 1000
                  ? 3
                  : constraints.maxWidth > 640
                  ? 2
                  : 1;
              return GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: crossAxisCount,
                  crossAxisSpacing: 18,
                  mainAxisSpacing: 18,
                  childAspectRatio: 0.84,
                ),
                itemCount: filtered.length,
                itemBuilder: (context, index) {
                  final product = filtered[index];
                  return AnimatedEntrance(
                    delay: 40 * index,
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
                            height: 200,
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
                                  product.description,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                  style: Theme.of(context).textTheme.bodyMedium
                                      ?.copyWith(
                                        color: AppColors.muted,
                                        height: 1.5,
                                      ),
                                ),
                                const SizedBox(height: 14),
                                Text(
                                  formatMoney(product.price),
                                  style: Theme.of(context).textTheme.titleLarge
                                      ?.copyWith(fontWeight: FontWeight.w800),
                                ),
                                const SizedBox(height: 14),
                                Row(
                                  children: [
                                    Expanded(
                                      child: FilledButton.tonal(
                                        onPressed: () => pushPage(
                                          context,
                                          ProductEditorScreen(
                                            existingProduct: product,
                                          ),
                                        ),
                                        child: const Text('Edit'),
                                      ),
                                    ),
                                    const SizedBox(width: 10),
                                    Expanded(
                                      child: ElevatedButton(
                                        onPressed: () => pushPage(
                                          context,
                                          ProductDetailScreen(
                                            productId: product.id,
                                          ),
                                        ),
                                        child: const Text('Open'),
                                      ),
                                    ),
                                  ],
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
          ),
        ],
      ),
    );
  }
}

class ProductDetailScreen extends StatelessWidget {
  const ProductDetailScreen({super.key, required this.productId});

  final String productId;

  @override
  Widget build(BuildContext context) {
    final product = context.watch<AppState>().productById(productId);
    return DetailScaffold(
      title: product.name,
      actions: [
        IconButton(
          onPressed: () =>
              pushPage(context, ProductEditorScreen(existingProduct: product)),
          icon: const Icon(Icons.edit_outlined),
        ),
      ],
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
                    url: product.image,
                    height: 280,
                    width: double.infinity,
                    borderRadius: const BorderRadius.vertical(
                      top: Radius.circular(28),
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.all(24),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Wrap(
                          spacing: 10,
                          runSpacing: 10,
                          children: [
                            StatusPill(
                              label: product.category,
                              color: AppColors.secondary,
                            ),
                            StatusPill(
                              label: product.shareable
                                  ? 'Shareable'
                                  : 'Private',
                              color: product.shareable
                                  ? AppColors.success
                                  : AppColors.warning,
                            ),
                          ],
                        ),
                        const SizedBox(height: 18),
                        Text(
                          formatMoney(product.price),
                          style: Theme.of(context).textTheme.displaySmall
                              ?.copyWith(fontWeight: FontWeight.w800),
                        ),
                        const SizedBox(height: 14),
                        Text(
                          product.description,
                          style: Theme.of(context).textTheme.bodyLarge
                              ?.copyWith(color: AppColors.muted, height: 1.6),
                        ),
                        const SizedBox(height: 22),
                        Wrap(
                          spacing: 12,
                          runSpacing: 12,
                          children: [
                            _InfoChip(
                              icon: Icons.inventory_2_outlined,
                              label: '${product.inventory} in stock',
                            ),
                            _InfoChip(
                              icon: Icons.grade_outlined,
                              label: product.featured
                                  ? 'Featured item'
                                  : 'Standard listing',
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class ProductEditorScreen extends StatefulWidget {
  const ProductEditorScreen({super.key, this.existingProduct});

  final Product? existingProduct;

  @override
  State<ProductEditorScreen> createState() => _ProductEditorScreenState();
}

class _ProductEditorScreenState extends State<ProductEditorScreen> {
  late final TextEditingController _nameController;
  late final TextEditingController _priceController;
  late final TextEditingController _descriptionController;
  late final TextEditingController _imageController;
  late final TextEditingController _categoryController;
  late final TextEditingController _inventoryController;
  bool _featured = false;
  bool _shareable = true;

  @override
  void initState() {
    super.initState();
    final product = widget.existingProduct;
    _nameController = TextEditingController(text: product?.name ?? '');
    _priceController = TextEditingController(
      text: product != null ? product.price.toStringAsFixed(2) : '',
    );
    _descriptionController = TextEditingController(
      text: product?.description ?? '',
    );
    _imageController = TextEditingController(text: product?.image ?? '');
    _categoryController = TextEditingController(
      text: product?.category ?? 'Electronics',
    );
    _inventoryController = TextEditingController(
      text: product != null ? product.inventory.toString() : '25',
    );
    _featured = product?.featured ?? false;
    _shareable = product?.shareable ?? true;
  }

  @override
  void dispose() {
    _nameController.dispose();
    _priceController.dispose();
    _descriptionController.dispose();
    _imageController.dispose();
    _categoryController.dispose();
    _inventoryController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final categories = context.watch<AppState>().allCategories;
    return DetailScaffold(
      title: widget.existingProduct == null ? 'Add Listing' : 'Edit Listing',
      child: SurfaceCard(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            TextField(
              controller: _nameController,
              decoration: const InputDecoration(labelText: 'Product name'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _priceController,
              keyboardType: const TextInputType.numberWithOptions(
                decimal: true,
              ),
              decoration: const InputDecoration(labelText: 'Price'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _categoryController,
              decoration: const InputDecoration(labelText: 'Category'),
            ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 10,
              runSpacing: 10,
              children: [
                ...categories
                    .take(8)
                    .map(
                      (category) => InkWell(
                        onTap: () =>
                            setState(() => _categoryController.text = category),
                        borderRadius: BorderRadius.circular(999),
                        child: StatusPill(
                          label: category,
                          color: AppColors.secondary,
                          selected: _categoryController.text == category,
                        ),
                      ),
                    ),
                OutlinedButton.icon(
                  onPressed: () => _showAddCategoryDialog(context),
                  icon: const Icon(Icons.add_rounded),
                  label: const Text('Add category'),
                ),
              ],
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _inventoryController,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: 'Inventory'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _imageController,
              decoration: const InputDecoration(labelText: 'Image URL'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _descriptionController,
              minLines: 4,
              maxLines: 6,
              decoration: const InputDecoration(
                labelText: 'Description',
                alignLabelWithHint: true,
              ),
            ),
            const SizedBox(height: 12),
            SwitchListTile.adaptive(
              value: _featured,
              onChanged: (value) => setState(() => _featured = value),
              title: const Text('Featured product'),
              contentPadding: EdgeInsets.zero,
            ),
            SwitchListTile.adaptive(
              value: _shareable,
              onChanged: (value) => setState(() => _shareable = value),
              title: const Text('Share with network'),
              contentPadding: EdgeInsets.zero,
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: () {
                final product = Product(
                  id:
                      widget.existingProduct?.id ??
                      'prod-${DateTime.now().millisecondsSinceEpoch}',
                  name: _nameController.text.trim(),
                  price: double.tryParse(_priceController.text.trim()) ?? 0,
                  description: _descriptionController.text.trim(),
                  image: _imageController.text.trim().isEmpty
                      ? 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop'
                      : _imageController.text.trim(),
                  businessId: 'user-1',
                  category: _categoryController.text.trim(),
                  inventory:
                      int.tryParse(_inventoryController.text.trim()) ?? 0,
                  featured: _featured,
                  shareable: _shareable,
                );
                context.read<AppState>().saveProduct(product);
                Navigator.of(context).pop();
              },
              child: Text(
                widget.existingProduct == null
                    ? 'Create listing'
                    : 'Save changes',
              ),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _showAddCategoryDialog(BuildContext context) async {
    final controller = TextEditingController();
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Add category'),
        content: TextField(
          controller: controller,
          decoration: const InputDecoration(
            labelText: 'Category name',
            hintText: 'Packaging, Consulting, Retail...',
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () {
              final value = controller.text.trim();
              if (value.isEmpty) {
                return;
              }
              context.read<AppState>().addCategory(value);
              setState(() => _categoryController.text = value);
              Navigator.of(context).pop();
            },
            child: const Text('Add'),
          ),
        ],
      ),
    );
  }
}

class _InfoChip extends StatelessWidget {
  const _InfoChip({required this.icon, required this.label});

  final IconData icon;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: const Color(0xFFF8FAFC),
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: const Color(0xFFE5E7EB)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 18, color: AppColors.primary),
          const SizedBox(width: 8),
          Text(
            label,
            style: Theme.of(
              context,
            ).textTheme.bodyMedium?.copyWith(fontWeight: FontWeight.w600),
          ),
        ],
      ),
    );
  }
}

class LeadsScreen extends StatefulWidget {
  const LeadsScreen({super.key});

  @override
  State<LeadsScreen> createState() => _LeadsScreenState();
}

class _LeadsScreenState extends State<LeadsScreen> {
  final _searchController = TextEditingController();
  LeadStage? _selectedStage;

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final leads = appState.leads.where((lead) {
      final query = _searchController.text.toLowerCase();
      final matchesQuery =
          lead.company.toLowerCase().contains(query) ||
          lead.title.toLowerCase().contains(query) ||
          lead.contact.toLowerCase().contains(query);
      final matchesStage =
          _selectedStage == null || lead.stage == _selectedStage;
      return matchesQuery && matchesStage;
    }).toList();

    return DetailScaffold(
      title: 'Leads',
      actions: [
        IconButton(
          onPressed: () => _showLeadDialog(context),
          icon: const Icon(Icons.add_circle_outline_rounded),
        ),
      ],
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AnimatedEntrance(
            child: Column(
              children: [
                Row(
                  children: [
                    Expanded(
                      child: MetricTile(
                        label: 'Pipeline',
                        value: formatMoney(appState.leadsPipelineValue),
                        color: const Color(0xFF0F766E),
                        icon: Icons.pie_chart_outline_rounded,
                      ),
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: MetricTile(
                        label: 'Qualified',
                        value:
                            '${appState.leads.where((lead) => lead.stage == LeadStage.qualified).length}',
                        color: const Color(0xFF5B4CF0),
                        icon: Icons.trending_up_rounded,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 20),
                SurfaceCard(
                  child: Column(
                    children: [
                      SearchTextField(
                        controller: _searchController,
                        hintText: 'Search leads',
                        onChanged: (_) => setState(() {}),
                      ),
                      const SizedBox(height: 14),
                      SingleChildScrollView(
                        scrollDirection: Axis.horizontal,
                        child: Row(
                          children: [
                            Padding(
                              padding: const EdgeInsets.only(right: 8),
                              child: InkWell(
                                onTap: () =>
                                    setState(() => _selectedStage = null),
                                borderRadius: BorderRadius.circular(999),
                                child: StatusPill(
                                  label: 'All',
                                  color: AppColors.primary,
                                  selected: _selectedStage == null,
                                ),
                              ),
                            ),
                            ...LeadStage.values.map(
                              (stage) => Padding(
                                padding: const EdgeInsets.only(right: 8),
                                child: InkWell(
                                  onTap: () =>
                                      setState(() => _selectedStage = stage),
                                  borderRadius: BorderRadius.circular(999),
                                  child: StatusPill(
                                    label: stage.label,
                                    color: stage.color,
                                    selected: _selectedStage == stage,
                                  ),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          if (leads.isEmpty)
            const EmptyState(
              icon: Icons.groups_rounded,
              title: 'No leads found',
              subtitle: 'Try a different search or add a new opportunity.',
            )
          else
            ...leads.asMap().entries.map(
              (entry) => Padding(
                padding: const EdgeInsets.only(bottom: 16),
                child: AnimatedEntrance(
                  delay: 40 * entry.key,
                  child: SurfaceCard(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            CircleAvatar(
                              backgroundImage: NetworkImage(entry.value.avatar),
                            ),
                            const SizedBox(width: 14),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    entry.value.company,
                                    style: Theme.of(context)
                                        .textTheme
                                        .titleLarge
                                        ?.copyWith(fontWeight: FontWeight.w700),
                                  ),
                                  Text(
                                    entry.value.title,
                                    style: Theme.of(context)
                                        .textTheme
                                        .bodyMedium
                                        ?.copyWith(color: AppColors.muted),
                                  ),
                                ],
                              ),
                            ),
                            PopupMenuButton<LeadStage>(
                              onSelected: (stage) => context
                                  .read<AppState>()
                                  .updateLeadStage(entry.value.id, stage),
                              itemBuilder: (context) => LeadStage.values
                                  .map(
                                    (stage) => PopupMenuItem(
                                      value: stage,
                                      child: Text(stage.label),
                                    ),
                                  )
                                  .toList(),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),
                        Wrap(
                          spacing: 12,
                          runSpacing: 12,
                          children: [
                            StatusPill(
                              label: entry.value.stage.label,
                              color: entry.value.stage.color,
                              selected: true,
                            ),
                            _InfoChip(
                              icon: Icons.attach_money_rounded,
                              label: formatMoney(entry.value.value),
                            ),
                            _InfoChip(
                              icon: Icons.calendar_today_outlined,
                              label: entry.value.nextStep,
                            ),
                          ],
                        ),
                        const SizedBox(height: 14),
                        Text(
                          entry.value.note,
                          style: Theme.of(context).textTheme.bodyMedium
                              ?.copyWith(color: AppColors.muted, height: 1.5),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }

  Future<void> _showLeadDialog(BuildContext context) async {
    final titleController = TextEditingController();
    final companyController = TextEditingController();
    final contactController = TextEditingController();
    final emailController = TextEditingController();
    final valueController = TextEditingController();
    final nextStepController = TextEditingController();
    final noteController = TextEditingController();
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Add lead'),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: titleController,
                decoration: const InputDecoration(labelText: 'Opportunity'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: companyController,
                decoration: const InputDecoration(labelText: 'Company'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: contactController,
                decoration: const InputDecoration(labelText: 'Contact'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: emailController,
                decoration: const InputDecoration(labelText: 'Email'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: valueController,
                decoration: const InputDecoration(labelText: 'Value'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: nextStepController,
                decoration: const InputDecoration(labelText: 'Next step'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: noteController,
                minLines: 3,
                maxLines: 5,
                decoration: const InputDecoration(labelText: 'Notes'),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () {
              context.read<AppState>().saveLead(
                LeadOpportunity(
                  id: 'lead-${DateTime.now().millisecondsSinceEpoch}',
                  title: titleController.text.trim(),
                  company: companyController.text.trim(),
                  contact: contactController.text.trim(),
                  email: emailController.text.trim(),
                  value: double.tryParse(valueController.text.trim()) ?? 0,
                  stage: LeadStage.newLead,
                  nextStep: nextStepController.text.trim(),
                  createdAt: DateTime.now(),
                  note: noteController.text.trim(),
                  avatar:
                      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
                ),
              );
              Navigator.of(context).pop();
            },
            child: const Text('Save'),
          ),
        ],
      ),
    );
  }
}

class ContentHubScreen extends StatefulWidget {
  const ContentHubScreen({super.key});

  @override
  State<ContentHubScreen> createState() => _ContentHubScreenState();
}

class _ContentHubScreenState extends State<ContentHubScreen> {
  final _searchController = TextEditingController();
  ContentStatus? _status;

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final items = context.watch<AppState>().contentPieces.where((item) {
      final query = _searchController.text.toLowerCase();
      final matchesQuery =
          item.title.toLowerCase().contains(query) ||
          item.summary.toLowerCase().contains(query);
      final matchesStatus = _status == null || item.status == _status;
      return matchesQuery && matchesStatus;
    }).toList();

    return DetailScaffold(
      title: 'Content',
      actions: [
        IconButton(
          onPressed: () => _showContentDialog(context),
          icon: const Icon(Icons.add_photo_alternate_outlined),
        ),
      ],
      child: Column(
        children: [
          SurfaceCard(
            child: Column(
              children: [
                SearchTextField(
                  controller: _searchController,
                  hintText: 'Search content',
                  onChanged: (_) => setState(() {}),
                ),
                const SizedBox(height: 14),
                Wrap(
                  spacing: 10,
                  runSpacing: 10,
                  children: [
                    InkWell(
                      onTap: () => setState(() => _status = null),
                      borderRadius: BorderRadius.circular(999),
                      child: StatusPill(
                        label: 'All',
                        color: AppColors.primary,
                        selected: _status == null,
                      ),
                    ),
                    ...ContentStatus.values.map(
                      (status) => InkWell(
                        onTap: () => setState(() => _status = status),
                        borderRadius: BorderRadius.circular(999),
                        child: StatusPill(
                          label: status.label,
                          color: status.color,
                          selected: _status == status,
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          ...items.asMap().entries.map(
            (entry) => Padding(
              padding: const EdgeInsets.only(bottom: 16),
              child: AnimatedEntrance(
                delay: 40 * entry.key,
                child: SurfaceCard(
                  padding: EdgeInsets.zero,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      AsyncImage(
                        url: entry.value.thumbnail,
                        height: 200,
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
                            Wrap(
                              spacing: 10,
                              runSpacing: 10,
                              children: [
                                StatusPill(
                                  label: entry.value.type,
                                  color: AppColors.secondary,
                                ),
                                StatusPill(
                                  label: entry.value.status.label,
                                  color: entry.value.status.color,
                                  selected: true,
                                ),
                              ],
                            ),
                            const SizedBox(height: 12),
                            Text(
                              entry.value.title,
                              style: Theme.of(context).textTheme.titleLarge
                                  ?.copyWith(fontWeight: FontWeight.w700),
                            ),
                            const SizedBox(height: 8),
                            Text(
                              entry.value.summary,
                              style: Theme.of(context).textTheme.bodyMedium
                                  ?.copyWith(color: AppColors.muted),
                            ),
                            const SizedBox(height: 14),
                            Wrap(
                              spacing: 12,
                              runSpacing: 12,
                              children: [
                                _InfoChip(
                                  icon: Icons.visibility_outlined,
                                  label: '${entry.value.views} views',
                                ),
                                _InfoChip(
                                  icon: Icons.share_outlined,
                                  label: '${entry.value.shares} shares',
                                ),
                                _InfoChip(
                                  icon: Icons.calendar_today_outlined,
                                  label: formatShortDate(
                                    entry.value.lastEdited,
                                  ),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Future<void> _showContentDialog(BuildContext context) async {
    final titleController = TextEditingController();
    final typeController = TextEditingController(text: 'Carousel');
    final summaryController = TextEditingController();
    final thumbController = TextEditingController();
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Add content'),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: titleController,
                decoration: const InputDecoration(labelText: 'Title'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: typeController,
                decoration: const InputDecoration(labelText: 'Type'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: thumbController,
                decoration: const InputDecoration(labelText: 'Thumbnail URL'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: summaryController,
                minLines: 3,
                maxLines: 5,
                decoration: const InputDecoration(labelText: 'Summary'),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () {
              context.read<AppState>().saveContent(
                ContentPiece(
                  id: 'content-${DateTime.now().millisecondsSinceEpoch}',
                  title: titleController.text.trim(),
                  type: typeController.text.trim(),
                  status: ContentStatus.draft,
                  summary: summaryController.text.trim(),
                  thumbnail: thumbController.text.trim().isEmpty
                      ? 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop'
                      : thumbController.text.trim(),
                  channels: const ['Instagram'],
                  views: 0,
                  shares: 0,
                  lastEdited: DateTime.now(),
                ),
              );
              Navigator.of(context).pop();
            },
            child: const Text('Save'),
          ),
        ],
      ),
    );
  }
}

class EditProfileScreen extends StatefulWidget {
  const EditProfileScreen({super.key});

  @override
  State<EditProfileScreen> createState() => _EditProfileScreenState();
}

class _EditProfileScreenState extends State<EditProfileScreen> {
  late final TextEditingController _nameController;
  late final TextEditingController _emailController;
  late final TextEditingController _phoneController;
  late final TextEditingController _companyController;
  late final TextEditingController _categoryController;
  late final TextEditingController _locationController;
  late final TextEditingController _bioController;

  @override
  void initState() {
    super.initState();
    final profile = context.read<AppState>().currentUser;
    _nameController = TextEditingController(text: profile.name);
    _emailController = TextEditingController(text: profile.email);
    _phoneController = TextEditingController(text: profile.phone);
    _companyController = TextEditingController(text: profile.company);
    _categoryController = TextEditingController(text: profile.category);
    _locationController = TextEditingController(text: profile.location);
    _bioController = TextEditingController(text: profile.bio);
  }

  @override
  void dispose() {
    _nameController.dispose();
    _emailController.dispose();
    _phoneController.dispose();
    _companyController.dispose();
    _categoryController.dispose();
    _locationController.dispose();
    _bioController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final profile = context.watch<AppState>().currentUser;
    return DetailScaffold(
      title: 'Edit Profile',
      child: SurfaceCard(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                CircleAvatar(
                  radius: 34,
                  backgroundImage: NetworkImage(profile.avatar),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Text(
                    'Refresh your public profile, contact info, and positioning.',
                    style: Theme.of(
                      context,
                    ).textTheme.bodyLarge?.copyWith(color: AppColors.muted),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 20),
            TextField(
              controller: _nameController,
              decoration: const InputDecoration(labelText: 'Name'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _companyController,
              decoration: const InputDecoration(labelText: 'Company'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _emailController,
              decoration: const InputDecoration(labelText: 'Email'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _phoneController,
              decoration: const InputDecoration(labelText: 'Phone'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _categoryController,
              decoration: const InputDecoration(labelText: 'Category'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _locationController,
              decoration: const InputDecoration(labelText: 'Location'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _bioController,
              minLines: 4,
              maxLines: 6,
              decoration: const InputDecoration(
                labelText: 'Bio',
                alignLabelWithHint: true,
              ),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: () {
                context.read<AppState>().updateProfile(
                  profile.copyWith(
                    name: _nameController.text.trim(),
                    company: _companyController.text.trim(),
                    email: _emailController.text.trim(),
                    phone: _phoneController.text.trim(),
                    category: _categoryController.text.trim(),
                    location: _locationController.text.trim(),
                    bio: _bioController.text.trim(),
                  ),
                );
                Navigator.of(context).pop();
              },
              child: const Text('Save profile'),
            ),
          ],
        ),
      ),
    );
  }
}

class SharedWithScreen extends StatelessWidget {
  const SharedWithScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final sharedWith = context.watch<AppState>().sharedWith;
    return DetailScaffold(
      title: 'Shared With',
      child: Column(
        children: sharedWith
            .asMap()
            .entries
            .map(
              (entry) => Padding(
                padding: const EdgeInsets.only(bottom: 14),
                child: AnimatedEntrance(
                  delay: 40 * entry.key,
                  child: SurfaceCard(
                    child: Row(
                      children: [
                        CircleAvatar(
                          radius: 28,
                          backgroundImage: NetworkImage(entry.value.avatar),
                        ),
                        const SizedBox(width: 16),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                entry.value.name,
                                style: Theme.of(context).textTheme.titleMedium
                                    ?.copyWith(fontWeight: FontWeight.w700),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                entry.value.company,
                                style: Theme.of(context).textTheme.bodyMedium
                                    ?.copyWith(color: AppColors.muted),
                              ),
                              const SizedBox(height: 10),
                              Wrap(
                                spacing: 8,
                                runSpacing: 8,
                                children: entry.value.types
                                    .map(
                                      (type) => StatusPill(
                                        label: type,
                                        color: AppColors.primary,
                                      ),
                                    )
                                    .toList(),
                              ),
                            ],
                          ),
                        ),
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.end,
                          children: [
                            Text(
                              '${entry.value.sharedItems}',
                              style: Theme.of(context).textTheme.titleLarge
                                  ?.copyWith(fontWeight: FontWeight.w800),
                            ),
                            Text(
                              'items',
                              style: Theme.of(context).textTheme.bodySmall
                                  ?.copyWith(color: AppColors.muted),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            )
            .toList(),
      ),
    );
  }
}

class CategoriesScreen extends StatelessWidget {
  const CategoriesScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final categories = appState.allCategories;
    return DetailScaffold(
      title: 'Categories',
      actions: [
        IconButton(
          onPressed: () => _showAddCategoryDialog(context),
          icon: const Icon(Icons.add_circle_outline_rounded),
        ),
      ],
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SurfaceCard(
            child: SectionHeading(
              title: '${categories.length} categories',
              subtitle:
                  'Working category filters for businesses, listings, and profile setup.',
              action: Wrap(
                spacing: 10,
                runSpacing: 10,
                children: [
                  FilledButton.tonalIcon(
                    onPressed: () => _showAddCategoryDialog(context),
                    icon: const Icon(Icons.add_rounded),
                    label: const Text('Add category'),
                  ),
                  FilledButton.tonalIcon(
                    onPressed: () =>
                        pushPage(context, const ProductEditorScreen()),
                    icon: const Icon(Icons.playlist_add_rounded),
                    label: const Text('Add listing'),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 20),
          LayoutBuilder(
            builder: (context, constraints) {
              final crossAxisCount = constraints.maxWidth > 1000
                  ? 3
                  : constraints.maxWidth > 620
                  ? 2
                  : 1;
              return GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: categories.length,
                gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: crossAxisCount,
                  crossAxisSpacing: 16,
                  mainAxisSpacing: 16,
                  childAspectRatio: 1.35,
                ),
                itemBuilder: (context, index) {
                  final category = categories[index];
                  final productCount = appState.myProducts
                      .where((product) => product.category == category)
                      .length;
                  final businessCount = appState.businesses
                      .where((business) => business.category == category)
                      .length;
                  final custom = appState.customCategories.contains(category);
                  return AnimatedEntrance(
                    delay: index * 30,
                    child: SurfaceCard(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          StatusPill(
                            label: custom ? 'Custom' : 'Live',
                            color: custom
                                ? AppColors.accent
                                : AppColors.success,
                            selected: true,
                          ),
                          const Spacer(),
                          Text(
                            category,
                            style: Theme.of(context).textTheme.titleLarge
                                ?.copyWith(fontWeight: FontWeight.w700),
                          ),
                          const SizedBox(height: 12),
                          Wrap(
                            spacing: 10,
                            runSpacing: 10,
                            children: [
                              _InfoChip(
                                icon: Icons.storefront_outlined,
                                label: '$businessCount businesses',
                              ),
                              _InfoChip(
                                icon: Icons.inventory_2_outlined,
                                label: '$productCount listings',
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  );
                },
              );
            },
          ),
        ],
      ),
    );
  }

  Future<void> _showAddCategoryDialog(BuildContext context) async {
    final controller = TextEditingController();
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('New category'),
        content: TextField(
          controller: controller,
          decoration: const InputDecoration(labelText: 'Category'),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () {
              context.read<AppState>().addCategory(controller.text);
              Navigator.of(context).pop();
            },
            child: const Text('Save'),
          ),
        ],
      ),
    );
  }
}

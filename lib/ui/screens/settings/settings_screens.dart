import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../../core/app_theme.dart';
import '../../../state/app_state.dart';
import '../../widgets/app_widgets.dart';
import '../main/management_screens.dart';

class SubscriptionScreen extends StatelessWidget {
  const SubscriptionScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final plan = appState.currentPlan;
    return DetailScaffold(
      title: 'Subscription',
      actions: [
        IconButton(
          onPressed: () => pushPage(context, const SubscriptionPlansScreen()),
          icon: const Icon(Icons.tune_rounded),
        ),
      ],
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AnimatedEntrance(
            child: SurfaceCard(
              color: const Color(0xFF0F172A),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    plan.badge,
                    style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      color: Colors.white70,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    plan.name,
                    style: Theme.of(context).textTheme.displaySmall?.copyWith(
                      color: Colors.white,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  const SizedBox(height: 10),
                  Text(
                    '\$${plan.price.toStringAsFixed(0)}/mo',
                    style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                      color: const Color(0xFF93C5FD),
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    plan.summary,
                    style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                      color: Colors.white70,
                      height: 1.6,
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 20),
          SurfaceCard(
            child: Column(
              children: [
                _UsageRow(
                  label: 'Connections used',
                  value: 0.62,
                  color: AppColors.primary,
                ),
                const SizedBox(height: 16),
                _UsageRow(
                  label: 'Catalog completeness',
                  value: 0.84,
                  color: AppColors.secondary,
                ),
                const SizedBox(height: 16),
                _UsageRow(
                  label: 'Lead pipeline health',
                  value: 0.73,
                  color: AppColors.success,
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          ElevatedButton(
            onPressed: () => pushPage(context, const SubscriptionPlansScreen()),
            child: const Text('Compare plans'),
          ),
        ],
      ),
    );
  }
}

class SubscriptionPlansScreen extends StatelessWidget {
  const SubscriptionPlansScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    return DetailScaffold(
      title: 'Plans',
      child: Column(
        children: appState.plans
            .map(
              (plan) => Padding(
                padding: const EdgeInsets.only(bottom: 16),
                child: SurfaceCard(
                  color: plan.id == appState.currentPlan.id
                      ? AppColors.primary.withValues(alpha: 0.06)
                      : Colors.white,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: Text(
                              plan.name,
                              style: Theme.of(context).textTheme.headlineSmall
                                  ?.copyWith(fontWeight: FontWeight.w800),
                            ),
                          ),
                          StatusPill(
                            label: plan.badge,
                            color: plan.id == appState.currentPlan.id
                                ? AppColors.primary
                                : AppColors.secondary,
                            selected: plan.id == appState.currentPlan.id,
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      Text(
                        '\$${plan.price.toStringAsFixed(0)}/month',
                        style: Theme.of(context).textTheme.titleLarge?.copyWith(
                          fontWeight: FontWeight.w800,
                        ),
                      ),
                      const SizedBox(height: 12),
                      Text(
                        plan.summary,
                        style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                          color: AppColors.muted,
                          height: 1.5,
                        ),
                      ),
                      const SizedBox(height: 16),
                      ...plan.features.map(
                        (feature) => Padding(
                          padding: const EdgeInsets.only(bottom: 10),
                          child: Row(
                            children: [
                              const Icon(
                                Icons.check_circle_rounded,
                                color: AppColors.success,
                              ),
                              const SizedBox(width: 10),
                              Expanded(child: Text(feature)),
                            ],
                          ),
                        ),
                      ),
                      const SizedBox(height: 10),
                      ElevatedButton(
                        onPressed: plan.id == appState.currentPlan.id
                            ? null
                            : () =>
                                  context.read<AppState>().selectPlan(plan.id),
                        child: Text(
                          plan.id == appState.currentPlan.id
                              ? 'Current plan'
                              : 'Switch plan',
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            )
            .toList(),
      ),
    );
  }
}

class PaymentMethodsScreen extends StatelessWidget {
  const PaymentMethodsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final methods = context.watch<AppState>().paymentMethods;
    return DetailScaffold(
      title: 'Payment Methods',
      actions: [
        IconButton(
          onPressed: () => _showAddCardDialog(context),
          icon: const Icon(Icons.add_card_outlined),
        ),
      ],
      child: Column(
        children: methods
            .map(
              (method) => Padding(
                padding: const EdgeInsets.only(bottom: 16),
                child: SurfaceCard(
                  color: method.color,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Text(
                            method.brand,
                            style: Theme.of(context).textTheme.titleLarge
                                ?.copyWith(
                                  color: Colors.white,
                                  fontWeight: FontWeight.w700,
                                ),
                          ),
                          const Spacer(),
                          if (method.isDefault)
                            StatusPill(
                              label: 'Default',
                              color: Colors.white,
                              selected: true,
                            ),
                        ],
                      ),
                      const SizedBox(height: 20),
                      Text(
                        '•••• ${method.last4}',
                        style: Theme.of(context).textTheme.displaySmall
                            ?.copyWith(
                              color: Colors.white,
                              fontWeight: FontWeight.w800,
                            ),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        '${method.label} • Expires ${method.expiry}',
                        style: Theme.of(
                          context,
                        ).textTheme.bodyMedium?.copyWith(color: Colors.white70),
                      ),
                      const SizedBox(height: 18),
                      OutlinedButton(
                        onPressed: method.isDefault
                            ? null
                            : () => context
                                  .read<AppState>()
                                  .setDefaultPaymentMethod(method.id),
                        style: OutlinedButton.styleFrom(
                          foregroundColor: Colors.white,
                          side: const BorderSide(color: Colors.white30),
                        ),
                        child: const Text('Set as default'),
                      ),
                    ],
                  ),
                ),
              ),
            )
            .toList(),
      ),
    );
  }

  Future<void> _showAddCardDialog(BuildContext context) async {
    final brandController = TextEditingController(text: 'Visa');
    final labelController = TextEditingController(text: 'New Card');
    final last4Controller = TextEditingController();
    final expiryController = TextEditingController(text: '12/29');
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Add payment method'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: brandController,
              decoration: const InputDecoration(labelText: 'Brand'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: labelController,
              decoration: const InputDecoration(labelText: 'Label'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: last4Controller,
              decoration: const InputDecoration(labelText: 'Last 4 digits'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: expiryController,
              decoration: const InputDecoration(labelText: 'Expiry'),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () {
              context.read<AppState>().addPaymentMethod(
                brand: brandController.text.trim(),
                label: labelController.text.trim(),
                last4: last4Controller.text.trim(),
                expiry: expiryController.text.trim(),
              );
              Navigator.of(context).pop();
            },
            child: const Text('Add card'),
          ),
        ],
      ),
    );
  }
}

class NotificationsScreen extends StatelessWidget {
  const NotificationsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    return DetailScaffold(
      title: 'Notifications',
      actions: [
        TextButton(
          onPressed: () => context.read<AppState>().markAllNotificationsRead(),
          child: const Text('Mark all read'),
        ),
      ],
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SurfaceCard(
            child: Column(
              children: [
                SwitchListTile.adaptive(
                  value: appState.pushAlerts,
                  onChanged: (_) => context
                      .read<AppState>()
                      .toggleNotificationSetting('push'),
                  title: const Text('Push notifications'),
                  contentPadding: EdgeInsets.zero,
                ),
                SwitchListTile.adaptive(
                  value: appState.emailAlerts,
                  onChanged: (_) => context
                      .read<AppState>()
                      .toggleNotificationSetting('email'),
                  title: const Text('Email alerts'),
                  contentPadding: EdgeInsets.zero,
                ),
                SwitchListTile.adaptive(
                  value: appState.leadAlerts,
                  onChanged: (_) => context
                      .read<AppState>()
                      .toggleNotificationSetting('lead'),
                  title: const Text('Lead activity alerts'),
                  contentPadding: EdgeInsets.zero,
                ),
                SwitchListTile.adaptive(
                  value: appState.marketingAlerts,
                  onChanged: (_) => context
                      .read<AppState>()
                      .toggleNotificationSetting('marketing'),
                  title: const Text('Marketing updates'),
                  contentPadding: EdgeInsets.zero,
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          ...appState.notifications.map(
            (entry) => Padding(
              padding: const EdgeInsets.only(bottom: 14),
              child: SurfaceCard(
                color: entry.isRead
                    ? Colors.white
                    : entry.color.withValues(alpha: 0.08),
                onTap: () =>
                    context.read<AppState>().markNotificationRead(entry.id),
                child: Row(
                  children: [
                    CircleAvatar(
                      backgroundColor: entry.color.withValues(alpha: 0.14),
                      child: Icon(
                        Icons.notifications_active_outlined,
                        color: entry.color,
                      ),
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            entry.title,
                            style: Theme.of(context).textTheme.titleMedium
                                ?.copyWith(fontWeight: FontWeight.w700),
                          ),
                          const SizedBox(height: 6),
                          Text(
                            entry.body,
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
          ),
        ],
      ),
    );
  }
}

class PrivacySecurityScreen extends StatelessWidget {
  const PrivacySecurityScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    return DetailScaffold(
      title: 'Privacy & Security',
      child: Column(
        children: [
          SurfaceCard(
            child: Column(
              children: [
                SwitchListTile.adaptive(
                  value: appState.profileVisible,
                  onChanged: (_) => context
                      .read<AppState>()
                      .togglePrivacySetting('profileVisible'),
                  title: const Text('Public profile visible'),
                  contentPadding: EdgeInsets.zero,
                ),
                SwitchListTile.adaptive(
                  value: appState.phoneVisible,
                  onChanged: (_) => context
                      .read<AppState>()
                      .togglePrivacySetting('phoneVisible'),
                  title: const Text('Show phone number to connections'),
                  contentPadding: EdgeInsets.zero,
                ),
                SwitchListTile.adaptive(
                  value: appState.twoFactorEnabled,
                  onChanged: (_) => context
                      .read<AppState>()
                      .togglePrivacySetting('twoFactor'),
                  title: const Text('Two-factor authentication'),
                  contentPadding: EdgeInsets.zero,
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          SurfaceCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Recent sessions',
                  style: Theme.of(
                    context,
                  ).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 14),
                const _SessionTile(
                  device: 'MacBook Pro',
                  location: 'San Francisco, CA',
                  current: true,
                ),
                const SizedBox(height: 10),
                const _SessionTile(
                  device: 'iPhone 16 Pro',
                  location: 'New York, NY',
                  current: false,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class HelpSupportScreen extends StatefulWidget {
  const HelpSupportScreen({super.key});

  @override
  State<HelpSupportScreen> createState() => _HelpSupportScreenState();
}

class _HelpSupportScreenState extends State<HelpSupportScreen> {
  final _messageController = TextEditingController();

  @override
  void dispose() {
    _messageController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final topics = context.watch<AppState>().supportTopics;
    return DetailScaffold(
      title: 'Help & Support',
      child: Column(
        children: [
          SurfaceCard(
            child: Column(
              children: topics
                  .map(
                    (topic) => ExpansionTile(
                      tilePadding: EdgeInsets.zero,
                      childrenPadding: const EdgeInsets.only(bottom: 18),
                      title: Text(topic.question),
                      children: [
                        Text(
                          topic.answer,
                          style: Theme.of(context).textTheme.bodyMedium
                              ?.copyWith(color: AppColors.muted, height: 1.5),
                        ),
                      ],
                    ),
                  )
                  .toList(),
            ),
          ),
          const SizedBox(height: 20),
          SurfaceCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Contact support',
                  style: Theme.of(
                    context,
                  ).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _messageController,
                  minLines: 4,
                  maxLines: 6,
                  decoration: const InputDecoration(
                    hintText: 'Tell us what you need help with',
                  ),
                ),
                const SizedBox(height: 16),
                ElevatedButton(
                  onPressed: () {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text('Support request sent.')),
                    );
                    _messageController.clear();
                  },
                  child: const Text('Send request'),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class TermsScreen extends StatelessWidget {
  const TermsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    const sections = [
      (
        'Usage',
        'This demo app showcases a complete UI and local-state product flow. It does not process real transactions or connect to a production backend.',
      ),
      (
        'Accounts',
        'Authentication, signup, messaging, and billing states are simulated with dummy data to demonstrate interaction design and code structure.',
      ),
      (
        'Privacy',
        'All profile, lead, and payment settings in this version stay local to the running app session.',
      ),
    ];
    return DetailScaffold(
      title: 'Terms & Conditions',
      child: Column(
        children: sections
            .map(
              (section) => Padding(
                padding: const EdgeInsets.only(bottom: 16),
                child: SurfaceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        section.$1,
                        style: Theme.of(context).textTheme.titleLarge?.copyWith(
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(height: 10),
                      Text(
                        section.$2,
                        style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                          color: AppColors.muted,
                          height: 1.6,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            )
            .toList(),
      ),
    );
  }
}

class _UsageRow extends StatelessWidget {
  const _UsageRow({
    required this.label,
    required this.value,
    required this.color,
  });

  final String label;
  final double value;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Expanded(child: Text(label)),
            Text('${(value * 100).round()}%'),
          ],
        ),
        const SizedBox(height: 8),
        ClipRRect(
          borderRadius: BorderRadius.circular(999),
          child: LinearProgressIndicator(
            value: value,
            minHeight: 10,
            color: color,
            backgroundColor: color.withValues(alpha: 0.12),
          ),
        ),
      ],
    );
  }
}

class _SessionTile extends StatelessWidget {
  const _SessionTile({
    required this.device,
    required this.location,
    required this.current,
  });

  final String device;
  final String location;
  final bool current;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        CircleAvatar(
          backgroundColor: AppColors.primary.withValues(alpha: 0.12),
          child: const Icon(Icons.devices_outlined, color: AppColors.primary),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(device, style: const TextStyle(fontWeight: FontWeight.w700)),
              const SizedBox(height: 4),
              Text(location, style: Theme.of(context).textTheme.bodySmall),
            ],
          ),
        ),
        StatusPill(
          label: current ? 'Current' : 'Recent',
          color: current ? AppColors.success : AppColors.secondary,
          selected: true,
        ),
      ],
    );
  }
}

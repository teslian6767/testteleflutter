import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../../../state/app_state.dart';
import '../../../../ui/screens/main/management_screens.dart';
import '../../../../ui/screens/main/primary_screens.dart';
import '../../../../ui/widgets/app_widgets.dart';

class BusinessDashboardPage extends StatelessWidget {
  const BusinessDashboardPage({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    return PageContainer(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SurfaceCard(
            color: const Color(0xFF0F172A),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  appState.currentUser.company,
                  style: Theme.of(context).textTheme.displaySmall?.copyWith(
                    color: Colors.white,
                    fontWeight: FontWeight.w800,
                  ),
                ),
                const SizedBox(height: 10),
                Text(
                  'Business home with listings, leads, dummy chats, and account actions.',
                  style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                    color: Colors.white70,
                    height: 1.6,
                  ),
                ),
                const SizedBox(height: 18),
                Wrap(
                  spacing: 10,
                  runSpacing: 10,
                  children: [
                    FilledButton.tonalIcon(
                      onPressed: () =>
                          pushPage(context, const ProductsScreen()),
                      icon: const Icon(Icons.inventory_2_outlined),
                      label: const Text('Listings'),
                    ),
                    FilledButton.tonalIcon(
                      onPressed: () => pushPage(context, const LeadsScreen()),
                      icon: const Icon(Icons.track_changes_rounded),
                      label: const Text('Leads'),
                    ),
                    FilledButton.tonalIcon(
                      onPressed: () =>
                          pushPage(context, const ContentHubScreen()),
                      icon: const Icon(Icons.photo_library_outlined),
                      label: const Text('Content'),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          LayoutBuilder(
            builder: (context, constraints) {
              final cards = [
                MetricTile(
                  label: 'Listings',
                  value: '${appState.myProducts.length}',
                  color: const Color(0xFF5B4CF0),
                  icon: Icons.inventory_2_rounded,
                ),
                MetricTile(
                  label: 'Leads',
                  value: '${appState.leads.length}',
                  color: const Color(0xFFF59E0B),
                  icon: Icons.track_changes_rounded,
                ),
                MetricTile(
                  label: 'Conversations',
                  value: '${appState.threads.length}',
                  color: const Color(0xFF0EA5E9),
                  icon: Icons.chat_bubble_rounded,
                ),
                MetricTile(
                  label: 'Pipeline',
                  value: formatMoney(appState.leadsPipelineValue),
                  color: const Color(0xFF10B981),
                  icon: Icons.insights_rounded,
                ),
              ];
              final crossAxisCount = constraints.maxWidth > 940
                  ? 4
                  : constraints.maxWidth > 620
                  ? 2
                  : 1;
              return GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: cards.length,
                gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: crossAxisCount,
                  crossAxisSpacing: 16,
                  mainAxisSpacing: 16,
                  childAspectRatio: 1.35,
                ),
                itemBuilder: (context, index) => cards[index],
              );
            },
          ),
          const SizedBox(height: 20),
          SurfaceCard(
            child: SectionHeading(
              title: 'Recent messages',
              subtitle:
                  'Active dummy conversations stay working from the business home.',
              action: FilledButton.tonal(
                onPressed: () => pushPage(context, const ConversationsScreen()),
                child: const Text('View all'),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

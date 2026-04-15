import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../../../state/app_state.dart';
import '../../../../ui/screens/main/management_screens.dart';
import '../../../../ui/widgets/app_widgets.dart';

class AnalyticsPage extends StatelessWidget {
  const AnalyticsPage({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    return DetailScaffold(
      title: 'Analytics',
      child: Column(
        children: [
          MetricTile(
            label: 'Listings',
            value: '${appState.myProducts.length}',
            color: const Color(0xFF5B4CF0),
            icon: Icons.inventory_2_rounded,
          ),
          const SizedBox(height: 16),
          MetricTile(
            label: 'Chats',
            value: '${appState.threads.length}',
            color: const Color(0xFF0EA5E9),
            icon: Icons.chat_bubble_rounded,
          ),
          const SizedBox(height: 16),
          MetricTile(
            label: 'Pipeline',
            value: formatMoney(appState.leadsPipelineValue),
            color: const Color(0xFF10B981),
            icon: Icons.trending_up_rounded,
          ),
        ],
      ),
    );
  }
}

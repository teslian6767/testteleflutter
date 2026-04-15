import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../../core/app_theme.dart';
import '../../../data/models.dart';
import '../../../state/app_state.dart';
import '../../widgets/app_widgets.dart';
import 'management_screens.dart';

class AccurateMessagesScreen extends StatefulWidget {
  const AccurateMessagesScreen({super.key});

  @override
  State<AccurateMessagesScreen> createState() => _AccurateMessagesScreenState();
}

class _AccurateMessagesScreenState extends State<AccurateMessagesScreen> {
  final _searchController = TextEditingController();
  String? _selectedFolder;

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final query = _searchController.text.toLowerCase();

    List<ConversationThread> threads = switch (_selectedFolder) {
      'Archived' =>
        appState.threads
            .where((thread) => thread.folder == ThreadFolder.archived)
            .toList(),
      'Active' =>
        appState.threads
            .where((thread) => thread.folder == ThreadFolder.active)
            .toList(),
      'Inbox' =>
        appState.threads
            .where((thread) => thread.folder == ThreadFolder.inbox)
            .toList(),
      _ => appState.threads,
    };

    threads = threads
        .where(
          (thread) =>
              thread.business.name.toLowerCase().contains(query) ||
              thread.subject.toLowerCase().contains(query) ||
              thread.preview.toLowerCase().contains(query),
        )
        .toList();

    return PageContainer(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SurfaceCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (_selectedFolder != null)
                  TextButton.icon(
                    onPressed: () => setState(() => _selectedFolder = null),
                    icon: const Icon(Icons.arrow_back_rounded),
                    label: const Text('Back to folders'),
                  ),
                Text(
                  'Messages',
                  style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                    fontWeight: FontWeight.w800,
                  ),
                ),
                const SizedBox(height: 16),
                SearchTextField(
                  controller: _searchController,
                  hintText: 'Search messages...',
                  onChanged: (_) => setState(() {}),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          if (_selectedFolder == null) ...[
            LayoutBuilder(
              builder: (context, constraints) {
                final crossAxisCount = constraints.maxWidth > 720 ? 2 : 1;
                final cards = [
                  _FolderHeroCard(
                    title: 'All Messages',
                    subtitle: '${appState.threads.length} messages',
                    icon: Icons.chat_bubble_outline_rounded,
                    color: const Color(0xFF16A34A),
                    onTap: () => setState(() => _selectedFolder = 'All'),
                  ),
                  _FolderHeroCard(
                    title: 'Calls',
                    subtitle: '${appState.callLogs.length} connects',
                    icon: Icons.call_outlined,
                    color: const Color(0xFF2563EB),
                    onTap: () => setState(() => _selectedFolder = 'Calls'),
                  ),
                ];
                return GridView.builder(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  itemCount: cards.length,
                  gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: crossAxisCount,
                    crossAxisSpacing: 14,
                    mainAxisSpacing: 14,
                    childAspectRatio: 1.5,
                  ),
                  itemBuilder: (context, index) => cards[index],
                );
              },
            ),
            const SizedBox(height: 24),
            Row(
              children: [
                Expanded(child: Divider(color: const Color(0xFFD1D5DB))),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 12),
                  child: Text(
                    'Your Folders',
                    style: Theme.of(context).textTheme.bodySmall?.copyWith(
                      color: AppColors.muted,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                Expanded(child: Divider(color: const Color(0xFFD1D5DB))),
              ],
            ),
            const SizedBox(height: 18),
            Wrap(
              spacing: 14,
              runSpacing: 14,
              children: [
                _FolderMiniCard(
                  title: 'Inbox',
                  count: appState.threads
                      .where((thread) => thread.folder == ThreadFolder.inbox)
                      .length,
                  color: const Color(0xFF16A34A),
                  onTap: () => setState(() => _selectedFolder = 'Inbox'),
                ),
                _FolderMiniCard(
                  title: 'Active',
                  count: appState.threads
                      .where((thread) => thread.folder == ThreadFolder.active)
                      .length,
                  color: const Color(0xFFF59E0B),
                  onTap: () => setState(() => _selectedFolder = 'Active'),
                ),
                _FolderMiniCard(
                  title: 'Archived',
                  count: appState.threads
                      .where((thread) => thread.folder == ThreadFolder.archived)
                      .length,
                  color: const Color(0xFF6B7280),
                  onTap: () => setState(() => _selectedFolder = 'Archived'),
                ),
              ],
            ),
          ] else if (_selectedFolder == 'Calls') ...[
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
                      '${log.inApp ? 'MyTelephone' : 'Phone'} • ${formatShortDate(log.time)}',
                    ),
                  ),
                ),
              ),
            ),
          ] else ...[
            ...threads.map(
              (thread) => Padding(
                padding: const EdgeInsets.only(bottom: 14),
                child: SurfaceCard(
                  onTap: () =>
                      pushPage(context, ChatScreen(threadId: thread.id)),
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
                              style: const TextStyle(
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              thread.preview,
                              maxLines: 2,
                              overflow: TextOverflow.ellipsis,
                              style: Theme.of(context).textTheme.bodySmall,
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 12),
                      if (thread.unreadCount > 0)
                        CircleAvatar(
                          radius: 12,
                          backgroundColor: AppColors.primary,
                          child: Text(
                            '${thread.unreadCount}',
                            style: const TextStyle(
                              color: Colors.white,
                              fontSize: 11,
                            ),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ],
      ),
    );
  }
}

class _FolderHeroCard extends StatelessWidget {
  const _FolderHeroCard({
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
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(22),
      child: Container(
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          gradient: LinearGradient(
            colors: [color, color.withValues(alpha: 0.82)],
          ),
          borderRadius: BorderRadius.circular(22),
          boxShadow: [
            BoxShadow(
              color: color.withValues(alpha: 0.18),
              blurRadius: 24,
              offset: const Offset(0, 14),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            CircleAvatar(
              radius: 24,
              backgroundColor: Colors.white.withValues(alpha: 0.18),
              child: Icon(icon, color: Colors.white),
            ),
            const SizedBox(height: 12),
            Text(
              title,
              style: const TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w700,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              subtitle,
              style: TextStyle(
                color: Colors.white.withValues(alpha: 0.82),
                fontSize: 12,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _FolderMiniCard extends StatelessWidget {
  const _FolderMiniCard({
    required this.title,
    required this.count,
    required this.color,
    required this.onTap,
  });

  final String title;
  final int count;
  final Color color;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(20),
      child: Container(
        width: 132,
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: const Color(0xFFE5E7EB)),
        ),
        child: Column(
          children: [
            CircleAvatar(
              backgroundColor: color.withValues(alpha: 0.12),
              child: Icon(Icons.folder_outlined, color: color),
            ),
            const SizedBox(height: 10),
            Text(title, style: const TextStyle(fontWeight: FontWeight.w700)),
            const SizedBox(height: 2),
            Text(
              '$count messages',
              style: Theme.of(context).textTheme.bodySmall,
            ),
          ],
        ),
      ),
    );
  }
}

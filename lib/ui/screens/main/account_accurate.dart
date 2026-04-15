import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../../core/app_theme.dart';
import '../../../state/app_state.dart';
import '../../widgets/app_widgets.dart';
import '../settings/settings_screens.dart';
import 'management_screens.dart';

class AccurateAccountScreen extends StatelessWidget {
  const AccurateAccountScreen({super.key});

  @override
  Widget build(BuildContext context) {
    Widget section({
      required String title,
      required Color tint,
      required Widget child,
    }) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: Text(
              title,
              style: Theme.of(context).textTheme.bodySmall?.copyWith(
                fontWeight: FontWeight.w800,
                color: AppColors.muted,
                letterSpacing: 0.8,
              ),
            ),
          ),
          Container(
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [
                  tint.withValues(alpha: 0.12),
                  tint.withValues(alpha: 0.04),
                ],
              ),
              borderRadius: BorderRadius.circular(22),
              border: Border.all(color: tint.withValues(alpha: 0.16)),
            ),
            child: child,
          ),
        ],
      );
    }

    Widget tile({
      required String title,
      required String subtitle,
      required IconData icon,
      required Color color,
      required VoidCallback onTap,
      bool divider = true,
    }) {
      return InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(18),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            children: [
              Row(
                children: [
                  CircleAvatar(
                    backgroundColor: color.withValues(alpha: 0.12),
                    child: Icon(icon, color: color),
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          title,
                          style: const TextStyle(fontWeight: FontWeight.w700),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          subtitle,
                          style: Theme.of(context).textTheme.bodySmall,
                        ),
                      ],
                    ),
                  ),
                  const Icon(
                    Icons.chevron_right_rounded,
                    color: AppColors.muted,
                  ),
                ],
              ),
              if (divider)
                const Padding(
                  padding: EdgeInsets.only(top: 16),
                  child: Divider(height: 1),
                ),
            ],
          ),
        ),
      );
    }

    return PageContainer(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const AnimatedEntrance(
            child: SectionHeading(
              title: 'Account Settings',
              subtitle:
                  'Profile, billing, preferences, security, help, and legal.',
            ),
          ),
          const SizedBox(height: 20),
          section(
            title: 'PROFILE MANAGEMENT',
            tint: const Color(0xFF2563EB),
            child: tile(
              title: 'Edit Profile',
              subtitle: 'Update your business information',
              icon: Icons.person_outline_rounded,
              color: const Color(0xFF2563EB),
              onTap: () => pushPage(context, const EditProfileScreen()),
              divider: false,
            ),
          ),
          const SizedBox(height: 18),
          section(
            title: 'BILLING & PAYMENTS',
            tint: const Color(0xFFF59E0B),
            child: Column(
              children: [
                tile(
                  title: 'Subscription',
                  subtitle: 'Manage your subscription plan',
                  icon: Icons.credit_card_outlined,
                  color: const Color(0xFFF59E0B),
                  onTap: () => pushPage(context, const SubscriptionScreen()),
                ),
                tile(
                  title: 'Payment Methods',
                  subtitle: 'Manage cards and payment options',
                  icon: Icons.account_balance_wallet_outlined,
                  color: const Color(0xFF7C3AED),
                  onTap: () => pushPage(context, const PaymentMethodsScreen()),
                  divider: false,
                ),
              ],
            ),
          ),
          const SizedBox(height: 18),
          section(
            title: 'PREFERENCES',
            tint: const Color(0xFF16A34A),
            child: tile(
              title: 'Notifications',
              subtitle: 'Manage notification preferences',
              icon: Icons.notifications_outlined,
              color: const Color(0xFF16A34A),
              onTap: () => pushPage(context, const NotificationsScreen()),
              divider: false,
            ),
          ),
          const SizedBox(height: 18),
          section(
            title: 'SECURITY & PRIVACY',
            tint: const Color(0xFF7C3AED),
            child: tile(
              title: 'Privacy & Security',
              subtitle: 'Control your privacy settings',
              icon: Icons.lock_outline_rounded,
              color: const Color(0xFF7C3AED),
              onTap: () => pushPage(context, const PrivacySecurityScreen()),
              divider: false,
            ),
          ),
          const SizedBox(height: 18),
          section(
            title: 'HELP & LEGAL',
            tint: const Color(0xFF0F766E),
            child: Column(
              children: [
                tile(
                  title: 'Help & Support',
                  subtitle: 'Get help and contact us',
                  icon: Icons.help_outline_rounded,
                  color: const Color(0xFF0F766E),
                  onTap: () => pushPage(context, const HelpSupportScreen()),
                ),
                tile(
                  title: 'Terms & Conditions',
                  subtitle: 'Read our terms and policies',
                  icon: Icons.description_outlined,
                  color: const Color(0xFF6B7280),
                  onTap: () => pushPage(context, const TermsScreen()),
                  divider: false,
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          OutlinedButton.icon(
            onPressed: () => context.read<AppState>().logout(),
            style: OutlinedButton.styleFrom(
              foregroundColor: AppColors.danger,
              side: const BorderSide(color: Color(0xFFFECACA)),
            ),
            icon: const Icon(Icons.logout_rounded),
            label: const Text('Log Out'),
          ),
          const SizedBox(height: 16),
          const SurfaceCard(
            child: Center(
              child: Column(
                children: [
                  Text('Version 1.0.0'),
                  SizedBox(height: 4),
                  Text('© 2026 Kaarwa Universal Pvt Ltd'),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

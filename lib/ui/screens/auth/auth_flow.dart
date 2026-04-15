import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../../core/app_theme.dart';
import '../../../data/models.dart';
import '../../../state/app_state.dart';
import '../../widgets/app_widgets.dart';

enum AuthStage { login, otp, chooseAccount, business, personal }

class AuthFlowScreen extends StatefulWidget {
  const AuthFlowScreen({super.key, this.initialStage = AuthStage.login});

  final AuthStage initialStage;

  @override
  State<AuthFlowScreen> createState() => _AuthFlowScreenState();
}

class _AuthFlowScreenState extends State<AuthFlowScreen> {
  late AuthStage _stage;
  final _phoneController = TextEditingController();
  final _otpController = TextEditingController(text: '123456');
  final _businessNameController = TextEditingController(text: 'John Anderson');
  final _companyController = TextEditingController(
    text: 'Anderson Enterprises',
  );
  final _businessEmailController = TextEditingController(
    text: 'john.anderson@business.com',
  );
  final _businessLocationController = TextEditingController(
    text: 'New York, NY',
  );
  final _businessBioController = TextEditingController(
    text:
        'We help modern teams source premium office products and scalable workplace kits.',
  );
  final _categoryController = TextEditingController(text: 'Retail & Wholesale');
  final _personalNameController = TextEditingController(text: 'John Anderson');
  final _personalEmailController = TextEditingController(
    text: 'john.anderson@business.com',
  );
  final _personalLocationController = TextEditingController(
    text: 'New York, NY',
  );

  @override
  void initState() {
    super.initState();
    _stage = widget.initialStage;
  }

  @override
  void dispose() {
    _phoneController.dispose();
    _otpController.dispose();
    _businessNameController.dispose();
    _companyController.dispose();
    _businessEmailController.dispose();
    _businessLocationController.dispose();
    _businessBioController.dispose();
    _categoryController.dispose();
    _personalNameController.dispose();
    _personalEmailController.dispose();
    _personalLocationController.dispose();
    super.dispose();
  }

  void _showError(String message) {
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text(message)));
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    return Scaffold(
      body: DecoratedBox(
        decoration: const BoxDecoration(gradient: AppColors.shellGradient),
        child: SafeArea(
          child: LayoutBuilder(
            builder: (context, constraints) {
              final isWide = constraints.maxWidth >= 960;
              final form = AnimatedSwitcher(
                duration: const Duration(milliseconds: 300),
                switchInCurve: Curves.easeOutCubic,
                switchOutCurve: Curves.easeInCubic,
                child: _buildStageCard(context, appState),
              );
              if (!isWide) {
                return SingleChildScrollView(
                  padding: const EdgeInsets.all(20),
                  child: form,
                );
              }
              return Row(
                children: [
                  Expanded(
                    child: Padding(
                      padding: const EdgeInsets.all(32),
                      child: _MarketingPanel(
                        onQuickLogin: (type) {
                          context.read<AppState>().setAuthMode(type);
                          _phoneController.text = '5551234567';
                          setState(() => _stage = AuthStage.otp);
                        },
                      ),
                    ),
                  ),
                  Expanded(
                    child: Center(
                      child: ConstrainedBox(
                        constraints: const BoxConstraints(maxWidth: 560),
                        child: SingleChildScrollView(
                          padding: const EdgeInsets.all(32),
                          child: form,
                        ),
                      ),
                    ),
                  ),
                ],
              );
            },
          ),
        ),
      ),
    );
  }

  Widget _buildStageCard(BuildContext context, AppState appState) {
    switch (_stage) {
      case AuthStage.login:
        return _AuthCard(
          key: const ValueKey('login'),
          title: 'Welcome to MyTelephone',
          subtitle:
              'A responsive B2B networking workspace with dummy data, live search, and fully wired demo flows.',
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const _FeatureRow(),
              const SizedBox(height: 24),
              Text(
                'Login as',
                style: Theme.of(
                  context,
                ).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w700),
              ),
              const SizedBox(height: 12),
              SegmentedButton<AccountType>(
                showSelectedIcon: false,
                segments: AccountType.values
                    .map(
                      (type) => ButtonSegment<AccountType>(
                        value: type,
                        icon: Icon(
                          type == AccountType.business
                              ? Icons.apartment_rounded
                              : Icons.person_rounded,
                        ),
                        label: Text(type.label),
                      ),
                    )
                    .toList(),
                selected: {appState.authMode},
                onSelectionChanged: (selection) {
                  context.read<AppState>().setAuthMode(selection.first);
                },
              ),
              const SizedBox(height: 12),
              Text(
                appState.authMode.description,
                style: Theme.of(
                  context,
                ).textTheme.bodySmall?.copyWith(color: AppColors.muted),
              ),
              const SizedBox(height: 16),
              TextField(
                controller: _phoneController,
                keyboardType: TextInputType.phone,
                decoration: const InputDecoration(
                  labelText: 'Phone number',
                  hintText: 'Enter 10-digit number',
                  prefixIcon: Icon(Icons.phone_outlined),
                ),
              ),
              const SizedBox(height: 16),
              ElevatedButton.icon(
                onPressed: () {
                  final ok = context.read<AppState>().requestOtp(
                    _phoneController.text,
                  );
                  if (!ok) {
                    _showError('Enter a valid phone number to continue.');
                    return;
                  }
                  setState(() => _stage = AuthStage.otp);
                },
                icon: const Icon(Icons.arrow_forward_rounded),
                label: Text('Send OTP for ${appState.authMode.label}'),
              ),
              const SizedBox(height: 10),
              OutlinedButton(
                onPressed: () =>
                    setState(() => _stage = AuthStage.chooseAccount),
                child: const Text('Create account'),
              ),
              const SizedBox(height: 14),
              Text(
                'Demo OTP: 123456',
                style: Theme.of(
                  context,
                ).textTheme.bodySmall?.copyWith(color: AppColors.muted),
              ),
            ],
          ),
        );
      case AuthStage.otp:
        return _AuthCard(
          key: const ValueKey('otp'),
          title: 'Verify your number',
          subtitle:
              'We sent a code to +91 ${appState.pendingPhone.isEmpty ? _phoneController.text : appState.pendingPhone}.',
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              TextField(
                controller: _otpController,
                keyboardType: TextInputType.number,
                decoration: const InputDecoration(
                  labelText: 'One-time password',
                  prefixIcon: Icon(Icons.lock_outline_rounded),
                ),
              ),
              const SizedBox(height: 16),
              ElevatedButton(
                onPressed: () {
                  final ok = context.read<AppState>().verifyOtp(
                    _otpController.text,
                  );
                  if (!ok) {
                    _showError('Use the demo OTP 123456.');
                  }
                },
                child: const Text('Verify and continue'),
              ),
              const SizedBox(height: 10),
              TextButton(
                onPressed: () => setState(() => _stage = AuthStage.login),
                child: const Text('Change number'),
              ),
            ],
          ),
        );
      case AuthStage.chooseAccount:
        return _AuthCard(
          key: const ValueKey('choose'),
          title: 'Choose account type',
          subtitle:
              'Start as a business or as an individual operator. Both flows are fully functional with local demo state.',
          child: Column(
            children: [
              _ChoiceTile(
                icon: Icons.apartment_rounded,
                title: 'Business account',
                subtitle:
                    'For teams, catalogs, leads, and shared company profiles.',
                color: const Color(0xFF5B4CF0),
                onTap: () => setState(() => _stage = AuthStage.business),
              ),
              const SizedBox(height: 12),
              _ChoiceTile(
                icon: Icons.person_outline_rounded,
                title: 'Personal account',
                subtitle: 'For consultants, solo operators, and freelancers.',
                color: const Color(0xFF0EA5E9),
                onTap: () => setState(() => _stage = AuthStage.personal),
              ),
              const SizedBox(height: 12),
              TextButton(
                onPressed: () => setState(() => _stage = AuthStage.login),
                child: const Text('Back to login'),
              ),
            ],
          ),
        );
      case AuthStage.business:
        return _AuthCard(
          key: const ValueKey('business'),
          title: 'Register your business',
          subtitle:
              'Set up a polished company profile with a professional flow and responsive dashboard.',
          child: Column(
            children: [
              TextField(
                controller: _businessNameController,
                decoration: const InputDecoration(
                  labelText: 'Your name',
                  prefixIcon: Icon(Icons.person_outline_rounded),
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _companyController,
                decoration: const InputDecoration(
                  labelText: 'Company',
                  prefixIcon: Icon(Icons.business_outlined),
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _businessEmailController,
                decoration: const InputDecoration(
                  labelText: 'Business email',
                  prefixIcon: Icon(Icons.email_outlined),
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _categoryController,
                decoration: const InputDecoration(
                  labelText: 'Category',
                  prefixIcon: Icon(Icons.category_outlined),
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _businessLocationController,
                decoration: const InputDecoration(
                  labelText: 'Location',
                  prefixIcon: Icon(Icons.location_on_outlined),
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _businessBioController,
                maxLines: 4,
                decoration: const InputDecoration(
                  labelText: 'Business bio',
                  alignLabelWithHint: true,
                  prefixIcon: Icon(Icons.notes_rounded),
                ),
              ),
              const SizedBox(height: 16),
              ElevatedButton(
                onPressed: () {
                  context.read<AppState>().registerBusiness(
                    name: _businessNameController.text.trim(),
                    company: _companyController.text.trim(),
                    email: _businessEmailController.text.trim(),
                    phone: _phoneController.text.trim().isEmpty
                        ? '+1 555 123 4567'
                        : _phoneController.text.trim(),
                    category: _categoryController.text.trim(),
                    location: _businessLocationController.text.trim(),
                    bio: _businessBioController.text.trim(),
                  );
                },
                child: const Text('Create business workspace'),
              ),
            ],
          ),
        );
      case AuthStage.personal:
        return _AuthCard(
          key: const ValueKey('personal'),
          title: 'Register personal account',
          subtitle:
              'Create a polished individual profile for outreach, content, and partnerships.',
          child: Column(
            children: [
              TextField(
                controller: _personalNameController,
                decoration: const InputDecoration(
                  labelText: 'Full name',
                  prefixIcon: Icon(Icons.person_outline_rounded),
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _personalEmailController,
                decoration: const InputDecoration(
                  labelText: 'Email',
                  prefixIcon: Icon(Icons.email_outlined),
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _personalLocationController,
                decoration: const InputDecoration(
                  labelText: 'Location',
                  prefixIcon: Icon(Icons.location_on_outlined),
                ),
              ),
              const SizedBox(height: 16),
              ElevatedButton(
                onPressed: () {
                  context.read<AppState>().registerPersonal(
                    name: _personalNameController.text.trim(),
                    email: _personalEmailController.text.trim(),
                    phone: _phoneController.text.trim().isEmpty
                        ? '+1 555 123 4567'
                        : _phoneController.text.trim(),
                    location: _personalLocationController.text.trim(),
                  );
                },
                child: const Text('Create personal workspace'),
              ),
            ],
          ),
        );
    }
  }
}

class _AuthCard extends StatelessWidget {
  const _AuthCard({
    super.key,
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
      padding: const EdgeInsets.all(28),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                height: 58,
                width: 58,
                decoration: const BoxDecoration(
                  gradient: AppColors.brandGradient,
                  borderRadius: BorderRadius.all(Radius.circular(18)),
                ),
                child: const Icon(
                  Icons.hub_rounded,
                  color: Colors.white,
                  size: 28,
                ),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Text(
                  'MyTelephone',
                  style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 28),
          Text(
            title,
            style: Theme.of(
              context,
            ).textTheme.headlineMedium?.copyWith(fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 10),
          Text(
            subtitle,
            style: Theme.of(context).textTheme.bodyMedium?.copyWith(
              color: AppColors.muted,
              height: 1.5,
            ),
          ),
          const SizedBox(height: 28),
          child,
        ],
      ),
    );
  }
}

class _FeatureRow extends StatelessWidget {
  const _FeatureRow();

  @override
  Widget build(BuildContext context) {
    const items = [
      (Icons.people_alt_outlined, 'Connect', Color(0xFF5B4CF0)),
      (Icons.chat_bubble_outline_rounded, 'Message', Color(0xFF0EA5E9)),
      (Icons.trending_up_rounded, 'Grow', Color(0xFF10B981)),
    ];
    return Row(
      children: items
          .map(
            (item) => Expanded(
              child: Container(
                margin: EdgeInsets.only(right: item == items.last ? 0 : 12),
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: item.$3.withValues(alpha: 0.08),
                  borderRadius: BorderRadius.circular(22),
                ),
                child: Column(
                  children: [
                    CircleAvatar(
                      radius: 22,
                      backgroundColor: item.$3.withValues(alpha: 0.12),
                      child: Icon(item.$1, color: item.$3),
                    ),
                    const SizedBox(height: 10),
                    Text(
                      item.$2,
                      style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          )
          .toList(),
    );
  }
}

class _ChoiceTile extends StatelessWidget {
  const _ChoiceTile({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.color,
    required this.onTap,
  });

  final IconData icon;
  final String title;
  final String subtitle;
  final Color color;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return SurfaceCard(
      onTap: onTap,
      color: color.withValues(alpha: 0.06),
      child: Row(
        children: [
          CircleAvatar(
            radius: 26,
            backgroundColor: color.withValues(alpha: 0.16),
            child: Icon(icon, color: color),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: Theme.of(
                    context,
                  ).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 4),
                Text(
                  subtitle,
                  style: Theme.of(
                    context,
                  ).textTheme.bodyMedium?.copyWith(color: AppColors.muted),
                ),
              ],
            ),
          ),
          Icon(Icons.arrow_forward_rounded, color: color),
        ],
      ),
    );
  }
}

class _MarketingPanel extends StatelessWidget {
  const _MarketingPanel({required this.onQuickLogin});

  final ValueChanged<AccountType> onQuickLogin;

  @override
  Widget build(BuildContext context) {
    return SurfaceCard(
      padding: const EdgeInsets.all(32),
      color: const Color(0xFF0F172A),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            height: 64,
            width: 64,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(22),
              gradient: AppColors.brandGradient,
            ),
            child: const Icon(Icons.hub_rounded, color: Colors.white, size: 30),
          ),
          const SizedBox(height: 28),
          Text(
            'Professional B2B flow, already wired.',
            style: Theme.of(context).textTheme.displaySmall?.copyWith(
              color: Colors.white,
              fontWeight: FontWeight.w800,
            ),
          ),
          const SizedBox(height: 16),
          Text(
            'Search, login, product management, conversations, account settings, leads, payments, and responsive navigation all work with local dummy data.',
            style: Theme.of(context).textTheme.bodyLarge?.copyWith(
              color: Colors.white.withValues(alpha: 0.72),
              height: 1.6,
            ),
          ),
          const SizedBox(height: 28),
          Wrap(
            spacing: 12,
            runSpacing: 12,
            children: const [
              _MetricChip(label: 'Animated UI'),
              _MetricChip(label: 'Responsive layout'),
              _MetricChip(label: 'Search + filters'),
              _MetricChip(label: 'Dummy backend flow'),
            ],
          ),
          const Spacer(),
          ElevatedButton(
            onPressed: () => onQuickLogin(AccountType.business),
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.white,
              foregroundColor: AppColors.ink,
            ),
            child: const Text('Use demo business login'),
          ),
          const SizedBox(height: 12),
          OutlinedButton(
            onPressed: () => onQuickLogin(AccountType.personal),
            style: OutlinedButton.styleFrom(
              foregroundColor: Colors.white,
              side: const BorderSide(color: Colors.white30),
            ),
            child: const Text('Use demo user login'),
          ),
        ],
      ),
    );
  }
}

class _MetricChip extends StatelessWidget {
  const _MetricChip({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.08),
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: Colors.white.withValues(alpha: 0.08)),
      ),
      child: Text(
        label,
        style: Theme.of(context).textTheme.bodyMedium?.copyWith(
          color: Colors.white,
          fontWeight: FontWeight.w700,
        ),
      ),
    );
  }
}

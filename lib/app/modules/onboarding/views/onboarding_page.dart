import 'package:flutter/material.dart';

import '../../../../core/app_theme.dart';
import '../../../../ui/widgets/app_widgets.dart';
import '../widgets/onboarding_slide.dart';

class OnboardingPage extends StatefulWidget {
  const OnboardingPage({super.key, this.onComplete});

  final VoidCallback? onComplete;

  @override
  State<OnboardingPage> createState() => _OnboardingPageState();
}

class _OnboardingPageState extends State<OnboardingPage> {
  int _index = 0;

  static const _slides = [
    OnboardingSlideData(
      title: 'Search and discover fast',
      subtitle:
          'Responsive search, categories, and business browsing are ready from the first screen.',
      icon: Icons.search_rounded,
    ),
    OnboardingSlideData(
      title: 'Run the full dummy business flow',
      subtitle:
          'Login, add listings, manage leads, and use working chat threads with auto-replies.',
      icon: Icons.apartment_rounded,
    ),
    OnboardingSlideData(
      title: 'Keep every module polished',
      subtitle:
          'Subscriptions, payments, account pages, and profile flows are already wired for demo use.',
      icon: Icons.auto_awesome_rounded,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final isLast = _index == _slides.length - 1;
    return Scaffold(
      body: DecoratedBox(
        decoration: const BoxDecoration(gradient: AppColors.shellGradient),
        child: SafeArea(
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1180),
              child: Padding(
                padding: const EdgeInsets.all(20),
                child: LayoutBuilder(
                  builder: (context, constraints) {
                    final wide = constraints.maxWidth > 920;
                    final slide = OnboardingSlide(data: _slides[_index]);
                    final actionCard = SurfaceCard(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'What is included',
                            style: Theme.of(context).textTheme.titleLarge
                                ?.copyWith(fontWeight: FontWeight.w700),
                          ),
                          const SizedBox(height: 16),
                          const Wrap(
                            spacing: 10,
                            runSpacing: 10,
                            children: [
                              StatusPill(
                                label: 'Search',
                                color: AppColors.primary,
                                selected: true,
                              ),
                              StatusPill(
                                label: 'Chat',
                                color: AppColors.secondary,
                                selected: true,
                              ),
                              StatusPill(
                                label: 'Listings',
                                color: AppColors.success,
                                selected: true,
                              ),
                              StatusPill(
                                label: 'Responsive UI',
                                color: AppColors.accent,
                                selected: true,
                              ),
                            ],
                          ),
                          const SizedBox(height: 24),
                          Row(
                            children: List.generate(
                              _slides.length,
                              (dotIndex) => Container(
                                margin: EdgeInsets.only(
                                  right: dotIndex == _slides.length - 1 ? 0 : 8,
                                ),
                                width: _index == dotIndex ? 26 : 10,
                                height: 10,
                                decoration: BoxDecoration(
                                  color: _index == dotIndex
                                      ? AppColors.primary
                                      : const Color(0xFFD7DEEE),
                                  borderRadius: BorderRadius.circular(999),
                                ),
                              ),
                            ),
                          ),
                          const SizedBox(height: 24),
                          Row(
                            children: [
                              Expanded(
                                child: OutlinedButton(
                                  onPressed: _index == 0
                                      ? null
                                      : () => setState(() => _index -= 1),
                                  child: const Text('Back'),
                                ),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: ElevatedButton(
                                  onPressed: () {
                                    if (isLast) {
                                      widget.onComplete?.call();
                                      return;
                                    }
                                    setState(() => _index += 1);
                                  },
                                  child: Text(isLast ? 'Start app' : 'Next'),
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    );
                    if (!wide) {
                      return SingleChildScrollView(
                        child: Column(
                          children: [
                            slide,
                            const SizedBox(height: 20),
                            actionCard,
                          ],
                        ),
                      );
                    }
                    return Row(
                      children: [
                        Expanded(flex: 7, child: slide),
                        const SizedBox(width: 20),
                        Expanded(flex: 5, child: actionCard),
                      ],
                    );
                  },
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

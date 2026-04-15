import 'package:flutter/material.dart';
import 'package:get/get.dart';

import '../../../../core/app_theme.dart';
import '../../../data/repositories/offer_repository.dart';
import '../../../../ui/screens/main/management_screens.dart';
import '../../../../ui/widgets/app_widgets.dart';

class OffersPage extends StatelessWidget {
  const OffersPage({super.key});

  @override
  Widget build(BuildContext context) {
    final offers = Get.find<OfferRepository>().getAll();
    return DetailScaffold(
      title: 'Offers',
      child: Column(
        children: offers
            .map(
              (offer) => Padding(
                padding: const EdgeInsets.only(bottom: 16),
                child: SurfaceCard(
                  color: AppColors.primary.withValues(alpha: 0.06),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      StatusPill(
                        label: offer.discountLabel,
                        color: AppColors.primary,
                        selected: true,
                      ),
                      const SizedBox(height: 14),
                      Text(
                        offer.title,
                        style: Theme.of(context).textTheme.titleLarge?.copyWith(
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        offer.description,
                        style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                          color: AppColors.muted,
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

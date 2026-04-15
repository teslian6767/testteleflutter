import '../constants/app_sizes.dart';

class ResponsiveUtils {
  static bool isDesktop(double width) => width >= AppSizes.desktopBreakpoint;
  static bool isTablet(double width) =>
      width >= AppSizes.tabletBreakpoint && width < AppSizes.desktopBreakpoint;
  static bool isMobile(double width) => width < AppSizes.tabletBreakpoint;
}

import 'package:flutter_test/flutter_test.dart';
import 'package:mytelephone_app/main.dart';

void main() {
  testWidgets('shows splash, onboarding, and auth flow on launch', (
    tester,
  ) async {
    await tester.pumpWidget(const MyTelephoneApp());
    expect(find.text('MyTelephone'), findsOneWidget);
    expect(find.text('Loading responsive business workspace'), findsOneWidget);

    await tester.pump(const Duration(milliseconds: 1400));
    await tester.pumpAndSettle();

    expect(find.text('Search and discover fast'), findsOneWidget);
    await tester.tap(find.text('Next'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Next'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Start app'));
    await tester.pumpAndSettle();

    expect(find.text('MyTelephone'), findsWidgets);
    expect(find.text('Send OTP for Business'), findsOneWidget);
    expect(find.text('Create account'), findsOneWidget);
  });
}

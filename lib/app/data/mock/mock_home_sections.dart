class HomeSectionModel {
  const HomeSectionModel({required this.title, required this.subtitle});

  final String title;
  final String subtitle;
}

List<HomeSectionModel> mockHomeSections() => const [
  HomeSectionModel(
    title: 'Recommended connections',
    subtitle: 'Suggested business matches and high-intent partners.',
  ),
  HomeSectionModel(
    title: 'Featured listings',
    subtitle: 'Dummy catalog cards with working detail pages.',
  ),
  HomeSectionModel(
    title: 'Active conversations',
    subtitle: 'Chat threads with auto-replies and archive logic.',
  ),
];

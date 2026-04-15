import '../../../data/models.dart';
import '../../../state/app_state.dart';

class MockLeadService {
  MockLeadService(this._state);

  final AppState _state;

  List<LeadOpportunity> getAll() => _state.leads;
  void save(LeadOpportunity lead) => _state.saveLead(lead);
  void updateStage(String id, LeadStage stage) =>
      _state.updateLeadStage(id, stage);
}

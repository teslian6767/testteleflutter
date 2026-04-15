import '../../core/services/mock_lead_service.dart';
import '../models/lead/lead_model.dart';
import '../models/lead/lead_stage_model.dart';

class LeadRepository {
  LeadRepository(this._service);

  final MockLeadService _service;

  List<LeadModel> getAll() => _service.getAll();
  void save(LeadModel lead) => _service.save(lead);
  void updateStage(String id, LeadStageModel stage) =>
      _service.updateStage(id, stage);
}

package com.gsnms.server.service.rule;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.RuleRequestDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;

public interface RuleService {

    ResponseEntity<BaseResponseDTO> configureRule(RuleRequestDTO ruleRequestDTO);

    ResponseEntity<BaseResponseDTO> deleteRule(String mapId, @PathVariable String ruleId);
}

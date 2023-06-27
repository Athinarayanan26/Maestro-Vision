package com.gsnms.server.service.rule;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.RuleRequestDTO;
import com.gsnms.server.entity.RuleEntity;
import com.gsnms.server.repository.RuleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class RuleServiceImpl implements RuleService {

    @Autowired
    private RuleRepository ruleRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Override
    public ResponseEntity<BaseResponseDTO> configureRule(RuleRequestDTO ruleRequestDTO) {
        Map<String, String> map = new HashMap<>();
        map.put("action", ruleRequestDTO.getAction());
        map.put("ipdst", ruleRequestDTO.getIpdst());
        map.put("ttl", ruleRequestDTO.getTtl());
        map.put("protocol", ruleRequestDTO.getProtocol());
        map.put("counters", ruleRequestDTO.getCounters());
        map.put("priority", ruleRequestDTO.getPriority());
        String status = restTemplate.postForObject("http://" + ruleRequestDTO.getDeviceId() + ":8090/rules/" + ruleRequestDTO.getMapId() + "/" + ruleRequestDTO.getRuleId(), map, String.class);
        if (!status.contains("errval")) {
            RuleEntity ruleEntity = new RuleEntity();
            ruleEntity.setDeviceId(ruleRequestDTO.getDeviceId());
            ruleEntity.setMapId(ruleRequestDTO.getMapId());
            ruleEntity.setRuleId(ruleRequestDTO.getRuleId());
            ruleEntity.setAction(ruleRequestDTO.getAction());
            ruleEntity.setIpdst(ruleRequestDTO.getIpdst());
            ruleEntity.setTtl(ruleRequestDTO.getTtl());
            ruleEntity.setProtocol(ruleRequestDTO.getProtocol());
            ruleEntity.setCounters(ruleRequestDTO.getCounters());
            ruleEntity.setPriority(ruleRequestDTO.getPriority());
            ruleRepository.save(ruleEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Rule is configured successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: Rule is not configured", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteRule(String mapId, @PathVariable String ruleId) {
//        String status = restTemplate.delete("http://" + ruleRequestDTO.getDeviceId() + ":8090/rules/" + ruleRequestDTO.getMapId() + "/" + ruleRequestDTO.getRuleId(), map, String.class);
//        assert status != null;
//
//            return ResponseEntity.ok(new BaseResponseDTO("Rule is configured successfully", 200));
//        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: Rule is not configured", 400));
    }
}

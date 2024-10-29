package com.gsnms.server.utils;

import com.arangodb.springframework.core.ArangoOperations;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.advancePacketBroker.interfaces.SetInterfaceConfigListDTO;
import com.gsnms.server.dto.advanceResponse.tcpEncap.TcpEncapConfigIntfListDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AdvanceUpdateDBUtils {
    @Autowired
    private ArangoOperations arangoOperations;

//    public void updateIGConfig(String key, SetInterfaceConfigListDTO newConfig, String deviceId) {
//
//        newConfig.setDeviceId(null);
//        newConfig.setIsUpdate(null);
//        newConfig.setInterfaceId(null);
//        System.out.println("newConfig:-------------- " + newConfig);
////        private static final String COLLECTION_NAME = "interface_advance";
//        String query = "FOR doc IN " + CollectionVariablesUtils.INTERFACEDB + " " +
//                "FILTER doc.deviceId == @deviceId AND HAS(doc.config, @igKey) " +
//                "UPDATE doc WITH { config: { [@igKey]: @newConfig } } IN " + CollectionVariablesUtils.INTERFACEDB;
//        ObjectMapper objectMapper = new ObjectMapper();
//        objectMapper.setSerializationInclusion(JsonInclude.Include.NON_NULL);
//        Map<String, Object> bindVars = new HashMap<>();
//        bindVars.put("deviceId", deviceId);
//        bindVars.put("igKey", key);
//        bindVars.put("newConfig", newConfig);
//
//        arangoOperations.query(query, bindVars, null);
//        System.out.println("Updating DB........");
//    }
//
//    public void updateTcpConfigIntf(String igKey, TcpEncapConfigIntfListDTO newConfig, String deviceId) {
//        newConfig.setDeviceId(null);
//        newConfig.setIsUpdate(null);
//        newConfig.setInterfaceId(null);
//        System.out.println("newConfig:-------------- " + newConfig);
////        private static final String COLLECTION_NAME = "interface_advance";
//        String query = "FOR doc IN " + CollectionVariablesUtils.INTERFACEDB + " " +
//                "FILTER doc.deviceId == @deviceId AND HAS(doc.config, @igKey) " +
//                "UPDATE doc WITH { config: { [@igKey]: @newConfig } } IN " + CollectionVariablesUtils.INTERFACEDB;
//        ObjectMapper objectMapper = new ObjectMapper();
//        objectMapper.setSerializationInclusion(JsonInclude.Include.NON_NULL);
//        Map<String, Object> bindVars = new HashMap<>();
//        bindVars.put("deviceId", deviceId);
//        bindVars.put("igKey", igKey);
//        bindVars.put("newConfig", newConfig);
//
//        arangoOperations.query(query, bindVars, null);
//        System.out.println("Updating DB........");
//    }

    public void updateIGConfig(String key, SetInterfaceConfigListDTO newConfig, String deviceId) {
        updateConfig(key, newConfig, deviceId, CollectionVariablesUtils.INTERFACEDB, CollectionVariablesUtils.interfaceConfig);
    }

    // Specific method for updating TCP config
    public void updateTcpConfigIntf(String igKey, TcpEncapConfigIntfListDTO newConfig, String deviceId) {
        updateConfig(igKey, newConfig, deviceId, CollectionVariablesUtils.TCPENCAP, CollectionVariablesUtils.tcpConfigIntf);
    }

    //PUT and POST will use this for saving in arangoDB
    private <T> void updateConfig(String key, T newConfig, String deviceId, String collectionName, String parameterName) {

        resetCommonFields(newConfig);


        System.out.println("igKey:-------------- " + key);
        System.out.println("deviceId:-------------- " + deviceId);
        System.out.println("collection:-------------- " + collectionName);
        System.out.println("parametr:-------------- " + parameterName);

        String query = "FOR doc IN " + collectionName + " " +
                "FILTER doc.deviceId == @deviceId AND HAS(doc." + parameterName + ", @igKey) " +
                "UPDATE doc WITH { " + parameterName + ": { [@igKey]: @newConfig } } IN " + collectionName;


        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.setSerializationInclusion(JsonInclude.Include.NON_NULL);
        System.out.println("newConfig:-------------- " + newConfig);

        Map<String, Object> bindVars = new HashMap<>();
        bindVars.put("deviceId", deviceId);
        bindVars.put("igKey", key);
        bindVars.put("newConfig", newConfig);


        arangoOperations.query(query, bindVars, null);
        System.out.println("Updating DB........");
    }

    private void resetCommonFields(Object config) {
        if (config instanceof SetInterfaceConfigListDTO) {
            SetInterfaceConfigListDTO interfaceConfig = (SetInterfaceConfigListDTO) config;
            interfaceConfig.setDeviceId(null);
            interfaceConfig.setIsUpdate(null);
            interfaceConfig.setInterfaceId(null);
        }
//        else if (config instanceof TcpEncapConfigIntfListDTO) {
//            TcpEncapConfigIntfListDTO tcpConfig = (TcpEncapConfigIntfListDTO) config;
//            tcpConfig.setDeviceId(null);
//            tcpConfig.setIsUpdate(null);
//            tcpConfig.setInterfaceId(null);
//        }
    }
}

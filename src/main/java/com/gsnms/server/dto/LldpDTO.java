//package com.gsnms.server.dto;
//
//import com.gsnms.server.entity.LldpEntity;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.List;
//
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//public class LldpDTO {
//    private String deviceId;
//    private List<LldpEntity> lldp;
//}


package com.gsnms.server.dto;

import com.gsnms.server.entity.LldpEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LldpDTO {
    private String deviceId;
    private String systemName;
    private String systemDescription;
    private List<LldpEntity> lldp;


}






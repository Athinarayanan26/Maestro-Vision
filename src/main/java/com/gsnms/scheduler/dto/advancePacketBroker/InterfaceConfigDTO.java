package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceConfigDTO {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private Object IG1;
    private Object IG10;
    private Object IG11;
    private Object IG12;
    private Object IG13;
    private Object IG14;
    private Object IG15;
    private Object IG16;
    private Object IG17;
    private Object IG18;
    private Object IG19;
    private Object IG2;
    private Object IG20;
    private Object IG21;
    private Object IG22;
    private Object IG23;
    private Object IG24;
    private Object IG25;
    private Object IG26;
    private Object IG27;
    private Object IG28;
    private Object IG29;
    private Object IG3;
    private Object IG30;
    private Object IG31;
    private Object IG32;
    private Object IG33;
    private Object IG34;
    private Object IG35;
    private Object IG36;
    private Object IG37;
    private Object IG38;
    private Object IG39;
    private Object IG4;
    private Object IG40;
    private Object IG41;
    private Object IG42;
    private Object IG43;
    private Object IG44;
    private Object IG45;
    private Object IG46;
    private Object IG47;
    private Object IG48;
    private Object IG49;
    private Object IG5;
    private Object IG50;
    private Object IG51;
    private Object IG52;
    private Object IG53;
    private Object IG54;
    private Object IG55;
    private Object IG56;
    private Object IG57;
    private Object IG58;
    private Object IG59;
    private Object IG6;
    private Object IG60;
    private Object IG61;
    private Object IG62;
    private Object IG63;
    private Object IG64;
    private Object IG7;
    private Object IG8;
    private Object IG9;

    public InterfaceConfigDTO(JSONObject jsonObject) {
        this.IG1 = jsonObject.has("IG1") ? jsonObject.get("IG1") : null;
        this.IG10 = jsonObject.has("IG10") ? jsonObject.get("IG10") : null;
        this.IG11 = jsonObject.has("IG11") ? jsonObject.get("IG11") : null;
        this.IG12 = jsonObject.has("IG12") ? jsonObject.get("IG12") : null;
        this.IG13 = jsonObject.has("IG13") ? jsonObject.get("IG13") : null;
        this.IG14 = jsonObject.has("IG14") ? jsonObject.get("IG14") : null;
        this.IG15 = jsonObject.has("IG15") ? jsonObject.get("IG15") : null;
        this.IG16 = jsonObject.has("IG16") ? jsonObject.get("IG16") : null;
        this.IG17 = jsonObject.has("IG17") ? jsonObject.get("IG17") : null;
        this.IG18 = jsonObject.has("IG18") ? jsonObject.get("IG18") : null;
        this.IG19 = jsonObject.has("IG19") ? jsonObject.get("IG19") : null;
        this.IG2 = jsonObject.has("IG2") ? jsonObject.get("IG2") : null;
        this.IG20 = jsonObject.has("IG20") ? jsonObject.get("IG20") : null;
        this.IG21 = jsonObject.has("IG21") ? jsonObject.get("IG21") : null;
        this.IG22 = jsonObject.has("IG22") ? jsonObject.get("IG22") : null;
        this.IG23 = jsonObject.has("IG23") ? jsonObject.get("IG23") : null;
        this.IG24 = jsonObject.has("IG24") ? jsonObject.get("IG24") : null;
        this.IG25 = jsonObject.has("IG25") ? jsonObject.get("IG25") : null;
        this.IG26 = jsonObject.has("IG26") ? jsonObject.get("IG26") : null;
        this.IG27 = jsonObject.has("IG27") ? jsonObject.get("IG27") : null;
        this.IG28 = jsonObject.has("IG28") ? jsonObject.get("IG28") : null;
        this.IG29 = jsonObject.has("IG29") ? jsonObject.get("IG29") : null;
        this.IG3 = jsonObject.has("IG3") ? jsonObject.get("IG3") : null;
        this.IG30 = jsonObject.has("IG30") ? jsonObject.get("IG30") : null;
        this.IG31 = jsonObject.has("IG31") ? jsonObject.get("IG31") : null;
        this.IG32 = jsonObject.has("IG32") ? jsonObject.get("IG32") : null;
        this.IG33 = jsonObject.has("IG33") ? jsonObject.get("IG33") : null;
        this.IG34 = jsonObject.has("IG34") ? jsonObject.get("IG34") : null;
        this.IG35 = jsonObject.has("IG35") ? jsonObject.get("IG35") : null;
        this.IG36 = jsonObject.has("IG36") ? jsonObject.get("IG36") : null;
        this.IG37 = jsonObject.has("IG37") ? jsonObject.get("IG37") : null;
        this.IG38 = jsonObject.has("IG38") ? jsonObject.get("IG38") : null;
        this.IG39 = jsonObject.has("IG39") ? jsonObject.get("IG39") : null;
        this.IG4 = jsonObject.has("IG4") ? jsonObject.get("IG4") : null;
        this.IG40 = jsonObject.has("IG40") ? jsonObject.get("IG40") : null;
        this.IG41 = jsonObject.has("IG41") ? jsonObject.get("IG41") : null;
        this.IG42 = jsonObject.has("IG42") ? jsonObject.get("IG42") : null;
        this.IG43 = jsonObject.has("IG43") ? jsonObject.get("IG43") : null;
        this.IG44 = jsonObject.has("IG44") ? jsonObject.get("IG44") : null;
        this.IG45 = jsonObject.has("IG45") ? jsonObject.get("IG45") : null;
        this.IG46 = jsonObject.has("IG46") ? jsonObject.get("IG46") : null;
        this.IG47 = jsonObject.has("IG47") ? jsonObject.get("IG47") : null;
        this.IG48 = jsonObject.has("IG48") ? jsonObject.get("IG48") : null;
        this.IG49 = jsonObject.has("IG49") ? jsonObject.get("IG49") : null;
        this.IG5 = jsonObject.has("IG5") ? jsonObject.get("IG5") : null;
        this.IG50 = jsonObject.has("IG50") ? jsonObject.get("IG50") : null;
        this.IG51 = jsonObject.has("IG51") ? jsonObject.get("IG51") : null;
        this.IG52 = jsonObject.has("IG52") ? jsonObject.get("IG52") : null;
        this.IG53 = jsonObject.has("IG53") ? jsonObject.get("IG53") : null;
        this.IG54 = jsonObject.has("IG54") ? jsonObject.get("IG54") : null;
        this.IG55 = jsonObject.has("IG55") ? jsonObject.get("IG55") : null;
        this.IG56 = jsonObject.has("IG56") ? jsonObject.get("IG56") : null;
        this.IG57 = jsonObject.has("IG57") ? jsonObject.get("IG57") : null;
        this.IG58 = jsonObject.has("IG58") ? jsonObject.get("IG58") : null;
        this.IG59 = jsonObject.has("IG59") ? jsonObject.get("IG59") : null;
        this.IG6 = jsonObject.has("IG6") ? jsonObject.get("IG6") : null;
        this.IG60 = jsonObject.has("IG60") ? jsonObject.get("IG60") : null;
        this.IG61 = jsonObject.has("IG61") ? jsonObject.get("IG61") : null;
        this.IG62 = jsonObject.has("IG62") ? jsonObject.get("IG62") : null;
        this.IG63 = jsonObject.has("IG63") ? jsonObject.get("IG63") : null;
        this.IG64 = jsonObject.has("IG64") ? jsonObject.get("IG64") : null;
        this.IG7 = jsonObject.has("IG7") ? jsonObject.get("IG7") : null;
        this.IG8 = jsonObject.has("IG8") ? jsonObject.get("IG8") : null;
        this.IG9 = jsonObject.has("IG9") ? jsonObject.get("IG9") : null;
    }
}
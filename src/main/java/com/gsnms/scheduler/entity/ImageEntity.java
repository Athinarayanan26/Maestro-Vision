package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Document(collection = "image")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class ImageEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String currentVersion;

    private String nextVersion;

    private List<String> availableVersion;

    public static ImageEntity getImageObj(Optional<ImageEntity> imageEntityOptional, JSONObject imageObj, String deviceId) {
        ImageEntity imageEntity = imageEntityOptional.isPresent() ? imageEntityOptional.get() : new ImageEntity();
        imageEntity.setDeviceId(deviceId);
        imageEntity.setNextVersion(imageObj.optString("next_version",null));
        imageEntity.setCurrentVersion(imageObj.optString("current_version",null));
        imageEntity.setAvailableVersion(imageObj.has("available_version") ? getAvailableVersionList(imageObj) : new ArrayList<>());
        return imageEntity;
    }

    private static List<String> getAvailableVersionList(JSONObject imageObj) {
        List<String> versionList = new ArrayList<>();
        JSONArray availableVersionArray = imageObj.getJSONArray("available_version");
        availableVersionArray.forEach(availableVersion -> {
            versionList.add(availableVersion.toString());
        });
        return versionList;
    }
}

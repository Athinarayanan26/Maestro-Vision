package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

import java.util.*;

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

    private static List<String> getAvailableVersionList(JSONObject jsonObject) {
        List<String> availableVersionList = new ArrayList<>();
        if (jsonObject.getJSONArray("available_version") != null) {
            for (Object version : jsonObject.optJSONArray("available_version").toList())
                availableVersionList.add(version.toString());
        }
        return availableVersionList;
    }

    public static ImageEntity getImageRecord(JSONObject jsonObject, Optional<ImageEntity> imageEntityOptional) {
        ImageEntity imageEntity = new ImageEntity();
        if (imageEntityOptional.isPresent()) {
            imageEntity = imageEntityOptional.get();
        }
        imageEntity.setCurrentVersion(jsonObject.optString("current_version", null));
        imageEntity.setNextVersion(jsonObject.optString("next_version", null));
        imageEntity.setAvailableVersion(getAvailableVersionList(jsonObject));
        return imageEntity;
    }
}
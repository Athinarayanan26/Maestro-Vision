package com.gsnms.server.enums;

import lombok.Getter;

@Getter
public enum EventDescriptionType {

    // Authentication events
    USER_LOGGED_IN("User logged in", true),
    USER_LOGGED_OUT("User logged out", true),
    USER_ADDED("User added", true),
    USER_DELETED("User deleted", true),
    USER_UPDATED("User Updated", true),

    // Inventory events
    DEVICE_ADDED("Device added to inventory", false),
    DEVICE_DELETED("Device removed from inventory", false),

    // Configuration events (require module name)
    CONFIG_CREATED("Configuration created", true),
    CONFIG_UPDATED("Configuration updated", true),
    CONFIG_DELETED("Configuration deleted", true),

    // Other events
    SYSTEM_REBOOTED("System rebooted", false),
    FIRMWARE_UPGRADED("Firmware upgraded", false);

    private final String baseDescription;
    private final boolean requiresModule;

    EventDescriptionType(String baseDescription, boolean requiresModule) {
        this.baseDescription = baseDescription;
        this.requiresModule = requiresModule;
    }

    public String format(String moduleName) {
        if (requiresModule && moduleName != null && !moduleName.isEmpty()) {
            return moduleName + " " + baseDescription;
        } else {
            return baseDescription;
        }
    }
}

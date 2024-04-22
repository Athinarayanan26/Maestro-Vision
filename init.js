require("internal").print("Initializing DB...");
db._createDatabase("restconf-db");
db._useDatabase("restconf-db");
db._create("alarm_events");
db._create("alarms");
db._create("device_license");
db._create("devices");
db._create("device_process_info");
db._create("events");
db._create("ipDraft");
db._create("map");
db._create("refresh_token");
db._create("users");
db._create("polling_interval_entity");
db._create("packet_broker_coordinates");
db._create("interfaces");
db._create("interface_edge");
db._create("port_channel");
db._create("rule");
db._create("roles");
db._create("user_alert");
db._create("snmp_community");
db._create("image");
db.users.save(
{"_class":"com.gsnms.server.entity.UserEntity","email":"admin@ecinetworks.com","password":"$2a$10$HU6HCdDeKXP.McQS1fVj0OzGzekRsQs.LC3z.9LXlordmjt197dmG","roles":["ROLE_ADMIN"],"username":"admin@ecinetworks.com", "isCli": true}
);
db.polling_interval_entity.save(
{"_class": "com.gsnms.server.entity.PollingIntervalEntity","devicePollingInterval": 15,"deviceProcessPollingInterval": 30}
);

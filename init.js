require("internal").print("Initializing DB...");
db._createDatabase("restconf-db");
db._useDatabase("restconf-db");
db._create("acl");
db._create("acl_config");
db._create("actions");
db._create("alarms");
db._create("alarm_events");
db._create("apbdevices");
db._create("advance_device_license");
db._create("device_license");
db._create("device_process_info");
db._create("devices");
db._create("dns");
db._create("elag");
db._create("events");
db._create("eventlogs");
db._create("flow");
db._create("flow_regex");
db._create("gre");
db._create("gtpv2");
db._create("http");
db._create("hw_dpdk");
db._create("image");
db._create("ingress_group");
db._create("advance_events");
db._create("interface_advance");
db._create("system_advance_stat");
db._create("sfrsyslog");
db._create("interface_edge");
db._create("interface_stat");
db._create("interface_advance_stat");
db._create("interfaces");
db._create("ip_reass");
db._create("ipDraft");
db._create("license");
db._create("lldp");
db._create("map");
db._create("map_entity");
db._create("netflow");
db._create("ocnos_bgp");
db._create("ocnos_isis_instance");
db._create("ocnos_isis_interface");
db._create("ocnos_ldp_interface");
db._create("ocnos_ospf_interface");
db._create("packet_broker_coordinates");
db._create("person_sample");
db._create("polling_interval_entity");
db._create("port_channel");
db._create("refresh_token");
db._create("roles");
db._create("route");
db._create("rule");
db._create("rule2action");
db._create("sampleEntity");
db._create("sf_tm");
db._create("sflow");
db._create("sip");
db._create("snmp");
db._create("snmp_community");
db._create("snmp_trap");
db._create("sonic_bgp_address_family");
db._create("sonic_bgp_global");
db._create("sonic_bgp_neighbor");
db._create("sonic_bgp_network");
db._create("sys_debug");
db._create("system");
db._create("tcp_encap");
db._create("tcp_reass");
db._create("tcpip_stack");
db._create("user_alert");
db._create("users");
db.users.save({
  "_class": "com.gsnms.server.entity.UserEntity",
  "email": "admin@ecinetworks.com",
  "password": "$2a$10$HU6HCdDeKXP.McQS1fVj0OzGzekRsQs.LC3z.9LXlordmjt197dmG",
  "roles": ["ROLE_ADMIN"],
  "username": "admin@ecinetworks.com",
  "isCli": true
});
db.polling_interval_entity.save(
{"_class": "com.gsnms.server.entity.PollingIntervalEntity","devicePollingInterval": 15,"deviceProcessPollingInterval": 30}
);

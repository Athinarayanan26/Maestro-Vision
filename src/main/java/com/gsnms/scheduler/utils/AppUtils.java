package com.gsnms.scheduler.utils;

public class AppUtils {

    public static final String EXECMD = "EXECMD";

    public static final String INTERFACE_NAMESPACE = "http://www.ipinfusion.com/yang/ocnos/ipi-interface";

    public static final String LLDP_NAMESPACE = "http://www.ipinfusion.com/yang/ocnos/ipi-lldpv2";

    public static final String INTERFACE_CMDTEXT = "<rpc>\n  <get>\n      <filter type=\"subtree\">\n          <interfaces xmlns=\"" + INTERFACE_NAMESPACE + "\">\n          </interfaces>\n\n    </filter>\n  </get>\n</rpc>";

    public static final String INTERFACE_GOLDSTONE_CMDTEXT = "<rpc>\n  <get>\n      <filter type=\"subtree\">\n          <interfaces xmlns=\"http://goldstone.net/yang/goldstone-interfaces\">\n          </interfaces>\n\n    </filter>\n  </get>\n</rpc>";

    public static final String LLDP_CMDTEXT = "<rpc>\n  <get>\n <filter type=\"subtree\">\n  <lldp xmlns=\"" + LLDP_NAMESPACE + "\">\n <interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-lldpv2\">\n   </interfaces>\n          </lldp>\n\n    </filter>\n  </get>\n</rpc>";

    public static final String LLDP_GOLDSTONE_CMDTEXT = "<rpc>\n  <get>\n <filter type=\"subtree\">\n <lldp xmlns=\"http://goldstone.net/yang/goldstone-lldp\">\n <interfaces xmlns=\"http://goldstone.net/yang/goldstone-interfaces\">\n   </interfaces>\n          </lldp>\n\n    </filter>\n  </get>\n</rpc>";

    public static final String PIU_CMDTEXT = "<rpc>\n  <get>\n   <filter type=\"subtree\">\n <modules xmlns=\"http://goldstone.net/yang/transponder\">\n <module>\n  </module>\n </modules>\n  </filter>\n  </get>\n </rpc>";

    public static final String PROCESS_CMDTEXT = "<rpc>\n <get>\n <filter type=\"subtree\">\n <system xmlns=\"http://goldstone.net/yang/\">\n </system>\n </filter>\n </get>\n </rpc>";

    public static final String CHASIS_HARDWARE_CMDTEXT = "<rpc>\n  <get>\n   <filter type=\"subtree\">\n <components xmlns=\"http://goldstone.net/yang/platform\">\n <component>\n </component>\n </components>\n </filter>\n  </get>\n </rpc>";

    public static final String OCNOS_PLATFORM_CMDTEXT = "<rpc>\n  <get>\n <filter type=\"subtree\">\n  <components xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-platform\">\n  </components>  </filter>\n  </get>\n</rpc>";

}

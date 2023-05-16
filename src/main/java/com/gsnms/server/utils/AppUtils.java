package com.gsnms.server.utils;

public class AppUtils {

    public static final String EXECMD = "EXECMD";

    public static final String EDIT_RPC_PREFIX = "<rpc>\n  <edit-config>\n    <target>\n      <running/>\n    </target>\n    <config>\n";

    public static final String EDIT_RPC_SUFFIX = " </config>\n    <default-operation>merge</default-operation>\n  </edit-config>\n</rpc>";

    public static final String OCNOS_EDIT_RPC_PREFIX = "<rpc>\n  <edit-config>\n    <target>\n  <candidate/>\n  </target>\n  <config>\n";

    public static final String LOGIN_ALARM_DESC = " user logged in successfully";

    public static final String LOGIN_ALARM_TYPE = "USER_LOGIN";

    public static final String REGISTER_ALARM_TYPE = "USER_REGISTER";

    public static final String SIGNUP_ALARM_DESC = " user registered successfully";

}

package com.todo.util;

import java.util.HashMap;
import java.util.Map;

public class OtpStore {
    private static final Map<String, OtpData> otpMap = new HashMap<>();
    private static final long OTP_EXPIRY_TIME = 5 * 60 * 1000; // 5 minutes

    public static class OtpData {
        public String otp;
        public long createdAt;

        public OtpData(String otp, long createdAt) {
            this.otp = otp;
            this.createdAt = createdAt;
        }

        public boolean isExpired() {
            return System.currentTimeMillis() - createdAt > OTP_EXPIRY_TIME;
        }
    }

    public static void storeOtp(String email, String otp) {
        otpMap.put(email, new OtpData(otp, System.currentTimeMillis()));
        System.out.println("OTP for " + email + ": " + otp);
    }

    public static String getOtp(String email) {
        OtpData otpData = otpMap.get(email);
        if (otpData != null && !otpData.isExpired()) {
            return otpData.otp;
        }
        otpMap.remove(email);
        return null;
    }

    public static void removeOtp(String email) {
        otpMap.remove(email);
    }
}

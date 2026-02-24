package com.todo.utils;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class OtpStore {
    private static final Map<String, String> otpMap = new ConcurrentHashMap<>();
    private static final Map<String, Long> otpTimestamps = new ConcurrentHashMap<>();
    private static final long OTP_EXPIRY_TIME = 5 * 60 * 1000; // 5 minutes

    public static void storeOtp(String email, String otp) {
        otpMap.put(email, otp);
        otpTimestamps.put(email, System.currentTimeMillis());
    }

    public static String getOtp(String email) {
        Long timestamp = otpTimestamps.get(email);
        if (timestamp == null) {
            return null;
        }

        if (System.currentTimeMillis() - timestamp > OTP_EXPIRY_TIME) {
            otpMap.remove(email);
            otpTimestamps.remove(email);
            return null;
        }

        return otpMap.get(email);
    }

    public static void removeOtp(String email) {
        otpMap.remove(email);
        otpTimestamps.remove(email);
    }

    public static boolean isOtpExpired(String email) {
        Long timestamp = otpTimestamps.get(email);
        if (timestamp == null) {
            return true;
        }
        return System.currentTimeMillis() - timestamp > OTP_EXPIRY_TIME;
    }
}

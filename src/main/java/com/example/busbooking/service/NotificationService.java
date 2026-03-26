package com.example.busbooking.service;

import org.springframework.stereotype.Service;

@Service
public class NotificationService {
    
    // This is a mock service that can later be replaced with AWS SNS
    public void sendBookingConfirmation(String passengerName, String busName, int seats) {
        System.out.println("--- TRIGGERING NOTIFICATION SERVICE ---");
        System.out.println("To: " + passengerName);
        System.out.println("Subject: Bus Booking Confirmed!");
        System.out.println("Message: Your booking for " + seats + " seat(s) on " + busName + " is successful.");
        System.out.println("--- NOTIFICATION SENT (SIMULATED) ---");
    }
}

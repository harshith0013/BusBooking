package com.example.busbooking.service;

import com.example.busbooking.entity.Booking;
import com.example.busbooking.entity.Bus;
import com.example.busbooking.repository.BookingRepository;
import com.example.busbooking.repository.BusRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class BookingOrchestrator {

    private final BusRepository busRepository;
    private final BookingRepository bookingRepository;
    private final NotificationService notificationService;

    /**
     * This method orchestrates the booking process in clear steps, 
     * making it easy to map to AWS Step Functions later.
     */
    @Transactional
    public Booking processBooking(Booking bookingRequest) {
        // Step 1: Check Availability
        Bus bus = checkAvailability(bookingRequest.getBusId(), bookingRequest.getSeatsBooked());

        // Step 2: Process/Reserve (Update seat count)
        updateBusAvailability(bus, bookingRequest.getSeatsBooked());

        // Step 3: Save Booking
        Booking savedBooking = saveBooking(bookingRequest);

        // Step 4: Trigger Notification (Asynchronous ready)
        notificationService.sendBookingConfirmation(
            savedBooking.getPassengerName(), 
            bus.getName(), 
            savedBooking.getSeatsBooked()
        );

        return savedBooking;
    }

    // --- Granular Methods (Ready for Lambda conversion) ---

    private Bus checkAvailability(Long busId, int seatsToBook) {
        Bus bus = busRepository.findById(busId)
                .orElseThrow(() -> new IllegalArgumentException("Bus not found with id: " + busId));
        
        if (bus.getAvailableSeats() < seatsToBook) {
            throw new IllegalArgumentException("Only " + bus.getAvailableSeats() + " seats available.");
        }
        return bus;
    }

    private void updateBusAvailability(Bus bus, int seatsBooked) {
        bus.setAvailableSeats(bus.getAvailableSeats() - seatsBooked);
        busRepository.save(bus);
    }

    private Booking saveBooking(Booking booking) {
        return bookingRepository.save(booking);
    }
}

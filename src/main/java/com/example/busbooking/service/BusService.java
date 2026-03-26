package com.example.busbooking.service;

import com.example.busbooking.entity.Bus;
import com.example.busbooking.repository.BusRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BusService {

    private final BusRepository busRepository;

    public List<Bus> getAllBuses() {
        return busRepository.findAll();
    }

    public Bus addBus(Bus bus) {
        if (bus.getTotalSeats() <= 0) {
            throw new IllegalArgumentException("Bus must have at least 1 total seat");
        }
        // When adding new bus, set available seats to total seats
        bus.setAvailableSeats(bus.getTotalSeats());
        return busRepository.save(bus);
    }
}

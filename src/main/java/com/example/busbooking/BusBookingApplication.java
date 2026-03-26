package com.example.busbooking;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import com.example.busbooking.entity.Bus;
import com.example.busbooking.repository.BusRepository;

@SpringBootApplication
public class BusBookingApplication {

	public static void main(String[] args) {
		SpringApplication.run(BusBookingApplication.class, args);
	}

	@Bean
	public CommandLineRunner dataSeeder(BusRepository busRepository) {
		return args -> {
			if (busRepository.count() == 0) {
				busRepository.save(new Bus(null, "Super Express", "New York", "Boston", 40, 40));
				busRepository.save(new Bus(null, "City Shuttle", "San Francisco", "San Jose", 25, 25));
				busRepository.save(new Bus(null, "Highlander", "Denver", "Aspen", 15, 15));
				busRepository.save(new Bus(null, "Ocean Breeze", "Miami", "Orlando", 30, 30));
				busRepository.save(new Bus(null, "Mountain Climber", "Seattle", "Portland", 20, 20));
				busRepository.save(new Bus(null, "Desert Wind", "Phoenix", "Las Vegas", 45, 45));
				busRepository.save(new Bus(null, "Capital Link", "Washington DC", "Philadelphia", 35, 35));
				busRepository.save(new Bus(null, "Green Line", "Chicago", "Detroit", 50, 50));
				busRepository.save(new Bus(null, "Pacific Coast", "Los Angeles", "San Diego", 40, 40));
				busRepository.save(new Bus(null, "Lone Star", "Dallas", "Austin", 25, 25));
				busRepository.save(new Bus(null, "Peach State", "Atlanta", "Savannah", 30, 30));
				busRepository.save(new Bus(null, "Music City", "Nashville", "Memphis", 20, 20));
				busRepository.save(new Bus(null, "Empire State", "Albany", "Buffalo", 30, 30));
			}
		};
	}

}

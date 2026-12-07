// chickens5: 12/7/26 ~ 1300 |
package com.org.dbMng;

import java.util.Arrays;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.org.dbMng.domain.AppUser;
import com.org.dbMng.domain.AppUserRepository;
import com.org.dbMng.domain.Garden;
import com.org.dbMng.domain.GardenRepository;

@SpringBootApplication
public class runPgDB implements CommandLineRunner {
	private static final Logger logger = LoggerFactory.getLogger(runPgDB.class);
	private final GardenRepository repository;
	private final AppUserRepository arepository;

	public runPgDB(GardenRepository repository, AppUserRepository arepository) {
		this.repository = repository;
		this.arepository = arepository;
	}

	public static void main(String[] args) {
		SpringApplication.run(runPgDB.class, args);
	}

	@Override
	public void run(String... args) throws Exception {
		PasswordEncoder encoder = new BCryptPasswordEncoder();

		Garden stud1 = new Garden(12345, "John Smith", "These are big John's edible plants", 1);
		Garden stud2 = new Garden(32289, "Jane Doe", "Physics", 3);
		Garden stud3 = new Garden(98237, "Peter Parker", "Biology", 2);

		// Encodes/hashes passwords with BCrypt
		AppUser user1 = new AppUser("admin", encoder.encode("admin"), "ADMIN");
		AppUser user2 = new AppUser("user", encoder.encode("user"), "USER");

		arepository.save(user1);
		arepository.save(user2);
		repository.saveAll(Arrays.asList(stud1, stud2, stud3));
	}
}
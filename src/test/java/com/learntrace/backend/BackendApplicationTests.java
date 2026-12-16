package com.learntrace.backend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.http.HttpStatus.CREATED;
import static org.springframework.http.HttpStatus.OK;

@SpringBootTest
class BackendApplicationTests {

	@Autowired
	private StudentController studentController;

	@Autowired
	private StudentRepository studentRepository;

	@Test
	void contextLoads() {
	}

	@Test
	void registeredAccountCanBeReadBackAndLoggedInto() {
		studentRepository.deleteAll();
		var registration = new StudentController.StudentRegistrationRequest(
				"persisted.student", "Test Student", "learning123", null, 5);

		var registrationResponse =
				studentController.registerStudent(registration);
		assertEquals(CREATED, registrationResponse.getStatusCode());
		assertTrue(studentRepository.findById("persisted.student").isPresent());

		var loginResponse = studentController.loginStudent(
				new StudentController.StudentLoginRequest(
						"persisted.student", "learning123", null),
				new MockHttpServletRequest());
		assertEquals(OK, loginResponse.getStatusCode());
	}

}

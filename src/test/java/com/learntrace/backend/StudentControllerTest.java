package com.learntrace.backend;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;
import static org.springframework.http.HttpStatus.BAD_REQUEST;
import static org.springframework.http.HttpStatus.CREATED;

class StudentControllerTest {

    @Test
    void registersStudentWithChosenLoginAndGrade() {
        StudentRepository repository = mock(StudentRepository.class);
        when(repository.existsById("maya.learn")).thenReturn(false);
        when(repository.save(any(Student.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
        StudentController controller = new StudentController(repository);

        var response = controller.registerStudent(
                new StudentController.StudentRegistrationRequest(
                        "maya.learn", "Maya", "learning123", null, 5));

        assertEquals(CREATED, response.getStatusCode());
        var savedStudent =
                org.mockito.ArgumentCaptor.forClass(Student.class);
        org.mockito.Mockito.verify(repository).save(savedStudent.capture());
        assertEquals(5, savedStudent.getValue().getGradeLevel());
        assertTrue(savedStudent.getValue().getPinHash().startsWith("$2"));
        assertEquals(
                "maya.learn",
                ((StudentController.StudentResponse) response.getBody())
                        .studentCode());
    }

    @Test
    void rejectsStudentRegistrationWithWeakPassword() {
        StudentController controller =
                new StudentController(mock(StudentRepository.class));

        var response = controller.registerStudent(
                new StudentController.StudentRegistrationRequest(
                        "maya.learn", "Maya", "short", null, 5));

        assertEquals(BAD_REQUEST, response.getStatusCode());
    }
}

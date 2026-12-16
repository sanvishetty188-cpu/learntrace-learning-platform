package com.learntrace.backend;

import jakarta.servlet.http.HttpSession;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockHttpSession;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class AssessmentControllerTest {

    @Test
    void savesAssessmentForStudentInSession() {
        AssessmentRepository repository = mock(AssessmentRepository.class);
        when(repository.save(any(Assessment.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
        AssessmentController controller =
                new AssessmentController(
                        repository, new LearningInsightsService());
        HttpSession session = studentSession("LT002");

        var response = controller.saveAssessment(
                new AssessmentController.AssessmentRequest(
                        "English", "Grammar", 4, 5),
                session);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        var savedAssessment =
                org.mockito.ArgumentCaptor.forClass(Assessment.class);
        verify(repository).save(savedAssessment.capture());
        assertEquals("LT002", savedAssessment.getValue().getStudentCode());
        assertEquals(4, savedAssessment.getValue().getScore());
        assertEquals(5, savedAssessment.getValue().getTotalQuestions());
    }

    @Test
    void returnsAssessmentsForStudentInSession() {
        AssessmentRepository repository = mock(AssessmentRepository.class);
        Assessment assessment = new Assessment();
        assessment.setStudentCode("LT002");
        assessment.setSubject("English");
        assessment.setTopic("Grammar");
        assessment.setScore(4);
        assessment.setTotalQuestions(5);
        when(repository.findByStudentCodeOrderByCompletedAtDesc("LT002"))
                .thenReturn(List.of(assessment));
        AssessmentController controller =
                new AssessmentController(
                        repository, new LearningInsightsService());

        var response = controller.getAssessments(studentSession("LT002"));

        assertEquals(HttpStatus.OK, response.getStatusCode());
        List<?> results = (List<?>) response.getBody();
        assertEquals(1, results.size());
        assertEquals(
                "LT002",
                ((AssessmentController.AssessmentResponse) results.get(0))
                        .studentCode());
        assertEquals(
                "Grammar",
                ((AssessmentController.AssessmentResponse) results.get(0))
                        .topic());
    }

    @Test
    void rejectsAssessmentWithoutLogin() {
        AssessmentRepository repository = mock(AssessmentRepository.class);
        AssessmentController controller =
                new AssessmentController(
                        repository, new LearningInsightsService());
        MockHttpSession session = new MockHttpSession();

        var response = controller.saveAssessment(
                new AssessmentController.AssessmentRequest(
                        "English", "Grammar", 4, 5),
                session);

        assertEquals(HttpStatus.UNAUTHORIZED, response.getStatusCode());
        assertEquals("Please log in first.", response.getBody());
    }

    @Test
    void rejectsInvalidAssessmentDetails() {
        AssessmentRepository repository = mock(AssessmentRepository.class);
        AssessmentController controller =
                new AssessmentController(
                        repository, new LearningInsightsService());

        var response = controller.saveAssessment(
                new AssessmentController.AssessmentRequest(
                        "English", "Grammar", 6, 5),
                studentSession("LT002"));

        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertEquals("Invalid assessment details.", response.getBody());
    }

    private HttpSession studentSession(String studentCode) {
        MockHttpSession session = new MockHttpSession();
        session.setAttribute("studentCode", studentCode);
        return session;
    }
}

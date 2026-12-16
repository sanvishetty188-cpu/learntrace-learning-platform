
package com.learntrace.backend;

import java.util.List;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/assessments")
public class AssessmentController {

    private final AssessmentRepository assessmentRepository;
    private final LearningInsightsService learningInsightsService;

    public AssessmentController(
            AssessmentRepository assessmentRepository,
            LearningInsightsService learningInsightsService) {
        this.assessmentRepository = assessmentRepository;
        this.learningInsightsService = learningInsightsService;
    }

    @GetMapping
    public ResponseEntity<?> getAssessments(HttpSession session) {

        String studentCode =
                (String) session.getAttribute("studentCode");

        if (studentCode == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Please log in first.");
        }

        List<AssessmentResponse> assessments = assessmentRepository
                .findByStudentCodeOrderByCompletedAtDesc(studentCode)
                .stream()
                .map(this::toResponse)
                .toList();

        return ResponseEntity.ok(assessments);
    }

    @GetMapping("/insights")
    public ResponseEntity<?> getInsights(HttpSession session) {
        String studentCode =
                (String) session.getAttribute("studentCode");

        if (studentCode == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Please log in first.");
        }

        List<Assessment> assessments = assessmentRepository
                .findByStudentCodeOrderByCompletedAtDesc(studentCode);

        return ResponseEntity.ok(
                learningInsightsService.analyze(assessments)
        );
    }

    @PostMapping
    public ResponseEntity<?> saveAssessment(
            @RequestBody AssessmentRequest request,
            HttpSession session) {

        // Identify the logged-in student
        String studentCode =
                (String) session.getAttribute("studentCode");

        if (studentCode == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Please log in first.");
        }

        // Validate the assessment details
        if (request.subject() == null ||
            request.subject().isBlank() ||
            request.topic() == null ||
            request.topic().isBlank() ||
            request.score() < 0 ||
            request.totalQuestions() <= 0 ||
            request.score() > request.totalQuestions()) {

            return ResponseEntity.badRequest()
                    .body("Invalid assessment details.");
        }

        // Create and save the assessment
        Assessment assessment = new Assessment();

        assessment.setStudentCode(studentCode);
        assessment.setSubject(request.subject());
        assessment.setTopic(request.topic());
        assessment.setScore(request.score());
        assessment.setTotalQuestions(request.totalQuestions());

        Assessment saved =
                assessmentRepository.save(assessment);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(toResponse(saved));
    }

    private AssessmentResponse toResponse(Assessment assessment) {
        return new AssessmentResponse(
                assessment.getId(),
                assessment.getStudentCode(),
                assessment.getSubject(),
                assessment.getTopic(),
                assessment.getScore(),
                assessment.getTotalQuestions(),
                assessment.getCompletedAt()
        );
    }

    public record AssessmentRequest(
            String subject,
            String topic,
            int score,
            int totalQuestions
    ) {}

    public record AssessmentResponse(
            Long id,
            String studentCode,
            String subject,
            String topic,
            int score,
            int totalQuestions,
            java.time.LocalDateTime completedAt
    ) {}
}

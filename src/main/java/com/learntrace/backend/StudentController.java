
package com.learntrace.backend;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository studentRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @PostMapping
    public ResponseEntity<?> registerStudent(
            @RequestBody StudentRegistrationRequest request) {

        if (request == null) {
            return ResponseEntity.badRequest()
                    .body("Student account details are required.");
        }

        String password = request.password() != null
                ? request.password()
                : request.pin();

        if (request.studentCode() == null ||
            !request.studentCode().matches("[A-Za-z0-9][A-Za-z0-9._-]{3,23}") ||
            request.displayName() == null ||
            request.displayName().isBlank() ||
            request.displayName().length() > 80 ||
            password == null ||
            password.length() < 8 ||
            password.getBytes(java.nio.charset.StandardCharsets.UTF_8).length > 72 ||
            request.gradeLevel() == null ||
            request.gradeLevel() < 1 ||
            request.gradeLevel() > 10) {

            return ResponseEntity.badRequest()
                    .body("Enter a 4-24 character login ID, name, password (at least 8 characters) and a grade from 1 to 10.");
        }

        String studentCode = request.studentCode().trim();

        if (studentRepository.existsById(studentCode)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("That login ID is already in use.");
        }

        Student student = new Student();
        student.setStudentCode(studentCode);
        student.setDisplayName(request.displayName().trim());
        student.setGradeLevel(request.gradeLevel());
        student.setPinHash(passwordEncoder.encode(password));

        Student savedStudent = studentRepository.save(student);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new StudentResponse(
                        savedStudent.getStudentCode(),
                        savedStudent.getDisplayName(),
                        savedStudent.getGradeLevel()
                ));
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginStudent(
            @RequestBody StudentLoginRequest request,
            HttpServletRequest httpRequest) {

        if (request == null) {
            return ResponseEntity.badRequest()
                    .body("Login ID and password are required.");
        }

        String password = request.password() != null
                ? request.password()
                : request.pin();

        if (request.studentCode() == null ||
            password == null ||
            password.getBytes(java.nio.charset.StandardCharsets.UTF_8).length > 72) {
            return ResponseEntity.badRequest()
                    .body("Login ID and password are required.");
        }

        Student student = studentRepository
                .findById(request.studentCode().trim())
                .orElse(null);

        if (student == null ||
            student.getPinHash() == null ||
            !passwordEncoder.matches(
                    password, student.getPinHash())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid login ID or password.");
        }

        HttpSession oldSession = httpRequest.getSession(false);

        if (oldSession != null) {
            oldSession.invalidate();
        }

        HttpSession session = httpRequest.getSession(true);
        session.setAttribute("studentCode", student.getStudentCode());

        return ResponseEntity.ok(
                new StudentResponse(
                        student.getStudentCode(),
                        student.getDisplayName(),
                        student.getGradeLevel()
                )
        );
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentStudent(HttpSession session) {

        String studentCode =
                (String) session.getAttribute("studentCode");

        if (studentCode == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Please log in first.");
        }

        return studentRepository.findById(studentCode)
                .map(student -> ResponseEntity.ok(
                        new StudentResponse(
                                student.getStudentCode(),
                                student.getDisplayName(),
                                student.getGradeLevel()
                        )
                ))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logoutStudent(HttpSession session) {

        session.invalidate();

        return ResponseEntity.ok("Logged out successfully.");
    }

    public record StudentRegistrationRequest(
            String studentCode,
            String displayName,
            String password,
            String pin,
            Integer gradeLevel
    ) {}

    public record StudentLoginRequest(
            String studentCode,
            String password,
            String pin
    ) {}

    public record StudentResponse(
            String studentCode,
            String displayName,
            Integer gradeLevel
    ) {}
}

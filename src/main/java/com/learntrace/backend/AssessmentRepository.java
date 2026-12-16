
package com.learntrace.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AssessmentRepository
        extends JpaRepository<Assessment, Long> {

    List<Assessment> findByStudentCodeOrderByCompletedAtDesc(
            String studentCode);

}

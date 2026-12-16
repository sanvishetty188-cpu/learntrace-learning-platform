
package com.learntrace.backend;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import java.time.LocalDateTime;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @Column(name = "student_code", nullable = false, unique = true)
    private String studentCode;

    @Column(name = "display_name")
    private String displayName;

    @Column(name = "pin_hash", length = 100)
    private String pinHash;

    @Column(name = "grade_level")
    private Integer gradeLevel;

    private LocalDateTime createdAt = LocalDateTime.now();

    public Student() {
    }

    public String getStudentCode() {
        return studentCode;
    }

    public void setStudentCode(String studentCode) {
        this.studentCode = studentCode;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }

    public String getPinHash() {
        return pinHash;
    }

    public void setPinHash(String pinHash) {
        this.pinHash = pinHash;
    }

    public Integer getGradeLevel() {
        return gradeLevel;
    }

    public void setGradeLevel(Integer gradeLevel) {
        this.gradeLevel = gradeLevel;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}

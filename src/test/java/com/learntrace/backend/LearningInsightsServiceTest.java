package com.learntrace.backend;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class LearningInsightsServiceTest {

    @Test
    void identifiesLaggingTopicsAndTracksImprovement() {
        Assessment first = assessment("Fractions", 1, 5,
                LocalDateTime.of(2026, 1, 1, 10, 0));
        Assessment latest = assessment("Fractions", 3, 5,
                LocalDateTime.of(2026, 1, 2, 10, 0));
        Assessment mastered = assessment("Decimals", 4, 5,
                LocalDateTime.of(2026, 1, 3, 10, 0));

        var insights = new LearningInsightsService()
                .analyze(List.of(mastered, latest, first));

        var fractions = insights.topics().stream()
                .filter(topic -> topic.topic().equals("Fractions"))
                .findFirst()
                .orElseThrow();
        var decimals = insights.topics().stream()
                .filter(topic -> topic.topic().equals("Decimals"))
                .findFirst()
                .orElseThrow();

        assertEquals(60.0, fractions.percentage(), 0.01);
        assertEquals(40.0, fractions.changeSinceFirstAttempt(), 0.01);
        assertFalse(fractions.needsPractice());
        assertFalse(decimals.needsPractice());
        assertEquals(3, insights.trend().size());
        assertTrue(insights.trend().get(0).completedAt()
                .isBefore(insights.trend().get(1).completedAt()));
    }

    @Test
    void flagsScoresBelowPracticeThreshold() {
        Assessment assessment = assessment("Fractions", 2, 5,
                LocalDateTime.of(2026, 1, 1, 10, 0));

        var topic = new LearningInsightsService()
                .analyze(List.of(assessment))
                .topics()
                .get(0);

        assertTrue(topic.needsPractice());
        assertEquals(1, topic.attempts());
    }

    private Assessment assessment(
            String topic,
            int score,
            int total,
            LocalDateTime completedAt) {
        Assessment assessment = new Assessment();
        assessment.setStudentCode("maya.learn");
        assessment.setSubject("Mathematics");
        assessment.setTopic(topic);
        assessment.setScore(score);
        assessment.setTotalQuestions(total);
        assessment.setCompletedAt(completedAt);
        return assessment;
    }
}

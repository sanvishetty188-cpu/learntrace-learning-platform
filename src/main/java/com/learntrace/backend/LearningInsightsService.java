package com.learntrace.backend;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class LearningInsightsService {

    private static final double PRACTICE_THRESHOLD = 60.0;
    private static final int MAX_TREND_POINTS = 20;

    public Insights analyze(List<Assessment> assessments) {
        List<Assessment> ordered = assessments.stream()
                .sorted(Comparator.comparing(Assessment::getCompletedAt))
                .toList();
        Map<String, List<Assessment>> byTopic = new LinkedHashMap<>();

        for (Assessment assessment : ordered) {
            String key = assessment.getSubject() + "\u0000" + assessment.getTopic();
            byTopic.computeIfAbsent(key, ignored -> new ArrayList<>())
                    .add(assessment);
        }

        List<TopicInsight> topics = new ArrayList<>();
        Map<String, List<Double>> latestBySubject = new LinkedHashMap<>();

        for (List<Assessment> attempts : byTopic.values()) {
            Assessment first = attempts.get(0);
            Assessment latest = attempts.get(attempts.size() - 1);
            double latestPercentage = percentage(latest);
            double change = latestPercentage - percentage(first);

            topics.add(new TopicInsight(
                    latest.getSubject(),
                    latest.getTopic(),
                    latestPercentage,
                    change,
                    attempts.size(),
                    latestPercentage < PRACTICE_THRESHOLD
            ));
            latestBySubject.computeIfAbsent(latest.getSubject(),
                            ignored -> new ArrayList<>())
                    .add(latestPercentage);
        }

        List<SubjectInsight> subjects = latestBySubject.entrySet().stream()
                .map(entry -> new SubjectInsight(
                        entry.getKey(),
                        entry.getValue().stream()
                                .mapToDouble(Double::doubleValue)
                                .average()
                                .orElse(0.0),
                        entry.getValue().size()
                ))
                .toList();

        int trendStart = Math.max(0, ordered.size() - MAX_TREND_POINTS);
        List<ProgressPoint> trend = ordered.subList(trendStart, ordered.size())
                .stream()
                .map(assessment -> new ProgressPoint(
                        assessment.getCompletedAt(),
                        assessment.getSubject(),
                        assessment.getTopic(),
                        percentage(assessment)
                ))
                .toList();

        return new Insights(
                PRACTICE_THRESHOLD,
                subjects,
                topics,
                trend
        );
    }

    private double percentage(Assessment assessment) {
        return assessment.getTotalQuestions() == 0
                ? 0
                : assessment.getScore() * 100.0 / assessment.getTotalQuestions();
    }

    public record Insights(
            double practiceThreshold,
            List<SubjectInsight> subjects,
            List<TopicInsight> topics,
            List<ProgressPoint> trend
    ) {}

    public record SubjectInsight(
            String subject,
            double percentage,
            int topicsTracked
    ) {}

    public record TopicInsight(
            String subject,
            String topic,
            double percentage,
            double changeSinceFirstAttempt,
            int attempts,
            boolean needsPractice
    ) {}

    public record ProgressPoint(
            LocalDateTime completedAt,
            String subject,
            String topic,
            double percentage
    ) {}
}

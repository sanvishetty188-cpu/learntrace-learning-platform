
(function () {
    "use strict";

    const subjects = [
        "Mathematics",
        "English",
        "Science",
        "Social Science",
        "Kannada"
    ];

    const icons = {
        Mathematics: "🔢",
        English: "📖",
        Science: "🌱",
        "Social Science": "🌏",
        Kannada: "ಕ"
    };

    const dashboardMessage = document.getElementById("dashboard-message");
    let progressChart = null;

    function showFailure(message) {
        dashboardMessage.textContent = message;
        dashboardMessage.classList.remove("success");
    }

    async function getJson(url) {
        const response = await fetch(url, {
            credentials: "same-origin"
        });

        if (response.status === 401) {
            window.location.href = "/login.html";
            return null;
        }

        if (!response.ok) {
            const detail = await response.text();
            throw new Error(detail || "Unable to load your learning data.");
        }

        return response.json();
    }

    function formatPercent(value) {
        return Math.round(Number(value) || 0) + "%";
    }

    function createElement(tag, className, text) {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    function calculateOverallScore(assessments) {
        if (!assessments.length) return 0;

        let totalScore = 0;
        let totalQuestions = 0;

        assessments.forEach(function (item) {
            totalScore += Number(item.score) || 0;
            totalQuestions += Number(item.totalQuestions) || 0;
        });

        return totalQuestions
            ? Math.round((totalScore / totalQuestions) * 100)
            : 0;
    }

    function renderSummary(assessments) {
        const hero = document.querySelector(".dashboard-hero");
        if (!hero) return;

        const existing = document.getElementById("dashboard-summary");
        if (existing) existing.remove();

        const summary = createElement("section", "dashboard-summary");
        summary.id = "dashboard-summary";

        summary.style.display = "grid";
        summary.style.gridTemplateColumns =
            "repeat(auto-fit, minmax(150px, 1fr))";
        summary.style.gap = "16px";
        summary.style.margin = "24px 0";

        const average = calculateOverallScore(assessments);

        const completedTopics = new Set(
            assessments.map(function (item) {
                return item.subject + "|" + item.topic;
            })
        ).size;

        const cards = [
            {
                icon: "📚",
                title: "Assessments",
                value: assessments.length,
                description: "Total attempts"
            },
            {
                icon: "⭐",
                title: "Overall score",
                value: formatPercent(average),
                description: "Across your attempts"
            },
            {
                icon: "🎯",
                title: "Topics explored",
                value: completedTopics,
                description: "Different topics practised"
            }
        ];

        cards.forEach(function (data) {
            const card = createElement("article", "subject-card");
            const icon = createElement("span", "subject-icon", data.icon);
            const heading = createElement("h3", "", data.title);
            const value = createElement("p", "", String(data.value));
            const description = createElement("small", "", data.description);

            value.style.fontSize = "1.7rem";
            value.style.fontWeight = "700";

            card.append(icon, heading, value, description);
            summary.appendChild(card);
        });

        hero.insertAdjacentElement("afterend", summary);
    }

    function renderSubjectProgress(insights) {
        const container = document.getElementById("subject-progress");
        container.textContent = "";

        const subjectResults = insights.subjects || [];

        subjects.forEach(function (subject) {
            const result = subjectResults.find(function (item) {
                return item.subject.toLowerCase() === subject.toLowerCase();
            });

            const percent = result
                ? Math.max(0, Math.min(100, Math.round(result.percentage)))
                : 0;

            const card = createElement("article", "subject-card");
            const icon = createElement("span", "subject-icon", icons[subject]);
            const heading = createElement("h3", "", subject);

            const message = createElement(
                "p",
                "",
                result
                    ? percent + "% average across " +
                      result.topicsTracked + " topic(s)"
                    : "Start practising to see your progress."
            );

            const track = createElement("div", "progress-track");
            track.setAttribute("role", "progressbar");
            track.setAttribute("aria-label", subject + " progress");
            track.setAttribute("aria-valuemin", "0");
            track.setAttribute("aria-valuemax", "100");
            track.setAttribute("aria-valuenow", String(percent));

            const fill = createElement("div", "progress-fill");
            fill.style.width = percent + "%";

            track.appendChild(fill);
            card.append(icon, heading, message, track);

            container.appendChild(card);
        });
    }

    function renderAchievements(assessments) {
        const oldSection = document.getElementById("achievement-section");
        if (oldSection) oldSection.remove();

        const section = createElement("section", "section");
        section.id = "achievement-section";

        const heading = createElement("h2", "", "Your achievements");
        const description = createElement(
            "p",
            "",
            "Every small step in learning counts!"
        );

        const grid = createElement("div", "card-grid");

        const total = assessments.length;
        const average = calculateOverallScore(assessments);

        const uniqueTopics = new Set(
            assessments.map(function (item) {
                return item.subject + "|" + item.topic;
            })
        ).size;

        const achievements = [
            {
                icon: "🌱",
                name: "First Step",
                detail: "Complete your first assessment.",
                earned: total >= 1
            },
            {
                icon: "📚",
                name: "Active Learner",
                detail: "Complete five assessments.",
                earned: total >= 5
            },
            {
                icon: "🧭",
                name: "Topic Explorer",
                detail: "Practise three different topics.",
                earned: uniqueTopics >= 3
            },
            {
                icon: "⭐",
                name: "Great Effort",
                detail: "Reach an overall score of 80%.",
                earned: total > 0 && average >= 80
            },
            {
                icon: "🏆",
                name: "Learning Champion",
                detail: "Complete ten assessments.",
                earned: total >= 10
            }
        ];

        achievements.forEach(function (achievement) {
            const card = createElement("article", "subject-card");
            const icon = createElement("span", "subject-icon", achievement.icon);
            const title = createElement("h3", "", achievement.name);
            const detail = createElement("p", "", achievement.detail);
            const status = createElement(
                "small",
                "",
                achievement.earned ? "✓ Achieved" : "Keep learning to unlock"
            );

            status.style.fontWeight = "600";

            card.style.opacity = achievement.earned ? "1" : "0.65";

            card.append(icon, title, detail, status);
            grid.appendChild(card);
        });

        section.append(heading, description, grid);

        const progressSection = document
            .getElementById("subject-progress")
            .closest(".section");

        progressSection.insertAdjacentElement("afterend", section);
    }

    function renderTips(insights) {
        const list = document.getElementById("learning-tips");
        list.textContent = "";

        const topics = insights.topics || [];

        if (!topics.length) {
            list.appendChild(
                createElement(
                    "li",
                    "empty-state",
                    "Complete an assessment to receive practice recommendations."
                )
            );
            return;
        }

        const ordered = topics.slice().sort(function (a, b) {
            return Number(a.percentage) - Number(b.percentage);
        });

        const suggestions = ordered.slice(0, 4);

        suggestions.forEach(function (topic) {
            const item = createElement("li");

            const needsPractice =
                topic.needsPractice ||
                Number(topic.percentage) < 60;

            let message;

            if (needsPractice) {
                message =
                    "📘 " + topic.topic + " in " + topic.subject +
                    " needs more practice (" +
                    formatPercent(topic.percentage) +
                    "). Review this lesson and try again.";
            } else if (Number(topic.percentage) >= 80) {
                message =
                    "⭐ Great work! You are doing well in " +
                    topic.topic + " (" +
                    formatPercent(topic.percentage) +
                    "). Try a new topic.";
            } else {
                message =
                    "🌱 Keep practising " + topic.topic +
                    " in " + topic.subject +
                    " (" + formatPercent(topic.percentage) +
                    ") to improve further.";
            }

            item.textContent = message;

            if (topic.attempts > 1) {
                item.textContent +=
                    " Change since your first attempt: " +
                    (topic.changeSinceFirstAttempt >= 0 ? "+" : "") +
                    Math.round(topic.changeSinceFirstAttempt) +
                    " percentage points.";
            }

            list.appendChild(item);
        });

        const linkItem = createElement("li");
        const link = createElement("a", "button", "Explore lessons");
        link.href = "subjects.html";
        linkItem.appendChild(link);
        list.appendChild(linkItem);
    }

    function renderHistory(assessments) {
        const list = document.getElementById("assessment-history");
        list.textContent = "";

        if (!assessments.length) {
            list.appendChild(
                createElement(
                    "li",
                    "empty-state",
                    "No results yet. Choose a subject and complete your first assessment."
                )
            );
            return;
        }

        assessments.slice(0, 8).forEach(function (assessment) {
            const item = createElement("li", "score-item");
            const row = createElement("div", "score-item-top");

            const title = createElement(
                "span",
                "",
                (assessment.subject || "Subject") +
                " · " + (assessment.topic || "Topic")
            );

            const scoreValue = createElement(
                "span",
                "",
                assessment.score + "/" + assessment.totalQuestions
            );

            row.append(title, scoreValue);

            const date = createElement("small");
            const completedAt = new Date(assessment.completedAt);

            date.textContent = Number.isNaN(completedAt.getTime())
                ? "Date unavailable"
                : completedAt.toLocaleString();

            const percentage = assessment.totalQuestions
                ? Math.round(
                    assessment.score / assessment.totalQuestions * 100
                )
                : 0;

            const result = createElement(
                "small",
                "",
                percentage >= 80
                    ? "Excellent effort!"
                    : percentage >= 50
                        ? "Good effort. Keep practising!"
                        : "Review the lesson and try again."
            );

            item.append(row, date, result);
            list.appendChild(item);
        });
    }

    function renderChart(trend) {
        const canvas = document.getElementById("progress-chart");
        const wrapper = canvas.parentElement;

        if (progressChart) {
            progressChart.destroy();
            progressChart = null;
        }

        if (!trend || !trend.length) {
            canvas.hidden = true;
            wrapper.appendChild(
                createElement(
                    "p",
                    "empty-state",
                    "Your progress chart will appear after your first saved assessment."
                )
            );
            return;
        }

        canvas.hidden = false;

        wrapper.querySelectorAll(".empty-state").forEach(function (item) {
            item.remove();
        });

        if (typeof Chart === "undefined") {
            canvas.hidden = true;
            wrapper.appendChild(
                createElement(
                    "p",
                    "empty-state",
                    "Your results are saved. Connect to the internet to view the chart."
                )
            );
            return;
        }

        progressChart = new Chart(canvas, {
            type: "line",
            data: {
                labels: trend.map(function (point) {
                    return new Date(point.completedAt).toLocaleDateString();
                }),
                datasets: [{
                    label: "Assessment score",
                    data: trend.map(function (point) {
                        return Math.round(point.percentage);
                    }),
                    borderColor: "#2b8068",
                    backgroundColor: "rgba(43, 128, 104, 0.13)",
                    pointBackgroundColor: "#174f42",
                    pointRadius: 5,
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        ticks: {
                            callback: function (value) {
                                return value + "%";
                            }
                        }
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            title: function (items) {
                                const point = trend[items[0].dataIndex];
                                return point.subject + " · " + point.topic;
                            },
                            label: function (item) {
                                return "Score: " + item.formattedValue + "%";
                            }
                        }
                    }
                }
            }
        });
    }

    async function loadDashboard() {
        try {
            const student = await getJson("/api/students/me");
            if (!student) return;

            document.getElementById("welcome-heading").textContent =
                "Welcome, " + student.displayName + "!";

            document.getElementById("student-details").textContent =
                "Login ID: " + student.studentCode +
                (student.gradeLevel ? " · Grade " + student.gradeLevel : "");

            const results = await Promise.all([
                getJson("/api/assessments"),
                getJson("/api/assessments/insights")
            ]);

            if (!results[0] || !results[1]) return;

            const assessments = results[0];
            const insights = results[1];

            renderSummary(assessments);
            renderSubjectProgress(insights);
            renderAchievements(assessments);
            renderTips(insights);
            renderHistory(assessments);
            renderChart(insights.trend || []);

            dashboardMessage.textContent =
                assessments.length
                    ? "Your learning progress is up to date. Keep going!"
                    : "Welcome to LearnTrace! Complete an assessment to start tracking your progress.";

            dashboardMessage.classList.add("success");

        } catch (error) {
            console.error(error);

            showFailure(
                "We couldn't load your dashboard. Please refresh and try again."
            );

            document.getElementById("learning-tips").textContent =
                "Learning recommendations are unavailable right now.";
        }
    }

    document
        .getElementById("logout-button")
        .addEventListener("click", async function (event) {
            const button = event.currentTarget;
            button.disabled = true;

            try {
                const response = await fetch("/api/students/logout", {
                    method: "POST",
                    credentials: "same-origin"
                });

                if (!response.ok) {
                    throw new Error("Unable to log out. Please try again.");
                }

                window.location.href = "/index.html";

            } catch (error) {
                console.error(error);
                showFailure(error.message);
                button.disabled = false;
            }
        });

    loadDashboard();
})();

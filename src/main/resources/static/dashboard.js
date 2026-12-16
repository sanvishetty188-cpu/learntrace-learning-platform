(function () {
    const subjects = ["Mathematics", "English", "Science", "Social Science"];
    const icons = {
        Mathematics: "🔢",
        English: "📖",
        Science: "🌱",
        "Social Science": "🌏"
    };
    const dashboardMessage = document.getElementById("dashboard-message");

    function showFailure(message) {
        dashboardMessage.textContent = message;
        dashboardMessage.classList.remove("success");
    }

    async function getJson(url) {
        const response = await fetch(url, { credentials: "same-origin" });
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
        return Math.round(value) + "%";
    }

    function renderSubjectProgress(insights) {
        const container = document.getElementById("subject-progress");
        container.textContent = "";
        subjects.forEach(function (subject) {
            const result = insights.subjects.find(function (item) {
                return item.subject.toLowerCase() === subject.toLowerCase();
            });
            const percent = result ? Math.round(result.percentage) : 0;
            const card = document.createElement("article");
            card.className = "subject-card";
            const icon = document.createElement("span");
            icon.className = "subject-icon";
            icon.setAttribute("aria-hidden", "true");
            icon.textContent = icons[subject];
            const heading = document.createElement("h3");
            heading.textContent = subject;
            const message = document.createElement("p");
            message.textContent = result
                ? formatPercent(percent) + " average across " + result.topicsTracked + " topic" +
                    (result.topicsTracked === 1 ? "" : "s")
                : "Complete an assessment to see your progress.";
            const track = document.createElement("div");
            track.className = "progress-track";
            track.setAttribute("role", "progressbar");
            track.setAttribute("aria-label", subject + " progress");
            track.setAttribute("aria-valuemin", "0");
            track.setAttribute("aria-valuemax", "100");
            track.setAttribute("aria-valuenow", String(percent));
            const fill = document.createElement("div");
            fill.className = "progress-fill";
            fill.style.width = percent + "%";
            track.appendChild(fill);
            card.append(icon, heading, message, track);
            container.appendChild(card);
        });
    }

    function renderTips(insights) {
        const list = document.getElementById("learning-tips");
        list.textContent = "";
        if (!insights.topics.length) {
            list.innerHTML = '<li class="empty-state">Complete an assessment to get a helpful next step here.</li>';
            return;
        }

        const ordered = insights.topics.slice().sort(function (a, b) {
            return a.percentage - b.percentage;
        });
        const needsPractice = ordered.filter(function (topic) {
            return topic.needsPractice;
        });
        const suggestions = (needsPractice.length ? needsPractice : ordered).slice(0, 4);
        suggestions.forEach(function (topic) {
            const item = document.createElement("li");
            const improvement = topic.attempts > 1
                ? " Change since your first try: " +
                    (topic.changeSinceFirstAttempt >= 0 ? "+" : "") +
                    Math.round(topic.changeSinceFirstAttempt) + " percentage points."
                : " Try another assessment later to see your improvement over time.";
            item.textContent = topic.needsPractice
                ? topic.topic + " in " + topic.subject + " may need more practice (" +
                    formatPercent(topic.percentage) + "). Review the lesson and try again." + improvement
                : topic.topic + " in " + topic.subject + " is going well (" +
                    formatPercent(topic.percentage) + "). Keep it up!" + improvement;
            list.appendChild(item);
        });
    }

    function renderHistory(assessments) {
        const list = document.getElementById("assessment-history");
        list.textContent = "";
        if (!assessments.length) {
            list.innerHTML = '<li class="empty-state">No results yet. Choose a subject and take your first quick assessment.</li>';
            return;
        }
        assessments.slice(0, 8).forEach(function (assessment) {
            const item = document.createElement("li");
            item.className = "score-item";
            const row = document.createElement("div");
            row.className = "score-item-top";
            const title = document.createElement("span");
            title.textContent = assessment.subject + " · " + assessment.topic;
            const score = document.createElement("span");
            score.textContent = assessment.score + "/" + assessment.totalQuestions;
            row.append(title, score);
            const date = document.createElement("small");
            const completedAt = new Date(assessment.completedAt);
            date.textContent = Number.isNaN(completedAt.getTime())
                ? "Date unavailable"
                : completedAt.toLocaleString();
            item.append(row, date);
            list.appendChild(item);
        });
    }

    function renderChart(trend) {
        const canvas = document.getElementById("progress-chart");
        if (!trend.length) {
            canvas.hidden = true;
            canvas.parentElement.innerHTML =
                '<p class="empty-state">Your chart will appear after your first saved assessment.</p>';
            return;
        }
        if (typeof Chart === "undefined") {
            canvas.hidden = true;
            canvas.parentElement.innerHTML =
                '<p class="empty-state">Your results are saved. The progress chart needs an internet connection to load.</p>';
            return;
        }

        new Chart(canvas, {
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
                    pointRadius: 4,
                    fill: true,
                    tension: 0.28
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        ticks: { callback: function (value) { return value + "%"; } }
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
            renderSubjectProgress(results[1]);
            renderTips(results[1]);
            renderHistory(results[0]);
            renderChart(results[1].trend);
        } catch (error) {
            console.error(error);
            showFailure("We couldn't load your dashboard. Please refresh the page and try again.");
            document.getElementById("learning-tips").innerHTML =
                '<li class="empty-state">Learning tips are unavailable until your results load.</li>';
        }
    }

    document.getElementById("logout-button").addEventListener("click", async function (event) {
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

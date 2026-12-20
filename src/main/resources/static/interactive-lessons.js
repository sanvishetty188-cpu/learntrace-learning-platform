
(function () {
    "use strict";

    const lessonSection = document.getElementById("interactive-lesson");
    if (!lessonSection) return;

    const title = document.getElementById("lesson-title");
    const buddy = document.getElementById("buddy-message");
    const explanation = document.getElementById("lesson-explanation");
    const activityHeading = document.getElementById("activity-heading");
    const activityQuestion = document.getElementById("activity-question");
    const activityOptions = document.getElementById("activity-options");
    const activityFeedback = document.getElementById("activity-feedback");

    const listenButton = document.getElementById("listen-lesson");
    const stopButton = document.getElementById("stop-listening");
    const nextButton = document.getElementById("next-activity");
    const assessmentButton = document.getElementById("start-assessment");

    // Rewards elements
    const totalStarsElement = document.getElementById("total-stars");
    const rewardMessage = document.getElementById("reward-message");

    const STORAGE_KEY = "learntrace_total_stars";

    let totalStars = Number(localStorage.getItem(STORAGE_KEY)) || 0;
    let selectedLesson = null;
    let activityIndex = 0;
    let activityAnswered = false;
    let earnedActivities = new Set();

    function updateRewards() {
        if (totalStarsElement) {
            totalStarsElement.textContent = totalStars;
        }

        if (rewardMessage) {
            if (totalStars === 0) {
                rewardMessage.textContent =
                    "Your learning journey starts here! 🌱";
            } else if (totalStars < 5) {
                rewardMessage.textContent =
                    "Great beginning! Keep learning! ⭐";
            } else if (totalStars < 10) {
                rewardMessage.textContent =
                    "Wonderful effort! You are doing great! 🌟";
            } else if (totalStars < 20) {
                rewardMessage.textContent =
                    "Amazing! You are becoming a learning star! 🏆";
            } else {
                rewardMessage.textContent =
                    "Fantastic! You are a LearnTrace champion! 🎉";
            }
        }
    }

    function earnStar(activityKey) {
        if (earnedActivities.has(activityKey)) return;

        earnedActivities.add(activityKey);
        totalStars++;

        localStorage.setItem(STORAGE_KEY, totalStars);
        updateRewards();
    }

    // Show saved rewards immediately
    updateRewards();

    const lessons = {
        "Rational numbers": {
            English: {
                introduction: "Rational numbers are numbers that can be written as a fraction p/q, where q is not zero.",
                examples: [
                    "1/2 is a rational number.",
                    "-3/4 is a negative rational number.",
                    "5 can be written as 5/1."
                ],
                activities: [
                    {
                        question: "Which of these is a rational number?",
                        options: ["1/2", "√2", "π"],
                        answer: "1/2",
                        explanation: "1/2 is a fraction with a non-zero denominator."
                    },
                    {
                        question: "What is 1/2 + 1/2?",
                        options: ["1", "1/2", "2"],
                        answer: "1",
                        explanation: "Adding two halves gives one whole."
                    },
                    {
                        question: "Which fraction is equal to 2/4?",
                        options: ["1/2", "1/3", "3/4"],
                        answer: "1/2",
                        explanation: "Divide the numerator and denominator by 2."
                    }
                ]
            },
            Kannada: {
                introduction: "ಭಿನ್ನರಾಶಿ p/q ರೂಪದಲ್ಲಿ ಬರೆಯಬಹುದಾದ ಸಂಖ್ಯೆಯನ್ನು ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ ಎನ್ನುತ್ತಾರೆ. ಇಲ್ಲಿ q ಶೂನ್ಯವಾಗಿರಬಾರದು.",
                examples: [
                    "1/2 ಒಂದು ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ.",
                    "-3/4 ಒಂದು ಋಣ ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ.",
                    "5 ಅನ್ನು 5/1 ಎಂದು ಬರೆಯಬಹುದು."
                ],
                activities: [
                    {
                        question: "ಇವುಗಳಲ್ಲಿ ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ ಯಾವುದು?",
                        options: ["1/2", "√2", "π"],
                        answer: "1/2",
                        explanation: "1/2 ಒಂದು ಭಿನ್ನರಾಶಿ. ಇದರ ಛೇದ ಶೂನ್ಯವಲ್ಲ."
                    },
                    {
                        question: "1/2 + 1/2 ಎಷ್ಟು?",
                        options: ["1", "1/2", "2"],
                        answer: "1",
                        explanation: "ಎರಡು ಅರ್ಧಗಳು ಸೇರಿದರೆ ಒಂದು ಪೂರ್ಣವಾಗುತ್ತದೆ."
                    },
                    {
                        question: "2/4 ಗೆ ಸಮಾನವಾದ ಭಿನ್ನರಾಶಿ ಯಾವುದು?",
                        options: ["1/2", "1/3", "3/4"],
                        answer: "1/2",
                        explanation: "ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು 2ರಿಂದ ಭಾಗಿಸಿದರೆ 1/2 ಸಿಗುತ್ತದೆ."
                    }
                ]
            }
        },

        "Simple equations": {
            English: {
                introduction: "An equation is a mathematical statement that shows two expressions are equal. We can find the unknown value by solving it.",
                examples: [
                    "x + 3 = 7",
                    "Subtract 3 from both sides.",
                    "Therefore, x = 4."
                ],
                activities: [
                    {
                        question: "Solve: x + 5 = 9.",
                        options: ["4", "5", "14"],
                        answer: "4",
                        explanation: "Subtract 5 from both sides. x = 9 - 5 = 4."
                    },
                    {
                        question: "Solve: 3x = 18.",
                        options: ["6", "9", "15"],
                        answer: "6",
                        explanation: "Divide both sides by 3. x = 6."
                    },
                    {
                        question: "Solve: x - 4 = 8.",
                        options: ["4", "12", "32"],
                        answer: "12",
                        explanation: "Add 4 to both sides. x = 12."
                    }
                ]
            },
            Kannada: {
                introduction: "ಎರಡು ಗಣಿತೀಯ ಅಭಿವ್ಯಕ್ತಿಗಳು ಸಮಾನವಾಗಿವೆ ಎಂದು ತೋರಿಸುವ ಹೇಳಿಕೆಯನ್ನು ಸಮೀಕರಣ ಎನ್ನುತ್ತಾರೆ. ತಿಳಿಯದ ಮೌಲ್ಯವನ್ನು ಕಂಡುಹಿಡಿಯಬಹುದು.",
                examples: [
                    "x + 3 = 7",
                    "ಎರಡೂ ಬದಿಗಳಿಂದ 3 ಕಳೆಯಿರಿ.",
                    "ಆದ್ದರಿಂದ x = 4."
                ],
                activities: [
                    {
                        question: "ಪರಿಹರಿಸಿ: x + 5 = 9.",
                        options: ["4", "5", "14"],
                        answer: "4",
                        explanation: "ಎರಡೂ ಬದಿಗಳಿಂದ 5 ಕಳೆಯಿರಿ. x = 9 - 5 = 4."
                    },
                    {
                        question: "ಪರಿಹರಿಸಿ: 3x = 18.",
                        options: ["6", "9", "15"],
                        answer: "6",
                        explanation: "ಎರಡೂ ಬದಿಗಳನ್ನು 3ರಿಂದ ಭಾಗಿಸಿ. x = 6."
                    },
                    {
                        question: "ಪರಿಹರಿಸಿ: x - 4 = 8.",
                        options: ["4", "12", "32"],
                        answer: "12",
                        explanation: "ಎರಡೂ ಬದಿಗಳಿಗೆ 4 ಸೇರಿಸಿ. x = 12."
                    }
                ]
            }
        },

        "Nutrition and health": {
            English: {
                introduction: "Our body needs nutrients for energy, growth and good health. A balanced diet includes different kinds of food.",
                examples: [
                    "Carbohydrates provide energy.",
                    "Proteins help growth and repair.",
                    "Vitamins and minerals support good health."
                ],
                activities: [
                    {
                        question: "Which nutrient helps in body growth and repair?",
                        options: ["Protein", "Water only", "Salt"],
                        answer: "Protein",
                        explanation: "Proteins help the body grow and repair tissues."
                    },
                    {
                        question: "Which food is a good source of vitamin C?",
                        options: ["Orange", "Rice", "Butter"],
                        answer: "Orange",
                        explanation: "Oranges contain vitamin C."
                    },
                    {
                        question: "What is a balanced diet?",
                        options: [
                            "A variety of nutrients in suitable amounts",
                            "Only sweets",
                            "Only rice"
                        ],
                        answer: "A variety of nutrients in suitable amounts",
                        explanation: "A balanced diet provides different nutrients needed by the body."
                    }
                ]
            },
            Kannada: {
                introduction: "ನಮ್ಮ ದೇಹಕ್ಕೆ ಶಕ್ತಿ, ಬೆಳವಣಿಗೆ ಮತ್ತು ಆರೋಗ್ಯಕ್ಕಾಗಿ ಪೋಷಕಾಂಶಗಳು ಬೇಕಾಗುತ್ತವೆ. ಸಮತೋಲಿತ ಆಹಾರದಲ್ಲಿ ವಿವಿಧ ಆಹಾರ ಪದಾರ್ಥಗಳಿರುತ್ತವೆ.",
                examples: [
                    "ಕಾರ್ಬೋಹೈಡ್ರೇಟ್‌ಗಳು ಶಕ್ತಿಯನ್ನು ನೀಡುತ್ತವೆ.",
                    "ಪ್ರೋಟೀನ್‌ಗಳು ಬೆಳವಣಿಗೆ ಮತ್ತು ದೇಹದ ದುರಸ್ತಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
                    "ಜೀವಸತ್ವಗಳು ಮತ್ತು ಖನಿಜಗಳು ಆರೋಗ್ಯವನ್ನು ಕಾಪಾಡುತ್ತವೆ."
                ],
                activities: [
                    {
                        question: "ದೇಹದ ಬೆಳವಣಿಗೆ ಮತ್ತು ದುರಸ್ತಿಗೆ ಯಾವ ಪೋಷಕಾಂಶ ಸಹಾಯ ಮಾಡುತ್ತದೆ?",
                        options: ["ಪ್ರೋಟೀನ್", "ನೀರು ಮಾತ್ರ", "ಉಪ್ಪು"],
                        answer: "ಪ್ರೋಟೀನ್",
                        explanation: "ಪ್ರೋಟೀನ್‌ಗಳು ದೇಹದ ಬೆಳವಣಿಗೆ ಮತ್ತು ಅಂಗಾಂಶಗಳ ದುರಸ್ತಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ."
                    },
                    {
                        question: "ಜೀವಸತ್ವ Cಗೆ ಉತ್ತಮ ಮೂಲ ಯಾವುದು?",
                        options: ["ಕಿತ್ತಳೆ", "ಅಕ್ಕಿ", "ಬೆಣ್ಣೆ"],
                        answer: "ಕಿತ್ತಳೆ",
                        explanation: "ಕಿತ್ತಳೆ ಹಣ್ಣಿನಲ್ಲಿ ಜೀವಸತ್ವ C ಇರುತ್ತದೆ."
                    },
                    {
                        question: "ಸಮತೋಲಿತ ಆಹಾರ ಎಂದರೇನು?",
                        options: [
                            "ಸರಿಯಾದ ಪ್ರಮಾಣದಲ್ಲಿ ವಿವಿಧ ಪೋಷಕಾಂಶಗಳಿರುವ ಆಹಾರ",
                            "ಸಿಹಿತಿಂಡಿಗಳು ಮಾತ್ರ",
                            "ಅಕ್ಕಿ ಮಾತ್ರ"
                        ],
                        answer: "ಸರಿಯಾದ ಪ್ರಮಾಣದಲ್ಲಿ ವಿವಿಧ ಪೋಷಕಾಂಶಗಳಿರುವ ಆಹಾರ",
                        explanation: "ಸಮತೋಲಿತ ಆಹಾರವು ದೇಹಕ್ಕೆ ಅಗತ್ಯವಿರುವ ವಿವಿಧ ಪೋಷಕಾಂಶಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ."
                    }
                ]
            }
        }
    };

    function language() {
        const selected = document.getElementById("language-select").value;
        return selected === "kn" || selected === "Kannada"
            ? "Kannada"
            : "English";
    }

    function addExamples(examples) {
        const list = document.createElement("ul");

        examples.forEach(function (example) {
            const item = document.createElement("li");
            item.textContent = example;
            list.appendChild(item);
        });

        explanation.appendChild(list);
    }

    function openLesson(topic) {
        const currentLanguage = language();
        const lesson = lessons[topic];

        if (!lesson || !lesson[currentLanguage]) {
            lessonSection.hidden = true;
            return;
        }

        selectedLesson = lesson[currentLanguage];
        activityIndex = 0;
        activityAnswered = false;
        earnedActivities = new Set();

        title.textContent = topic;

        buddy.textContent = currentLanguage === "Kannada"
            ? "ಚೆನ್ನಾಗಿದೆ! ಹೊಸ ವಿಷಯವನ್ನು ಒಟ್ಟಿಗೆ ಕಲಿಯೋಣ."
            : "Great choice! Let's discover something new together.";

        explanation.textContent = "";

        const introduction = document.createElement("p");
        introduction.textContent = selectedLesson.introduction;

        const exampleHeading = document.createElement("h4");
        exampleHeading.textContent = currentLanguage === "Kannada"
            ? "ಉದಾಹರಣೆಗಳು"
            : "Examples";

        explanation.append(introduction, exampleHeading);
        addExamples(selectedLesson.examples);

        lessonSection.hidden = false;
        renderActivity();

        lessonSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function renderActivity() {
        if (!selectedLesson) return;

        const activity = selectedLesson.activities[activityIndex];

        activityAnswered = false;
        activityHeading.textContent =
            (language() === "Kannada" ? "ಚಟುವಟಿಕೆ " : "Activity ") +
            (activityIndex + 1) + "/3";

        activityQuestion.textContent = activity.question;
        activityOptions.textContent = "";
        activityFeedback.textContent = "";
        nextButton.hidden = true;

        activity.options.forEach(function (option) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = option;

            button.addEventListener("click", function () {
                if (activityAnswered) return;

                activityAnswered = true;

                const correct = option === activity.answer;

                if (correct) {
                    earnStar(title.textContent + "-" + activityIndex);

                    activityFeedback.textContent =
                        (language() === "Kannada"
                            ? "🎉 ಸರಿಯಾಗಿದೆ! ⭐ ನಿಮಗೆ ಒಂದು ನಕ್ಷತ್ರ ಸಿಕ್ಕಿದೆ! "
                            : "🎉 Correct! ⭐ You earned one star! ") +
                        activity.explanation;
                } else {
                    activityFeedback.textContent =
                        (language() === "Kannada"
                            ? "ಚೆನ್ನಾಗಿ ಪ್ರಯತ್ನಿಸಿದ್ದೀರಿ! ಸರಿಯಾದ ಉತ್ತರ: "
                            : "Good try! The correct answer is ") +
                        activity.answer + ". " + activity.explanation;
                }

                activityOptions.querySelectorAll("button").forEach(
                    function (choice) {
                        choice.disabled = true;
                    }
                );

                nextButton.textContent =
                    activityIndex === 2
                        ? (language() === "Kannada"
                            ? "ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ"
                            : "Start assessment")
                        : (language() === "Kannada"
                            ? "ಮುಂದಿನ ಚಟುವಟಿಕೆ"
                            : "Next activity");

                nextButton.hidden = false;
            });

            activityOptions.appendChild(button);
        });
    }

    nextButton.addEventListener("click", function () {
        if (activityIndex < 2) {
            activityIndex++;
            renderActivity();
        } else {
            assessmentButton.focus();
        }
    });

    listenButton.addEventListener("click", function () {
        if (!selectedLesson || !("speechSynthesis" in window)) {
            buddy.textContent = "Audio reading is not supported in this browser.";
            return;
        }

        window.speechSynthesis.cancel();

        const text = [
            selectedLesson.introduction,
            ...selectedLesson.examples
        ].join(". ");

        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = language() === "Kannada" ? "kn-IN" : "en-IN";
        speech.rate = 0.85;

        window.speechSynthesis.speak(speech);
    });

    stopButton.addEventListener("click", function () {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    });

    assessmentButton.addEventListener("click", function () {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }

        document.getElementById("assessment").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    document.getElementById("topic-list").addEventListener("click", function (event) {
        const button = event.target.closest("button");

        if (!button) return;

        const card = button.closest(".topic-card");
        if (!card) return;

        const heading = card.querySelector("h3");
        if (!heading) return;

        openLesson(heading.textContent.trim());
    });

    document.getElementById("language-select").addEventListener("change", function () {
        if (!lessonSection.hidden && title.textContent) {
            openLesson(title.textContent);
        }
    });

    window.addEventListener("beforeunload", function () {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    });
})();

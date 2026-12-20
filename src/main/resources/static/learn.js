
(function () {
    const curriculum = window.LEARNTRACE_CURRICULUM;
    const gradeSelect = document.getElementById("grade-select");
    const subjectSelect = document.getElementById("subject-select");
    const topicList = document.getElementById("topic-list");
    const assessmentSection = document.getElementById("assessment");
    const params = new URLSearchParams(window.location.search);
    const gradeKeys = Object.keys(curriculum.grades);
    const subjectNames = Object.keys(curriculum.subjects);

    let activeQuiz = null;
    let currentQuestion = 0;
    let score = 0;
    let answered = false;
    let topicSelectionVersion = 0;

    const lessonNotes = {
        Mathematics: [
            "Numbers tell us how many. Look for number patterns and think about how a digit's place changes its value.",
            "Operations help us combine, share and compare amounts. Try drawing a model before choosing how to calculate.",
            "Shapes have sides, corners and other features. Measurement helps describe how long, wide or large something is."
        ],
        English: [
            "Read the whole sentence or passage. Notice who it is about, what happens and which words give clues.",
            "Grammar helps words work together. Check who is doing an action and when it happens.",
            "Good writing shares one clear idea at a time. Put ideas in order and check capitals and punctuation."
        ],
        Science: [
            "Living things grow and need resources such as food, water or light. Observe how they depend on their surroundings.",
            "Materials have different properties. Think about how heating, cooling or applying a force can change them.",
            "Earth provides air, water and habitats. Small choices can help protect living things and natural resources."
        ],
        "Social Science": [
            "Maps use symbols and directions to show places. Compare how people and land are connected in different regions.",
            "People learn about the past from stories, objects and records. Put events in order and ask what the evidence tells us.",
            "Communities work together through rules and shared responsibilities. Learn how rights, services and decisions affect people."
        ],
        Kannada: [
            "ಕನ್ನಡ ಅಕ್ಷರಮಾಲೆಯನ್ನು ಕಲಿಯಿರಿ. ಸ್ವರಗಳು ಮತ್ತು ವ್ಯಂಜನಗಳನ್ನು ಗುರುತಿಸಿ, ಅವುಗಳ ಉಚ್ಚಾರಣೆಯನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.",
            "ನಾಮಪದಗಳು ವ್ಯಕ್ತಿ, ಸ್ಥಳ ಅಥವಾ ವಸ್ತುವಿನ ಹೆಸರನ್ನು ಸೂಚಿಸುತ್ತವೆ. ಕ್ರಿಯಾಪದಗಳು ಒಂದು ಕೆಲಸ ಅಥವಾ ಕ್ರಿಯೆಯನ್ನು ತಿಳಿಸುತ್ತವೆ.",
            "ಕಥೆ ಮತ್ತು ಪದ್ಯಗಳನ್ನು ಗಮನವಿಟ್ಟು ಓದಿ. ಮುಖ್ಯ ವಿಚಾರಗಳನ್ನು ಗುರುತಿಸಿ, ನಿಮ್ಮದೇ ವಾಕ್ಯಗಳಲ್ಲಿ ಬರೆಯಲು ಪ್ರಯತ್ನಿಸಿ."
        ]
    };

    const questionBanks = {
        Mathematics: [
            [
                { question: "Which number is greater?", options: ["38", "83", "Both are the same"], answer: "83" },
                { question: "What is 24 + 15?", options: ["39", "31", "41"], answer: "39" },
                { question: "What comes next: 5, 10, 15, ...?", options: ["18", "20", "25"], answer: "20" }
            ],
            [
                { question: "What is 6 × 7?", options: ["36", "42", "48"], answer: "42" },
                { question: "What is one-half of 18?", options: ["8", "9", "10"], answer: "9" },
                { question: "A notebook costs ₹25. What do 4 notebooks cost?", options: ["₹75", "₹100", "₹125"], answer: "₹100" }
            ],
            [
                { question: "Solve: 3x = 21.", options: ["6", "7", "8"], answer: "7" },
                { question: "What is 25% of 80?", options: ["15", "20", "25"], answer: "20" },
                { question: "A rectangle is 8 cm long and 5 cm wide. What is its area?", options: ["13 cm²", "26 cm²", "40 cm²"], answer: "40 cm²" }
            ]
        ],

        English: [
            [
                { question: "Mina waters a small plant each morning. What does Mina care for?", options: ["A plant", "A bird", "A book"], answer: "A plant" },
                { question: "In “The blue kite rose high,” what does the kite do?", options: ["It rises", "It sleeps", "It grows"], answer: "It rises" },
                { question: "Which word is closest in meaning to “joyful”?", options: ["Happy", "Tired", "Quiet"], answer: "Happy" }
            ],
            [
                { question: "Which word names a person, place or thing?", options: ["Noun", "Verb", "Adjective"], answer: "Noun" },
                { question: "Choose the correct past tense: “Yesterday, I ___ to school.”", options: ["walk", "walked", "walking"], answer: "walked" },
                { question: "Choose the correct reported speech: She said, “I am ready.”", options: ["She said she was ready.", "She said I am ready.", "She says she ready."], answer: "She said she was ready." }
            ],
            [
                { question: "Which punctuation ends a question?", options: ["Full stop", "Question mark", "Comma"], answer: "Question mark" },
                { question: "Choose the correctly punctuated sentence:", options: ["however we continued.", "However, we continued.", "However we, continued."], answer: "However, we continued." },
                { question: "In “The book that I borrowed is new,” which words form the extra describing clause?", options: ["The book", "that I borrowed", "is new"], answer: "that I borrowed" }
            ]
        ],

        Science: [
            [
                { question: "Which part of a plant takes in water from the soil?", options: ["Root", "Flower", "Fruit"], answer: "Root" },
                { question: "Which of these is a source of light?", options: ["The Sun", "A stone", "A book"], answer: "The Sun" },
                { question: "Which sense helps us hear?", options: ["Sight", "Hearing", "Taste"], answer: "Hearing" }
            ],
            [
                { question: "Which gas do plants take in to make food?", options: ["Oxygen", "Carbon dioxide", "Hydrogen"], answer: "Carbon dioxide" },
                { question: "What happens to liquid water when it freezes?", options: ["It becomes solid ice", "It becomes water vapour", "It disappears"], answer: "It becomes solid ice" },
                { question: "Which force pulls objects toward Earth?", options: ["Gravity", "Magnetism", "Friction"], answer: "Gravity" }
            ],
            [
                { question: "Which action helps protect local habitats?", options: ["Planting native trees", "Leaving litter", "Wasting water"], answer: "Planting native trees" },
                { question: "What is one important role of decomposers in an ecosystem?", options: ["They recycle nutrients", "They stop all plant growth", "They make sunlight"], answer: "They recycle nutrients" },
                { question: "Which is a renewable source of energy?", options: ["Sunlight", "Coal", "Petrol"], answer: "Sunlight" }
            ]
        ],

        "Social Science": [
            [
                { question: "Which direction does the Sun appear to rise from?", options: ["East", "West", "South"], answer: "East" },
                { question: "Who helps care for people who are unwell?", options: ["Doctor", "Farmer", "Carpenter"], answer: "Doctor" },
                { question: "What can a map help us find?", options: ["Places", "Sounds", "Flavours"], answer: "Places" }
            ],
            [
                { question: "Which source can help historians learn about the past?", options: ["Old coins", "A weather forecast", "A new road sign"], answer: "Old coins" },
                { question: "A timeline is useful for showing:", options: ["The order of events", "Directions on a map", "The size of a population"], answer: "The order of events" },
                { question: "Why do historians study inscriptions?", options: ["They can provide evidence about earlier times", "They predict tomorrow's weather", "They show current traffic"], answer: "They can provide evidence about earlier times" }
            ],
            [
                { question: "The Constitution of India is the country's:", options: ["Supreme law", "Weather report", "Map book"], answer: "Supreme law" },
                { question: "Which institution makes laws at the national level?", options: ["Parliament", "Gram panchayat", "Police station"], answer: "Parliament" },
                { question: "What does a population census mainly count?", options: ["People", "Rivers", "Mountains"], answer: "People" }
            ]
        ],

        Kannada: [
            [
                { question: "ಕನ್ನಡದಲ್ಲಿ ಎಷ್ಟು ಸ್ವರಗಳಿವೆ?", options: ["13", "10", "5"], answer: "13" },
                { question: "ಇವುಗಳಲ್ಲಿ ಸ್ವರ ಯಾವುದು?", options: ["ಅ", "ಕ", "ಮ"], answer: "ಅ" },
                { question: "‘ಅಮ್ಮ’ ಪದವು ಯಾವುದನ್ನು ಸೂಚಿಸುತ್ತದೆ?", options: ["ವ್ಯಕ್ತಿ", "ಸ್ಥಳ", "ಬಣ್ಣ"], answer: "ವ್ಯಕ್ತಿ" }
            ],
            [
                { question: "ವ್ಯಕ್ತಿಯ, ಸ್ಥಳದ ಅಥವಾ ವಸ್ತುವಿನ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", options: ["ನಾಮಪದ", "ಕ್ರಿಯಾಪದ", "ವಿಶೇಷಣ"], answer: "ನಾಮಪದ" },
                { question: "‘ಮಗು ಓಡುತ್ತದೆ’ ಎಂಬ ವಾಕ್ಯದಲ್ಲಿ ಕ್ರಿಯಾಪದ ಯಾವುದು?", options: ["ಮಗು", "ಓಡುತ್ತದೆ", "ಎಂಬ"], answer: "ಓಡುತ್ತದೆ" },
                { question: "‘ಹೂವು ಸುಂದರವಾಗಿದೆ’ ಎಂಬ ವಾಕ್ಯದಲ್ಲಿ ವಿಶೇಷಣ ಯಾವುದು?", options: ["ಹೂವು", "ಸುಂದರವಾಗಿದೆ", "ಎಂಬ"], answer: "ಸುಂದರವಾಗಿದೆ" }
            ],
            [
                { question: "ಪ್ರಶ್ನೆಯನ್ನು ಸೂಚಿಸಲು ಯಾವ ಚಿಹ್ನೆಯನ್ನು ಬಳಸುತ್ತೇವೆ?", options: ["ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ (?)", "ಪೂರ್ಣವಿರಾಮ (.)", "ಅಲ್ಪವಿರಾಮ (,)"], answer: "ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ (?)" },
                { question: "‘ಮಕ್ಕಳು ಆಟವಾಡಿದರು’ ಎಂಬ ವಾಕ್ಯ ಯಾವ ಕಾಲದಲ್ಲಿದೆ?", options: ["ಭೂತಕಾಲ", "ವರ್ತಮಾನಕಾಲ", "ಭವಿಷ್ಯತ್ಕಾಲ"], answer: "ಭೂತಕಾಲ" },
                { question: "‘ಮರಗಳು’ ಎಂಬ ಪದದ ಏಕವಚನ ಯಾವುದು?", options: ["ಮರ", "ಮರದ", "ಮರಕ್ಕೆ"], answer: "ಮರ" }
            ]
        ]
    };

    function fillSelectors() {
        gradeKeys.forEach(function (grade) {
            const option = document.createElement("option");
            option.value = grade;
            option.textContent = "Grade " + grade;
            gradeSelect.appendChild(option);
        });

        subjectNames.forEach(function (subject) {
            const option = document.createElement("option");
            option.value = subject;
            option.textContent = subject;
            subjectSelect.appendChild(option);
        });
    }

    function currentGrade() {
        return Number(gradeSelect.value);
    }

    function updateUrl() {
        const url = new URL(window.location.href);
        url.searchParams.set("grade", String(gradeSelect.value));
        url.searchParams.set("subject", subjectSelect.value);
        window.history.replaceState({}, "", url);
    }

    function renderTopics() {
        topicSelectionVersion++;
        activeQuiz = null;
        assessmentSection.hidden = true;

        const grade = currentGrade();
        const subject = subjectSelect.value;
        const gradeInfo = curriculum.grades[grade];
        const topics = curriculum.subjects[subject].topics[grade - 1];

        document.getElementById("page-title").textContent =
            subject + " · Grade " + grade;

        document.getElementById("grade-summary").textContent =
            gradeInfo.band + " · Suggested age " + gradeInfo.age +
            ". Explore a topic and try a short assessment.";

        topicList.textContent = "";

        topics.forEach(function (topic, index) {
            const card = document.createElement("article");
            card.className = "topic-card";

            const heading = document.createElement("h3");
            heading.textContent = topic;

            const description = document.createElement("p");
            description.textContent = lessonNotes[subject][index];

            const videoLinks = document.createElement("div");
            videoLinks.className = "video-links";

            [
                { label: "Find English videos", language: "English" },
                { label: "Find Kannada videos", language: "Kannada" }
            ].forEach(function (videoOption) {
                const link = document.createElement("a");
                const query = [
                    "Karnataka state syllabus",
                    "grade " + grade,
                    subject,
                    topic,
                    "lesson",
                    videoOption.language
                ].join(" ");

                link.className = "video-link";
                link.href =
                    "https://www.youtube.com/results?search_query=" +
                    encodeURIComponent(query);
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = videoOption.label;
                videoLinks.appendChild(link);
            });

            const button = document.createElement("button");
            button.type = "button";
            button.className = "button";
            button.textContent = "Start practice";

            button.addEventListener("click", function () {
                beginQuiz(
                    subject,
                    topic,
                    index,
                    grade,
                    topicSelectionVersion
                );
            });

            card.append(heading, description, videoLinks, button);
            topicList.appendChild(card);
        });

        updateUrl();
    }

    async function beginQuiz(subject, topic, topicIndex, grade, selectionVersion) {
        const status = document.getElementById("save-status");
        status.classList.remove("success");
        status.textContent = "Checking your student account...";

        try {
            const response = await fetch("/api/students/me", {
                credentials: "same-origin"
            });

            if (selectionVersion !== topicSelectionVersion) {
                return;
            }

            if (response.status === 401) {
                const returnUrl = encodeURIComponent(
                    window.location.pathname + window.location.search
                );
                window.location.href = "/login.html?next=" + returnUrl;
                return;
            }

            if (!response.ok) {
                throw new Error("Unable to check your student account.");
            }

            const student = await response.json();
            const questions = questionBanks[subject][topicIndex];

            if (!questions || questions.length === 0) {
                throw new Error("Practice questions are not available for this topic yet.");
            }

            activeQuiz = {
                subject: subject,
                topic: topic,
                questions: questions
            };

            currentQuestion = 0;
            score = 0;

            document.getElementById("assessment-title").textContent =
                topic + " · Grade " + grade;

            document.getElementById("restart-quiz").hidden = true;
            assessmentSection.hidden = false;
            status.textContent = "Good luck, " + student.displayName + "!";

            showQuestion();
            assessmentSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        } catch (error) {
            console.error(error);
            status.textContent =
                "Unable to start practice. " + error.message;
        }
    }

    function showQuestion() {
        answered = false;

        const item = activeQuiz.questions[currentQuestion];

        document.getElementById("question-count").textContent =
            "Question " + (currentQuestion + 1) +
            " of " + activeQuiz.questions.length;

        document.getElementById("question-text").textContent = item.question;
        document.getElementById("quiz-feedback").textContent = "";
        document.getElementById("next-question").hidden = true;
        document.getElementById("save-status").textContent = "";
        document.getElementById("restart-quiz").hidden = true;

        const options = document.getElementById("answer-options");
        options.textContent = "";

        item.options.forEach(function (answer) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = answer;

            button.addEventListener("click", function () {
                checkAnswer(answer);
            });

            options.appendChild(button);
        });
    }

    function checkAnswer(answer) {
        if (answered) return;

        answered = true;

        const item = activeQuiz.questions[currentQuestion];
        const feedback = document.getElementById("quiz-feedback");
        const correct = answer === item.answer;

        if (correct) {
            score++;
        }

        feedback.textContent = correct
            ? "That's right! Great work."
            : "Good try. The answer is " + item.answer + ".";

        feedback.style.color = correct
            ? "var(--leaf)"
            : "var(--danger)";

        document.querySelectorAll("#answer-options button").forEach(function (button) {
            button.disabled = true;
        });

        const nextButton = document.getElementById("next-question");

        nextButton.textContent =
            currentQuestion === activeQuiz.questions.length - 1
                ? "See my score"
                : "Next question";

        nextButton.hidden = false;
    }

    async function saveResult() {
        const status = document.getElementById("save-status");
        const restartButton = document.getElementById("restart-quiz");

        const result = {
            subject: activeQuiz.subject,
            topic: activeQuiz.topic,
            score: score,
            totalQuestions: activeQuiz.questions.length
        };

        restartButton.disabled = true;
        status.textContent = "Saving your result...";

        try {
            const response = await fetch("/api/assessments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify(result)
            });

            if (!response.ok) {
                const message = await response.text();
                throw new Error(message || "Your result could not be saved.");
            }

            status.classList.add("success");
            status.textContent =
                "Your score is saved. Visit your dashboard to see your progress.";
        } catch (error) {
            console.error(error);
            status.textContent =
                "Your score is " + result.score + "/" +
                result.totalQuestions +
                ", but it was not saved: " + error.message;
        } finally {
            restartButton.disabled = false;
        }
    }

    document.getElementById("next-question").addEventListener("click", function () {
        currentQuestion++;

        if (currentQuestion < activeQuiz.questions.length) {
            showQuestion();
            return;
        }

        document.getElementById("question-count").textContent =
            "Assessment complete!";

        document.getElementById("question-text").textContent =
            "You scored " + score + " out of " +
            activeQuiz.questions.length + ".";

        document.getElementById("answer-options").textContent = "";

        document.getElementById("quiz-feedback").textContent =
            score === activeQuiz.questions.length
                ? "Wonderful work. Keep learning!"
                : "Every attempt helps you learn. Review the topic and try again.";

        document.getElementById("next-question").hidden = true;
        document.getElementById("restart-quiz").hidden = false;

        saveResult();
    });

    document.getElementById("restart-quiz").addEventListener("click", function () {
        currentQuestion = 0;
        score = 0;
        showQuestion();
    });

    gradeSelect.addEventListener("change", renderTopics);
    subjectSelect.addEventListener("change", renderTopics);

    fillSelectors();

    const requestedGrade = gradeKeys.includes(params.get("grade"))
        ? params.get("grade")
        : "1";

    gradeSelect.value = requestedGrade;

    subjectSelect.value = subjectNames.includes(params.get("subject"))
        ? params.get("subject")
        : "Mathematics";

    renderTopics();
})();

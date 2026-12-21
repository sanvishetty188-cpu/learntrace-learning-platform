(function () {
    const curriculum = window.LEARNTRACE_CURRICULUM;
    const gradeSelect = document.getElementById("grade-select");
    const subjectSelect = document.getElementById("subject-select");
    const languageSelect = document.getElementById("language-select");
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
    let activeLanguage = "English";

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

    const kannadaLessonNotes = {
        Mathematics: [
            "ಸಂಖ್ಯೆಗಳು ಎಷ್ಟು ಎಂಬುದನ್ನು ತಿಳಿಸುತ್ತವೆ. ಸಂಖ್ಯೆಗಳ ಕ್ರಮವನ್ನು ಗಮನಿಸಿ. ಒಂದು ಅಂಕೆಯ ಸ್ಥಾನ ಬದಲಾದಾಗ ಅದರ ಮೌಲ್ಯ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ ಎಂದು ತಿಳಿಯಿರಿ.",
            "ಗಣಿತದ ಕ್ರಿಯೆಗಳು ಸಂಖ್ಯೆಯನ್ನು ಸೇರಿಸಲು, ಹಂಚಲು ಮತ್ತು ಹೋಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ. ಲೆಕ್ಕ ಮಾಡುವ ಮೊದಲು ಚಿತ್ರ ಅಥವಾ ಮಾದರಿಯನ್ನು ಬಿಡಿಸಿ ನೋಡಿ.",
            "ಆಕಾರಗಳಿಗೆ ಬದಿಗಳು ಮತ್ತು ಮೂಲೆಗಳಿರುತ್ತವೆ. ಅಳತೆಯ ಮೂಲಕ ಉದ್ದ, ಅಗಲ ಮತ್ತು ವಿಸ್ತೀರ್ಣವನ್ನು ತಿಳಿಯಬಹುದು."
        ],
        Science: [
            "ಜೀವಿಗಳು ಬೆಳೆಯುತ್ತವೆ. ಅವುಗಳಿಗೆ ಆಹಾರ, ನೀರು ಮತ್ತು ಬೆಳಕಿನಂತಹ ಸಂಪನ್ಮೂಲಗಳು ಬೇಕಾಗುತ್ತವೆ. ಜೀವಿಗಳು ತಮ್ಮ ಪರಿಸರವನ್ನು ಹೇಗೆ ಅವಲಂಬಿಸಿವೆ ಎಂದು ಗಮನಿಸಿ.",
            "ವಸ್ತುಗಳಿಗೆ ಬೇರೆ ಬೇರೆ ಗುಣಗಳಿರುತ್ತವೆ. ಬಿಸಿ ಮಾಡುವುದು, ತಂಪು ಮಾಡುವುದು ಅಥವಾ ಬಲ ಪ್ರಯೋಗಿಸುವುದರಿಂದ ವಸ್ತುಗಳಲ್ಲಿ ಆಗುವ ಬದಲಾವಣೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",
            "ಭೂಮಿಯು ನಮಗೆ ಗಾಳಿ, ನೀರು ಮತ್ತು ಜೀವಿಗಳ ವಾಸಸ್ಥಾನಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ. ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಉಳಿಸಲು ಸಣ್ಣ ಪ್ರಯತ್ನಗಳೂ ಸಹಾಯ ಮಾಡುತ್ತವೆ."
        ],
        "Social Science": [
            "ನಕ್ಷೆಗಳು ಸ್ಥಳಗಳನ್ನು ತೋರಿಸಲು ಚಿಹ್ನೆಗಳು ಮತ್ತು ದಿಕ್ಕುಗಳನ್ನು ಬಳಸುತ್ತವೆ. ವಿವಿಧ ಪ್ರದೇಶಗಳ ಭೂಮಿ ಮತ್ತು ಜನರ ಜೀವನದ ನಡುವಿನ ಸಂಬಂಧವನ್ನು ತಿಳಿಯಿರಿ.",
            "ಹಳೆಯ ಕಾಲದ ಬಗ್ಗೆ ತಿಳಿಯಲು ಕಥೆಗಳು, ವಸ್ತುಗಳು ಮತ್ತು ದಾಖಲೆಗಳು ಸಹಾಯ ಮಾಡುತ್ತವೆ. ಘಟನೆಗಳ ಕ್ರಮವನ್ನು ತಿಳಿದು ಸಾಕ್ಷ್ಯಗಳನ್ನು ಗಮನಿಸಿ.",
            "ಸಮುದಾಯದ ಜನರು ನಿಯಮಗಳು ಮತ್ತು ಜವಾಬ್ದಾರಿಗಳ ಮೂಲಕ ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ. ಹಕ್ಕುಗಳು, ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು ಮತ್ತು ನಿರ್ಧಾರಗಳು ಜನರ ಮೇಲೆ ಹೇಗೆ ಪರಿಣಾಮ ಬೀರುತ್ತವೆ ಎಂದು ತಿಳಿಯಿರಿ."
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

    const kannadaQuestionBanks = {
        Mathematics: [
            [
                { question: "ಯಾವ ಸಂಖ್ಯೆ ದೊಡ್ಡದು?", options: ["38", "83", "ಎರಡೂ ಸಮಾನ"], answer: "83" },
                { question: "24 + 15 ಎಷ್ಟು?", options: ["39", "31", "41"], answer: "39" },
                { question: "ಮುಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು: 5, 10, 15, ...?", options: ["18", "20", "25"], answer: "20" }
            ],
            [
                { question: "6 × 7 ಎಷ್ಟು?", options: ["36", "42", "48"], answer: "42" },
                { question: "18ರ ಅರ್ಧ ಎಷ್ಟು?", options: ["8", "9", "10"], answer: "9" },
                { question: "ಒಂದು ನೋಟ್‌ಬುಕ್ ಬೆಲೆ ₹25. ನಾಲ್ಕು ನೋಟ್‌ಬುಕ್‌ಗಳ ಬೆಲೆ ಎಷ್ಟು?", options: ["₹75", "₹100", "₹125"], answer: "₹100" }
            ],
            [
                { question: "3x = 21 ಆಗಿದ್ದರೆ x ಮೌಲ್ಯ ಎಷ್ಟು?", options: ["6", "7", "8"], answer: "7" },
                { question: "80ರ 25% ಎಷ್ಟು?", options: ["15", "20", "25"], answer: "20" },
                { question: "ಆಯತದ ಉದ್ದ 8 ಸೆಂ.ಮೀ ಮತ್ತು ಅಗಲ 5 ಸೆಂ.ಮೀ. ಅದರ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?", options: ["13 ಚ.ಸೆಂ.ಮೀ", "26 ಚ.ಸೆಂ.ಮೀ", "40 ಚ.ಸೆಂ.ಮೀ"], answer: "40 ಚ.ಸೆಂ.ಮೀ" }
            ]
        ],
        Science: [
            [
                { question: "ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುವ ಸಸ್ಯದ ಭಾಗ ಯಾವುದು?", options: ["ಬೇರು", "ಹೂವು", "ಹಣ್ಣು"], answer: "ಬೇರು" },
                { question: "ಇವುಗಳಲ್ಲಿ ಬೆಳಕಿನ ಮೂಲ ಯಾವುದು?", options: ["ಸೂರ್ಯ", "ಕಲ್ಲು", "ಪುಸ್ತಕ"], answer: "ಸೂರ್ಯ" },
                { question: "ಕೇಳಲು ನಮಗೆ ಯಾವ ಇಂದ್ರಿಯ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", options: ["ದೃಷ್ಟಿ", "ಶ್ರವಣ", "ರುಚಿ"], answer: "ಶ್ರವಣ" }
            ],
            [
                { question: "ಆಹಾರ ತಯಾರಿಸಲು ಸಸ್ಯಗಳು ಯಾವ ಅನಿಲವನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ?", options: ["ಆಮ್ಲಜನಕ", "ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್", "ಹೈಡ್ರೋಜನ್"], answer: "ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್" },
                { question: "ದ್ರವ ನೀರು ಹೆಪ್ಪುಗಟ್ಟಿದಾಗ ಏನಾಗುತ್ತದೆ?", options: ["ಘನ ಮಂಜುಗಡ್ಡೆಯಾಗುತ್ತದೆ", "ನೀರಾವಿಯಾಗುತ್ತದೆ", "ಕಣ್ಮರೆಯಾಗುತ್ತದೆ"], answer: "ಘನ ಮಂಜುಗಡ್ಡೆಯಾಗುತ್ತದೆ" },
                { question: "ವಸ್ತುಗಳನ್ನು ಭೂಮಿಯ ಕಡೆಗೆ ಎಳೆಯುವ ಬಲ ಯಾವುದು?", options: ["ಗುರುತ್ವಾಕರ್ಷಣೆ", "ಕಾಂತೀಯ ಬಲ", "ಘರ್ಷಣೆ"], answer: "ಗುರುತ್ವಾಕರ್ಷಣೆ" }
            ],
            [
                { question: "ಸ್ಥಳೀಯ ಜೀವಿಗಳ ವಾಸಸ್ಥಾನಗಳನ್ನು ರಕ್ಷಿಸಲು ಯಾವ ಕ್ರಮ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", options: ["ಸ್ಥಳೀಯ ಮರಗಳನ್ನು ನೆಡುವುದು", "ಕಸ ಎಸೆಯುವುದು", "ನೀರನ್ನು ವ್ಯರ್ಥ ಮಾಡುವುದು"], answer: "ಸ್ಥಳೀಯ ಮರಗಳನ್ನು ನೆಡುವುದು" },
                { question: "ಪರಿಸರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ವಿಘಟಕಗಳ ಮುಖ್ಯ ಕೆಲಸ ಯಾವುದು?", options: ["ಪೋಷಕಾಂಶಗಳನ್ನು ಮರುಬಳಕೆ ಮಾಡುವುದು", "ಸಸ್ಯಗಳ ಬೆಳವಣಿಗೆಯನ್ನು ನಿಲ್ಲಿಸುವುದು", "ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಉತ್ಪಾದಿಸುವುದು"], answer: "ಪೋಷಕಾಂಶಗಳನ್ನು ಮರುಬಳಕೆ ಮಾಡುವುದು" },
                { question: "ನವೀಕರಿಸಬಹುದಾದ ಶಕ್ತಿಯ ಮೂಲ ಯಾವುದು?", options: ["ಸೂರ್ಯನ ಬೆಳಕು", "ಕಲ್ಲಿದ್ದಲು", "ಪೆಟ್ರೋಲ್"], answer: "ಸೂರ್ಯನ ಬೆಳಕು" }
            ]
        ],
        "Social Science": [
            [
                { question: "ಸೂರ್ಯನು ಯಾವ ದಿಕ್ಕಿನಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ?", options: ["ಪೂರ್ವ", "ಪಶ್ಚಿಮ", "ದಕ್ಷಿಣ"], answer: "ಪೂರ್ವ" },
                { question: "ಅನಾರೋಗ್ಯದಿಂದ ಬಳಲುವವರಿಗೆ ಆರೈಕೆ ಮಾಡುವವರು ಯಾರು?", options: ["ವೈದ್ಯರು", "ರೈತರು", "ಬಡಗಿಗಳು"], answer: "ವೈದ್ಯರು" },
                { question: "ನಕ್ಷೆಯು ಯಾವುದನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", options: ["ಸ್ಥಳಗಳನ್ನು", "ಶಬ್ದಗಳನ್ನು", "ರುಚಿಗಳನ್ನು"], answer: "ಸ್ಥಳಗಳನ್ನು" }
            ],
            [
                { question: "ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ ತಿಳಿಯಲು ಇತಿಹಾಸಕಾರರಿಗೆ ಯಾವುದು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", options: ["ಹಳೆಯ ನಾಣ್ಯಗಳು", "ಹವಾಮಾನ ವರದಿ", "ಹೊಸ ರಸ್ತೆ ಫಲಕ"], answer: "ಹಳೆಯ ನಾಣ್ಯಗಳು" },
                { question: "ಕಾಲರೇಖೆಯು ಯಾವುದನ್ನು ತೋರಿಸುತ್ತದೆ?", options: ["ಘಟನೆಗಳ ಕ್ರಮವನ್ನು", "ನಕ್ಷೆಯ ದಿಕ್ಕುಗಳನ್ನು", "ಜನಸಂಖ್ಯೆಯ ಗಾತ್ರವನ್ನು"], answer: "ಘಟನೆಗಳ ಕ್ರಮವನ್ನು" },
                { question: "ಇತಿಹಾಸಕಾರರು ಶಾಸನಗಳನ್ನು ಏಕೆ ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ?", options: ["ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ ಸಾಕ್ಷ್ಯ ದೊರೆಯುತ್ತದೆ", "ನಾಳೆಯ ಹವಾಮಾನ ತಿಳಿಯುತ್ತದೆ", "ಇಂದಿನ ಸಂಚಾರ ತಿಳಿಯುತ್ತದೆ"], answer: "ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ ಸಾಕ್ಷ್ಯ ದೊರೆಯುತ್ತದೆ" }
            ],
            [
                { question: "ಭಾರತದ ಸಂವಿಧಾನವು ದೇಶದ ಯಾವ ಕಾನೂನು?", options: ["ಸರ್ವೋಚ್ಚ ಕಾನೂನು", "ಹವಾಮಾನ ವರದಿ", "ನಕ್ಷೆ ಪುಸ್ತಕ"], answer: "ಸರ್ವೋಚ್ಚ ಕಾನೂನು" },
                { question: "ರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದಲ್ಲಿ ಕಾನೂನುಗಳನ್ನು ರೂಪಿಸುವ ಸಂಸ್ಥೆ ಯಾವುದು?", options: ["ಸಂಸತ್ತು", "ಗ್ರಾಮ ಪಂಚಾಯಿತಿ", "ಪೊಲೀಸ್ ಠಾಣೆ"], answer: "ಸಂಸತ್ತು" },
                { question: "ಜನಗಣತಿಯಲ್ಲಿ ಮುಖ್ಯವಾಗಿ ಯಾವುದನ್ನು ಎಣಿಸಲಾಗುತ್ತದೆ?", options: ["ಜನರನ್ನು", "ನದಿಗಳನ್ನು", "ಪರ್ವತಗಳನ್ನು"], answer: "ಜನರನ್ನು" }
            ]
        ]
    };

    function isKannadaSubject() {
        return subjectSelect.value === "Kannada";
    }

    function updateLanguageControl() {
        if (subjectSelect.value === "English") {
            languageSelect.value = "English";
            languageSelect.disabled = true;
        } else if (isKannadaSubject()) {
            languageSelect.value = "Kannada";
            languageSelect.disabled = true;
        } else {
            languageSelect.disabled = false;
        }

        activeLanguage = languageSelect.value;
    }

    function uiText(english, kannada) {
        return activeLanguage === "Kannada" ? kannada : english;
    }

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
        url.searchParams.set("language", activeLanguage);
        window.history.replaceState({}, "", url);
    }

    function shuffle(items) {
        const result = items.slice();

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    function getQuestions(subject, topicIndex) {
    const bank = activeLanguage === "Kannada" && kannadaQuestionBanks[subject]
        ? kannadaQuestionBanks[subject]
        : questionBanks[subject];

    if (!bank) return [];

    function shuffleQuestions(arr) {
        return [...arr].sort(() => Math.random() - 0.5);
    }

    const easy = [];
    const medium = [];
    const hard = [];

    bank.forEach((group, index) => {
        group.forEach(question => {
            const item = {
                ...question,
                difficulty: ["Easy", "Medium", "Hard"][index] || "Hard"
            };

            if (index === 0) easy.push(item);
            else if (index === 1) medium.push(item);
            else hard.push(item);
        });
    });

    const extraQuestions = {
        Mathematics: {
            question: "Solve: 2x + 4 = 18",
            options: ["5", "6", "7", "8"],
            answer: "7",
            explanation: "Subtract 4 from both sides: 2x = 14. Divide by 2: x = 7."
        },
        English: {
            question: "Choose the correct sentence.",
            options: ["She go to school.", "She goes to school.", "She going school.", "She gone school."],
            answer: "She goes to school.",
            explanation: "We use 'goes' with the third-person singular subject 'she'."
        },
        Science: {
            question: "Which process helps green plants make food?",
            options: ["Respiration", "Photosynthesis", "Digestion", "Evaporation"],
            answer: "Photosynthesis",
            explanation: "Plants use sunlight, water and carbon dioxide to make food."
        },
        "Social Science": {
            question: "Why are rules important in a democracy?",
            options: ["To protect people's rights", "To stop voting", "To remove equality", "To avoid laws"],
            answer: "To protect people's rights",
            explanation: "Rules and laws help protect citizens' rights and ensure fairness."
        },
        Kannada: {
            question: "ಕೆಳಗಿನ ವಾಕ್ಯದಲ್ಲಿ ಕ್ರಿಯಾಪದ ಯಾವುದು? ರಾಮನು ಓಡುತ್ತಾನೆ.",
            options: ["ರಾಮನು", "ಓಡುತ್ತಾನೆ", "ವಾಕ್ಯ", "ಯಾವುದು"],
            answer: "ಓಡುತ್ತಾನೆ",
            explanation: "ಓಡುತ್ತಾನೆ ಎಂಬುದು ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುವ ಕ್ರಿಯಾಪದ."
        }
    };

    const extra = extraQuestions[subject];
    if (extra) hard.push({ ...extra, difficulty: "Hard" });

    return [
        ...shuffleQuestions(easy),
        ...shuffleQuestions(medium),
        ...shuffleQuestions(hard)
    ].slice(0, 10);
}

    function stopLessonAudio() {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    }

    function speakLesson(text, statusElement) {
        if (!("speechSynthesis" in window) ||
            typeof SpeechSynthesisUtterance === "undefined") {
            if (statusElement) {
                statusElement.textContent = uiText(
                    "Audio reading is not supported in this browser.",
                    "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಓದುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ."
                );
            }
            return;
        }

        stopLessonAudio();

        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = activeLanguage === "Kannada" ? "kn-IN" : "en-IN";
        speech.rate = 0.85;

        speech.onstart = function () {
            if (statusElement) {
                statusElement.textContent = uiText(
                    "Reading lesson aloud...",
                    "ಪಾಠವನ್ನು ಧ್ವನಿಯಾಗಿ ಓದಲಾಗುತ್ತಿದೆ..."
                );
            }
        };

        speech.onend = function () {
            if (statusElement) {
                statusElement.textContent = uiText(
                    "Finished reading the lesson.",
                    "ಪಾಠದ ಓದು ಪೂರ್ಣಗೊಂಡಿದೆ."
                );
            }
        };

        speech.onerror = function () {
            if (statusElement) {
                statusElement.textContent = uiText(
                    "Audio could not be played. Please try again.",
                    "ಧ್ವನಿಯನ್ನು ಪ್ಲೇ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
                );
            }
        };

        window.speechSynthesis.speak(speech);
    }

    function renderTopics() {
        stopLessonAudio();
        topicSelectionVersion++;
        activeQuiz = null;
        assessmentSection.hidden = true;

        updateLanguageControl();

        const grade = currentGrade();
        const subject = subjectSelect.value;
        const gradeInfo = curriculum.grades[grade];
        const topics = curriculum.subjects[subject].topics[grade - 1];

        document.getElementById("page-title").textContent =
            subject + " · Grade " + grade;

        document.getElementById("grade-summary").textContent =
            gradeInfo.band + " · Suggested age " + gradeInfo.age +
            ". " + uiText(
                "Explore a topic and try a short assessment.",
                "ಒಂದು ವಿಷಯವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಮತ್ತು ಸಣ್ಣ ಪರೀಕ್ಷೆಯನ್ನು ಪ್ರಯತ್ನಿಸಿ."
            );

        document.getElementById("topics-heading").textContent =
            uiText("Pick one topic to practise", "ಅಭ್ಯಾಸ ಮಾಡಲು ಒಂದು ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ");

        topicList.textContent = "";

        const notes = activeLanguage === "Kannada" && kannadaLessonNotes[subject]
            ? kannadaLessonNotes[subject]
            : lessonNotes[subject];

        topics.forEach(function (topic, index) {
            const card = document.createElement("article");
            card.className = "topic-card";

            const heading = document.createElement("h3");
            heading.textContent = topic;

            const description = document.createElement("p");
            description.textContent = notes[index];

            const voiceToolbar = document.createElement("div");
            voiceToolbar.className = "lesson-toolbar";

            const listenButton = document.createElement("button");
            listenButton.type = "button";
            listenButton.className = "button";
            listenButton.textContent = uiText(
                "🔊 Listen to lesson",
                "🔊 ಪಾಠವನ್ನು ಕೇಳಿ"
            );

            const stopButton = document.createElement("button");
            stopButton.type = "button";
            stopButton.className = "secondary";
            stopButton.textContent = uiText(
                "Stop audio",
                "ಧ್ವನಿಯನ್ನು ನಿಲ್ಲಿಸಿ"
            );

            const voiceStatus = document.createElement("p");
            voiceStatus.className = "voice-status";
            voiceStatus.setAttribute("aria-live", "polite");

            listenButton.addEventListener("click", function () {
                const lessonText = [heading.textContent, description.textContent]
                    .filter(Boolean)
                    .join(". ");
                speakLesson(lessonText, voiceStatus);
            });

            stopButton.addEventListener("click", function () {
                stopLessonAudio();
                voiceStatus.textContent = uiText(
                    "Audio stopped.",
                    "ಧ್ವನಿಯನ್ನು ನಿಲ್ಲಿಸಲಾಗಿದೆ."
                );
            });

            voiceToolbar.append(listenButton, stopButton);

            const videoLinks = document.createElement("div");
            videoLinks.className = "video-links";

            const link = document.createElement("a");
            const query = [
                "Karnataka state syllabus",
                "grade " + grade,
                subject,
                topic,
                "lesson",
                activeLanguage
            ].join(" ");

            link.className = "video-link";
            link.href = "https://www.youtube.com/results?search_query=" +
                encodeURIComponent(query);
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = uiText(
                "Find videos in English",
                "ಕನ್ನಡದಲ್ಲಿ ವೀಡಿಯೊಗಳನ್ನು ಹುಡುಕಿ"
            );

            videoLinks.appendChild(link);

            const button = document.createElement("button");
            button.type = "button";
            button.className = "button";
            button.textContent = uiText("Start practice", "ಅಭ್ಯಾಸ ಪ್ರಾರಂಭಿಸಿ");

            button.addEventListener("click", function () {
                beginQuiz(subject, topic, index, grade, topicSelectionVersion);
            });

            card.append(
                heading,
                description,
                voiceToolbar,
                voiceStatus,
                videoLinks,
                button
            );
            topicList.appendChild(card);
        });

        updateUrl();
    }

    async function beginQuiz(subject, topic, topicIndex, grade, selectionVersion) {
        const status = document.getElementById("save-status");
        status.classList.remove("success");
        status.textContent = uiText(
            "Checking your student account...",
            "ನಿಮ್ಮ ವಿದ್ಯಾರ್ಥಿ ಖಾತೆಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ..."
        );

        try {
            const response = await fetch("/api/students/me", {
                credentials: "same-origin"
            });

            if (selectionVersion !== topicSelectionVersion) return;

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
            const questions = getQuestions(subject, topicIndex);

            if (!questions.length) {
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

            status.textContent = uiText(
                "Good luck, " + student.displayName + "!",
                "ಶುಭವಾಗಲಿ, " + student.displayName + "!"
            );

            showQuestion();

            assessmentSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        } catch (error) {
            console.error(error);
            status.textContent =
                uiText("Unable to start practice. ", "ಅಭ್ಯಾಸ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ") +
                error.message;
        }
    }

    function showQuestion() {
        answered = false;

        const item = activeQuiz.questions[currentQuestion];

        document.getElementById("question-count").textContent =
            uiText("Question ", "ಪ್ರಶ್ನೆ ") +
            (currentQuestion + 1) +
            uiText(" of ", " / ") +
            activeQuiz.questions.length;

        document.getElementById("question-text").textContent = item.question;
        document.getElementById("quiz-feedback").textContent = "";
        document.getElementById("next-question").hidden = true;
        document.getElementById("save-status").textContent = "";
        document.getElementById("restart-quiz").hidden = true;

        const options = document.getElementById("answer-options");
        options.textContent = "";

        shuffle(item.options).forEach(function (answer) {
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

    if (correct) score++;

    const explanation = item.explanation || "";

    feedback.textContent = correct
        ? uiText("That's right! Great work. ", "ಸರಿಯಾಗಿದೆ! ಬಹಳ ಚೆನ್ನಾಗಿದೆ. ") +
          explanation
        : uiText("Good try. The correct answer is ", "ಚೆನ್ನಾಗಿ ಪ್ರಯತ್ನಿಸಿದ್ದೀರಿ. ಸರಿಯಾದ ಉತ್ತರ: ") +
          item.answer + ". " + explanation;

    if (!explanation) {
        feedback.textContent += uiText(
            " Review the correct answer carefully before moving on.",
            " ಮುಂದುವರಿಯುವ ಮೊದಲು ಸರಿಯಾದ ಉತ್ತರವನ್ನು ಗಮನಿಸಿ."
        );
    }

    feedback.style.color = correct ? "var(--leaf)" : "var(--danger)";

    document.querySelectorAll("#answer-options button").forEach(function (button) {
        button.disabled = true;
    });

    const nextButton = document.getElementById("next-question");

    nextButton.textContent =
        currentQuestion === activeQuiz.questions.length - 1
            ? uiText("See my score", "ನನ್ನ ಅಂಕಗಳನ್ನು ನೋಡಿ")
            : uiText("Next question", "ಮುಂದಿನ ಪ್ರಶ್ನೆ");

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
        status.textContent = uiText(
            "Saving your result...",
            "ನಿಮ್ಮ ಫಲಿತಾಂಶವನ್ನು ಉಳಿಸಲಾಗುತ್ತಿದೆ..."
        );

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
            status.textContent = uiText(
                "Your score is saved. Visit your dashboard to see your progress.",
                "ನಿಮ್ಮ ಅಂಕಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಪ್ರಗತಿಯನ್ನು ನೋಡಲು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಭೇಟಿ ನೀಡಿ."
            );
        } catch (error) {
            console.error(error);
            status.textContent =
                uiText("Your score is ", "ನಿಮ್ಮ ಅಂಕಗಳು ") +
                result.score + "/" + result.totalQuestions +
                uiText(", but it was not saved: ", ", ಆದರೆ ಉಳಿಸಲಾಗಲಿಲ್ಲ: ") +
                error.message;
        } finally {
            restartButton.disabled = false;
        }
    }

    document.getElementById("next-question").addEventListener("click", function () {
        if (!activeQuiz) return;

        currentQuestion++;

        if (currentQuestion < activeQuiz.questions.length) {
            showQuestion();
            return;
        }

        document.getElementById("question-count").textContent =
            uiText("Assessment complete!", "ಪರೀಕ್ಷೆ ಪೂರ್ಣಗೊಂಡಿದೆ!");

        document.getElementById("question-text").textContent =
            uiText("You scored ", "ನಿಮ್ಮ ಅಂಕಗಳು ") +
            score + uiText(" out of ", " / ") +
            activeQuiz.questions.length + ".";

        document.getElementById("answer-options").textContent = "";

        document.getElementById("quiz-feedback").textContent =
            score === activeQuiz.questions.length
                ? uiText("Wonderful work. Keep learning!", "ಅದ್ಭುತ! ಹೀಗೆಯೇ ಕಲಿಯುತ್ತಿರಿ.")
                : uiText(
                    "Every attempt helps you learn. Review the topic and try again.",
                    "ಪ್ರತಿಯೊಂದು ಪ್ರಯತ್ನವೂ ಕಲಿಕೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ವಿಷಯವನ್ನು ಮತ್ತೊಮ್ಮೆ ಓದಿ ಪ್ರಯತ್ನಿಸಿ."
                );

        document.getElementById("next-question").hidden = true;
        document.getElementById("restart-quiz").hidden = false;

        saveResult();
    });

    document.getElementById("restart-quiz").addEventListener("click", function () {
        if (!activeQuiz) return;

        activeQuiz.questions = shuffle(
            getQuestions(activeQuiz.subject,
                curriculum.subjects[activeQuiz.subject].topics[currentGrade() - 1]
                    .indexOf(activeQuiz.topic))
        );

        currentQuestion = 0;
        score = 0;
        showQuestion();
    });

    gradeSelect.addEventListener("change", renderTopics);
    subjectSelect.addEventListener("change", renderTopics);
    languageSelect.addEventListener("change", renderTopics);

    fillSelectors();

    const requestedGrade = gradeKeys.includes(params.get("grade"))
        ? params.get("grade")
        : "1";

    gradeSelect.value = requestedGrade;

    subjectSelect.value = subjectNames.includes(params.get("subject"))
        ? params.get("subject")
        : "Mathematics";

    if (params.get("language") === "Kannada" || params.get("language") === "English") {
        languageSelect.value = params.get("language");
    }

    renderTopics();
})();

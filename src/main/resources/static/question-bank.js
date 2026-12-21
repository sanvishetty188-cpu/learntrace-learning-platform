(function () {
    "use strict";

    const BANK = {
        Mathematics: [
            [
                { question: "Which number is greater?", options: ["38", "83", "Both are the same"], answer: "83", explanation: "83 is greater than 38." },
                { question: "What is 24 + 15?", options: ["39", "31", "41"], answer: "39", explanation: "24 + 15 = 39." },
                { question: "What comes next: 5, 10, 15, ...?", options: ["18", "20", "25"], answer: "20", explanation: "The pattern increases by 5." }
            ],
            [
                { question: "What is 6 × 7?", options: ["36", "42", "48"], answer: "42", explanation: "6 multiplied by 7 equals 42." },
                { question: "What is one-half of 18?", options: ["8", "9", "10"], answer: "9", explanation: "18 divided by 2 equals 9." },
                { question: "A notebook costs ₹25. What do 4 notebooks cost?", options: ["₹75", "₹100", "₹125"], answer: "₹100", explanation: "25 × 4 = 100." }
            ],
            [
                { question: "Solve: 3x = 21.", options: ["6", "7", "8"], answer: "7", explanation: "21 divided by 3 equals 7." },
                { question: "What is 25% of 80?", options: ["15", "20", "25"], answer: "20", explanation: "25% of 80 equals 20." },
                { question: "A rectangle is 8 cm long and 5 cm wide. What is its area?", options: ["13 cm²", "26 cm²", "40 cm²"], answer: "40 cm²", explanation: "Area = length × width = 8 × 5." }
            ]
        ],

        English: [
            [
                { question: "Mina waters a small plant each morning. What does Mina care for?", options: ["A plant", "A bird", "A book"], answer: "A plant", explanation: "Mina takes care of a plant." },
                { question: "In 'The blue kite rose high', what does the kite do?", options: ["It rises", "It sleeps", "It grows"], answer: "It rises", explanation: "Rose means moved upwards." },
                { question: "Which word is closest in meaning to 'joyful'?", options: ["Happy", "Tired", "Quiet"], answer: "Happy", explanation: "Joyful means happy." }
            ],
            [
                { question: "Which word names a person, place or thing?", options: ["Noun", "Verb", "Adjective"], answer: "Noun", explanation: "A noun names a person, place or thing." },
                { question: "Choose the correct past tense: Yesterday, I ___ to school.", options: ["walk", "walked", "walking"], answer: "walked", explanation: "Yesterday indicates the past tense." },
                { question: "Choose the correct reported speech: She said, 'I am ready.'", options: ["She said she was ready.", "She said I am ready.", "She says she ready."], answer: "She said she was ready.", explanation: "The correct reported form is 'She said she was ready.'" }
            ],
            [
                { question: "Which punctuation ends a question?", options: ["Full stop", "Question mark", "Comma"], answer: "Question mark", explanation: "A question ends with a question mark." },
                { question: "Choose the correctly punctuated sentence:", options: ["however we continued.", "However, we continued.", "However we, continued."], answer: "However, we continued.", explanation: "The sentence begins with a capital letter and uses a comma." },
                { question: "In 'The book that I borrowed is new', which words form the extra describing clause?", options: ["The book", "that I borrowed", "is new"], answer: "that I borrowed", explanation: "That I borrowed describes the book." }
            ]
        ],

        Science: [
            [
                { question: "Which part of a plant takes in water from the soil?", options: ["Root", "Flower", "Fruit"], answer: "Root", explanation: "Roots absorb water from the soil." },
                { question: "Which of these is a source of light?", options: ["The Sun", "A stone", "A book"], answer: "The Sun", explanation: "The Sun is a natural source of light." },
                { question: "Which sense helps us hear?", options: ["Sight", "Hearing", "Taste"], answer: "Hearing", explanation: "Our ears help us hear." }
            ],
            [
                { question: "Which gas do plants take in to make food?", options: ["Oxygen", "Carbon dioxide", "Hydrogen"], answer: "Carbon dioxide", explanation: "Plants use carbon dioxide during photosynthesis." },
                { question: "What happens to liquid water when it freezes?", options: ["It becomes solid ice", "It becomes water vapour", "It disappears"], answer: "It becomes solid ice", explanation: "Freezing changes liquid water into ice." },
                { question: "Which force pulls objects toward Earth?", options: ["Gravity", "Magnetism", "Friction"], answer: "Gravity", explanation: "Gravity pulls objects towards Earth." }
            ],
            [
                { question: "Which action helps protect local habitats?", options: ["Planting native trees", "Leaving litter", "Wasting water"], answer: "Planting native trees", explanation: "Native trees support local habitats." },
                { question: "What is one important role of decomposers?", options: ["They recycle nutrients", "They stop all plant growth", "They make sunlight"], answer: "They recycle nutrients", explanation: "Decomposers return nutrients to the environment." },
                { question: "Which is a renewable source of energy?", options: ["Sunlight", "Coal", "Petrol"], answer: "Sunlight", explanation: "Sunlight is naturally replenished." }
            ]
        ],

        "Social Science": [
            [
                { question: "Which direction does the Sun appear to rise from?", options: ["East", "West", "South"], answer: "East", explanation: "The Sun appears to rise in the east." },
                { question: "Who helps care for people who are unwell?", options: ["Doctor", "Farmer", "Carpenter"], answer: "Doctor", explanation: "Doctors treat people who are unwell." },
                { question: "What can a map help us find?", options: ["Places", "Sounds", "Flavours"], answer: "Places", explanation: "Maps show locations and places." }
            ],
            [
                { question: "Which source can help historians learn about the past?", options: ["Old coins", "A weather forecast", "A new road sign"], answer: "Old coins", explanation: "Old coins provide evidence about the past." },
                { question: "A timeline is useful for showing:", options: ["The order of events", "Directions on a map", "The size of a population"], answer: "The order of events", explanation: "Timelines arrange events in chronological order." },
                { question: "Why do historians study inscriptions?", options: ["They provide evidence about earlier times", "They predict tomorrow's weather", "They show current traffic"], answer: "They provide evidence about earlier times", explanation: "Inscriptions can tell us about the past." }
            ],
            [
                { question: "The Constitution of India is the country's:", options: ["Supreme law", "Weather report", "Map book"], answer: "Supreme law", explanation: "The Constitution is the supreme law of India." },
                { question: "Which institution makes laws at the national level?", options: ["Parliament", "Gram panchayat", "Police station"], answer: "Parliament", explanation: "Parliament makes laws at the national level." },
                { question: "What does a population census mainly count?", options: ["People", "Rivers", "Mountains"], answer: "People", explanation: "A census collects information about the population." }
            ]
        ],

        Kannada: [
            [
                { question: "ಕನ್ನಡದಲ್ಲಿ ಎಷ್ಟು ಸ್ವರಗಳಿವೆ?", options: ["13", "10", "5"], answer: "13", explanation: "ಕನ್ನಡದಲ್ಲಿ 13 ಸ್ವರಗಳಿವೆ." },
                { question: "ಇವುಗಳಲ್ಲಿ ಸ್ವರ ಯಾವುದು?", options: ["ಅ", "ಕ", "ಮ"], answer: "ಅ", explanation: "ಅ ಒಂದು ಸ್ವರಾಕ್ಷರ." },
                { question: "'ಅಮ್ಮ' ಪದವು ಯಾವುದನ್ನು ಸೂಚಿಸುತ್ತದೆ?", options: ["ವ್ಯಕ್ತಿ", "ಸ್ಥಳ", "ಬಣ್ಣ"], answer: "ವ್ಯಕ್ತಿ", explanation: "ಅಮ್ಮ ವ್ಯಕ್ತಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ." }
            ],
            [
                { question: "ವ್ಯಕ್ತಿಯ, ಸ್ಥಳದ ಅಥವಾ ವಸ್ತುವಿನ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", options: ["ನಾಮಪದ", "ಕ್ರಿಯಾಪದ", "ವಿಶೇಷಣ"], answer: "ನಾಮಪದ", explanation: "ನಾಮಪದವು ಹೆಸರು ಸೂಚಿಸುತ್ತದೆ." },
                { question: "'ಮಗು ಓಡುತ್ತದೆ' ಎಂಬ ವಾಕ್ಯದಲ್ಲಿ ಕ್ರಿಯಾಪದ ಯಾವುದು?", options: ["ಮಗು", "ಓಡುತ್ತದೆ", "ಎಂಬ"], answer: "ಓಡುತ್ತದೆ", explanation: "ಓಡುತ್ತದೆ ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ." },
                { question: "'ಹೂವು ಸುಂದರವಾಗಿದೆ' ಎಂಬ ವಾಕ್ಯದಲ್ಲಿ ವಿಶೇಷಣ ಯಾವುದು?", options: ["ಹೂವು", "ಸುಂದರವಾಗಿದೆ", "ಎಂಬ"], answer: "ಸುಂದರವಾಗಿದೆ", explanation: "ಸುಂದರವಾಗಿದೆ ಹೂವಿನ ಗುಣವನ್ನು ವಿವರಿಸುತ್ತದೆ." }
            ],
            [
                { question: "ಪ್ರಶ್ನೆಯನ್ನು ಸೂಚಿಸಲು ಯಾವ ಚಿಹ್ನೆಯನ್ನು ಬಳಸುತ್ತೇವೆ?", options: ["ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ (?)", "ಪೂರ್ಣವಿರಾಮ (.)", "ಅಲ್ಪವಿರಾಮ (,)"], answer: "ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ (?)", explanation: "ಪ್ರಶ್ನೆಗೆ ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ ಬಳಸುತ್ತೇವೆ." },
                { question: "'ಮಕ್ಕಳು ಆಟವಾಡಿದರು' ಎಂಬ ವಾಕ್ಯ ಯಾವ ಕಾಲದಲ್ಲಿದೆ?", options: ["ಭೂತಕಾಲ", "ವರ್ತಮಾನಕಾಲ", "ಭವಿಷ್ಯತ್ಕಾಲ"], answer: "ಭೂತಕಾಲ", explanation: "ಆಟವಾಡಿದರು ಎಂಬುದು ಭೂತಕಾಲ." },
                { question: "'ಮರಗಳು' ಎಂಬ ಪದದ ಏಕವಚನ ಯಾವುದು?", options: ["ಮರ", "ಮರದ", "ಮರಕ್ಕೆ"], answer: "ಮರ", explanation: "ಮರಗಳು ಎಂಬುದರ ಏಕವಚನ ಮರ." }
            ]
        ]
    };

    function shuffle(items) {
        const result = items.slice();

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    function getSessionQuestions({ grade, subject, topic, lang } = {}) {
        const curriculum = window.LEARNTRACE_CURRICULUM || window.curriculum;
        const subjectData = curriculum && curriculum.subjects && curriculum.subjects[subject];

        if (!subjectData) return [];

        const topics = subjectData.topics[Number(grade) - 1] || [];
        const topicIndex = topics.indexOf(topic);

        if (topicIndex < 0 || !BANK[subject] || !BANK[subject][topicIndex]) {
            return [];
        }

        return shuffle(BANK[subject][topicIndex]).map(q => ({
            ...q,
            options: q.options.slice()
        }));
    }

    window.LearnTraceQuestionBank = {
        getSessionQuestions
    };
})();

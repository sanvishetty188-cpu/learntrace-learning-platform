
(function () {
    "use strict";

    const BANK = {
        "g1::mathematics::numbers and counting": {
            easy: [
                {
                    en: ["What comes after 5?", ["4", "6", "8"], 1, "6 comes after 5."],
                    kn: ["5ರ ನಂತರ ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?", ["4", "6", "8"], 1, "5ರ ನಂತರ 6 ಬರುತ್ತದೆ."]
                },
                {
                    en: ["How many fingers are on one hand?", ["3", "5", "10"], 1, "One hand has five fingers."],
                    kn: ["ಒಂದು ಕೈಯಲ್ಲಿ ಎಷ್ಟು ಬೆರಳುಗಳಿವೆ?", ["3", "5", "10"], 1, "ಒಂದು ಕೈಯಲ್ಲಿ ಐದು ಬೆರಳುಗಳಿವೆ."]
                },
                {
                    en: ["Which number is smaller?", ["2", "7", "9"], 0, "2 is smaller than 7 and 9."],
                    kn: ["ಯಾವ ಸಂಖ್ಯೆ ಚಿಕ್ಕದು?", ["2", "7", "9"], 0, "2, 7 ಮತ್ತು 9ಕ್ಕಿಂತ ಚಿಕ್ಕದು."]
                }
            ],
            medium: [
                {
                    en: ["Complete the pattern: 2, 4, 6, __", ["7", "8", "10"], 1, "The numbers increase by 2."],
                    kn: ["ಕ್ರಮವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ: 2, 4, 6, __", ["7", "8", "10"], 1, "ಪ್ರತಿ ಬಾರಿ 2ರಿಂದ ಹೆಚ್ಚಾಗುತ್ತದೆ."]
                },
                {
                    en: ["What is the number name of 9?", ["Six", "Nine", "Ten"], 1, "9 is written as Nine."],
                    kn: ["9ರ ಸಂಖ್ಯೆಯ ಹೆಸರು ಯಾವುದು?", ["ಆರು", "ಒಂಬತ್ತು", "ಹತ್ತು"], 1, "9 ಅನ್ನು ಒಂಬತ್ತು ಎಂದು ಬರೆಯುತ್ತೇವೆ."]
                },
                {
                    en: ["Which number comes between 11 and 13?", ["10", "12", "14"], 1, "12 comes between 11 and 13."],
                    kn: ["11 ಮತ್ತು 13ರ ನಡುವೆ ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?", ["10", "12", "14"], 1, "11 ಮತ್ತು 13ರ ನಡುವೆ 12 ಬರುತ್ತದೆ."]
                }
            ],
            hard: [
                {
                    en: ["What is the greatest number?", ["14", "19", "16"], 1, "19 is the greatest number."],
                    kn: ["ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ ಯಾವುದು?", ["14", "19", "16"], 1, "19 ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ."]
                },
                {
                    en: ["Count backwards: 10, 9, 8, __", ["6", "7", "9"], 1, "The next number when counting backwards is 7."],
                    kn: ["ಹಿಂದಕ್ಕೆ ಎಣಿಸಿ: 10, 9, 8, __", ["6", "7", "9"], 1, "ಹಿಂದಕ್ಕೆ ಎಣಿಸಿದಾಗ ಮುಂದಿನ ಸಂಖ್ಯೆ 7."]
                },
                {
                    en: ["There are 8 birds. 2 fly away. How many remain?", ["5", "6", "7"], 1, "8 minus 2 equals 6."],
                    kn: ["8 ಪಕ್ಷಿಗಳಲ್ಲಿ 2 ಹಾರಿಹೋದವು. ಎಷ್ಟು ಉಳಿದಿವೆ?", ["5", "6", "7"], 1, "8ರಿಂದ 2 ಕಳೆಯಿದರೆ 6 ಉಳಿಯುತ್ತವೆ."]
                },
                {
                    en: ["Which number is between 15 and 17?", ["14", "16", "18"], 1, "16 comes between 15 and 17."],
                    kn: ["15 ಮತ್ತು 17ರ ನಡುವೆ ಯಾವ ಸಂಖ್ಯೆ ಇದೆ?", ["14", "16", "18"], 1, "15 ಮತ್ತು 17ರ ನಡುವೆ 16 ಇದೆ."]
                }
            ]
        }
    };

    function shuffle(items) {
        const result = items.slice();
        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    }

    function buildTopicKey(grade, subject, topic) {
        return "g" + Number(grade) + "::" +
            String(subject).trim().toLowerCase() + "::" +
            String(topic).trim().toLowerCase();
    }

    function getSessionQuestions(params) {
        params = params || {};

        const key = buildTopicKey(
            params.grade,
            params.subject,
            params.topic
        );

        const bank = BANK[key];
        if (!bank) return [];

        const language = params.lang === "Kannada" ? "kn" : "en";

        function convert(question, difficulty) {
            const data = question[language];

            return {
                question: data[0],
                options: data[1].slice(),
                answer: data[1][data[2]],
                explanation: data[3],
                difficulty: difficulty
            };
        }

        return [
            ...shuffle(bank.easy).slice(0, 3).map(q => convert(q, "Easy")),
            ...shuffle(bank.medium).slice(0, 3).map(q => convert(q, "Medium")),
            ...shuffle(bank.hard).slice(0, 4).map(q => convert(q, "Hard"))
        ];
    }

    window.LearnTraceQuestionBank = {
        buildTopicKey,
        getSessionQuestions
    };
})();


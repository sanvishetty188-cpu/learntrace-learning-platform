const BANK = {
    "g1::mathematics::numbers and counting": {
        easy: [
            { en: ["What comes after 5?", ["4","6","8"], 1, "6 comes after 5."], kn: ["5ರ ನಂತರ ಯಾವ ಸಂಖ್ಯೆ ಬರುತ್ತದೆ?", ["4","6","8"], 1, "5ರ ನಂತರ 6 ಬರುತ್ತದೆ."] },
            { en: ["Which is the smallest number?", ["2","7","9"], 0, "2 is the smallest."], kn: ["ಯಾವುದು ಚಿಕ್ಕ ಸಂಖ್ಯೆ?", ["2","7","9"], 0, "2 ಚಿಕ್ಕ ಸಂಖ್ಯೆ."] },
            { en: ["How many fingers are on one hand?", ["3","5","10"], 1, "One hand has five fingers."], kn: ["ಒಂದು ಕೈಯಲ್ಲಿ ಎಷ್ಟು ಬೆರಳುಗಳಿವೆ?", ["3","5","10"], 1, "ಒಂದು ಕೈಯಲ್ಲಿ ಐದು ಬೆರಳುಗಳಿವೆ."] }
        ],
        medium: [
            { en: ["Complete: 2, 4, 6, __", ["7","8","10"], 1, "The pattern increases by 2."], kn: ["ಪೂರ್ಣಗೊಳಿಸಿ: 2, 4, 6, __", ["7","8","10"], 1, "ಪ್ರತಿ ಬಾರಿ 2 ಹೆಚ್ಚಾಗುತ್ತದೆ."] },
            { en: ["Which number comes between 11 and 13?", ["10","12","14"], 1, "12 comes between them."], kn: ["11 ಮತ್ತು 13ರ ನಡುವೆ ಯಾವ ಸಂಖ್ಯೆ ಬರುತ್ತದೆ?", ["10","12","14"], 1, "12 ಮಧ್ಯದಲ್ಲಿ ಬರುತ್ತದೆ."] },
            { en: ["What is the number name of 9?", ["Six","Nine","Ten"], 1, "9 is written as Nine."], kn: ["9ರ ಸಂಖ್ಯೆಯ ಹೆಸರು ಯಾವುದು?", ["ಆರು","ಒಂಬತ್ತು","ಹತ್ತು"], 1, "9 ಅನ್ನು ಒಂಬತ್ತು ಎಂದು ಬರೆಯುತ್ತೇವೆ."] }
        ],
        hard: [
            { en: ["Which is the greatest number?", ["14","19","16"], 1, "19 is the greatest."], kn: ["ಯಾವುದು ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ?", ["14","19","16"], 1, "19 ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ."] },
            { en: ["Count backwards: 10, 9, 8, __", ["6","7","9"], 1, "The next number is 7."], kn: ["ಹಿಂದಕ್ಕೆ ಎಣಿಸಿ: 10, 9, 8, __", ["6","7","9"], 1, "ಮುಂದಿನ ಸಂಖ್ಯೆ 7."] },
            { en: ["8 birds sit on a tree. 2 fly away. How many remain?", ["5","6","7"], 1, "8 minus 2 is 6."], kn: ["ಮರದಲ್ಲಿ 8 ಹಕ್ಕಿಗಳಿವೆ. 2 ಹಾರಿಹೋದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತವೆ?", ["5","6","7"], 1, "8ರಲ್ಲಿ 2 ಕಳೆದರೆ 6 ಉಳಿಯುತ್ತವೆ."] },
            { en: ["Which number is between 15 and 17?", ["14","16","18"], 1, "16 comes between 15 and 17."], kn: ["15 ಮತ್ತು 17ರ ನಡುವೆ ಯಾವ ಸಂಖ್ಯೆ ಇದೆ?", ["14","16","18"], 1, "15 ಮತ್ತು 17ರ ನಡುವೆ 16 ಇದೆ."] }
        ]
    },

    "g1::mathematics::addition and subtraction": {
        easy: [
            { en: ["What is 2 + 3?", ["4","5","6"], 1, "2 + 3 = 5."], kn: ["2 + 3 ಎಷ್ಟು?", ["4","5","6"], 1, "2 + 3 = 5."] },
            { en: ["What is 5 - 2?", ["2","3","4"], 1, "5 - 2 = 3."], kn: ["5 - 2 ಎಷ್ಟು?", ["2","3","4"], 1, "5 - 2 = 3."] },
            { en: ["What is 1 + 4?", ["4","5","6"], 1, "1 + 4 = 5."], kn: ["1 + 4 ಎಷ್ಟು?", ["4","5","6"], 1, "1 + 4 = 5."] }
        ],
        medium: [
            { en: ["What is 6 + 3?", ["8","9","10"], 1, "6 + 3 = 9."], kn: ["6 + 3 ಎಷ್ಟು?", ["8","9","10"], 1, "6 + 3 = 9."] },
            { en: ["What is 9 - 4?", ["4","5","6"], 1, "9 - 4 = 5."], kn: ["9 - 4 ಎಷ್ಟು?", ["4","5","6"], 1, "9 - 4 = 5."] },
            { en: ["There are 3 red balls and 4 blue balls. How many altogether?", ["6","7","8"], 1, "3 + 4 = 7."], kn: ["3 ಕೆಂಪು ಮತ್ತು 4 ನೀಲಿ ಚೆಂಡುಗಳಿವೆ. ಒಟ್ಟು ಎಷ್ಟು?", ["6","7","8"], 1, "3 + 4 = 7."] }
        ],
        hard: [
            { en: ["What is 8 + 7?", ["14","15","16"], 1, "8 + 7 = 15."], kn: ["8 + 7 ಎಷ್ಟು?", ["14","15","16"], 1, "8 + 7 = 15."] },
            { en: ["What is 15 - 6?", ["8","9","10"], 1, "15 - 6 = 9."], kn: ["15 - 6 ಎಷ್ಟು?", ["8","9","10"], 1, "15 - 6 = 9."] },
            { en: ["Ravi has 12 mangoes and gets 5 more. How many does he have?", ["16","17","18"], 1, "12 + 5 = 17."], kn: ["ರವಿಯ ಬಳಿ 12 ಮಾವಿನಹಣ್ಣುಗಳಿವೆ. ಇನ್ನೂ 5 ಸಿಕ್ಕರೆ ಒಟ್ಟು ಎಷ್ಟು?", ["16","17","18"], 1, "12 + 5 = 17."] },
            { en: ["There are 18 candies. 9 are eaten. How many are left?", ["8","9","10"], 1, "18 - 9 = 9."], kn: ["18 ಮಿಠಾಯಿಗಳಲ್ಲಿ 9 ತಿಂದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತವೆ?", ["8","9","10"], 1, "18 - 9 = 9."] }
        ]
    },

    "g1::mathematics::shapes and measurement": {
        easy: [
            { en: ["How many sides does a triangle have?", ["2","3","4"], 1, "A triangle has 3 sides."], kn: ["ತ್ರಿಕೋನಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["2","3","4"], 1, "ತ್ರಿಕೋನಕ್ಕೆ 3 ಬದಿಗಳಿವೆ."] },
            { en: ["Which shape is round?", ["Circle","Square","Triangle"], 0, "A circle is round."], kn: ["ಯಾವ ಆಕಾರ ದುಂಡಾಗಿದೆ?", ["ವೃತ್ತ","ಚೌಕ","ತ್ರಿಕೋನ"], 0, "ವೃತ್ತವು ದುಂಡಾಗಿದೆ."] },
            { en: ["Which object is used to measure length?", ["Ruler","Plate","Cup"], 0, "A ruler measures length."], kn: ["ಉದ್ದವನ್ನು ಅಳೆಯಲು ಯಾವುದನ್ನು ಬಳಸುತ್ತೇವೆ?", ["ಅಳತೆಪಟ್ಟಿ","ತಟ್ಟೆ","ಕಪ್"], 0, "ಅಳತೆಪಟ್ಟಿಯಿಂದ ಉದ್ದ ಅಳೆಯುತ್ತೇವೆ."] }
        ],
        medium: [
            { en: ["How many sides does a square have?", ["3","4","5"], 1, "A square has 4 sides."], kn: ["ಚೌಕಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["3","4","5"], 1, "ಚೌಕಕ್ಕೆ 4 ಬದಿಗಳಿವೆ."] },
            { en: ["Which is heavier: a stone or a feather?", ["Stone","Feather","Both same"], 0, "A stone is heavier."], kn: ["ಯಾವುದು ಭಾರವಾಗಿದೆ: ಕಲ್ಲು ಅಥವಾ ಗರಿ?", ["ಕಲ್ಲು","ಗರಿ","ಎರಡೂ ಸಮಾನ"], 0, "ಕಲ್ಲು ಹೆಚ್ಚು ಭಾರವಾಗಿದೆ."] },
            { en: ["Which unit is suitable for measuring a pencil?", ["Centimetres","Kilometres","Litres"], 0, "A pencil can be measured in centimetres."], kn: ["ಪೆನ್ಸಿಲ್ ಅಳೆಯಲು ಯಾವ ಘಟಕ ಸೂಕ್ತ?", ["ಸೆಂಟಿಮೀಟರ್","ಕಿಲೋಮೀಟರ್","ಲೀಟರ್"], 0, "ಪೆನ್ಸಿಲ್ ಅನ್ನು ಸೆಂಟಿಮೀಟರ್‌ನಲ್ಲಿ ಅಳೆಯಬಹುದು."] }
        ],
        hard: [
            { en: ["A shape has 4 equal sides. Which could it be?", ["Square","Triangle","Circle"], 0, "A square has four equal sides."], kn: ["ಒಂದು ಆಕಾರಕ್ಕೆ 4 ಸಮಾನ ಬದಿಗಳಿವೆ. ಅದು ಯಾವುದು?", ["ಚೌಕ","ತ್ರಿಕೋನ","ವೃತ್ತ"], 0, "ಚೌಕಕ್ಕೆ ನಾಲ್ಕು ಸಮಾನ ಬದಿಗಳಿವೆ."] },
            { en: ["Which holds more water?", ["Bucket","Cup","Spoon"], 0, "A bucket holds more water."], kn: ["ಯಾವುದರಲ್ಲಿ ಹೆಚ್ಚು ನೀರು ಹಿಡಿಯುತ್ತದೆ?", ["ಬಕೆಟ್","ಕಪ್","ಚಮಚ"], 0, "ಬಕೆಟ್‌ನಲ್ಲಿ ಹೆಚ್ಚು ನೀರು ಹಿಡಿಯುತ್ತದೆ."] },
            { en: ["Which object is longest?", ["1 cm pencil","10 cm pencil","5 cm pencil"], 1, "10 cm is the longest."], kn: ["ಯಾವ ಪೆನ್ಸಿಲ್ ಉದ್ದವಾಗಿದೆ?", ["1 ಸೆಂ.ಮೀ.","10 ಸೆಂ.ಮೀ.","5 ಸೆಂ.ಮೀ."], 1, "10 ಸೆಂ.ಮೀ. ಉದ್ದವಾಗಿದೆ."] },
            { en: ["A rectangle has how many corners?", ["2","4","6"], 1, "A rectangle has 4 corners."], kn: ["ಆಯತಕ್ಕೆ ಎಷ್ಟು ಮೂಲೆಗಳಿವೆ?", ["2","4","6"], 1, "ಆಯತಕ್ಕೆ 4 ಮೂಲೆಗಳಿವೆ."] }
        ]
    },
    "g1::english::letters, words and reading": {
    easy: [
        { en: ["Which letter comes after A?", ["B","C","D"], 0, "B comes after A."], kn: ["A ನಂತರ ಯಾವ ಅಕ್ಷರ ಬರುತ್ತದೆ?", ["B","C","D"], 0, "A ನಂತರ B ಬರುತ್ತದೆ."] },
        { en: ["Which is a vowel?", ["B","E","T"], 1, "E is a vowel."], kn: ["ಯಾವುದು ಸ್ವರಾಕ್ಷರ?", ["B","E","T"], 1, "E ಸ್ವರಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which word begins with C?", ["Cat","Dog","Sun"], 0, "Cat begins with C."], kn: ["C ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ["Cat","Dog","Sun"], 0, "Cat ಪದವು C ನಿಂದ ಆರಂಭವಾಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["How many letters are in the word CAT?", ["2","3","4"], 1, "CAT has three letters."], kn: ["CAT ಪದದಲ್ಲಿ ಎಷ್ಟು ಅಕ್ಷರಗಳಿವೆ?", ["2","3","4"], 1, "CAT ಪದದಲ್ಲಿ ಮೂರು ಅಕ್ಷರಗಳಿವೆ."] },
        { en: ["Choose the rhyming word for BAT.", ["Sun","Cat","Pen"], 1, "BAT and CAT rhyme."], kn: ["BAT ಪದಕ್ಕೆ ಪ್ರಾಸವಾಗುವ ಪದ ಯಾವುದು?", ["Sun","Cat","Pen"], 1, "BAT ಮತ್ತು CAT ಪ್ರಾಸವಾಗುತ್ತವೆ."] },
        { en: ["Which word begins with S?", ["Ball","Sun","Fish"], 1, "Sun begins with S."], kn: ["S ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ["Ball","Sun","Fish"], 1, "Sun ಪದವು S ನಿಂದ ಆರಂಭವಾಗುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Which word has the same beginning sound as BALL?", ["Bat","Cat","Dog"], 0, "BALL and BAT begin with B."], kn: ["BALL ಪದದ ಮೊದಲ ಧ್ವನಿಯಂತೆಯೇ ಇರುವ ಪದ ಯಾವುದು?", ["Bat","Cat","Dog"], 0, "BALL ಮತ್ತು BAT ಎರಡೂ B ಧ್ವನಿಯಿಂದ ಆರಂಭವಾಗುತ್ತವೆ."] },
        { en: ["Choose the correctly spelled word.", ["Appl","Apple","Aple"], 1, "Apple is the correct spelling."], kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತವನ್ನು ಆರಿಸಿ.", ["Appl","Apple","Aple"], 1, "Apple ಸರಿಯಾದ ಕಾಗುಣಿತವಾಗಿದೆ."] },
        { en: ["Which word has 4 letters?", ["Sun","Book","Pen"], 1, "BOOK has four letters."], kn: ["ಯಾವ ಪದದಲ್ಲಿ 4 ಅಕ್ಷರಗಳಿವೆ?", ["Sun","Book","Pen"], 1, "BOOK ಪದದಲ್ಲಿ ನಾಲ್ಕು ಅಕ್ಷರಗಳಿವೆ."] },
        { en: ["Which word comes first alphabetically?", ["Dog","Apple","Ball"], 1, "Apple begins with A."], kn: ["ವರ್ಣಮಾಲೆಯ ಕ್ರಮದಲ್ಲಿ ಮೊದಲು ಬರುವ ಪದ ಯಾವುದು?", ["Dog","Apple","Ball"], 1, "Apple ಪದವು A ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ."] }
    ]
},
"g1::english::grammar and sentence building": {
    easy: [
        { en: ["Choose the naming word.", ["Run","Boy","Quickly"], 1, "Boy is a naming word."], kn: ["ನಾಮಪದವನ್ನು ಆರಿಸಿ.", ["Run","Boy","Quickly"], 1, "Boy ಒಂದು ನಾಮಪದವಾಗಿದೆ."] },
        { en: ["Choose the action word.", ["Jump","Blue","Table"], 0, "Jump shows an action."], kn: ["ಕ್ರಿಯಾಪದವನ್ನು ಆರಿಸಿ.", ["Jump","Blue","Table"], 0, "Jump ಒಂದು ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."] },
        { en: ["Choose the correct article: __ apple.", ["A","An","The"], 1, "We use An before apple."], kn: ["ಸರಿಯಾದ ಪದವನ್ನು ಆರಿಸಿ: __ apple.", ["A","An","The"], 1, "Apple ಮೊದಲು An ಬಳಸುತ್ತೇವೆ."] }
    ],
    medium: [
        { en: ["Choose the correct sentence.", ["I am happy.","I happy am.","Am I happy."], 0, "I am happy is correct."], kn: ["ಸರಿಯಾದ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["I am happy.","I happy am.","Am I happy."], 0, "I am happy ಸರಿಯಾದ ವಾಕ್ಯ."] },
        { en: ["What is the plural of CAT?", ["Cats","Cates","Cat"], 0, "The plural is Cats."], kn: ["CAT ಪದದ ಬಹುವಚನ ಯಾವುದು?", ["Cats","Cates","Cat"], 0, "ಬಹುವಚನ Cats ಆಗಿದೆ."] },
        { en: ["Choose the describing word.", ["Beautiful","Eat","School"], 0, "Beautiful describes something."], kn: ["ವರ್ಣಿಸುವ ಪದವನ್ನು ಆರಿಸಿ.", ["Beautiful","Eat","School"], 0, "Beautiful ಒಂದು ವರ್ಣನಾತ್ಮಕ ಪದ."] }
    ],
    hard: [
        { en: ["Complete: She __ a book.", ["read","reads","reading"], 1, "She reads is correct."], kn: ["ಪೂರ್ಣಗೊಳಿಸಿ: She __ a book.", ["read","reads","reading"], 1, "She reads ಸರಿಯಾದ ರೂಪ."] },
        { en: ["Choose the opposite of BIG.", ["Large","Small","Tall"], 1, "Small is the opposite of big."], kn: ["BIG ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Large","Small","Tall"], 1, "Small ಎಂಬುದು Big ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ."] },
        { en: ["Which sentence asks a question?", ["I like milk.","Where are you?","She is kind."], 1, "Where are you? is a question."], kn: ["ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯ ಯಾವುದು?", ["I like milk.","Where are you?","She is kind."], 1, "Where are you? ಒಂದು ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯ."] },
        { en: ["Choose the correct pronoun: Rani is a girl. __ is kind.", ["He","She","It"], 1, "She is used for Rani."], kn: ["ಸರಿಯಾದ ಸರ್ವನಾಮ ಆರಿಸಿ: Rani is a girl. __ is kind.", ["He","She","It"], 1, "Rani ಗಾಗಿ She ಬಳಸುತ್ತೇವೆ."] }
    ]
},
"g1::english::simple writing": {
    easy: [
        { en: ["Which is a greeting?", ["Good morning","Good night?","Apple"], 0, "Good morning is a greeting."], kn: ["ಶುಭಾಶಯ ಯಾವುದು?", ["Good morning","Good night?","Apple"], 0, "Good morning ಒಂದು ಶುಭಾಶಯ."] },
        { en: ["Which mark ends a statement?", [".","?","!"], 0, "A full stop ends a statement."], kn: ["ಸಾಮಾನ್ಯ ವಾಕ್ಯದ ಕೊನೆಯಲ್ಲಿ ಯಾವ ಚಿಹ್ನೆ ಬರುತ್ತದೆ?", [".","?","!"], 0, "ಪೂರ್ಣವಿರಾಮವು ವಾಕ್ಯದ ಕೊನೆಯಲ್ಲಿ ಬರುತ್ತದೆ."] },
        { en: ["Which is a complete sentence?", ["The red","Birds fly.","On the table"], 1, "Birds fly expresses a complete idea."], kn: ["ಪೂರ್ಣ ವಾಕ್ಯ ಯಾವುದು?", ["The red","Birds fly.","On the table"], 1, "Birds fly ಒಂದು ಪೂರ್ಣ ವಾಕ್ಯ."] }
    ],
    medium: [
        { en: ["Choose the correct sentence.", ["my name is Ravi.","My name is Ravi.","my Name is ravi."], 1, "A sentence begins with a capital letter."], kn: ["ಸರಿಯಾದ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["my name is Ravi.","My name is Ravi.","my Name is ravi."], 1, "ವಾಕ್ಯವು ದೊಡ್ಡ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ."] },
        { en: ["Which word completes: I drink __.", ["water","run","blue"], 0, "Water completes the sentence."], kn: ["ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ: I drink __.", ["water","run","blue"], 0, "Water ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸುತ್ತದೆ."] },
        { en: ["Which sentence describes a flower?", ["The flower is pretty.","I eat rice.","He runs fast."], 0, "The first sentence describes a flower."], kn: ["ಹೂವನ್ನು ವರ್ಣಿಸುವ ವಾಕ್ಯ ಯಾವುದು?", ["The flower is pretty.","I eat rice.","He runs fast."], 0, "ಮೊದಲ ವಾಕ್ಯವು ಹೂವನ್ನು ವರ್ಣಿಸುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Arrange the words: am / I / student / a", ["I am a student.","Student I a am.","A student am I."], 0, "I am a student is the correct order."], kn: ["ಪದಗಳನ್ನು ಸರಿಯಾಗಿ ಜೋಡಿಸಿ: am / I / student / a", ["I am a student.","Student I a am.","A student am I."], 0, "I am a student ಸರಿಯಾದ ಕ್ರಮ."] },
        { en: ["Choose the correct ending: What is your name__", ["?","!",","], 0, "A question ends with a question mark."], kn: ["ಸರಿಯಾದ ಚಿಹ್ನೆ ಆರಿಸಿ: What is your name__", ["?","!",","], 0, "ಪ್ರಶ್ನೆಯ ಕೊನೆಯಲ್ಲಿ ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ ಬರುತ್ತದೆ."] },
        { en: ["Which sentence is written correctly?", ["we play outside.","We play outside.","We Play outside"], 1, "The first word starts with a capital letter."], kn: ["ಸರಿಯಾಗಿ ಬರೆದ ವಾಕ್ಯ ಯಾವುದು?", ["we play outside.","We play outside.","We Play outside"], 1, "ಮೊದಲ ಪದದ ಮೊದಲ ಅಕ್ಷರ ದೊಡ್ಡದಾಗಿರಬೇಕು."] },
        { en: ["Choose the best ending: The sun is bright__", [".","? ",","], 0, "A statement ends with a full stop."], kn: ["ಸರಿಯಾದ ಅಂತ್ಯದ ಚಿಹ್ನೆ ಆರಿಸಿ: The sun is bright__", [".","? ",","], 0, "ಸಾಮಾನ್ಯ ವಾಕ್ಯವು ಪೂರ್ಣವಿರಾಮದಿಂದ ಮುಗಿಯುತ್ತದೆ."] }
    ]
},
"g1::science::living things and life": {
    easy: [
        { en: ["Which of these is a living thing?", ["Stone", "Dog", "Chair"], 1, "A dog is a living thing."], kn: ["ಇವುಗಳಲ್ಲಿ ಯಾವುದು ಜೀವಂತವಾಗಿದೆ?", ["ಕಲ್ಲು", "ನಾಯಿ", "ಕುರ್ಚಿ"], 1, "ನಾಯಿ ಒಂದು ಜೀವಂತ ಜೀವಿ."] },
        { en: ["What do plants need to grow?", ["Water", "Plastic", "Glass"], 0, "Plants need water to grow."], kn: ["ಸಸ್ಯಗಳು ಬೆಳೆಯಲು ಏನು ಬೇಕು?", ["ನೀರು", "ಪ್ಲಾಸ್ಟಿಕ್", "ಗಾಜು"], 0, "ಸಸ್ಯಗಳು ಬೆಳೆಯಲು ನೀರು ಬೇಕು."] },
        { en: ["Which animal gives us milk?", ["Cow", "Lion", "Tiger"], 0, "A cow gives us milk."], kn: ["ಯಾವ ಪ್ರಾಣಿ ನಮಗೆ ಹಾಲು ನೀಡುತ್ತದೆ?", ["ಹಸು", "ಸಿಂಹ", "ಹುಲಿ"], 0, "ಹಸು ನಮಗೆ ಹಾಲು ನೀಡುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which part of a plant absorbs water?", ["Flower", "Root", "Fruit"], 1, "Roots absorb water from the soil."], kn: ["ಸಸ್ಯದ ಯಾವ ಭಾಗವು ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ?", ["ಹೂವು", "ಬೇರು", "ಹಣ್ಣು"], 1, "ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."] },
        { en: ["Which animal lives in water?", ["Fish", "Elephant", "Horse"], 0, "Fish live in water."], kn: ["ಯಾವ ಪ್ರಾಣಿ ನೀರಿನಲ್ಲಿ ವಾಸಿಸುತ್ತದೆ?", ["ಮೀನು", "ಆನೆ", "ಕುದುರೆ"], 0, "ಮೀನು ನೀರಿನಲ್ಲಿ ವಾಸಿಸುತ್ತದೆ."] },
        { en: ["What do humans need to breathe?", ["Air", "Sand", "Wood"], 0, "Humans need air to breathe."], kn: ["ಮನುಷ್ಯರಿಗೆ ಉಸಿರಾಡಲು ಏನು ಬೇಕು?", ["ಗಾಳಿ", "ಮರಳು", "ಮರ"], 0, "ಮನುಷ್ಯರಿಗೆ ಉಸಿರಾಡಲು ಗಾಳಿ ಬೇಕು."] }
    ],
    hard: [
        { en: ["Which part of a plant makes food?", ["Root", "Leaf", "Stem"], 1, "Leaves prepare food using sunlight."], kn: ["ಸಸ್ಯದ ಯಾವ ಭಾಗವು ಆಹಾರ ತಯಾರಿಸುತ್ತದೆ?", ["ಬೇರು", "ಎಲೆ", "ಕಾಂಡ"], 1, "ಎಲೆಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ."] },
        { en: ["Which of these is a non-living thing?", ["Bird", "Tree", "Rock"], 2, "A rock does not grow or breathe."], kn: ["ಇವುಗಳಲ್ಲಿ ಯಾವುದು ನಿರ್ಜೀವ ವಸ್ತು?", ["ಹಕ್ಕಿ", "ಮರ", "ಕಲ್ಲು"], 2, "ಕಲ್ಲು ಬೆಳೆಯುವುದಿಲ್ಲ ಅಥವಾ ಉಸಿರಾಡುವುದಿಲ್ಲ."] },
        { en: ["What is the young one of a frog called?", ["Tadpole", "Calf", "Cub"], 0, "A young frog is called a tadpole."], kn: ["ಕಪ್ಪೆಯ ಮರಿಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ಮರಿ ಕಪ್ಪೆ (ಟ್ಯಾಡ್‌ಪೋಲ್)", "ಕರು", "ಮರಿ ಸಿಂಹ"], 0, "ಕಪ್ಪೆಯ ಮರಿಯನ್ನು ಟ್ಯಾಡ್‌ಪೋಲ್ ಎಂದು ಕರೆಯುತ್ತಾರೆ."] },
        { en: ["Which sense organ helps us smell?", ["Eyes", "Nose", "Ears"], 1, "The nose helps us smell."], kn: ["ವಾಸನೆಯನ್ನು ತಿಳಿಯಲು ಯಾವ ಇಂದ್ರಿಯ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಕಣ್ಣು", "ಮೂಗು", "ಕಿವಿ"], 1, "ಮೂಗು ವಾಸನೆಯನ್ನು ತಿಳಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."] }
    ]
},

"g1::science::materials and physical science": {
    easy: [
        { en: ["Which material is used to make a glass bottle?", ["Glass", "Cotton", "Paper"], 0, "Glass bottles are made from glass."], kn: ["ಗಾಜಿನ ಬಾಟಲಿಯನ್ನು ಯಾವುದರಿಂದ ಮಾಡುತ್ತಾರೆ?", ["ಗಾಜು", "ಹತ್ತಿ", "ಕಾಗದ"], 0, "ಗಾಜಿನ ಬಾಟಲಿಯನ್ನು ಗಾಜಿನಿಂದ ಮಾಡುತ್ತಾರೆ."] },
        { en: ["Which object is soft?", ["Pillow", "Stone", "Iron rod"], 0, "A pillow is soft."], kn: ["ಯಾವ ವಸ್ತು ಮೃದುವಾಗಿದೆ?", ["ದಿಂಬು", "ಕಲ್ಲು", "ಕಬ್ಬಿಣದ ಸರಳು"], 0, "ದಿಂಬು ಮೃದುವಾಗಿದೆ."] },
        { en: ["What do we use to write on paper?", ["Pencil", "Spoon", "Plate"], 0, "We use a pencil to write."], kn: ["ಕಾಗದದ ಮೇಲೆ ಬರೆಯಲು ಯಾವುದನ್ನು ಬಳಸುತ್ತೇವೆ?", ["ಪೆನ್ಸಿಲ್", "ಚಮಚ", "ತಟ್ಟೆ"], 0, "ಬರೆಯಲು ಪೆನ್ಸಿಲ್ ಬಳಸುತ್ತೇವೆ."] }
    ],
    medium: [
        { en: ["Which material is transparent?", ["Clear glass", "Wood", "Cardboard"], 0, "Clear glass allows light to pass through."], kn: ["ಯಾವ ವಸ್ತುವಿನ ಮೂಲಕ ಬೆಳಕು ಹಾದುಹೋಗುತ್ತದೆ?", ["ಪಾರದರ್ಶಕ ಗಾಜು", "ಮರ", "ರಟ್ಟಿನ ಹಾಳೆ"], 0, "ಪಾರದರ್ಶಕ ಗಾಜಿನ ಮೂಲಕ ಬೆಳಕು ಹಾದುಹೋಗುತ್ತದೆ."] },
        { en: ["Which object floats on water?", ["Dry leaf", "Stone", "Iron nail"], 0, "A dry leaf usually floats on water."], kn: ["ಯಾವ ವಸ್ತು ನೀರಿನ ಮೇಲೆ ತೇಲುತ್ತದೆ?", ["ಒಣ ಎಲೆ", "ಕಲ್ಲು", "ಕಬ್ಬಿಣದ ಮೊಳೆ"], 0, "ಒಣ ಎಲೆ ಸಾಮಾನ್ಯವಾಗಿ ನೀರಿನ ಮೇಲೆ ತೇಲುತ್ತದೆ."] },
        { en: ["Which material is used to make clothes?", ["Cotton", "Stone", "Glass"], 0, "Cotton is used to make clothes."], kn: ["ಬಟ್ಟೆ ತಯಾರಿಸಲು ಯಾವ ವಸ್ತುವನ್ನು ಬಳಸುತ್ತಾರೆ?", ["ಹತ್ತಿ", "ಕಲ್ಲು", "ಗಾಜು"], 0, "ಬಟ್ಟೆ ತಯಾರಿಸಲು ಹತ್ತಿಯನ್ನು ಬಳಸುತ್ತಾರೆ."] }
    ],
    hard: [
        { en: ["Which object is attracted by a magnet?", ["Iron nail", "Plastic spoon", "Wooden stick"], 0, "Iron is attracted by magnets."], kn: ["ಆಯಸ್ಕಾಂತವು ಯಾವ ವಸ್ತುವನ್ನು ಆಕರ್ಷಿಸುತ್ತದೆ?", ["ಕಬ್ಬಿಣದ ಮೊಳೆ", "ಪ್ಲಾಸ್ಟಿಕ್ ಚಮಚ", "ಮರದ ಕಡ್ಡಿ"], 0, "ಆಯಸ್ಕಾಂತವು ಕಬ್ಬಿಣವನ್ನು ಆಕರ್ಷಿಸುತ್ತದೆ."] },
        { en: ["Which material is waterproof?", ["Plastic", "Tissue paper", "Cotton cloth"], 0, "Plastic does not easily allow water through."], kn: ["ಯಾವ ವಸ್ತು ನೀರನ್ನು ಒಳಗೆ ಬಿಡುವುದಿಲ್ಲ?", ["ಪ್ಲಾಸ್ಟಿಕ್", "ಟಿಶ್ಯೂ ಕಾಗದ", "ಹತ್ತಿ ಬಟ್ಟೆ"], 0, "ಪ್ಲಾಸ್ಟಿಕ್ ಸುಲಭವಾಗಿ ನೀರನ್ನು ಒಳಗೆ ಬಿಡುವುದಿಲ್ಲ."] },
        { en: ["Which object is made from wood?", ["Table", "Glass cup", "Rubber ball"], 0, "Tables can be made from wood."], kn: ["ಯಾವ ವಸ್ತುವನ್ನು ಮರದಿಂದ ತಯಾರಿಸುತ್ತಾರೆ?", ["ಮೇಜು", "ಗಾಜಿನ ಲೋಟ", "ರಬ್ಬರ್ ಚೆಂಡು"], 0, "ಮೇಜನ್ನು ಮರದಿಂದ ತಯಾರಿಸಬಹುದು."] },
        { en: ["What happens to ice when it gets warm?", ["It melts", "It becomes stone", "It disappears forever"], 0, "Ice melts and becomes liquid water."], kn: ["ಮಂಜುಗಡ್ಡೆ ಬೆಚ್ಚಗಾದಾಗ ಏನಾಗುತ್ತದೆ?", ["ಕರಗುತ್ತದೆ", "ಕಲ್ಲಾಗುತ್ತದೆ", "ಶಾಶ್ವತವಾಗಿ ಮಾಯವಾಗುತ್ತದೆ"], 0, "ಮಂಜುಗಡ್ಡೆ ಕರಗಿ ನೀರಾಗುತ್ತದೆ."] }
    ]
},

"g1::science::earth and environment": {
    easy: [
        { en: ["What gives us light during the day?", ["Sun", "Moon", "Star"], 0, "The Sun gives us light during the day."], kn: ["ಹಗಲಿನಲ್ಲಿ ನಮಗೆ ಬೆಳಕು ನೀಡುವುದು ಯಾವುದು?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ನಕ್ಷತ್ರ"], 0, "ಸೂರ್ಯನು ಹಗಲಿನಲ್ಲಿ ಬೆಳಕು ನೀಡುತ್ತಾನೆ."] },
        { en: ["What do we drink when we are thirsty?", ["Water", "Sand", "Oil"], 0, "We drink water."], kn: ["ಬಾಯಾರಿಕೆಯಾದಾಗ ನಾವು ಏನು ಕುಡಿಯುತ್ತೇವೆ?", ["ನೀರು", "ಮರಳು", "ಎಣ್ಣೆ"], 0, "ನಾವು ನೀರನ್ನು ಕುಡಿಯುತ್ತೇವೆ."] },
        { en: ["Which is a natural source of water?", ["River", "Plastic bottle", "Chair"], 0, "A river is a natural source of water."], kn: ["ನೀರಿನ ನೈಸರ್ಗಿಕ ಮೂಲ ಯಾವುದು?", ["ನದಿ", "ಪ್ಲಾಸ್ಟಿಕ್ ಬಾಟಲಿ", "ಕುರ್ಚಿ"], 0, "ನದಿ ನೀರಿನ ನೈಸರ್ಗಿಕ ಮೂಲವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["What should we do to keep our surroundings clean?", ["Use dustbins", "Throw waste on roads", "Pollute rivers"], 0, "We should put waste in dustbins."], kn: ["ನಮ್ಮ ಸುತ್ತಮುತ್ತಲಿನ ಪರಿಸರವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಲು ಏನು ಮಾಡಬೇಕು?", ["ಕಸದ ಬುಟ್ಟಿಗಳನ್ನು ಬಳಸಬೇಕು", "ರಸ್ತೆಯಲ್ಲಿ ಕಸ ಎಸೆಯಬೇಕು", "ನದಿಗಳನ್ನು ಕಲುಷಿತಗೊಳಿಸಬೇಕು"], 0, "ಕಸವನ್ನು ಕಸದ ಬುಟ್ಟಿಯಲ್ಲಿ ಹಾಕಬೇಕು."] },
        { en: ["Which season brings heavy rain in many parts of India?", ["Rainy season", "Summer", "Winter"], 0, "The rainy season brings rainfall."], kn: ["ಭಾರತದ ಅನೇಕ ಭಾಗಗಳಲ್ಲಿ ಹೆಚ್ಚು ಮಳೆ ತರುವ ಋತು ಯಾವುದು?", ["ಮಳೆಗಾಲ", "ಬೇಸಿಗೆ", "ಚಳಿಗಾಲ"], 0, "ಮಳೆಗಾಲದಲ್ಲಿ ಮಳೆಯಾಗುತ್ತದೆ."] },
        { en: ["Which of these is a source of heat?", ["Sun", "Ice", "Snow"], 0, "The Sun is a natural source of heat."], kn: ["ಇವುಗಳಲ್ಲಿ ಶಾಖದ ಮೂಲ ಯಾವುದು?", ["ಸೂರ್ಯ", "ಮಂಜುಗಡ್ಡೆ", "ಹಿಮ"], 0, "ಸೂರ್ಯನು ಶಾಖದ ನೈಸರ್ಗಿಕ ಮೂಲವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Why should we plant trees?", ["They give oxygen", "They make waste", "They stop all rain"], 0, "Trees help provide oxygen and clean the air."], kn: ["ನಾವು ಮರಗಳನ್ನು ಏಕೆ ನೆಡಬೇಕು?", ["ಅವು ಆಮ್ಲಜನಕ ನೀಡುತ್ತವೆ", "ಅವು ಕಸ ಮಾಡುತ್ತವೆ", "ಅವು ಎಲ್ಲಾ ಮಳೆಯನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ"], 0, "ಮರಗಳು ಆಮ್ಲಜನಕ ಒದಗಿಸಲು ಮತ್ತು ಗಾಳಿಯನ್ನು ಶುದ್ಧಗೊಳಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] },
        { en: ["Which action saves water?", ["Turn off the tap", "Keep tap running", "Waste drinking water"], 0, "Turning off taps saves water."], kn: ["ಯಾವ ಕೆಲಸವು ನೀರನ್ನು ಉಳಿಸುತ್ತದೆ?", ["ನಲ್ಲಿಯನ್ನು ಮುಚ್ಚುವುದು", "ನಲ್ಲಿಯನ್ನು ತೆರೆದಿಡುವುದು", "ಕುಡಿಯುವ ನೀರನ್ನು ವ್ಯರ್ಥ ಮಾಡುವುದು"], 0, "ನಲ್ಲಿಯನ್ನು ಮುಚ್ಚುವುದರಿಂದ ನೀರು ಉಳಿಯುತ್ತದೆ."] },
        { en: ["What causes day and night?", ["Earth's rotation", "The Moon's colour", "Clouds moving"], 0, "Earth's rotation causes day and night."], kn: ["ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗಲು ಕಾರಣವೇನು?", ["ಭೂಮಿಯ ತಿರುಗುವಿಕೆ", "ಚಂದ್ರನ ಬಣ್ಣ", "ಮೋಡಗಳ ಚಲನೆ"], 0, "ಭೂಮಿಯ ತಿರುಗುವಿಕೆಯಿಂದ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗುತ್ತವೆ."] },
        { en: ["Which of these helps reduce air pollution?", ["Using public transport", "Burning plastic", "Cutting all trees"], 0, "Public transport can reduce the number of vehicles on roads."], kn: ["ವಾಯುಮಾಲಿನ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಯಾವುದು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆ ಬಳಸುವುದು", "ಪ್ಲಾಸ್ಟಿಕ್ ಸುಡುವುದು", "ಎಲ್ಲಾ ಮರಗಳನ್ನು ಕಡಿಯುವುದು"], 0, "ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆ ಬಳಸುವುದರಿಂದ ರಸ್ತೆಯ ವಾಹನಗಳ ಸಂಖ್ಯೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಬಹುದು."] }
    ]
},
};

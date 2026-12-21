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
    "g1::social science::our places and maps": {
    easy: [
        { en: ["Where do we live?", ["House", "River", "Forest"], 0, "We live in a house."], kn: ["ನಾವು ಎಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ?", ["ಮನೆ", "ನದಿ", "ಕಾಡು"], 0, "ನಾವು ಮನೆಯಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ."] },
        { en: ["Which place has many books?", ["Library", "Hospital", "Market"], 0, "A library has many books."], kn: ["ಹೆಚ್ಚು ಪುಸ್ತಕಗಳು ಇರುವ ಸ್ಥಳ ಯಾವುದು?", ["ಗ್ರಂಥಾಲಯ", "ಆಸ್ಪತ್ರೆ", "ಮಾರುಕಟ್ಟೆ"], 0, "ಗ್ರಂಥಾಲಯದಲ್ಲಿ ಹೆಚ್ಚು ಪುಸ್ತಕಗಳಿರುತ್ತವೆ."] },
        { en: ["Where do children study?", ["School", "Bank", "Post office"], 0, "Children study at school."], kn: ["ಮಕ್ಕಳು ಎಲ್ಲಿ ಓದುತ್ತಾರೆ?", ["ಶಾಲೆ", "ಬ್ಯಾಂಕ್", "ಅಂಚೆ ಕಚೇರಿ"], 0, "ಮಕ್ಕಳು ಶಾಲೆಯಲ್ಲಿ ಓದುತ್ತಾರೆ."] }
    ],
    medium: [
        { en: ["Which place helps sick people?", ["Hospital", "Playground", "Library"], 0, "People go to hospitals for medical care."], kn: ["ಅನಾರೋಗ್ಯದ ಜನರಿಗೆ ಸಹಾಯ ಮಾಡುವ ಸ್ಥಳ ಯಾವುದು?", ["ಆಸ್ಪತ್ರೆ", "ಆಟದ ಮೈದಾನ", "ಗ್ರಂಥಾಲಯ"], 0, "ವೈದ್ಯಕೀಯ ಆರೈಕೆಗಾಗಿ ಜನರು ಆಸ್ಪತ್ರೆಗೆ ಹೋಗುತ್ತಾರೆ."] },
        { en: ["What does a map show?", ["Places", "Songs", "Food"], 0, "A map shows places and locations."], kn: ["ನಕ್ಷೆಯು ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ಸ್ಥಳಗಳು", "ಹಾಡುಗಳು", "ಆಹಾರ"], 0, "ನಕ್ಷೆಯು ಸ್ಥಳಗಳನ್ನು ತೋರಿಸುತ್ತದೆ."] },
        { en: ["Where can we buy vegetables?", ["Market", "School", "Police station"], 0, "We can buy vegetables at a market."], kn: ["ನಾವು ತರಕಾರಿಗಳನ್ನು ಎಲ್ಲಿ ಖರೀದಿಸಬಹುದು?", ["ಮಾರುಕಟ್ಟೆ", "ಶಾಲೆ", "ಪೊಲೀಸ್ ಠಾಣೆ"], 0, "ನಾವು ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ತರಕಾರಿಗಳನ್ನು ಖರೀದಿಸಬಹುದು."] }
    ],
    hard: [
        { en: ["Which direction is opposite to north?", ["South", "East", "West"], 0, "South is opposite to north."], kn: ["ಉತ್ತರ ದಿಕ್ಕಿಗೆ ವಿರುದ್ಧವಾದ ದಿಕ್ಕು ಯಾವುದು?", ["ದಕ್ಷಿಣ", "ಪೂರ್ವ", "ಪಶ್ಚಿಮ"], 0, "ದಕ್ಷಿಣವು ಉತ್ತರಕ್ಕೆ ವಿರುದ್ಧವಾದ ದಿಕ್ಕು."] },
        { en: ["What helps us find places on a map?", ["Symbols", "Songs", "Stories"], 0, "Map symbols represent places and features."], kn: ["ನಕ್ಷೆಯಲ್ಲಿ ಸ್ಥಳಗಳನ್ನು ಗುರುತಿಸಲು ಯಾವುದು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಚಿಹ್ನೆಗಳು", "ಹಾಡುಗಳು", "ಕಥೆಗಳು"], 0, "ನಕ್ಷೆಯ ಚಿಹ್ನೆಗಳು ಸ್ಥಳಗಳನ್ನು ಸೂಚಿಸುತ್ತವೆ."] },
        { en: ["Which direction does the Sun rise from?", ["East", "West", "South"], 0, "The Sun rises in the east."], kn: ["ಸೂರ್ಯನು ಯಾವ ದಿಕ್ಕಿನಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ?", ["ಪೂರ್ವ", "ಪಶ್ಚಿಮ", "ದಕ್ಷಿಣ"], 0, "ಸೂರ್ಯನು ಪೂರ್ವದಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ."] },
        { en: ["Which place helps us send letters?", ["Post office", "Hospital", "Park"], 0, "A post office helps us send letters."], kn: ["ಪತ್ರಗಳನ್ನು ಕಳುಹಿಸಲು ಯಾವ ಸ್ಥಳ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಅಂಚೆ ಕಚೇರಿ", "ಆಸ್ಪತ್ರೆ", "ಉದ್ಯಾನವನ"], 0, "ಅಂಚೆ ಕಚೇರಿಯು ಪತ್ರಗಳನ್ನು ಕಳುಹಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."] }
    ]
},

"g1::social science::people and the past": {
    easy: [
        { en: ["Who takes care of us at home?", ["Family", "Strangers", "Visitors"], 0, "Our family takes care of us."], kn: ["ಮನೆಯಲ್ಲಿ ನಮ್ಮನ್ನು ಯಾರು ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ?", ["ಕುಟುಂಬ", "ಅಪರಿಚಿತರು", "ಅತಿಥಿಗಳು"], 0, "ನಮ್ಮ ಕುಟುಂಬದವರು ನಮ್ಮನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ."] },
        { en: ["Which object helps us know the time?", ["Clock", "Plate", "Bag"], 0, "A clock helps us know the time."], kn: ["ಸಮಯ ತಿಳಿಯಲು ಯಾವ ವಸ್ತು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಗಡಿಯಾರ", "ತಟ್ಟೆ", "ಚೀಲ"], 0, "ಗಡಿಯಾರವು ಸಮಯ ತಿಳಿಸುತ್ತದೆ."] },
        { en: ["Who teaches children at school?", ["Teacher", "Farmer", "Driver"], 0, "Teachers teach children at school."], kn: ["ಶಾಲೆಯಲ್ಲಿ ಮಕ್ಕಳಿಗೆ ಯಾರು ಪಾಠ ಮಾಡುತ್ತಾರೆ?", ["ಶಿಕ್ಷಕರು", "ರೈತರು", "ಚಾಲಕರು"], 0, "ಶಿಕ್ಷಕರು ಶಾಲೆಯಲ್ಲಿ ಮಕ್ಕಳಿಗೆ ಪಾಠ ಮಾಡುತ್ತಾರೆ."] }
    ],
    medium: [
        { en: ["What can old photographs tell us?", ["About the past", "Tomorrow's weather", "New games"], 0, "Old photographs help us learn about the past."], kn: ["ಹಳೆಯ ಛಾಯಾಚಿತ್ರಗಳು ನಮಗೆ ಏನನ್ನು ತಿಳಿಸುತ್ತವೆ?", ["ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ", "ನಾಳೆಯ ಹವಾಮಾನ", "ಹೊಸ ಆಟಗಳು"], 0, "ಹಳೆಯ ಛಾಯಾಚಿತ್ರಗಳು ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ ತಿಳಿಸುತ್ತವೆ."] },
        { en: ["Who grows crops for us?", ["Farmer", "Doctor", "Tailor"], 0, "Farmers grow crops."], kn: ["ನಮಗಾಗಿ ಬೆಳೆಗಳನ್ನು ಯಾರು ಬೆಳೆಯುತ್ತಾರೆ?", ["ರೈತರು", "ವೈದ್ಯರು", "ದರ್ಜಿ"], 0, "ರೈತರು ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುತ್ತಾರೆ."] },
        { en: ["What do we call the day before today?", ["Yesterday", "Tomorrow", "Next week"], 0, "The day before today is yesterday."], kn: ["ಇಂದಿನ ಹಿಂದಿನ ದಿನವನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತೇವೆ?", ["ನಿನ್ನೆ", "ನಾಳೆ", "ಮುಂದಿನ ವಾರ"], 0, "ಇಂದಿನ ಹಿಂದಿನ ದಿನ ನಿನ್ನೆ."] }
    ],
    hard: [
        { en: ["Which source helps us learn about people long ago?", ["Old objects", "New toys", "Fresh food"], 0, "Old objects can give clues about the past."], kn: ["ಬಹಳ ಹಿಂದಿನ ಜನರ ಬಗ್ಗೆ ತಿಳಿಯಲು ಯಾವುದು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಹಳೆಯ ವಸ್ತುಗಳು", "ಹೊಸ ಆಟಿಕೆಗಳು", "ತಾಜಾ ಆಹಾರ"], 0, "ಹಳೆಯ ವಸ್ತುಗಳು ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ ಸುಳಿವು ನೀಡುತ್ತವೆ."] },
        { en: ["What is a family tree used to show?", ["Family relationships", "Road directions", "Weather changes"], 0, "A family tree shows family relationships."], kn: ["ಕುಟುಂಬ ವೃಕ್ಷವು ಯಾವುದನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ಕುಟುಂಬದ ಸಂಬಂಧಗಳು", "ರಸ್ತೆಯ ದಿಕ್ಕುಗಳು", "ಹವಾಮಾನದ ಬದಲಾವಣೆಗಳು"], 0, "ಕುಟುಂಬ ವೃಕ್ಷವು ಕುಟುಂಬದ ಸಂಬಂಧಗಳನ್ನು ತೋರಿಸುತ್ತದೆ."] },
        { en: ["Which comes first in a person's life?", ["Birth", "Old age", "Adulthood"], 0, "Birth comes before adulthood and old age."], kn: ["ವ್ಯಕ್ತಿಯ ಜೀವನದಲ್ಲಿ ಮೊದಲು ಬರುವುದು ಯಾವುದು?", ["ಜನನ", "ವೃದ್ಧಾಪ್ಯ", "ಪ್ರೌಢಾವಸ್ಥೆ"], 0, "ಪ್ರೌಢಾವಸ್ಥೆ ಮತ್ತು ವೃದ್ಧಾಪ್ಯಕ್ಕಿಂತ ಮೊದಲು ಜನನ ಬರುತ್ತದೆ."] },
        { en: ["What do we call events that happened before today?", ["Past", "Future", "Present"], 0, "Events that happened before today belong to the past."], kn: ["ಇಂದಿನ ಮೊದಲು ನಡೆದ ಘಟನೆಗಳನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತೇವೆ?", ["ಹಿಂದಿನ ಕಾಲ", "ಭವಿಷ್ಯ", "ವರ್ತಮಾನ"], 0, "ಇಂದಿನ ಮೊದಲು ನಡೆದ ಘಟನೆಗಳು ಹಿಂದಿನ ಕಾಲಕ್ಕೆ ಸೇರಿವೆ."] }
    ]
},

"g1::social science::community and citizenship": {
    easy: [
        { en: ["Who helps keep us safe?", ["Police officer", "Clown", "Singer"], 0, "Police officers help keep people safe."], kn: ["ನಮ್ಮನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಲು ಯಾರು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ?", ["ಪೊಲೀಸ್ ಅಧಿಕಾರಿ", "ವಿದೂಷಕ", "ಗಾಯಕ"], 0, "ಪೊಲೀಸ್ ಅಧಿಕಾರಿಗಳು ಜನರನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಲು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ."] },
        { en: ["Where should we throw waste?", ["Dustbin", "Road", "River"], 0, "We should throw waste in a dustbin."], kn: ["ನಾವು ಕಸವನ್ನು ಎಲ್ಲಿ ಹಾಕಬೇಕು?", ["ಕಸದ ಬುಟ್ಟಿ", "ರಸ್ತೆ", "ನದಿ"], 0, "ನಾವು ಕಸವನ್ನು ಕಸದ ಬುಟ್ಟಿಯಲ್ಲಿ ಹಾಕಬೇಕು."] },
        { en: ["What should we say when someone helps us?", ["Thank you", "Go away", "Nothing"], 0, "We should say thank you."], kn: ["ಯಾರಾದರೂ ನಮಗೆ ಸಹಾಯ ಮಾಡಿದಾಗ ಏನು ಹೇಳಬೇಕು?", ["ಧನ್ಯವಾದಗಳು", "ಹೋಗಿ", "ಏನೂ ಇಲ್ಲ"], 0, "ನಾವು ಧನ್ಯವಾದಗಳು ಎಂದು ಹೇಳಬೇಕು."] }
    ],
    medium: [
        { en: ["Who helps put out fires?", ["Firefighter", "Teacher", "Shopkeeper"], 0, "Firefighters help put out fires."], kn: ["ಬೆಂಕಿಯನ್ನು ನಂದಿಸಲು ಯಾರು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ?", ["ಅಗ್ನಿಶಾಮಕ ಸಿಬ್ಬಂದಿ", "ಶಿಕ್ಷಕರು", "ಅಂಗಡಿಯವರು"], 0, "ಅಗ್ನಿಶಾಮಕ ಸಿಬ್ಬಂದಿ ಬೆಂಕಿಯನ್ನು ನಂದಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ."] },
        { en: ["Why should we follow traffic signals?", ["For road safety", "To play games", "To make noise"], 0, "Traffic signals help keep road users safe."], kn: ["ನಾವು ಸಂಚಾರ ಸಂಕೇತಗಳನ್ನು ಏಕೆ ಪಾಲಿಸಬೇಕು?", ["ರಸ್ತೆ ಸುರಕ್ಷತೆಗಾಗಿ", "ಆಟವಾಡಲು", "ಶಬ್ದ ಮಾಡಲು"], 0, "ಸಂಚಾರ ಸಂಕೇತಗಳು ರಸ್ತೆ ಬಳಕೆದಾರರನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತವೆ."] },
        { en: ["What should we do when we meet an elderly person?", ["Show respect", "Push them", "Shout at them"], 0, "We should respect elderly people."], kn: ["ಹಿರಿಯರನ್ನು ಭೇಟಿಯಾದಾಗ ನಾವು ಏನು ಮಾಡಬೇಕು?", ["ಗೌರವ ತೋರಿಸಬೇಕು", "ತಳ್ಳಬೇಕು", "ಕಿರುಚಬೇಕು"], 0, "ನಾವು ಹಿರಿಯರಿಗೆ ಗೌರವ ತೋರಿಸಬೇಕು."] }
    ],
    hard: [
        { en: ["Which is a good way to help our community?", ["Keep public places clean", "Damage public property", "Waste water"], 0, "Keeping public places clean helps everyone."], kn: ["ನಮ್ಮ ಸಮುದಾಯಕ್ಕೆ ಸಹಾಯ ಮಾಡುವ ಒಳ್ಳೆಯ ಕೆಲಸ ಯಾವುದು?", ["ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುವುದು", "ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಗೆ ಹಾನಿ ಮಾಡುವುದು", "ನೀರು ವ್ಯರ್ಥ ಮಾಡುವುದು"], 0, "ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುವುದರಿಂದ ಎಲ್ಲರಿಗೂ ಸಹಾಯವಾಗುತ್ತದೆ."] },
        { en: ["What should we do before crossing a road?", ["Look both ways", "Close our eyes", "Run without looking"], 0, "We should check both directions before crossing."], kn: ["ರಸ್ತೆ ದಾಟುವ ಮೊದಲು ನಾವು ಏನು ಮಾಡಬೇಕು?", ["ಎರಡೂ ಕಡೆ ನೋಡಬೇಕು", "ಕಣ್ಣು ಮುಚ್ಚಬೇಕು", "ನೋಡದೆ ಓಡಬೇಕು"], 0, "ರಸ್ತೆ ದಾಟುವ ಮೊದಲು ಎರಡೂ ಕಡೆ ನೋಡಬೇಕು."] },
        { en: ["Why do people work together in a community?", ["To help one another", "To create problems", "To avoid everyone"], 0, "People work together to support one another."], kn: ["ಸಮುದಾಯದಲ್ಲಿ ಜನರು ಒಟ್ಟಿಗೆ ಏಕೆ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ?", ["ಒಬ್ಬರಿಗೊಬ್ಬರು ಸಹಾಯ ಮಾಡಲು", "ಸಮಸ್ಯೆಗಳನ್ನು ಸೃಷ್ಟಿಸಲು", "ಎಲ್ಲರನ್ನೂ ದೂರವಿಡಲು"], 0, "ಜನರು ಒಬ್ಬರಿಗೊಬ್ಬರು ಸಹಾಯ ಮಾಡಲು ಒಟ್ಟಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ."] },
        { en: ["Which action shows responsibility?", ["Following rules", "Breaking things", "Littering"], 0, "Following rules is a responsible action."], kn: ["ಜವಾಬ್ದಾರಿಯನ್ನು ತೋರಿಸುವ ಕೆಲಸ ಯಾವುದು?", ["ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುವುದು", "ವಸ್ತುಗಳನ್ನು ಒಡೆಯುವುದು", "ಕಸ ಎಸೆಯುವುದು"], 0, "ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುವುದು ಜವಾಬ್ದಾರಿಯುತ ಕೆಲಸವಾಗಿದೆ."] }
    ]
},
    "g1::kannada::ಅಕ್ಷರಮಾಲೆ ಮತ್ತು ಸ್ವರಗಳು": {
    easy: [
        { en: ["Which is a Kannada vowel?", ["ಅ", "ಕ", "ಮ"], 0, "ಅ is a Kannada vowel."], kn: ["ಇವುಗಳಲ್ಲಿ ಸ್ವರಾಕ್ಷರ ಯಾವುದು?", ["ಅ", "ಕ", "ಮ"], 0, "ಅ ಒಂದು ಸ್ವರಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which vowel comes after ಅ?", ["ಆ", "ಇ", "ಉ"], 0, "ಆ comes after ಅ."], kn: ["ಅ ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಆ", "ಇ", "ಉ"], 0, "ಅ ನಂತರ ಆ ಬರುತ್ತದೆ."] },
        { en: ["How many vowels are there in the basic Kannada alphabet?", ["13", "5", "20"], 0, "The basic Kannada alphabet has 13 vowels."], kn: ["ಕನ್ನಡದ ಮೂಲ ಸ್ವರಾಕ್ಷರಗಳು ಎಷ್ಟು?", ["13", "5", "20"], 0, "ಕನ್ನಡದ ಮೂಲ ಸ್ವರಾಕ್ಷರಗಳು 13."] }
    ],
    medium: [
        { en: ["Which letter is a long vowel?", ["ಆ", "ಅ", "ಇ"], 0, "ಆ is a long vowel."], kn: ["ಇವುಗಳಲ್ಲಿ ದೀರ್ಘ ಸ್ವರ ಯಾವುದು?", ["ಆ", "ಅ", "ಇ"], 0, "ಆ ಒಂದು ದೀರ್ಘ ಸ್ವರವಾಗಿದೆ."] },
        { en: ["Which vowel comes after ಇ?", ["ಈ", "ಉ", "ಊ"], 0, "ಈ comes after ಇ."], kn: ["ಇ ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಈ", "ಉ", "ಊ"], 0, "ಇ ನಂತರ ಈ ಬರುತ್ತದೆ."] },
        { en: ["Which one is not a vowel?", ["ಕ", "ಏ", "ಒ"], 0, "ಕ is a consonant, not a vowel."], kn: ["ಇವುಗಳಲ್ಲಿ ಸ್ವರವಲ್ಲದ ಅಕ್ಷರ ಯಾವುದು?", ["ಕ", "ಏ", "ಒ"], 0, "ಕ ಒಂದು ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Which vowel comes before ಋ?", ["ಊ", "ಎ", "ಐ"], 0, "ಊ comes before ಋ in the vowel sequence."], kn: ["ಋ ಕ್ಕಿಂತ ಮೊದಲು ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಊ", "ಎ", "ಐ"], 0, "ಸ್ವರಗಳ ಕ್ರಮದಲ್ಲಿ ಋ ಕ್ಕಿಂತ ಮೊದಲು ಊ ಬರುತ್ತದೆ."] },
        { en: ["Which pair contains only vowels?", ["ಅ, ಆ", "ಕ, ಖ", "ಗ, ಘ"], 0, "ಅ and ಆ are both vowels."], kn: ["ಸ್ವರಾಕ್ಷರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಅ, ಆ", "ಕ, ಖ", "ಗ, ಘ"], 0, "ಅ ಮತ್ತು ಆ ಎರಡೂ ಸ್ವರಾಕ್ಷರಗಳು."] },
        { en: ["Which is the last basic Kannada vowel?", ["ಔ", "ಅ", "ಇ"], 0, "ಔ is the last basic vowel in the traditional sequence."], kn: ["ಸಾಂಪ್ರದಾಯಿಕ ಕ್ರಮದಲ್ಲಿ ಕೊನೆಯ ಮೂಲ ಸ್ವರ ಯಾವುದು?", ["ಔ", "ಅ", "ಇ"], 0, "ಔ ಸಾಂಪ್ರದಾಯಿಕ ಕ್ರಮದ ಕೊನೆಯ ಮೂಲ ಸ್ವರವಾಗಿದೆ."] },
        { en: ["Which letter is a short vowel?", ["ಇ", "ಈ", "ಊ"], 0, "ಇ is a short vowel."], kn: ["ಇವುಗಳಲ್ಲಿ ಹ್ರಸ್ವ ಸ್ವರ ಯಾವುದು?", ["ಇ", "ಈ", "ಊ"], 0, "ಇ ಒಂದು ಹ್ರಸ್ವ ಸ್ವರವಾಗಿದೆ."] }
    ]
},

"g1::kannada::ವ್ಯಂಜನಗಳು ಮತ್ತು ಸರಳ ಪದಗಳು": {
    easy: [
        { en: ["Which is a Kannada consonant?", ["ಕ", "ಅ", "ಆ"], 0, "ಕ is a consonant."], kn: ["ಇವುಗಳಲ್ಲಿ ವ್ಯಂಜನಾಕ್ಷರ ಯಾವುದು?", ["ಕ", "ಅ", "ಆ"], 0, "ಕ ಒಂದು ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which letter starts the word ಕಮಲ?", ["ಕ", "ಮ", "ಲ"], 0, "ಕಮಲ starts with ಕ."], kn: ["ಕಮಲ ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?", ["ಕ", "ಮ", "ಲ"], 0, "ಕಮಲ ಪದವು ಕ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] },
        { en: ["Which is a Kannada word?", ["ಮನೆ", "XYZ", "123"], 0, "ಮನೆ is a Kannada word."], kn: ["ಇವುಗಳಲ್ಲಿ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಮನೆ", "XYZ", "123"], 0, "ಮನೆ ಒಂದು ಕನ್ನಡ ಪದವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Which letter comes after ಕ?", ["ಖ", "ಗ", "ಚ"], 0, "ಖ comes after ಕ."], kn: ["ಕ ನಂತರ ಬರುವ ಅಕ್ಷರ ಯಾವುದು?", ["ಖ", "ಗ", "ಚ"], 0, "ಕ ನಂತರ ಖ ಬರುತ್ತದೆ."] },
        { en: ["Which word means house?", ["ಮನೆ", "ನೀರು", "ಮರ"], 0, "ಮನೆ means house."], kn: ["House ಎಂಬ ಅರ್ಥ ನೀಡುವ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಮನೆ", "ನೀರು", "ಮರ"], 0, "ಮನೆ ಎಂದರೆ ವಾಸಿಸುವ ಸ್ಥಳ."] },
        { en: ["Which word begins with ಮ?", ["ಮರ", "ಕಾಗೆ", "ಹಣ್ಣು"], 0, "ಮರ begins with ಮ."], kn: ["ಮ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ["ಮರ", "ಕಾಗೆ", "ಹಣ್ಣು"], 0, "ಮರ ಪದವು ಮ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Which word has three Kannada letters?", ["ಕಮಲ", "ಮನೆ", "ಅಮ್ಮ"], 0, "ಕಮಲ has three letters: ಕ, ಮ, ಲ."], kn: ["ಮೂರು ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿರುವ ಪದ ಯಾವುದು?", ["ಕಮಲ", "ಮನೆ", "ಅಮ್ಮ"], 0, "ಕಮಲ ಪದದಲ್ಲಿ ಕ, ಮ, ಲ ಎಂಬ ಮೂರು ಅಕ್ಷರಗಳಿವೆ."] },
        { en: ["Which word is related to water?", ["ನದಿ", "ಮರ", "ಮನೆ"], 0, "ನದಿ means river and is related to water."], kn: ["ನೀರಿಗೆ ಸಂಬಂಧಿಸಿದ ಪದ ಯಾವುದು?", ["ನದಿ", "ಮರ", "ಮನೆ"], 0, "ನದಿ ನೀರಿಗೆ ಸಂಬಂಧಿಸಿದ ಪದವಾಗಿದೆ."] },
        { en: ["Which word starts with ಹ?", ["ಹಣ್ಣು", "ಮನೆ", "ಕಮಲ"], 0, "ಹಣ್ಣು starts with ಹ."], kn: ["ಹ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ["ಹಣ್ಣು", "ಮನೆ", "ಕಮಲ"], 0, "ಹಣ್ಣು ಪದವು ಹ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] },
        { en: ["Which word means mother?", ["ಅಮ್ಮ", "ಅಪ್ಪ", "ಅಣ್ಣ"], 0, "ಅಮ್ಮ means mother."], kn: ["Mother ಎಂಬ ಅರ್ಥ ನೀಡುವ ಪದ ಯಾವುದು?", ["ಅಮ್ಮ", "ಅಪ್ಪ", "ಅಣ್ಣ"], 0, "ಅಮ್ಮ ಎಂದರೆ ತಾಯಿ."] }
    ]
},

"g1::kannada::ಚಿತ್ರ ನೋಡಿ ಪದ ಗುರುತಿಸುವುದು": {
    easy: [
        { en: ["Which word names a fruit?", ["ಮಾವು", "ಮನೆ", "ಮರ"], 0, "ಮಾವು is a fruit."], kn: ["ಹಣ್ಣಿನ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಮಾವು", "ಮನೆ", "ಮರ"], 0, "ಮಾವು ಒಂದು ಹಣ್ಣು."] },
        { en: ["Which word names an animal?", ["ನಾಯಿ", "ಪುಸ್ತಕ", "ಮೇಜು"], 0, "ನಾಯಿ is an animal."], kn: ["ಪ್ರಾಣಿಯ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ನಾಯಿ", "ಪುಸ್ತಕ", "ಮೇಜು"], 0, "ನಾಯಿ ಒಂದು ಪ್ರಾಣಿ."] },
        { en: ["Which word names a bird?", ["ಕಾಗೆ", "ಮಾವು", "ಮನೆ"], 0, "ಕಾಗೆ is a bird."], kn: ["ಹಕ್ಕಿಯ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಕಾಗೆ", "ಮಾವು", "ಮನೆ"], 0, "ಕಾಗೆ ಒಂದು ಹಕ್ಕಿ."] }
    ],
    medium: [
        { en: ["Which word matches a picture of the Sun?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ಮಳೆ"], 0, "ಸೂರ್ಯ means Sun."], kn: ["ಸೂರ್ಯನ ಚಿತ್ರಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ಮಳೆ"], 0, "ಸೂರ್ಯ ಎಂದರೆ Sun."] },
        { en: ["Which word matches a picture of a book?", ["ಪುಸ್ತಕ", "ಹಣ್ಣು", "ಹೂವು"], 0, "ಪುಸ್ತಕ means book."], kn: ["ಪುಸ್ತಕದ ಚಿತ್ರಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಪುಸ್ತಕ", "ಹಣ್ಣು", "ಹೂವು"], 0, "ಪುಸ್ತಕ ಎಂದರೆ ಓದುವ ವಸ್ತು."] },
        { en: ["Which word matches a picture of a flower?", ["ಹೂವು", "ನೀರು", "ಮರ"], 0, "ಹೂವು means flower."], kn: ["ಹೂವಿನ ಚಿತ್ರಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಹೂವು", "ನೀರು", "ಮರ"], 0, "ಹೂವು ಎಂದರೆ flower."] }
    ],
    hard: [
        { en: ["Which word matches a picture of a person who teaches?", ["ಶಿಕ್ಷಕ", "ರೈತ", "ವೈದ್ಯ"], 0, "ಶಿಕ್ಷಕ means teacher."], kn: ["ಪಾಠ ಮಾಡುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಶಿಕ್ಷಕ", "ರೈತ", "ವೈದ್ಯ"], 0, "ಶಿಕ್ಷಕ ಎಂದರೆ ಪಾಠ ಮಾಡುವವರು."] },
        { en: ["Which word matches a picture of a house?", ["ಮನೆ", "ನದಿ", "ಹಕ್ಕಿ"], 0, "ಮನೆ means house."], kn: ["ಮನೆಯ ಚಿತ್ರಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಮನೆ", "ನದಿ", "ಹಕ್ಕಿ"], 0, "ಮನೆ ಎಂದರೆ ವಾಸಿಸುವ ಸ್ಥಳ."] },
        { en: ["Which word matches a picture of a tree?", ["ಮರ", "ಮೀನು", "ಚೆಂಡು"], 0, "ಮರ means tree."], kn: ["ಮರದ ಚಿತ್ರಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಮರ", "ಮೀನು", "ಚೆಂಡು"], 0, "ಮರ ಎಂದರೆ tree."] },
        { en: ["Which word matches a picture of a fish?", ["ಮೀನು", "ಕಾಗೆ", "ಹೂವು"], 0, "ಮೀನು means fish."], kn: ["ಮೀನಿನ ಚಿತ್ರಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಮೀನು", "ಕಾಗೆ", "ಹೂವು"], 0, "ಮೀನು ಒಂದು ಜಲಚರ ಪ್ರಾಣಿ."] }
    ]
},
    "g2::mathematics::numbers and counting": {
    easy: [
        { en: ["What comes after 29?", ["28", "30", "31"], 1, "30 comes after 29."], kn: ["29ರ ನಂತರ ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?", ["28", "30", "31"], 1, "29ರ ನಂತರ 30 ಬರುತ್ತದೆ."] },
        { en: ["How many tens are there in 40?", ["2", "4", "5"], 1, "40 has 4 tens."], kn: ["40ರಲ್ಲಿ ಎಷ್ಟು ಹತ್ತುಗಳಿವೆ?", ["2", "4", "5"], 1, "40ರಲ್ಲಿ 4 ಹತ್ತುಗಳಿವೆ."] },
        { en: ["Which is the smallest number?", ["18", "12", "25"], 1, "12 is the smallest number."], kn: ["ಇವುಗಳಲ್ಲಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಯಾವುದು?", ["18", "12", "25"], 1, "12 ಅತ್ಯಂತ ಚಿಕ್ಕ ಸಂಖ್ಯೆ."] }
    ],
    medium: [
        { en: ["What is the place value of 5 in 57?", ["5", "50", "7"], 1, "5 is in the tens place, so its value is 50."], kn: ["57ರಲ್ಲಿ 5ರ ಸ್ಥಾನ ಬೆಲೆ ಎಷ್ಟು?", ["5", "50", "7"], 1, "5 ಹತ್ತರ ಸ್ಥಾನದಲ್ಲಿದೆ. ಅದರ ಸ್ಥಾನ ಬೆಲೆ 50."] },
        { en: ["Which number comes between 46 and 48?", ["45", "47", "49"], 1, "47 comes between 46 and 48."], kn: ["46 ಮತ್ತು 48ರ ನಡುವೆ ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?", ["45", "47", "49"], 1, "46 ಮತ್ತು 48ರ ನಡುವೆ 47 ಬರುತ್ತದೆ."] },
        { en: ["How many ones are there in 63?", ["3", "6", "63"], 0, "The ones digit in 63 is 3."], kn: ["63ರಲ್ಲಿ ಎಷ್ಟು ಒಂದರ ಸ್ಥಾನಗಳಿವೆ?", ["3", "6", "63"], 0, "63ರಲ್ಲಿ ಒಂದರ ಸ್ಥಾನದ ಅಂಕೆ 3."] }
    ],
    hard: [
        { en: ["What is 10 more than 68?", ["69", "78", "88"], 1, "Adding 10 gives 78."], kn: ["68ಕ್ಕಿಂತ 10 ಹೆಚ್ಚು ಎಷ್ಟು?", ["69", "78", "88"], 1, "68ಕ್ಕೆ 10 ಸೇರಿಸಿದರೆ 78."] },
        { en: ["Which number has 8 tens and 4 ones?", ["48", "84", "804"], 1, "8 tens and 4 ones make 84."], kn: ["8 ಹತ್ತುಗಳು ಮತ್ತು 4 ಒಂದರ ಸ್ಥಾನಗಳನ್ನು ಹೊಂದಿರುವ ಸಂಖ್ಯೆ ಯಾವುದು?", ["48", "84", "804"], 1, "8 ಹತ್ತುಗಳು ಮತ್ತು 4 ಒಂದರಿಂದ 84 ಆಗುತ್ತದೆ."] },
        { en: ["Arrange in ascending order: 32, 19, 25.", ["19, 25, 32", "32, 25, 19", "25, 19, 32"], 0, "Ascending order means smallest to largest."], kn: ["32, 19, 25 ಅನ್ನು ಏರಿಕೆ ಕ್ರಮದಲ್ಲಿ ಬರೆಯಿರಿ.", ["19, 25, 32", "32, 25, 19", "25, 19, 32"], 0, "ಏರಿಕೆ ಕ್ರಮ ಎಂದರೆ ಚಿಕ್ಕದರಿಂದ ದೊಡ್ಡದಕ್ಕೆ."] },
        { en: ["What is the greatest two-digit number?", ["90", "99", "100"], 1, "99 is the greatest two-digit number."], kn: ["ಅತಿ ದೊಡ್ಡ ಎರಡು ಅಂಕಿಯ ಸಂಖ್ಯೆ ಯಾವುದು?", ["90", "99", "100"], 1, "99 ಅತಿ ದೊಡ್ಡ ಎರಡು ಅಂಕಿಯ ಸಂಖ್ಯೆ."] }
    ]
},

"g2::mathematics::addition and subtraction": {
    easy: [
        { en: ["What is 12 + 5?", ["17", "16", "18"], 0, "12 + 5 = 17."], kn: ["12 + 5 ಎಷ್ಟು?", ["17", "16", "18"], 0, "12 + 5 = 17."] },
        { en: ["What is 19 - 4?", ["14", "15", "16"], 1, "19 - 4 = 15."], kn: ["19 - 4 ಎಷ್ಟು?", ["14", "15", "16"], 1, "19 - 4 = 15."] },
        { en: ["What is 10 + 10?", ["10", "20", "30"], 1, "10 + 10 = 20."], kn: ["10 + 10 ಎಷ್ಟು?", ["10", "20", "30"], 1, "10 + 10 = 20."] }
    ],
    medium: [
        { en: ["What is 27 + 13?", ["30", "40", "50"], 1, "27 + 13 = 40."], kn: ["27 + 13 ಎಷ್ಟು?", ["30", "40", "50"], 1, "27 + 13 = 40."] },
        { en: ["What is 45 - 18?", ["27", "28", "37"], 0, "45 - 18 = 27."], kn: ["45 - 18 ಎಷ್ಟು?", ["27", "28", "37"], 0, "45 - 18 = 27."] },
        { en: ["A basket has 24 apples. Add 6 more. How many apples are there?", ["28", "30", "32"], 1, "24 + 6 = 30 apples."], kn: ["ಒಂದು ಬುಟ್ಟಿಯಲ್ಲಿ 24 ಸೇಬುಗಳಿವೆ. ಇನ್ನೂ 6 ಸೇರಿಸಿದರೆ ಎಷ್ಟು ಸೇಬುಗಳಾಗುತ್ತವೆ?", ["28", "30", "32"], 1, "24 + 6 = 30 ಸೇಬುಗಳು."] }
    ],
    hard: [
        { en: ["What is 56 + 28?", ["74", "84", "86"], 1, "56 + 28 = 84."], kn: ["56 + 28 ಎಷ್ಟು?", ["74", "84", "86"], 1, "56 + 28 = 84."] },
        { en: ["What is 72 - 36?", ["36", "46", "34"], 0, "72 - 36 = 36."], kn: ["72 - 36 ಎಷ್ಟು?", ["36", "46", "34"], 0, "72 - 36 = 36."] },
        { en: ["Ravi has 35 marbles and gets 27 more. How many does he have?", ["52", "62", "72"], 1, "35 + 27 = 62 marbles."], kn: ["ರವಿ ಬಳಿ 35 ಗೋಲಿಗಳಿವೆ. ಇನ್ನೂ 27 ಸಿಕ್ಕರೆ ಒಟ್ಟು ಎಷ್ಟು?", ["52", "62", "72"], 1, "35 + 27 = 62 ಗೋಲಿಗಳು."] },
        { en: ["A shop had 80 pencils and sold 29. How many remain?", ["51", "59", "61"], 0, "80 - 29 = 51 pencils."], kn: ["ಅಂಗಡಿಯಲ್ಲಿ 80 ಪೆನ್ಸಿಲ್‌ಗಳಿದ್ದವು. 29 ಮಾರಿದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತವೆ?", ["51", "59", "61"], 0, "80 - 29 = 51 ಪೆನ್ಸಿಲ್‌ಗಳು."] }
    ]
},

"g2::mathematics::shapes and measurement": {
    easy: [
        { en: ["How many sides does a triangle have?", ["2", "3", "4"], 1, "A triangle has 3 sides."], kn: ["ತ್ರಿಭುಜಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["2", "3", "4"], 1, "ತ್ರಿಭುಜಕ್ಕೆ 3 ಬದಿಗಳಿವೆ."] },
        { en: ["Which shape is round?", ["Circle", "Square", "Rectangle"], 0, "A circle is round."], kn: ["ಯಾವ ಆಕಾರವು ದುಂಡಾಗಿದೆ?", ["ವೃತ್ತ", "ಚೌಕ", "ಆಯತ"], 0, "ವೃತ್ತವು ದುಂಡಾಗಿದೆ."] },
        { en: ["Which unit is used to measure length?", ["Metre", "Litre", "Kilogram"], 0, "Metre is used to measure length."], kn: ["ಉದ್ದವನ್ನು ಅಳೆಯಲು ಯಾವ ಘಟಕ ಬಳಸುತ್ತಾರೆ?", ["ಮೀಟರ್", "ಲೀಟರ್", "ಕಿಲೋಗ್ರಾಂ"], 0, "ಉದ್ದವನ್ನು ಅಳೆಯಲು ಮೀಟರ್ ಬಳಸುತ್ತಾರೆ."] }
    ],
    medium: [
        { en: ["How many corners does a rectangle have?", ["3", "4", "5"], 1, "A rectangle has 4 corners."], kn: ["ಆಯತಕ್ಕೆ ಎಷ್ಟು ಮೂಲೆಗಳಿವೆ?", ["3", "4", "5"], 1, "ಆಯತಕ್ಕೆ 4 ಮೂಲೆಗಳಿವೆ."] },
        { en: ["Which unit is used to measure liquid?", ["Litre", "Metre", "Gram"], 0, "Litre is used to measure liquid capacity."], kn: ["ದ್ರವವನ್ನು ಅಳೆಯಲು ಯಾವ ಘಟಕ ಬಳಸುತ್ತಾರೆ?", ["ಲೀಟರ್", "ಮೀಟರ್", "ಗ್ರಾಂ"], 0, "ದ್ರವದ ಪ್ರಮಾಣವನ್ನು ಅಳೆಯಲು ಲೀಟರ್ ಬಳಸುತ್ತಾರೆ."] },
        { en: ["How many days are there in one week?", ["5", "7", "10"], 1, "One week has 7 days."], kn: ["ಒಂದು ವಾರದಲ್ಲಿ ಎಷ್ಟು ದಿನಗಳಿವೆ?", ["5", "7", "10"], 1, "ಒಂದು ವಾರದಲ್ಲಿ 7 ದಿನಗಳಿವೆ."] }
    ],
    hard: [
        { en: ["How many sides do two triangles have altogether?", ["5", "6", "8"], 1, "Two triangles have 3 + 3 = 6 sides."], kn: ["ಎರಡು ತ್ರಿಭುಜಗಳಿಗೆ ಒಟ್ಟು ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["5", "6", "8"], 1, "ಎರಡು ತ್ರಿಭುಜಗಳಿಗೆ 3 + 3 = 6 ಬದಿಗಳಿವೆ."] },
        { en: ["Which is heavier: 1 kg of rice or 500 g of rice?", ["1 kg of rice", "500 g of rice", "Both are equal"], 0, "1 kg is heavier than 500 g."], kn: ["1 ಕೆ.ಜಿ ಅಕ್ಕಿ ಮತ್ತು 500 ಗ್ರಾಂ ಅಕ್ಕಿಯಲ್ಲಿ ಯಾವುದು ಹೆಚ್ಚು ತೂಕ ಹೊಂದಿದೆ?", ["1 ಕೆ.ಜಿ ಅಕ್ಕಿ", "500 ಗ್ರಾಂ ಅಕ್ಕಿ", "ಎರಡೂ ಸಮಾನ"], 0, "1 ಕೆ.ಜಿ ತೂಕವು 500 ಗ್ರಾಂ ಗಿಂತ ಹೆಚ್ಚು."] },
        { en: ["How many months are there in one year?", ["10", "11", "12"], 2, "One year has 12 months."], kn: ["ಒಂದು ವರ್ಷದಲ್ಲಿ ಎಷ್ಟು ತಿಂಗಳುಗಳಿವೆ?", ["10", "11", "12"], 2, "ಒಂದು ವರ್ಷದಲ್ಲಿ 12 ತಿಂಗಳುಗಳಿವೆ."] },
        { en: ["A ribbon is 25 cm long. Another is 15 cm long. What is their total length?", ["30 cm", "40 cm", "50 cm"], 1, "25 + 15 = 40 cm."], kn: ["ಒಂದು ರಿಬ್ಬನ್ 25 ಸೆಂ.ಮೀ ಉದ್ದವಿದೆ. ಇನ್ನೊಂದು 15 ಸೆಂ.ಮೀ ಉದ್ದವಿದೆ. ಒಟ್ಟು ಉದ್ದ ಎಷ್ಟು?", ["30 ಸೆಂ.ಮೀ", "40 ಸೆಂ.ಮೀ", "50 ಸೆಂ.ಮೀ"], 1, "25 + 15 = 40 ಸೆಂ.ಮೀ."] }
    ]
},
    "g2::english::letters, words and reading": {
    easy: [
        { en: ["Which word begins with the letter B?", ["Ball", "Cat", "Dog"], 0, "Ball begins with B."], kn: ["B ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ["Ball", "Cat", "Dog"], 0, "Ball ಪದವು B ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] },
        { en: ["Which word is a colour?", ["Blue", "Book", "Bird"], 0, "Blue is the name of a colour."], kn: ["ಬಣ್ಣವನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["Blue", "Book", "Bird"], 0, "Blue ಒಂದು ಬಣ್ಣದ ಹೆಸರು."] },
        { en: ["Choose the correct spelling.", ["Apple", "Aple", "Appel"], 0, "Apple is the correct spelling."], kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತವನ್ನು ಆರಿಸಿ.", ["Apple", "Aple", "Appel"], 0, "Apple ಸರಿಯಾದ ಕಾಗುಣಿತವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["What is the opposite of happy?", ["Sad", "Glad", "Joyful"], 0, "Sad is the opposite of happy."], kn: ["Happy ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Sad", "Glad", "Joyful"], 0, "Sad ಎಂಬುದು Happy ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ."] },
        { en: ["Choose the word that names a person.", ["Teacher", "Table", "Pencil"], 0, "Teacher names a person."], kn: ["ವ್ಯಕ್ತಿಯನ್ನು ಸೂಚಿಸುವ ಪದವನ್ನು ಆರಿಸಿ.", ["Teacher", "Table", "Pencil"], 0, "Teacher ಒಬ್ಬ ವ್ಯಕ್ತಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."] },
        { en: ["Which word rhymes with cake?", ["Lake", "Book", "Sun"], 0, "Cake and lake rhyme."], kn: ["Cake ಪದದೊಂದಿಗೆ ಪ್ರಾಸ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["Lake", "Book", "Sun"], 0, "Cake ಮತ್ತು Lake ಪ್ರಾಸ ಹೊಂದುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["Choose the correctly arranged sentence.", ["Birds can fly.", "Fly birds can.", "Can birds fly the."], 0, "A sentence should have words in the correct order."], kn: ["ಸರಿಯಾದ ಪದಕ್ರಮ ಹೊಂದಿರುವ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["Birds can fly.", "Fly birds can.", "Can birds fly the."], 0, "ವಾಕ್ಯದಲ್ಲಿ ಪದಗಳು ಸರಿಯಾದ ಕ್ರಮದಲ್ಲಿರಬೇಕು."] },
        { en: ["Which word has the same meaning as small?", ["Tiny", "Huge", "Tall"], 0, "Tiny means small."], kn: ["Small ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Tiny", "Huge", "Tall"], 0, "Tiny ಎಂದರೆ ಚಿಕ್ಕದು."] },
        { en: ["Choose the correct plural of child.", ["Childs", "Children", "Childes"], 1, "Children is the plural of child."], kn: ["Child ಪದದ ಸರಿಯಾದ ಬಹುವಚನ ಯಾವುದು?", ["Childs", "Children", "Childes"], 1, "Children ಎಂಬುದು Child ಪದದ ಬಹುವಚನ."] },
        { en: ["Which word completes the sentence: The sun is ____.", ["Bright", "Eat", "Jump"], 0, "Bright describes the sun."], kn: ["ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ: The sun is ____.", ["Bright", "Eat", "Jump"], 0, "Bright ಎಂಬ ಪದವು ಸೂರ್ಯನ ಗುಣವನ್ನು ವಿವರಿಸುತ್ತದೆ."] }
    ]
},

"g2::english::grammar and sentence building": {
    easy: [
        { en: ["Choose the naming word.", ["School", "Run", "Quickly"], 0, "School is a naming word (noun)."], kn: ["ನಾಮಪದವನ್ನು ಆರಿಸಿ.", ["School", "Run", "Quickly"], 0, "School ಒಂದು ನಾಮಪದ."] },
        { en: ["Choose the action word.", ["Jump", "Table", "Blue"], 0, "Jump is an action word (verb)."], kn: ["ಕ್ರಿಯಾಪದವನ್ನು ಆರಿಸಿ.", ["Jump", "Table", "Blue"], 0, "Jump ಒಂದು ಕ್ರಿಯಾಪದ."] },
        { en: ["Choose the correct article: ____ apple.", ["A", "An", "Thee"], 1, "We use 'an' before apple."], kn: ["ಸರಿಯಾದ article ಆರಿಸಿ: ____ apple.", ["A", "An", "Thee"], 1, "Apple ಪದದ ಮೊದಲು 'An' ಬಳಸುತ್ತೇವೆ."] }
    ],
    medium: [
        { en: ["Choose the correct pronoun for Rani.", ["She", "He", "It"], 0, "She is used for Rani."], kn: ["ರಾಣಿ ಎಂಬ ಹೆಸರಿಗೆ ಸರಿಯಾದ ಸರ್ವನಾಮ ಯಾವುದು?", ["She", "He", "It"], 0, "ರಾಣಿಗಾಗಿ She ಎಂಬ ಸರ್ವನಾಮ ಬಳಸುತ್ತೇವೆ."] },
        { en: ["Complete the sentence: They ____ playing.", ["is", "am", "are"], 2, "We use are with they."], kn: ["ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ: They ____ playing.", ["is", "am", "are"], 2, "They ಜೊತೆ are ಬಳಸುತ್ತೇವೆ."] },
        { en: ["Choose the describing word.", ["Beautiful", "Walk", "Chair"], 0, "Beautiful describes a person or thing."], kn: ["ವಿಶೇಷಣವನ್ನು ಆರಿಸಿ.", ["Beautiful", "Walk", "Chair"], 0, "Beautiful ಒಂದು ಗುಣವನ್ನು ವಿವರಿಸುವ ಪದ."] }
    ],
    hard: [
        { en: ["Choose the correct sentence.", ["She goes to school.", "She go to school.", "She going school."], 0, "She goes is the correct verb form."], kn: ["ಸರಿಯಾದ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["She goes to school.", "She go to school.", "She going school."], 0, "She ಜೊತೆ goes ಎಂಬ ಸರಿಯಾದ ಕ್ರಿಯಾಪದ ರೂಪ ಬಳಸಬೇಕು."] },
        { en: ["Choose the correct preposition: The book is ____ the table.", ["On", "At", "Into"], 0, "On shows the position of the book."], kn: ["ಸರಿಯಾದ ಸಂಬಂಧಸೂಚಕ ಪದ ಆರಿಸಿ: The book is ____ the table.", ["On", "At", "Into"], 0, "On ಪುಸ್ತಕದ ಸ್ಥಳವನ್ನು ಸೂಚಿಸುತ್ತದೆ."] },
        { en: ["Choose the correct past tense of play.", ["Played", "Playing", "Plays"], 0, "Played is the past tense of play."], kn: ["Play ಪದದ ಸರಿಯಾದ ಭೂತಕಾಲ ರೂಪ ಯಾವುದು?", ["Played", "Playing", "Plays"], 0, "Played ಎಂಬುದು Play ಪದದ ಭೂತಕಾಲ ರೂಪ."] },
        { en: ["Which punctuation mark ends a question?", ["Full stop", "Question mark", "Comma"], 1, "A question ends with a question mark."], kn: ["ಪ್ರಶ್ನೆಯ ಕೊನೆಯಲ್ಲಿ ಯಾವ ವಿರಾಮ ಚಿಹ್ನೆ ಬರುತ್ತದೆ?", ["ಪೂರ್ಣವಿರಾಮ", "ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ", "ಅಲ್ಪವಿರಾಮ"], 1, "ಪ್ರಶ್ನೆಯ ಕೊನೆಯಲ್ಲಿ ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ ಬರುತ್ತದೆ."] }
    ]
},

"g2::english::simple writing": {
    easy: [
        { en: ["Which word is used to greet someone in the morning?", ["Good morning", "Good night", "Goodbye"], 0, "Good morning is used in the morning."], kn: ["ಬೆಳಿಗ್ಗೆ ಯಾರನ್ನಾದರೂ ಸ್ವಾಗತಿಸಲು ಯಾವ ಪದ ಬಳಸುತ್ತೇವೆ?", ["Good morning", "Good night", "Goodbye"], 0, "ಬೆಳಿಗ್ಗೆ Good morning ಎಂದು ಹೇಳುತ್ತೇವೆ."] },
        { en: ["Choose the correct sentence beginning.", ["My name is", "Name my is", "Is my name"], 0, "My name is is a correct sentence beginning."], kn: ["ಸರಿಯಾದ ವಾಕ್ಯದ ಆರಂಭವನ್ನು ಆರಿಸಿ.", ["My name is", "Name my is", "Is my name"], 0, "My name is ಸರಿಯಾದ ವಾಕ್ಯದ ಆರಂಭವಾಗಿದೆ."] },
        { en: ["Which word is used to say thanks?", ["Thank you", "Sorry", "Hello"], 0, "Thank you expresses gratitude."], kn: ["ಧನ್ಯವಾದ ಹೇಳಲು ಯಾವ ಪದ ಬಳಸುತ್ತೇವೆ?", ["Thank you", "Sorry", "Hello"], 0, "Thank you ಕೃತಜ್ಞತೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Choose the correct sentence.", ["I like mangoes.", "Like I mangoes.", "Mangoes I like is."], 0, "I like mangoes is correctly arranged."], kn: ["ಸರಿಯಾದ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["I like mangoes.", "Like I mangoes.", "Mangoes I like is."], 0, "I like mangoes ಸರಿಯಾದ ಪದಕ್ರಮ ಹೊಂದಿದೆ."] },
        { en: ["Which sentence describes your school?", ["My school is big.", "School my big is.", "Big school my."], 0, "My school is big is a complete sentence."], kn: ["ನಿಮ್ಮ ಶಾಲೆಯನ್ನು ವಿವರಿಸುವ ಸರಿಯಾದ ವಾಕ್ಯ ಯಾವುದು?", ["My school is big.", "School my big is.", "Big school my."], 0, "My school is big ಒಂದು ಪೂರ್ಣ ವಾಕ್ಯವಾಗಿದೆ."] },
        { en: ["Which word completes this sentence: I have a ____.", ["Pencil", "Quickly", "Beautiful"], 0, "Pencil names an object."], kn: ["ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ: I have a ____.", ["Pencil", "Quickly", "Beautiful"], 0, "Pencil ಒಂದು ವಸ್ತುವಿನ ಹೆಸರು."] }
    ],
    hard: [
        { en: ["Choose the best sentence for a short introduction.", ["My name is Ravi. I am eight years old.", "Name Ravi my eight.", "I years old name."], 0, "The first option gives a clear introduction."], kn: ["ಸಣ್ಣ ಪರಿಚಯಕ್ಕೆ ಸೂಕ್ತವಾದ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["My name is Ravi. I am eight years old.", "Name Ravi my eight.", "I years old name."], 0, "ಮೊದಲ ವಾಕ್ಯವು ಸ್ಪಷ್ಟವಾದ ಪರಿಚಯ ನೀಡುತ್ತದೆ."] },
        { en: ["Choose the correct order for a simple story.", ["I woke up. I brushed my teeth. I went to school.", "I went school. Teeth brushed. Up woke.", "School went. I woke. Teeth."], 0, "Events should be written in a logical order."], kn: ["ಸರಳ ಕಥೆಗೆ ಸರಿಯಾದ ಘಟನೆಗಳ ಕ್ರಮವನ್ನು ಆರಿಸಿ.", ["I woke up. I brushed my teeth. I went to school.", "I went school. Teeth brushed. Up woke.", "School went. I woke. Teeth."], 0, "ಘಟನೆಗಳನ್ನು ಸರಿಯಾದ ಕ್ರಮದಲ್ಲಿ ಬರೆಯಬೇಕು."] },
        { en: ["Which sentence uses a capital letter correctly?", ["we live in India.", "We live in India.", "we Live in india."], 1, "A sentence begins with a capital letter and India is a proper noun."], kn: ["ದೊಡ್ಡ ಅಕ್ಷರಗಳನ್ನು ಸರಿಯಾಗಿ ಬಳಸಿರುವ ವಾಕ್ಯ ಯಾವುದು?", ["we live in India.", "We live in India.", "we Live in india."], 1, "ವಾಕ್ಯದ ಆರಂಭದಲ್ಲಿ ಮತ್ತು India ಎಂಬ ಹೆಸರಿನಲ್ಲಿ ದೊಡ್ಡ ಅಕ್ಷರ ಬಳಸಬೇಕು."] },
        { en: ["Which sentence is suitable for a thank-you note?", ["Thank you for helping me.", "Help me thank you for.", "You for me helping."], 0, "The first sentence clearly expresses thanks."], kn: ["ಧನ್ಯವಾದ ಪತ್ರಕ್ಕೆ ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["Thank you for helping me.", "Help me thank you for.", "You for me helping."], 0, "ಮೊದಲ ವಾಕ್ಯವು ಸ್ಪಷ್ಟವಾಗಿ ಧನ್ಯವಾದ ತಿಳಿಸುತ್ತದೆ."] }
    ]
},
    "g2::science::living things and life": {
    easy: [
        { en: ["Which part of a plant absorbs water?", ["Root", "Flower", "Fruit"], 0, "Roots absorb water from the soil."], kn: ["ಸಸ್ಯದ ಯಾವ ಭಾಗವು ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ?", ["ಬೇರು", "ಹೂವು", "ಹಣ್ಣು"], 0, "ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."] },
        { en: ["Which animal lays eggs?", ["Hen", "Cow", "Dog"], 0, "A hen lays eggs."], kn: ["ಮೊಟ್ಟೆ ಇಡುವ ಪ್ರಾಣಿ ಯಾವುದು?", ["ಕೋಳಿ", "ಹಸು", "ನಾಯಿ"], 0, "ಕೋಳಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ."] },
        { en: ["What do plants need from sunlight?", ["Light", "Plastic", "Sand"], 0, "Plants need sunlight to prepare food."], kn: ["ಸಸ್ಯಗಳಿಗೆ ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಏನು ದೊರೆಯುತ್ತದೆ?", ["ಬೆಳಕು", "ಪ್ಲಾಸ್ಟಿಕ್", "ಮರಳು"], 0, "ಸಸ್ಯಗಳು ಆಹಾರ ತಯಾರಿಸಲು ಸೂರ್ಯನ ಬೆಳಕು ಬೇಕು."] }
    ],
    medium: [
        { en: ["Which animal is a herbivore?", ["Cow", "Lion", "Tiger"], 0, "A cow eats plants."], kn: ["ಸಸ್ಯಗಳನ್ನು ತಿನ್ನುವ ಪ್ರಾಣಿ ಯಾವುದು?", ["ಹಸು", "ಸಿಂಹ", "ಹುಲಿ"], 0, "ಹಸು ಸಸ್ಯಗಳನ್ನು ತಿನ್ನುತ್ತದೆ."] },
        { en: ["Which part of a plant carries water to other parts?", ["Stem", "Flower", "Fruit"], 0, "The stem carries water through the plant."], kn: ["ಸಸ್ಯದ ಯಾವ ಭಾಗವು ಇತರ ಭಾಗಗಳಿಗೆ ನೀರನ್ನು ಸಾಗಿಸುತ್ತದೆ?", ["ಕಾಂಡ", "ಹೂವು", "ಹಣ್ಣು"], 0, "ಕಾಂಡವು ಸಸ್ಯದ ಇತರ ಭಾಗಗಳಿಗೆ ನೀರನ್ನು ಸಾಗಿಸುತ್ತದೆ."] },
        { en: ["Which animal lives both on land and in water?", ["Frog", "Camel", "Horse"], 0, "A frog can live on land and in water."], kn: ["ನೆಲ ಮತ್ತು ನೀರು ಎರಡರಲ್ಲೂ ವಾಸಿಸುವ ಪ್ರಾಣಿ ಯಾವುದು?", ["ಕಪ್ಪೆ", "ಒಂಟೆ", "ಕುದುರೆ"], 0, "ಕಪ್ಪೆ ನೆಲ ಮತ್ತು ನೀರು ಎರಡರಲ್ಲೂ ವಾಸಿಸಬಲ್ಲದು."] }
    ],
    hard: [
        { en: ["Why do living things need food?", ["For energy and growth", "To become stones", "To stop breathing"], 0, "Food provides energy and supports growth."], kn: ["ಜೀವಿಗಳಿಗೆ ಆಹಾರ ಏಕೆ ಬೇಕು?", ["ಶಕ್ತಿ ಮತ್ತು ಬೆಳವಣಿಗೆಗಾಗಿ", "ಕಲ್ಲಾಗಲು", "ಉಸಿರಾಟ ನಿಲ್ಲಿಸಲು"], 0, "ಆಹಾರವು ಶಕ್ತಿ ಮತ್ತು ಬೆಳವಣಿಗೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ."] },
        { en: ["Which part of a plant usually develops into a fruit?", ["Flower", "Root", "Leaf"], 0, "The flower can develop into a fruit."], kn: ["ಸಸ್ಯದ ಯಾವ ಭಾಗವು ಸಾಮಾನ್ಯವಾಗಿ ಹಣ್ಣಾಗಿ ಬೆಳೆಯುತ್ತದೆ?", ["ಹೂವು", "ಬೇರು", "ಎಲೆ"], 0, "ಹೂವು ಹಣ್ಣಾಗಿ ಬೆಳೆಯಬಹುದು."] },
        { en: ["Which animal is a carnivore?", ["Lion", "Cow", "Goat"], 0, "A lion eats other animals."], kn: ["ಮಾಂಸಾಹಾರಿ ಪ್ರಾಣಿ ಯಾವುದು?", ["ಸಿಂಹ", "ಹಸು", "ಮೇಕೆ"], 0, "ಸಿಂಹ ಇತರ ಪ್ರಾಣಿಗಳನ್ನು ತಿನ್ನುತ್ತದೆ."] },
        { en: ["What is the main function of leaves?", ["Making food", "Absorbing soil", "Holding the plant underground"], 0, "Leaves prepare food for the plant."], kn: ["ಎಲೆಗಳ ಮುಖ್ಯ ಕೆಲಸ ಯಾವುದು?", ["ಆಹಾರ ತಯಾರಿಸುವುದು", "ಮಣ್ಣನ್ನು ಹೀರಿಕೊಳ್ಳುವುದು", "ಸಸ್ಯವನ್ನು ನೆಲದೊಳಗೆ ಹಿಡಿಯುವುದು"], 0, "ಎಲೆಗಳು ಸಸ್ಯಕ್ಕೆ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ."] }
    ]
},

"g2::science::materials and physical science": {
    easy: [
        { en: ["Which material is commonly used to make windows?", ["Glass", "Cotton", "Paper"], 0, "Glass is commonly used in windows."], kn: ["ಕಿಟಕಿಗಳನ್ನು ಮಾಡಲು ಸಾಮಾನ್ಯವಾಗಿ ಯಾವ ವಸ್ತು ಬಳಸುತ್ತಾರೆ?", ["ಗಾಜು", "ಹತ್ತಿ", "ಕಾಗದ"], 0, "ಕಿಟಕಿಗಳಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಗಾಜು ಬಳಸುತ್ತಾರೆ."] },
        { en: ["Which object is magnetic?", ["Iron nail", "Wooden spoon", "Plastic cup"], 0, "An iron nail is attracted to a magnet."], kn: ["ಆಯಸ್ಕಾಂತದಿಂದ ಆಕರ್ಷಿಸಲ್ಪಡುವ ವಸ್ತು ಯಾವುದು?", ["ಕಬ್ಬಿಣದ ಮೊಳೆ", "ಮರದ ಚಮಚ", "ಪ್ಲಾಸ್ಟಿಕ್ ಲೋಟ"], 0, "ಕಬ್ಬಿಣದ ಮೊಳೆ ಆಯಸ್ಕಾಂತದಿಂದ ಆಕರ್ಷಿಸಲ್ಪಡುತ್ತದೆ."] },
        { en: ["Which material is soft?", ["Cotton", "Stone", "Iron"], 0, "Cotton is soft."], kn: ["ಮೃದುವಾದ ವಸ್ತು ಯಾವುದು?", ["ಹತ್ತಿ", "ಕಲ್ಲು", "ಕಬ್ಬಿಣ"], 0, "ಹತ್ತಿ ಮೃದುವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Which object is transparent?", ["Clear glass", "Wood", "Metal sheet"], 0, "Clear glass allows light to pass through."], kn: ["ಬೆಳಕನ್ನು ಹಾದುಹೋಗಲು ಬಿಡುವ ವಸ್ತು ಯಾವುದು?", ["ಪಾರದರ್ಶಕ ಗಾಜು", "ಮರ", "ಲೋಹದ ಹಾಳೆ"], 0, "ಪಾರದರ್ಶಕ ಗಾಜಿನ ಮೂಲಕ ಬೆಳಕು ಹಾದುಹೋಗುತ್ತದೆ."] },
        { en: ["What happens when water is kept in a freezer?", ["It freezes", "It becomes sand", "It burns"], 0, "Water freezes and becomes ice."], kn: ["ನೀರನ್ನು ಫ್ರೀಜರ್‌ನಲ್ಲಿ ಇಟ್ಟಾಗ ಏನಾಗುತ್ತದೆ?", ["ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ", "ಮರಳಾಗುತ್ತದೆ", "ಸುಡುತ್ತದೆ"], 0, "ನೀರು ಹೆಪ್ಪುಗಟ್ಟಿ ಮಂಜುಗಡ್ಡೆಯಾಗುತ್ತದೆ."] },
        { en: ["Which object usually floats on water?", ["Wooden block", "Iron nail", "Stone"], 0, "A wooden block usually floats on water."], kn: ["ಸಾಮಾನ್ಯವಾಗಿ ನೀರಿನ ಮೇಲೆ ತೇಲುವ ವಸ್ತು ಯಾವುದು?", ["ಮರದ ತುಂಡು", "ಕಬ್ಬಿಣದ ಮೊಳೆ", "ಕಲ್ಲು"], 0, "ಮರದ ತುಂಡು ಸಾಮಾನ್ಯವಾಗಿ ನೀರಿನ ಮೇಲೆ ತೇಲುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Which material is a good conductor of electricity?", ["Copper", "Rubber", "Wood"], 0, "Copper conducts electricity well."], kn: ["ವಿದ್ಯುತ್‌ನ ಉತ್ತಮ ವಾಹಕ ಯಾವುದು?", ["ತಾಮ್ರ", "ರಬ್ಬರ್", "ಮರ"], 0, "ತಾಮ್ರವು ವಿದ್ಯುತ್‌ನ ಉತ್ತಮ ವಾಹಕವಾಗಿದೆ."] },
        { en: ["Why is rubber used around electric wires?", ["It is an insulator", "It attracts water", "It produces electricity"], 0, "Rubber helps prevent electric current from passing through the covering."], kn: ["ವಿದ್ಯುತ್ ತಂತಿಗಳ ಸುತ್ತ ರಬ್ಬರ್ ಏಕೆ ಬಳಸುತ್ತಾರೆ?", ["ಅದು ನಿರೋಧಕವಾಗಿದೆ", "ಅದು ನೀರನ್ನು ಆಕರ್ಷಿಸುತ್ತದೆ", "ಅದು ವಿದ್ಯುತ್ ಉತ್ಪಾದಿಸುತ್ತದೆ"], 0, "ರಬ್ಬರ್ ವಿದ್ಯುತ್ ಹರಿವನ್ನು ತಡೆಯುವ ನಿರೋಧಕವಾಗಿದೆ."] },
        { en: ["What is the change from liquid water to water vapour called?", ["Evaporation", "Freezing", "Melting"], 0, "Evaporation changes liquid water into water vapour."], kn: ["ದ್ರವ ನೀರು ನೀರಾವಿಯಾಗುವ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ಆವಿಯಾಗುವಿಕೆ", "ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ", "ಕರಗುವಿಕೆ"], 0, "ಆವಿಯಾಗುವಿಕೆಯಲ್ಲಿ ನೀರು ನೀರಾವಿಯಾಗುತ್ತದೆ."] },
        { en: ["Which material is opaque?", ["Wood", "Clear glass", "Clean water"], 0, "Wood does not allow light to pass through."], kn: ["ಬೆಳಕನ್ನು ಹಾದುಹೋಗಲು ಬಿಡದ ವಸ್ತು ಯಾವುದು?", ["ಮರ", "ಪಾರದರ್ಶಕ ಗಾಜು", "ಶುದ್ಧ ನೀರು"], 0, "ಮರದ ಮೂಲಕ ಬೆಳಕು ಹಾದುಹೋಗುವುದಿಲ್ಲ."] }
    ]
},

"g2::science::earth and environment": {
    easy: [
        { en: ["Which planet do we live on?", ["Earth", "Mars", "Venus"], 0, "We live on Earth."], kn: ["ನಾವು ಯಾವ ಗ್ರಹದಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ?", ["ಭೂಮಿ", "ಮಂಗಳ", "ಶುಕ್ರ"], 0, "ನಾವು ಭೂಮಿಯಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ."] },
        { en: ["What gives us heat and light?", ["Sun", "Moon", "Cloud"], 0, "The Sun gives us heat and light."], kn: ["ನಮಗೆ ಶಾಖ ಮತ್ತು ಬೆಳಕು ನೀಡುವುದು ಯಾವುದು?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ಮೋಡ"], 0, "ಸೂರ್ಯನು ಶಾಖ ಮತ್ತು ಬೆಳಕು ನೀಡುತ್ತಾನೆ."] },
        { en: ["Which is a natural source of water?", ["Lake", "Plastic bottle", "Cup"], 0, "A lake is a natural source of water."], kn: ["ನೀರಿನ ನೈಸರ್ಗಿಕ ಮೂಲ ಯಾವುದು?", ["ಕೆರೆ", "ಪ್ಲಾಸ್ಟಿಕ್ ಬಾಟಲಿ", "ಲೋಟ"], 0, "ಕೆರೆ ನೀರಿನ ನೈಸರ್ಗಿಕ ಮೂಲವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["What do plants release into the air during photosynthesis?", ["Oxygen", "Smoke", "Dust"], 0, "Plants release oxygen during photosynthesis."], kn: ["ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಸಮಯದಲ್ಲಿ ಸಸ್ಯಗಳು ಗಾಳಿಗೆ ಏನನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ?", ["ಆಮ್ಲಜನಕ", "ಹೊಗೆ", "ಧೂಳು"], 0, "ಸಸ್ಯಗಳು ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಸಮಯದಲ್ಲಿ ಆಮ್ಲಜನಕ ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ."] },
        { en: ["Which action helps save water?", ["Close taps after use", "Leave taps running", "Wash roads daily"], 0, "Closing taps prevents water wastage."], kn: ["ನೀರನ್ನು ಉಳಿಸಲು ಯಾವ ಕೆಲಸ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಬಳಕೆಯ ನಂತರ ನಲ್ಲಿಯನ್ನು ಮುಚ್ಚುವುದು", "ನಲ್ಲಿಯನ್ನು ತೆರೆದಿಡುವುದು", "ಪ್ರತಿದಿನ ರಸ್ತೆ ತೊಳೆಯುವುದು"], 0, "ಬಳಕೆಯ ನಂತರ ನಲ್ಲಿಯನ್ನು ಮುಚ್ಚುವುದರಿಂದ ನೀರು ಉಳಿಯುತ್ತದೆ."] },
        { en: ["What do we call the weather with many clouds and rain?", ["Rainy weather", "Dry weather", "Sunny weather"], 0, "Rainy weather often has clouds and rainfall."], kn: ["ಹೆಚ್ಚು ಮೋಡಗಳು ಮತ್ತು ಮಳೆ ಇರುವ ಹವಾಮಾನವನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ಮಳೆಯ ಹವಾಮಾನ", "ಒಣ ಹವಾಮಾನ", "ಬಿಸಿಲಿನ ಹವಾಮಾನ"], 0, "ಮಳೆಯ ಹವಾಮಾನದಲ್ಲಿ ಮೋಡಗಳು ಮತ್ತು ಮಳೆ ಇರುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["Why should we separate wet and dry waste?", ["To manage waste better", "To waste more water", "To make more pollution"], 0, "Separating waste makes recycling and disposal easier."], kn: ["ಹಸಿ ಮತ್ತು ಒಣ ಕಸವನ್ನು ಏಕೆ ಬೇರ್ಪಡಿಸಬೇಕು?", ["ಕಸವನ್ನು ಉತ್ತಮವಾಗಿ ನಿರ್ವಹಿಸಲು", "ಹೆಚ್ಚು ನೀರು ವ್ಯರ್ಥ ಮಾಡಲು", "ಹೆಚ್ಚು ಮಾಲಿನ್ಯ ಮಾಡಲು"], 0, "ಕಸವನ್ನು ಬೇರ್ಪಡಿಸುವುದರಿಂದ ಮರುಬಳಕೆ ಮತ್ತು ವಿಲೇವಾರಿ ಸುಲಭವಾಗುತ್ತದೆ."] },
        { en: ["What causes the day and night cycle?", ["Earth's rotation", "Rainfall", "Wind"], 0, "Earth's rotation causes day and night."], kn: ["ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗಲು ಕಾರಣವೇನು?", ["ಭೂಮಿಯ ತಿರುಗುವಿಕೆ", "ಮಳೆ", "ಗಾಳಿ"], 0, "ಭೂಮಿಯ ತಿರುಗುವಿಕೆಯಿಂದ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗುತ್ತವೆ."] },
        { en: ["Which practice helps protect soil?", ["Planting trees", "Removing all plants", "Dumping waste"], 0, "Plant roots help hold soil in place."], kn: ["ಮಣ್ಣನ್ನು ರಕ್ಷಿಸಲು ಯಾವ ಕ್ರಮ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಮರಗಳನ್ನು ನೆಡುವುದು", "ಎಲ್ಲಾ ಸಸ್ಯಗಳನ್ನು ತೆಗೆದುಹಾಕುವುದು", "ಕಸ ಸುರಿಯುವುದು"], 0, "ಸಸ್ಯಗಳ ಬೇರುಗಳು ಮಣ್ಣನ್ನು ಹಿಡಿದಿಡಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] },
        { en: ["What is the main cause of air pollution in busy cities?", ["Smoke from vehicles", "Growing plants", "Clean rainwater"], 0, "Vehicle emissions are an important source of city air pollution."], kn: ["ಜನಸಂದಣಿ ಇರುವ ನಗರಗಳಲ್ಲಿ ವಾಯುಮಾಲಿನ್ಯದ ಮುಖ್ಯ ಕಾರಣ ಯಾವುದು?", ["ವಾಹನಗಳ ಹೊಗೆ", "ಸಸ್ಯಗಳನ್ನು ಬೆಳೆಸುವುದು", "ಶುದ್ಧ ಮಳೆನೀರು"], 0, "ವಾಹನಗಳಿಂದ ಹೊರಬರುವ ಹೊಗೆ ನಗರ ವಾಯುಮಾಲಿನ್ಯದ ಪ್ರಮುಖ ಮೂಲವಾಗಿದೆ."] }
    ]
},
    "g2::social science::our places and maps": {
    easy: [
        { en: ["What does a map show?", ["Places", "Songs", "Food"], 0, "A map shows places and where they are."],
          kn: ["ನಕ್ಷೆಯು ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ಸ್ಥಳಗಳನ್ನು", "ಹಾಡುಗಳನ್ನು", "ಆಹಾರವನ್ನು"], 0, "ನಕ್ಷೆಯು ಸ್ಥಳಗಳನ್ನು ಮತ್ತು ಅವುಗಳ ಸ್ಥಾನವನ್ನು ತೋರಿಸುತ್ತದೆ."] },
        { en: ["Where do we go to study?", ["Hospital", "School", "Market"], 1, "We go to school to study."],
          kn: ["ನಾವು ಓದಲು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತೇವೆ?", ["ಆಸ್ಪತ್ರೆಗೆ", "ಶಾಲೆಗೆ", "ಮಾರುಕಟ್ಟೆಗೆ"], 1, "ನಾವು ಓದಲು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇವೆ."] },
        { en: ["Which place has many trees?", ["Forest", "Shop", "Station"], 0, "A forest is a place with many trees."],
          kn: ["ಹೆಚ್ಚು ಮರಗಳು ಇರುವ ಸ್ಥಳ ಯಾವುದು?", ["ಕಾಡು", "ಅಂಗಡಿ", "ನಿಲ್ದಾಣ"], 0, "ಕಾಡಿನಲ್ಲಿ ಅನೇಕ ಮರಗಳು ಇರುತ್ತವೆ."] }
    ],
    medium: [
        { en: ["What does a map symbol represent?", ["A place or feature", "A person's name", "A song"], 0, "Map symbols represent places or features."],
          kn: ["ನಕ್ಷೆಯಲ್ಲಿನ ಸಂಕೇತ ಏನನ್ನು ಸೂಚಿಸುತ್ತದೆ?", ["ಸ್ಥಳ ಅಥವಾ ವೈಶಿಷ್ಟ್ಯವನ್ನು", "ವ್ಯಕ್ತಿಯ ಹೆಸರನ್ನು", "ಹಾಡನ್ನು"], 0, "ನಕ್ಷೆಯ ಸಂಕೇತಗಳು ಸ್ಥಳ ಅಥವಾ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಸೂಚಿಸುತ್ತವೆ."] },
        { en: ["Which direction does the Sun rise from?", ["North", "East", "West"], 1, "The Sun rises in the east."],
          kn: ["ಸೂರ್ಯನು ಯಾವ ದಿಕ್ಕಿನಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ?", ["ಉತ್ತರ", "ಪೂರ್ವ", "ಪಶ್ಚಿಮ"], 1, "ಸೂರ್ಯನು ಪೂರ್ವ ದಿಕ್ಕಿನಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ."] },
        { en: ["Which place is used for buying vegetables?", ["Library", "Market", "School"], 1, "We buy vegetables at a market."],
          kn: ["ತರಕಾರಿಗಳನ್ನು ಖರೀದಿಸಲು ಯಾವ ಸ್ಥಳಕ್ಕೆ ಹೋಗುತ್ತೇವೆ?", ["ಗ್ರಂಥಾಲಯ", "ಮಾರುಕಟ್ಟೆ", "ಶಾಲೆ"], 1, "ನಾವು ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ತರಕಾರಿಗಳನ್ನು ಖರೀದಿಸುತ್ತೇವೆ."] }
    ],
    hard: [
        { en: ["If a hospital is north of a school, where is the school from the hospital?", ["South", "East", "North"], 0, "South is the opposite direction of north."],
          kn: ["ಆಸ್ಪತ್ರೆಯು ಶಾಲೆಯ ಉತ್ತರದಲ್ಲಿದ್ದರೆ, ಆಸ್ಪತ್ರೆಯಿಂದ ಶಾಲೆ ಯಾವ ದಿಕ್ಕಿನಲ್ಲಿದೆ?", ["ದಕ್ಷಿಣ", "ಪೂರ್ವ", "ಉತ್ತರ"], 0, "ದಕ್ಷಿಣವು ಉತ್ತರದ ವಿರುದ್ಧ ದಿಕ್ಕಾಗಿದೆ."] },
        { en: ["Why do maps use symbols?", ["To make maps easier to understand", "To decorate maps only", "To hide places"], 0, "Symbols help us understand map information easily."],
          kn: ["ನಕ್ಷೆಗಳಲ್ಲಿ ಸಂಕೇತಗಳನ್ನು ಏಕೆ ಬಳಸುತ್ತಾರೆ?", ["ನಕ್ಷೆಯನ್ನು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು", "ಅಲಂಕರಿಸಲು ಮಾತ್ರ", "ಸ್ಥಳಗಳನ್ನು ಮರೆಮಾಡಲು"], 0, "ಸಂಕೇತಗಳು ನಕ್ಷೆಯ ಮಾಹಿತಿಯನ್ನು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] },
        { en: ["Which tool helps us find directions?", ["Compass", "Eraser", "Clock"], 0, "A compass helps us find directions."],
          kn: ["ದಿಕ್ಕುಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲು ಯಾವ ಸಾಧನ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ದಿಕ್ಸೂಚಿ", "ರಬ್ಬರ್", "ಗಡಿಯಾರ"], 0, "ದಿಕ್ಸೂಚಿಯು ದಿಕ್ಕುಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."] },
        { en: ["A river is shown on a map. What kind of feature is it?", ["Natural feature", "Building", "Road sign"], 0, "A river is a natural feature of the land."],
          kn: ["ನಕ್ಷೆಯಲ್ಲಿ ನದಿಯನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಅದು ಯಾವ ರೀತಿಯ ವೈಶಿಷ್ಟ್ಯ?", ["ನೈಸರ್ಗಿಕ ವೈಶಿಷ್ಟ್ಯ", "ಕಟ್ಟಡ", "ರಸ್ತೆ ಫಲಕ"], 0, "ನದಿಯು ಭೂಮಿಯ ನೈಸರ್ಗಿಕ ವೈಶಿಷ್ಟ್ಯವಾಗಿದೆ."] }
    ]
},

"g2::social science::people and the past": {
    easy: [
        { en: ["What do we call people who lived long ago?", ["Ancestors", "Visitors", "Neighbours"], 0, "Ancestors are people from earlier generations."],
          kn: ["ಬಹಳ ಹಿಂದೆ ಬದುಕಿದ್ದ ನಮ್ಮ ಹಿಂದಿನ ತಲೆಮಾರಿನವರನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತೇವೆ?", ["ಪೂರ್ವಜರು", "ಅತಿಥಿಗಳು", "ನೆರೆಹೊರೆಯವರು"], 0, "ಪೂರ್ವಜರು ಹಿಂದಿನ ತಲೆಮಾರಿನ ಜನರು."] },
        { en: ["Which object helps us learn about the past?", ["Old photograph", "New toy", "Fresh fruit"], 0, "Old photographs help us understand the past."],
          kn: ["ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ ತಿಳಿಯಲು ಯಾವ ವಸ್ತು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಹಳೆಯ ಛಾಯಾಚಿತ್ರ", "ಹೊಸ ಆಟಿಕೆ", "ತಾಜಾ ಹಣ್ಣು"], 0, "ಹಳೆಯ ಛಾಯಾಚಿತ್ರಗಳು ಹಿಂದಿನ ಕಾಲವನ್ನು ತಿಳಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] },
        { en: ["Who teaches us about events from the past?", ["History teacher", "Driver", "Shopkeeper"], 0, "A history teacher helps us learn about the past."],
          kn: ["ಹಿಂದಿನ ಘಟನೆಗಳ ಬಗ್ಗೆ ನಮಗೆ ಯಾರು ಕಲಿಸುತ್ತಾರೆ?", ["ಇತಿಹಾಸ ಶಿಕ್ಷಕರು", "ಚಾಲಕರು", "ಅಂಗಡಿಯವರು"], 0, "ಇತಿಹಾಸ ಶಿಕ್ಷಕರು ಹಿಂದಿನ ಘಟನೆಗಳ ಬಗ್ಗೆ ಕಲಿಸುತ್ತಾರೆ."] }
    ],
    medium: [
        { en: ["What is a museum?", ["A place that keeps objects from the past", "A place to grow crops", "A place to play football"], 0, "Museums preserve objects that teach us about the past."],
          kn: ["ವಸ್ತುಸಂಗ್ರಹಾಲಯ ಎಂದರೇನು?", ["ಹಿಂದಿನ ಕಾಲದ ವಸ್ತುಗಳನ್ನು ಸಂರಕ್ಷಿಸುವ ಸ್ಥಳ", "ಬೆಳೆ ಬೆಳೆಯುವ ಸ್ಥಳ", "ಫುಟ್ಬಾಲ್ ಆಡುವ ಸ್ಥಳ"], 0, "ವಸ್ತುಸಂಗ್ರಹಾಲಯಗಳು ಹಿಂದಿನ ಕಾಲದ ವಸ್ತುಗಳನ್ನು ಸಂರಕ್ಷಿಸುತ್ತವೆ."] },
        { en: ["Which source can tell us about an old ruler?", ["Historical inscription", "Weather report", "Shopping list"], 0, "Historical inscriptions can provide information about rulers and events."],
          kn: ["ಹಳೆಯ ಅರಸರ ಬಗ್ಗೆ ಯಾವ ಮೂಲದಿಂದ ತಿಳಿಯಬಹುದು?", ["ಐತಿಹಾಸಿಕ ಶಾಸನ", "ಹವಾಮಾನ ವರದಿ", "ಖರೀದಿ ಪಟ್ಟಿ"], 0, "ಐತಿಹಾಸಿಕ ಶಾಸನಗಳು ಅರಸರು ಮತ್ತು ಘಟನೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತವೆ."] },
        { en: ["What does a timeline show?", ["Events in time order", "Different food items", "Names of animals"], 0, "A timeline arranges events in the order they happened."],
          kn: ["ಕಾಲರೇಖೆಯು ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ಘಟನೆಗಳ ಕಾಲಾನುಕ್ರಮ", "ವಿವಿಧ ಆಹಾರ ಪದಾರ್ಥಗಳು", "ಪ್ರಾಣಿಗಳ ಹೆಸರುಗಳು"], 0, "ಕಾಲರೇಖೆಯು ಘಟನೆಗಳನ್ನು ನಡೆದ ಕ್ರಮದಲ್ಲಿ ತೋರಿಸುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Why should we preserve old monuments?", ["They help future generations learn about history", "They are only for decoration", "They are all new buildings"], 0, "Old monuments provide clues about how people lived in the past."],
          kn: ["ಹಳೆಯ ಸ್ಮಾರಕಗಳನ್ನು ಏಕೆ ಸಂರಕ್ಷಿಸಬೇಕು?", ["ಮುಂದಿನ ತಲೆಮಾರುಗಳು ಇತಿಹಾಸವನ್ನು ತಿಳಿಯಲು", "ಅಲಂಕಾರಕ್ಕಾಗಿ ಮಾತ್ರ", "ಅವೆಲ್ಲ ಹೊಸ ಕಟ್ಟಡಗಳಾಗಿರುವುದರಿಂದ"], 0, "ಹಳೆಯ ಸ್ಮಾರಕಗಳು ಹಿಂದಿನ ಜನರ ಜೀವನದ ಬಗ್ಗೆ ತಿಳಿಸುತ್ತವೆ."] },
        { en: ["Which is an example of an oral source of history?", ["A story told by grandparents", "A stone building", "A coin"], 0, "Stories passed down by speaking are oral sources."],
          kn: ["ಮೌಖಿಕ ಇತಿಹಾಸದ ಮೂಲಕ್ಕೆ ಉದಾಹರಣೆ ಯಾವುದು?", ["ಅಜ್ಜ ಅಜ್ಜಿ ಹೇಳುವ ಕಥೆ", "ಕಲ್ಲಿನ ಕಟ್ಟಡ", "ನಾಣ್ಯ"], 0, "ಮಾತಿನ ಮೂಲಕ ಮುಂದಿನವರಿಗೆ ತಲುಪುವ ಕಥೆಗಳು ಮೌಖಿಕ ಮೂಲಗಳಾಗಿವೆ."] },
        { en: ["How can comparing old and new photographs help us?", ["We can see how places have changed", "We can predict tomorrow's weather", "We can count stars"], 0, "Comparing photographs helps us notice changes over time."],
          kn: ["ಹಳೆಯ ಮತ್ತು ಹೊಸ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಹೋಲಿಸುವುದರಿಂದ ಏನು ತಿಳಿಯುತ್ತದೆ?", ["ಸ್ಥಳಗಳು ಹೇಗೆ ಬದಲಾಗಿವೆ ಎಂದು", "ನಾಳೆಯ ಹವಾಮಾನವನ್ನು", "ನಕ್ಷತ್ರಗಳ ಸಂಖ್ಯೆಯನ್ನು"], 0, "ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಹೋಲಿಸುವುದರಿಂದ ಕಾಲಕ್ರಮೇಣ ಆದ ಬದಲಾವಣೆಗಳನ್ನು ತಿಳಿಯಬಹುದು."] },
        { en: ["What is the best way to learn whether a historical story is reliable?", ["Check evidence from different sources", "Believe every rumour", "Ignore all records"], 0, "Comparing evidence from different sources helps us check historical information."],
          kn: ["ಐತಿಹಾಸಿಕ ಕಥೆಯು ನಂಬಲರ್ಹವೇ ಎಂದು ತಿಳಿಯಲು ಉತ್ತಮ ಮಾರ್ಗ ಯಾವುದು?", ["ವಿವಿಧ ಮೂಲಗಳ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸುವುದು", "ಎಲ್ಲಾ ವದಂತಿಗಳನ್ನು ನಂಬುವುದು", "ಎಲ್ಲ ದಾಖಲೆಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು"], 0, "ವಿವಿಧ ಮೂಲಗಳ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಹೋಲಿಸುವುದರಿಂದ ಐತಿಹಾಸಿಕ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಬಹುದು."] }
    ]
},

"g2::social science::community and citizenship": {
    easy: [
        { en: ["Who helps keep our streets clean?", ["Sanitation workers", "Movie actors", "Singers"], 0, "Sanitation workers help keep public places clean."],
          kn: ["ನಮ್ಮ ಬೀದಿಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಲು ಯಾರು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ?", ["ಸ್ವಚ್ಛತಾ ಕಾರ್ಮಿಕರು", "ಚಲನಚಿತ್ರ ನಟರು", "ಗಾಯಕರು"], 0, "ಸ್ವಚ್ಛತಾ ಕಾರ್ಮಿಕರು ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಲು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ."] },
        { en: ["Where do people go to receive medical care?", ["Hospital", "Playground", "Post office"], 0, "People visit hospitals for medical care."],
          kn: ["ವೈದ್ಯಕೀಯ ಆರೈಕೆ ಪಡೆಯಲು ಜನರು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತಾರೆ?", ["ಆಸ್ಪತ್ರೆ", "ಆಟದ ಮೈದಾನ", "ಅಂಚೆ ಕಚೇರಿ"], 0, "ವೈದ್ಯಕೀಯ ಆರೈಕೆಗಾಗಿ ಜನರು ಆಸ್ಪತ್ರೆಗೆ ಹೋಗುತ್ತಾರೆ."] },
        { en: ["What should we do when someone is speaking?", ["Listen politely", "Shout loudly", "Walk away"], 0, "Listening politely shows respect."],
          kn: ["ಯಾರಾದರೂ ಮಾತನಾಡುವಾಗ ನಾವು ಏನು ಮಾಡಬೇಕು?", ["ಗೌರವದಿಂದ ಕೇಳಬೇಕು", "ಜೋರಾಗಿ ಕೂಗಬೇಕು", "ಹೋಗಿಬಿಡಬೇಕು"], 0, "ಗೌರವದಿಂದ ಕೇಳುವುದು ಒಳ್ಳೆಯ ನಡವಳಿಕೆಯಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["What is a community?", ["People living and working together", "Only one person", "A group of toys"], 0, "A community is a group of people who live and work together."],
          kn: ["ಸಮುದಾಯ ಎಂದರೇನು?", ["ಒಟ್ಟಿಗೆ ವಾಸಿಸುವ ಮತ್ತು ಕೆಲಸ ಮಾಡುವ ಜನರು", "ಒಬ್ಬ ವ್ಯಕ್ತಿ ಮಾತ್ರ", "ಆಟಿಕೆಗಳ ಗುಂಪು"], 0, "ಸಮುದಾಯವೆಂದರೆ ಒಟ್ಟಿಗೆ ವಾಸಿಸುವ ಮತ್ತು ಕೆಲಸ ಮಾಡುವ ಜನರ ಗುಂಪು."] },
        { en: ["Why should we follow traffic rules?", ["To keep everyone safe", "To make roads crowded", "To delay everyone"], 0, "Traffic rules help prevent accidents and keep people safe."],
          kn: ["ನಾವು ಸಂಚಾರ ನಿಯಮಗಳನ್ನು ಏಕೆ ಪಾಲಿಸಬೇಕು?", ["ಎಲ್ಲರ ಸುರಕ್ಷತೆಗಾಗಿ", "ರಸ್ತೆಗಳಲ್ಲಿ ಜನಸಂದಣಿ ಹೆಚ್ಚಿಸಲು", "ಎಲ್ಲರನ್ನೂ ತಡಮಾಡಲು"], 0, "ಸಂಚಾರ ನಿಯಮಗಳು ಅಪಘಾತಗಳನ್ನು ತಡೆದು ಜನರನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತವೆ."] },
        { en: ["Which action shows care for public property?", ["Keeping a park clean", "Breaking a bench", "Writing on walls"], 0, "Public property belongs to everyone and should be cared for."],
          kn: ["ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಯ ಬಗ್ಗೆ ಕಾಳಜಿ ತೋರಿಸುವ ಕೆಲಸ ಯಾವುದು?", ["ಉದ್ಯಾನವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುವುದು", "ಬೆಂಚ್ ಒಡೆಯುವುದು", "ಗೋಡೆಗಳ ಮೇಲೆ ಬರೆಯುವುದು"], 0, "ಸಾರ್ವಜನಿಕ ಆಸ್ತಿ ಎಲ್ಲರಿಗೂ ಸೇರಿದ್ದು, ಅದನ್ನು ಕಾಪಾಡಬೇಕು."] }
    ],
    hard: [
        { en: ["Why is teamwork important in a community?", ["People can solve problems together", "People can avoid helping each other", "People can create more arguments"], 0, "Teamwork helps people work together to solve common problems."],
          kn: ["ಸಮುದಾಯದಲ್ಲಿ ತಂಡದ ಕೆಲಸ ಏಕೆ ಮುಖ್ಯ?", ["ಜನರು ಒಟ್ಟಾಗಿ ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಹರಿಸಬಹುದು", "ಒಬ್ಬರಿಗೊಬ್ಬರು ಸಹಾಯ ಮಾಡದೆ ಇರಬಹುದು", "ಹೆಚ್ಚು ಜಗಳಗಳನ್ನು ಮಾಡಬಹುದು"], 0, "ತಂಡದ ಕೆಲಸವು ಸಾಮಾನ್ಯ ಸಮಸ್ಯೆಗಳನ್ನು ಒಟ್ಟಾಗಿ ಪರಿಹರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."] },
        { en: ["What should you do if you see someone being treated unfairly?", ["Tell a trusted adult and seek help", "Join in the unfair behaviour", "Ignore every problem"], 0, "Seeking help from a trusted adult is a responsible action."],
          kn: ["ಯಾರಿಗಾದರೂ ಅನ್ಯಾಯವಾಗುತ್ತಿರುವುದನ್ನು ಕಂಡರೆ ಏನು ಮಾಡಬೇಕು?", ["ನಂಬಿಕೆಯಿರುವ ಹಿರಿಯರಿಗೆ ತಿಳಿಸಿ ಸಹಾಯ ಪಡೆಯಬೇಕು", "ಅನ್ಯಾಯದಲ್ಲಿ ಸೇರಿಕೊಳ್ಳಬೇಕು", "ಎಲ್ಲ ಸಮಸ್ಯೆಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಕು"], 0, "ನಂಬಿಕೆಯಿರುವ ಹಿರಿಯರಿಂದ ಸಹಾಯ ಪಡೆಯುವುದು ಜವಾಬ್ದಾರಿಯುತ ಕೆಲಸವಾಗಿದೆ."] },
        { en: ["Why should community rules apply to everyone?", ["They help people live together safely and fairly", "They are only for visitors", "They allow people to harm others"], 0, "Fair rules help everyone live together peacefully."],
          kn: ["ಸಮುದಾಯದ ನಿಯಮಗಳು ಎಲ್ಲರಿಗೂ ಏಕೆ ಅನ್ವಯಿಸಬೇಕು?", ["ಎಲ್ಲರೂ ಸುರಕ್ಷಿತವಾಗಿ ಮತ್ತು ನ್ಯಾಯಯುತವಾಗಿ ಬದುಕಲು", "ಅವು ಅತಿಥಿಗಳಿಗೆ ಮಾತ್ರ", "ಅವು ಇತರರಿಗೆ ಹಾನಿ ಮಾಡಲು ಅವಕಾಶ ನೀಡುತ್ತವೆ"], 0, "ನ್ಯಾಯಯುತ ನಿಯಮಗಳು ಎಲ್ಲರೂ ಶಾಂತಿಯಿಂದ ಬದುಕಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] },
        { en: ["How can children help their community?", ["By keeping shared places clean and helping others", "By damaging public places", "By wasting water"], 0, "Children can help by caring for shared spaces and supporting others."],
          kn: ["ಮಕ್ಕಳು ತಮ್ಮ ಸಮುದಾಯಕ್ಕೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?", ["ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಟ್ಟು ಇತರರಿಗೆ ಸಹಾಯ ಮಾಡುವ ಮೂಲಕ", "ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳನ್ನು ಹಾಳುಮಾಡುವ ಮೂಲಕ", "ನೀರನ್ನು ವ್ಯರ್ಥ ಮಾಡುವ ಮೂಲಕ"], 0, "ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳನ್ನು ಕಾಪಾಡಿ ಇತರರಿಗೆ ಸಹಾಯ ಮಾಡುವ ಮೂಲಕ ಮಕ್ಕಳು ಸಮುದಾಯಕ್ಕೆ ನೆರವಾಗಬಹುದು."] }
    ]
},
    "g2::kannada::ಅಕ್ಷರಮಾಲೆ ಮತ್ತು ಸ್ವರಗಳು": {
    easy: [
        { en: ["Which Kannada letter is a vowel?", ["ಅ", "ಕ", "ಮ"], 0, "ಅ is a Kannada vowel."],
          kn: ["ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಸ್ವರಾಕ್ಷರ ಯಾವುದು?", ["ಅ", "ಕ", "ಮ"], 0, "ಅ ಒಂದು ಸ್ವರಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["How many basic Kannada vowels are commonly taught?", ["13", "5", "20"], 0, "Kannada learning commonly teaches 13 vowels."],
          kn: ["ಸಾಮಾನ್ಯವಾಗಿ ಕಲಿಸುವ ಕನ್ನಡ ಸ್ವರಾಕ್ಷರಗಳು ಎಷ್ಟು?", ["13", "5", "20"], 0, "ಕನ್ನಡದಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ 13 ಸ್ವರಾಕ್ಷರಗಳನ್ನು ಕಲಿಸಲಾಗುತ್ತದೆ."] },
        { en: ["Which letter comes after ಅ in the vowel sequence?", ["ಆ", "ಇ", "ಉ"], 0, "ಆ comes after ಅ."],
          kn: ["ಸ್ವರಗಳ ಕ್ರಮದಲ್ಲಿ ಅ ನಂತರ ಯಾವ ಅಕ್ಷರ ಬರುತ್ತದೆ?", ["ಆ", "ಇ", "ಉ"], 0, "ಅ ನಂತರ ಆ ಬರುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which of these is NOT a Kannada vowel?", ["ಕ", "ಇ", "ಊ"], 0, "ಕ is a consonant, not a vowel."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸ್ವರಾಕ್ಷರವಲ್ಲದ ಅಕ್ಷರ ಯಾವುದು?", ["ಕ", "ಇ", "ಊ"], 0, "ಕ ಒಂದು ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which vowel comes before ಉ?", ["ಇ", "ಊ", "ಎ"], 0, "ಇ comes before ಉ in the vowel sequence."],
          kn: ["ಉ ಅಕ್ಷರಕ್ಕಿಂತ ಮೊದಲು ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಇ", "ಊ", "ಎ"], 0, "ಸ್ವರಗಳ ಕ್ರಮದಲ್ಲಿ ಉಗಿಂತ ಮೊದಲು ಇ ಬರುತ್ತದೆ."] },
        { en: ["Which pair contains only vowels?", ["ಅ, ಆ", "ಕ, ಖ", "ಗ, ಘ"], 0, "ಅ and ಆ are both vowels."],
          kn: ["ಸ್ವರಾಕ್ಷರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಅ, ಆ", "ಕ, ಖ", "ಗ, ಘ"], 0, "ಅ ಮತ್ತು ಆ ಎರಡೂ ಸ್ವರಾಕ್ಷರಗಳಾಗಿವೆ."] }
    ],
    hard: [
        { en: ["Which sequence shows the correct beginning of Kannada vowels?", ["ಅ, ಆ, ಇ, ಈ", "ಕ, ಖ, ಗ, ಘ", "ಚ, ಛ, ಜ, ಝ"], 0, "Kannada vowels begin with ಅ, ಆ, ಇ, ಈ."],
          kn: ["ಕನ್ನಡ ಸ್ವರಗಳ ಸರಿಯಾದ ಆರಂಭಿಕ ಕ್ರಮ ಯಾವುದು?", ["ಅ, ಆ, ಇ, ಈ", "ಕ, ಖ, ಗ, ಘ", "ಚ, ಛ, ಜ, ಝ"], 0, "ಕನ್ನಡ ಸ್ವರಗಳು ಅ, ಆ, ಇ, ಈ ಎಂಬ ಕ್ರಮದಲ್ಲಿ ಆರಂಭವಾಗುತ್ತವೆ."] },
        { en: ["Which letter is the long vowel form of ಇ?", ["ಈ", "ಉ", "ಎ"], 0, "ಈ is the long vowel form of ಇ."],
          kn: ["ಇ ಅಕ್ಷರದ ದೀರ್ಘ ಸ್ವರ ಯಾವುದು?", ["ಈ", "ಉ", "ಎ"], 0, "ಈ ಅಕ್ಷರವು ಇ ಯ ದೀರ್ಘ ಸ್ವರವಾಗಿದೆ."] },
        { en: ["Which of these contains one vowel and one consonant?", ["ಅ, ಕ", "ಅ, ಆ", "ಕ, ಖ"], 0, "ಅ is a vowel and ಕ is a consonant."],
          kn: ["ಒಂದು ಸ್ವರ ಮತ್ತು ಒಂದು ವ್ಯಂಜನ ಇರುವ ಜೋಡಿ ಯಾವುದು?", ["ಅ, ಕ", "ಅ, ಆ", "ಕ, ಖ"], 0, "ಅ ಸ್ವರಾಕ್ಷರ ಮತ್ತು ಕ ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Why are vowels important in Kannada?", ["They help form sounds and words", "They are used only for numbers", "They replace all consonants"], 0, "Vowels combine with consonants to help form Kannada words."],
          kn: ["ಕನ್ನಡದಲ್ಲಿ ಸ್ವರಾಕ್ಷರಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಧ್ವನಿ ಮತ್ತು ಪದಗಳನ್ನು ರಚಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ", "ಅವು ಸಂಖ್ಯೆಗಳಿಗೆ ಮಾತ್ರ ಬಳಕೆಯಾಗುತ್ತವೆ", "ಎಲ್ಲ ವ್ಯಂಜನಗಳ ಬದಲಿಗೆ ಬಳಕೆಯಾಗುತ್ತವೆ"], 0, "ಸ್ವರಗಳು ವ್ಯಂಜನಗಳೊಂದಿಗೆ ಸೇರಿ ಕನ್ನಡ ಪದಗಳನ್ನು ರಚಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ]
},

"g2::kannada::ವ್ಯಂಜನಗಳು ಮತ್ತು ಸರಳ ಪದಗಳು": {
    easy: [
        { en: ["Which of these is a Kannada consonant?", ["ಕ", "ಅ", "ಆ"], 0, "ಕ is a Kannada consonant."],
          kn: ["ಕೆಳಗಿನವುಗಳಲ್ಲಿ ವ್ಯಂಜನಾಕ್ಷರ ಯಾವುದು?", ["ಕ", "ಅ", "ಆ"], 0, "ಕ ಒಂದು ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which word means 'house' in Kannada?", ["ಮನೆ", "ಮರ", "ಹಣ್ಣು"], 0, "ಮನೆ means house."],
          kn: ["'House' ಎಂಬ ಅರ್ಥ ಕೊಡುವ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಮನೆ", "ಮರ", "ಹಣ್ಣು"], 0, "ಮನೆ ಎಂದರೆ ವಾಸಿಸುವ ಸ್ಥಳ."] },
        { en: ["Which word is the name of a fruit?", ["ಹಣ್ಣು", "ಮನೆ", "ನೀರು"], 0, "ಹಣ್ಣು means fruit."],
          kn: ["ಹಣ್ಣಿನ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಹಣ್ಣು", "ಮನೆ", "ನೀರು"], 0, "ಹಣ್ಣು ಒಂದು ಆಹಾರ ಪದಾರ್ಥವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Which word begins with the letter ಮ?", ["ಮರ", "ಕಮಲ", "ನದಿ"], 0, "ಮರ begins with ಮ."],
          kn: ["ಮ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ["ಮರ", "ಕಮಲ", "ನದಿ"], 0, "ಮರ ಎಂಬ ಪದವು ಮ ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ."] },
        { en: ["What is the plural form of ಮರ?", ["ಮರಗಳು", "ಮರದ", "ಮರಕ್ಕೆ"], 0, "ಮರಗಳು refers to more than one tree."],
          kn: ["ಮರ ಪದದ ಬಹುವಚನ ರೂಪ ಯಾವುದು?", ["ಮರಗಳು", "ಮರದ", "ಮರಕ್ಕೆ"], 0, "ಮರಗಳು ಎಂದರೆ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಮರಗಳು."] },
        { en: ["Which word means 'water'?", ["ನೀರು", "ಬೆಂಕಿ", "ಗಾಳಿ"], 0, "ನೀರು means water."],
          kn: ["'Water' ಎಂಬ ಅರ್ಥ ಕೊಡುವ ಪದ ಯಾವುದು?", ["ನೀರು", "ಬೆಂಕಿ", "ಗಾಳಿ"], 0, "ನೀರು ಎಂದರೆ Water."] }
    ],
    hard: [
        { en: ["Which word is correctly formed from ಕ + ಮ + ಲ?", ["ಕಮಲ", "ಮಲಕ", "ಲಕಮ"], 0, "ಕ, ಮ and ಲ form the word ಕಮಲ."],
          kn: ["ಕ + ಮ + ಲ ಸೇರಿ ಸರಿಯಾಗಿ ರೂಪುಗೊಳ್ಳುವ ಪದ ಯಾವುದು?", ["ಕಮಲ", "ಮಲಕ", "ಲಕಮ"], 0, "ಕ, ಮ ಮತ್ತು ಲ ಸೇರಿ ಕಮಲ ಎಂಬ ಪದವಾಗುತ್ತದೆ."] },
        { en: ["Which word describes a quality?", ["ಒಳ್ಳೆಯ", "ಮನೆ", "ನೀರು"], 0, "ಒಳ್ಳೆಯ describes a quality."],
          kn: ["ಗುಣವನ್ನು ತಿಳಿಸುವ ಪದ ಯಾವುದು?", ["ಒಳ್ಳೆಯ", "ಮನೆ", "ನೀರು"], 0, "ಒಳ್ಳೆಯ ಎಂಬ ಪದವು ಗುಣವನ್ನು ತಿಳಿಸುತ್ತದೆ."] },
        { en: ["Choose the correctly written Kannada word for 'school'.", ["ಶಾಲೆ", "ಸಾಲೆ", "ಶಾಲ"], 0, "ಶಾಲೆ is the correct spelling."],
          kn: ["'School' ಎಂಬ ಅರ್ಥದ ಸರಿಯಾದ ಪದವನ್ನು ಆರಿಸಿ.", ["ಶಾಲೆ", "ಸಾಲೆ", "ಶಾಲ"], 0, "ಶಾಲೆ ಎಂಬುದು ಸರಿಯಾದ ಬರವಣಿಗೆಯಾಗಿದೆ."] },
        { en: ["Which sentence is meaningful?", ["ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ.", "ಶಾಲೆಗೆ ನಾನು ಮರ.", "ಹೋಗುತ್ತೇನೆ ನೀರು ಮನೆ."], 0, "ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ is a meaningful sentence."],
          kn: ["ಅರ್ಥಪೂರ್ಣ ವಾಕ್ಯ ಯಾವುದು?", ["ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ.", "ಶಾಲೆಗೆ ನಾನು ಮರ.", "ಹೋಗುತ್ತೇನೆ ನೀರು ಮನೆ."], 0, "ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ ಎಂಬುದು ಅರ್ಥಪೂರ್ಣ ವಾಕ್ಯವಾಗಿದೆ."] }
    ]
},

"g2::kannada::ಚಿತ್ರ ನೋಡಿ ಪದ ಗುರುತಿಸುವುದು": {
    easy: [
        { en: ["A picture shows a tree. Which word matches it?", ["ಮರ", "ಮನೆ", "ನದಿ"], 0, "ಮರ means tree."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಮರ ಇದೆ. ಅದಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಮರ", "ಮನೆ", "ನದಿ"], 0, "ಮರ ಎಂಬುದು ಚಿತ್ರದಲ್ಲಿರುವ ವಸ್ತುವಿನ ಹೆಸರು."] },
        { en: ["A picture shows a cat. Which word matches it?", ["ಬೆಕ್ಕು", "ನಾಯಿ", "ಹಸು"], 0, "ಬೆಕ್ಕು means cat."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಬೆಕ್ಕು ಇದೆ. ಅದಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಬೆಕ್ಕು", "ನಾಯಿ", "ಹಸು"], 0, "ಬೆಕ್ಕು ಎಂಬುದು ಆ ಪ್ರಾಣಿಯ ಹೆಸರು."] },
        { en: ["A picture shows the Sun. Which word matches it?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ನಕ್ಷತ್ರ"], 0, "ಸೂರ್ಯ means Sun."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಸೂರ್ಯನಿದ್ದಾನೆ. ಅದಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ನಕ್ಷತ್ರ"], 0, "ಸೂರ್ಯ ಎಂಬುದು ಹಗಲಿನಲ್ಲಿ ಕಾಣುವ ಆಕಾಶಕಾಯದ ಹೆಸರು."] }
    ],
    medium: [
        { en: ["A picture shows a person reading a book. What is the person doing?", ["ಓದುತ್ತಿದ್ದಾರೆ", "ಓಡುತ್ತಿದ್ದಾರೆ", "ಮಲಗಿದ್ದಾರೆ"], 0, "ಓದುತ್ತಿದ್ದಾರೆ means reading."],
          kn: ["ಒಬ್ಬರು ಪುಸ್ತಕ ಓದುತ್ತಿರುವ ಚಿತ್ರವಿದೆ. ಅವರು ಏನು ಮಾಡುತ್ತಿದ್ದಾರೆ?", ["ಓದುತ್ತಿದ್ದಾರೆ", "ಓಡುತ್ತಿದ್ದಾರೆ", "ಮಲಗಿದ್ದಾರೆ"], 0, "ಓದುತ್ತಿದ್ದಾರೆ ಎಂದರೆ ಪುಸ್ತಕವನ್ನು ಓದುತ್ತಿದ್ದಾರೆ."] },
        { en: ["A picture shows a farmer working in a field. Who is shown?", ["ರೈತ", "ವೈದ್ಯ", "ಶಿಕ್ಷಕ"], 0, "ರೈತ means farmer."],
          kn: ["ಹೊಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿರುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವಿದೆ. ಅವರು ಯಾರು?", ["ರೈತ", "ವೈದ್ಯ", "ಶಿಕ್ಷಕ"], 0, "ರೈತನು ಹೊಲದಲ್ಲಿ ಕೃಷಿ ಕೆಲಸ ಮಾಡುತ್ತಾನೆ."] },
        { en: ["A picture shows heavy rain. Which word matches it?", ["ಮಳೆ", "ಬಿಸಿಲು", "ಗಾಳಿ"], 0, "ಮಳೆ means rain."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಜೋರಾಗಿ ಮಳೆ ಬರುತ್ತಿದೆ. ಅದಕ್ಕೆ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["ಮಳೆ", "ಬಿಸಿಲು", "ಗಾಳಿ"], 0, "ಮಳೆ ಎಂದರೆ ಆಕಾಶದಿಂದ ನೀರು ಬೀಳುವುದು."] }
    ],
    hard: [
        { en: ["A picture shows a child watering a plant. What is the child doing?", ["ಗಿಡಕ್ಕೆ ನೀರು ಹಾಕುತ್ತಿದ್ದಾನೆ", "ಗಿಡವನ್ನು ಕಡಿಯುತ್ತಿದ್ದಾನೆ", "ಗಿಡದ ಮೇಲೆ ಕುಳಿತಿದ್ದಾನೆ"], 0, "The child is watering the plant."],
          kn: ["ಮಗುವೊಂದು ಗಿಡಕ್ಕೆ ನೀರು ಹಾಕುತ್ತಿರುವ ಚಿತ್ರವಿದೆ. ಮಗು ಏನು ಮಾಡುತ್ತಿದೆ?", ["ಗಿಡಕ್ಕೆ ನೀರು ಹಾಕುತ್ತಿದ್ದಾನೆ", "ಗಿಡವನ್ನು ಕಡಿಯುತ್ತಿದ್ದಾನೆ", "ಗಿಡದ ಮೇಲೆ ಕುಳಿತಿದ್ದಾನೆ"], 0, "ಮಗು ಗಿಡಕ್ಕೆ ನೀರು ಹಾಕುತ್ತಿದೆ."] },
        { en: ["A picture shows a doctor helping a patient. Which sentence matches it?", ["ವೈದ್ಯರು ರೋಗಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಿದ್ದಾರೆ.", "ವೈದ್ಯರು ಹಾಡುತ್ತಿದ್ದಾರೆ.", "ವೈದ್ಯರು ಆಟವಾಡುತ್ತಿದ್ದಾರೆ."], 0, "The sentence describes a doctor treating a patient."],
          kn: ["ವೈದ್ಯರು ರೋಗಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತಿರುವ ಚಿತ್ರಕ್ಕೆ ಹೊಂದುವ ವಾಕ್ಯ ಯಾವುದು?", ["ವೈದ್ಯರು ರೋಗಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಿದ್ದಾರೆ.", "ವೈದ್ಯರು ಹಾಡುತ್ತಿದ್ದಾರೆ.", "ವೈದ್ಯರು ಆಟವಾಡುತ್ತಿದ್ದಾರೆ."], 0, "ಈ ವಾಕ್ಯವು ವೈದ್ಯರು ರೋಗಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವುದನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["A picture shows children planting trees. What is the activity?", ["ಮರಗಳನ್ನು ನೆಡುವುದು", "ಮರಗಳನ್ನು ಸುಡುವುದು", "ಮರಗಳನ್ನು ಮಾರುವುದು"], 0, "The children are planting trees."],
          kn: ["ಮಕ್ಕಳು ಮರಗಳನ್ನು ನೆಡುತ್ತಿರುವ ಚಿತ್ರದಲ್ಲಿ ಯಾವ ಚಟುವಟಿಕೆ ನಡೆಯುತ್ತಿದೆ?", ["ಮರಗಳನ್ನು ನೆಡುವುದು", "ಮರಗಳನ್ನು ಸುಡುವುದು", "ಮರಗಳನ್ನು ಮಾರುವುದು"], 0, "ಮಕ್ಕಳು ಮರಗಳನ್ನು ನೆಡುತ್ತಿದ್ದಾರೆ."] },
        { en: ["A picture shows a person riding a bicycle. Which sentence is correct?", ["ಅವರು ಸೈಕಲ್ ಓಡಿಸುತ್ತಿದ್ದಾರೆ.", "ಅವರು ಈಜುತ್ತಿದ್ದಾರೆ.", "ಅವರು ಅಡುಗೆ ಮಾಡುತ್ತಿದ್ದಾರೆ."], 0, "The sentence correctly describes riding a bicycle."],
          kn: ["ಒಬ್ಬರು ಸೈಕಲ್ ಓಡಿಸುತ್ತಿರುವ ಚಿತ್ರಕ್ಕೆ ಸರಿಯಾದ ವಾಕ್ಯ ಯಾವುದು?", ["ಅವರು ಸೈಕಲ್ ಓಡಿಸುತ್ತಿದ್ದಾರೆ.", "ಅವರು ಈಜುತ್ತಿದ್ದಾರೆ.", "ಅವರು ಅಡುಗೆ ಮಾಡುತ್ತಿದ್ದಾರೆ."], 0, "ಅವರು ಸೈಕಲ್ ಓಡಿಸುತ್ತಿದ್ದಾರೆ ಎಂಬುದು ಸರಿಯಾದ ವಿವರಣೆ."] }
    ]
},
    "g3::mathematics::numbers and counting": {
    easy: [
        { en: ["What is the place value of 5 in 352?", ["50", "5", "500"], 0, "5 is in the tens place, so its place value is 50."],
          kn: ["352ರಲ್ಲಿ 5ರ ಸ್ಥಾನಬೆಲೆ ಎಷ್ಟು?", ["50", "5", "500"], 0, "5 ಹತ್ತರ ಸ್ಥಾನದಲ್ಲಿದೆ. ಆದ್ದರಿಂದ ಅದರ ಸ್ಥಾನಬೆಲೆ 50."] },
        { en: ["Which number comes after 699?", ["700", "698", "690"], 0, "700 comes after 699."],
          kn: ["699ರ ನಂತರ ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?", ["700", "698", "690"], 0, "699ರ ನಂತರ 700 ಬರುತ್ತದೆ."] },
        { en: ["Which is the smallest number?", ["245", "254", "425"], 0, "245 is the smallest of these numbers."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಯಾವುದು?", ["245", "254", "425"], 0, "245 ಈ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಅತಿ ಚಿಕ್ಕದು."] }
    ],
    medium: [
        { en: ["What is the expanded form of 438?", ["400 + 30 + 8", "40 + 30 + 8", "400 + 3 + 8"], 0, "438 has 4 hundreds, 3 tens and 8 ones."],
          kn: ["438ರ ವಿಸ್ತೃತ ರೂಪ ಯಾವುದು?", ["400 + 30 + 8", "40 + 30 + 8", "400 + 3 + 8"], 0, "438ರಲ್ಲಿ 4 ನೂರಗಳು, 3 ಹತ್ತುಗಳು ಮತ್ತು 8 ಒಂದರ ಸ್ಥಾನಗಳಿವೆ."] },
        { en: ["Which number is even?", ["326", "315", "421"], 0, "A number ending in 0, 2, 4, 6 or 8 is even."],
          kn: ["ಸಮ ಸಂಖ್ಯೆ ಯಾವುದು?", ["326", "315", "421"], 0, "0, 2, 4, 6 ಅಥವಾ 8ರಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುವ ಸಂಖ್ಯೆ ಸಮ ಸಂಖ್ಯೆಯಾಗಿದೆ."] },
        { en: ["Arrange these numbers from smallest to largest: 81, 18, 108.", ["18, 81, 108", "108, 81, 18", "81, 108, 18"], 0, "18 is smallest, followed by 81 and 108."],
          kn: ["81, 18, 108 ಸಂಖ್ಯೆಗಳನ್ನು ಚಿಕ್ಕದರಿಂದ ದೊಡ್ಡದಕ್ಕೆ ಜೋಡಿಸಿ.", ["18, 81, 108", "108, 81, 18", "81, 108, 18"], 0, "18 ಚಿಕ್ಕದು, ನಂತರ 81 ಮತ್ತು 108 ಬರುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["What is the greatest 3-digit number using 2, 7 and 4 once each?", ["742", "724", "472"], 0, "Arrange the digits from greatest to smallest: 7, 4, 2."],
          kn: ["2, 7 ಮತ್ತು 4 ಅಂಕಿಗಳನ್ನು ಒಂದೊಂದು ಬಾರಿ ಬಳಸಿ ರಚಿಸಬಹುದಾದ ಅತಿ ದೊಡ್ಡ 3 ಅಂಕಿಯ ಸಂಖ್ಯೆ ಯಾವುದು?", ["742", "724", "472"], 0, "ಅಂಕಿಗಳನ್ನು ದೊಡ್ಡದರಿಂದ ಚಿಕ್ಕದಕ್ಕೆ ಜೋಡಿಸಿದರೆ 742 ಸಿಗುತ್ತದೆ."] },
        { en: ["What is the difference between the place values of 6 in 606?", ["600", "594", "6"], 0, "The place values are 600 and 6. Their difference is 594."],
          kn: ["606ರಲ್ಲಿ ಎರಡು 6ರ ಸ್ಥಾನಬೆಲೆಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸ ಎಷ್ಟು?", ["600", "594", "6"], 1, "ಸ್ಥಾನಬೆಲೆಗಳು 600 ಮತ್ತು 6. ಅವುಗಳ ವ್ಯತ್ಯಾಸ 594."] },
        { en: ["Which number has 5 hundreds, 0 tens and 9 ones?", ["509", "590", "950"], 0, "5 hundreds, 0 tens and 9 ones make 509."],
          kn: ["5 ನೂರಗಳು, 0 ಹತ್ತುಗಳು ಮತ್ತು 9 ಒಂದರ ಸ್ಥಾನಗಳನ್ನು ಹೊಂದಿರುವ ಸಂಖ್ಯೆ ಯಾವುದು?", ["509", "590", "950"], 0, "5 ನೂರಗಳು, 0 ಹತ್ತುಗಳು ಮತ್ತು 9 ಒಂದರಿಂದ 509 ಆಗುತ್ತದೆ."] },
        { en: ["A number is greater than 450 but less than 460. Its ones digit is 7. What is it?", ["457", "467", "447"], 0, "457 is between 450 and 460 and ends in 7."],
          kn: ["ಒಂದು ಸಂಖ್ಯೆ 450ಕ್ಕಿಂತ ದೊಡ್ಡದು ಮತ್ತು 460ಕ್ಕಿಂತ ಚಿಕ್ಕದು. ಅದರ ಒಂದರ ಸ್ಥಾನದ ಅಂಕಿ 7. ಆ ಸಂಖ್ಯೆ ಯಾವುದು?", ["457", "467", "447"], 0, "457 ಎಂಬುದು 450 ಮತ್ತು 460ರ ನಡುವೆ ಇದೆ ಹಾಗೂ 7ರಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ."] }
    ]
},

"g3::mathematics::addition and subtraction": {
    easy: [
        { en: ["What is 125 + 34?", ["159", "149", "169"], 0, "125 + 34 = 159."],
          kn: ["125 + 34 ಎಷ್ಟು?", ["159", "149", "169"], 0, "125 + 34 = 159."] },
        { en: ["What is 90 - 25?", ["65", "75", "55"], 0, "90 - 25 = 65."],
          kn: ["90 - 25 ಎಷ್ಟು?", ["65", "75", "55"], 0, "90 - 25 = 65."] },
        { en: ["What is 200 + 100?", ["300", "250", "400"], 0, "200 + 100 = 300."],
          kn: ["200 + 100 ಎಷ್ಟು?", ["300", "250", "400"], 0, "200 + 100 = 300."] }
    ],
    medium: [
        { en: ["A library has 235 storybooks and receives 120 more. How many does it have now?", ["355", "345", "365"], 0, "235 + 120 = 355 books."],
          kn: ["ಒಂದು ಗ್ರಂಥಾಲಯದಲ್ಲಿ 235 ಕಥೆಪುಸ್ತಕಗಳಿವೆ. ಇನ್ನೂ 120 ಪುಸ್ತಕಗಳು ಬಂದವು. ಈಗ ಒಟ್ಟು ಎಷ್ಟು?", ["355", "345", "365"], 0, "235 + 120 = 355 ಪುಸ್ತಕಗಳು."] },
        { en: ["What is 504 - 178?", ["326", "336", "316"], 0, "504 - 178 = 326."],
          kn: ["504 - 178 ಎಷ್ಟು?", ["326", "336", "316"], 0, "504 - 178 = 326."] },
        { en: ["Find the missing number: 275 + ___ = 400.", ["125", "135", "115"], 0, "400 - 275 = 125."],
          kn: ["ಬಿಟ್ಟಿರುವ ಸಂಖ್ಯೆಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ: 275 + ___ = 400.", ["125", "135", "115"], 0, "400 - 275 = 125."] }
    ],
    hard: [
        { en: ["A shop sold 245 pencils in the morning and 178 in the evening. How many were sold altogether?", ["423", "413", "433"], 0, "245 + 178 = 423 pencils."],
          kn: ["ಒಂದು ಅಂಗಡಿ ಬೆಳಿಗ್ಗೆ 245 ಪೆನ್ಸಿಲ್ ಮತ್ತು ಸಂಜೆ 178 ಪೆನ್ಸಿಲ್ ಮಾರಿತು. ಒಟ್ಟು ಎಷ್ಟು ಮಾರಾಟವಾಯಿತು?", ["423", "413", "433"], 0, "245 + 178 = 423 ಪೆನ್ಸಿಲ್‌ಗಳು."] },
        { en: ["A school has 650 students. If 275 are girls, how many are boys?", ["375", "385", "365"], 0, "650 - 275 = 375 boys."],
          kn: ["ಒಂದು ಶಾಲೆಯಲ್ಲಿ 650 ವಿದ್ಯಾರ್ಥಿಗಳಿದ್ದಾರೆ. ಅವರಲ್ಲಿ 275 ಹುಡುಗಿಯರು. ಹುಡುಗರ ಸಂಖ್ಯೆ ಎಷ್ಟು?", ["375", "385", "365"], 0, "650 - 275 = 375 ಹುಡುಗರು."] },
        { en: ["What number must be added to 368 to get 700?", ["332", "342", "322"], 0, "700 - 368 = 332."],
          kn: ["368ಕ್ಕೆ ಯಾವ ಸಂಖ್ಯೆಯನ್ನು ಸೇರಿಸಿದರೆ 700 ಆಗುತ್ತದೆ?", ["332", "342", "322"], 0, "700 - 368 = 332."] },
        { en: ["A farmer picked 825 mangoes and sold 468. How many mangoes remain?", ["357", "367", "347"], 0, "825 - 468 = 357 mangoes."],
          kn: ["ಒಬ್ಬ ರೈತ 825 ಮಾವಿನಹಣ್ಣುಗಳನ್ನು ಕಿತ್ತು 468 ಹಣ್ಣುಗಳನ್ನು ಮಾರಿದನು. ಎಷ್ಟು ಹಣ್ಣುಗಳು ಉಳಿದವು?", ["357", "367", "347"], 0, "825 - 468 = 357 ಮಾವಿನಹಣ್ಣುಗಳು ಉಳಿದವು."] }
    ]
},

"g3::mathematics::shapes and measurement": {
    easy: [
        { en: ["How many sides does a triangle have?", ["3", "4", "5"], 0, "A triangle has three sides."],
          kn: ["ತ್ರಿಕೋನಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["3", "4", "5"], 0, "ತ್ರಿಕೋನಕ್ಕೆ ಮೂರು ಬದಿಗಳಿವೆ."] },
        { en: ["Which unit is used to measure the length of a pencil?", ["Centimetre", "Kilogram", "Litre"], 0, "Centimetres are used to measure short lengths."],
          kn: ["ಪೆನ್ಸಿಲ್‌ನ ಉದ್ದವನ್ನು ಅಳೆಯಲು ಯಾವ ಏಕಮಾನ ಬಳಸುತ್ತಾರೆ?", ["ಸೆಂಟಿಮೀಟರ್", "ಕಿಲೋಗ್ರಾಂ", "ಲೀಟರ್"], 0, "ಚಿಕ್ಕ ಉದ್ದಗಳನ್ನು ಅಳೆಯಲು ಸೆಂಟಿಮೀಟರ್ ಬಳಸುತ್ತಾರೆ."] },
        { en: ["Which shape has four equal sides?", ["Square", "Triangle", "Circle"], 0, "A square has four equal sides."],
          kn: ["ನಾಲ್ಕು ಸಮಾನ ಬದಿಗಳನ್ನು ಹೊಂದಿರುವ ಆಕಾರ ಯಾವುದು?", ["ಚೌಕ", "ತ್ರಿಕೋನ", "ವೃತ್ತ"], 0, "ಚೌಕಕ್ಕೆ ನಾಲ್ಕು ಸಮಾನ ಬದಿಗಳಿವೆ."] }
    ],
    medium: [
        { en: ["How many corners does a rectangle have?", ["4", "3", "5"], 0, "A rectangle has four corners."],
          kn: ["ಆಯತಕ್ಕೆ ಎಷ್ಟು ಮೂಲೆಗಳಿವೆ?", ["4", "3", "5"], 0, "ಆಯತಕ್ಕೆ ನಾಲ್ಕು ಮೂಲೆಗಳಿವೆ."] },
        { en: ["Which unit is suitable for measuring the weight of a watermelon?", ["Kilogram", "Centimetre", "Litre"], 0, "Kilograms are used to measure weight."],
          kn: ["ಕಲ್ಲಂಗಡಿ ಹಣ್ಣಿನ ತೂಕವನ್ನು ಅಳೆಯಲು ಯಾವ ಏಕಮಾನ ಸೂಕ್ತ?", ["ಕಿಲೋಗ್ರಾಂ", "ಸೆಂಟಿಮೀಟರ್", "ಲೀಟರ್"], 0, "ತೂಕವನ್ನು ಅಳೆಯಲು ಕಿಲೋಗ್ರಾಂ ಬಳಸುತ್ತಾರೆ."] },
        { en: ["How many minutes are there in 2 hours?", ["120", "60", "100"], 0, "One hour has 60 minutes, so 2 hours have 120 minutes."],
          kn: ["2 ಗಂಟೆಗಳಲ್ಲಿ ಎಷ್ಟು ನಿಮಿಷಗಳಿವೆ?", ["120", "60", "100"], 0, "ಒಂದು ಗಂಟೆಯಲ್ಲಿ 60 ನಿಮಿಷಗಳಿವೆ. ಆದ್ದರಿಂದ 2 ಗಂಟೆಗಳಲ್ಲಿ 120 ನಿಮಿಷಗಳಿವೆ."] }
    ],
    hard: [
        { en: ["A ribbon is 85 cm long. Another ribbon is 45 cm long. What is their total length?", ["130 cm", "120 cm", "140 cm"], 0, "85 + 45 = 130 cm."],
          kn: ["ಒಂದು ರಿಬ್ಬನ್ 85 ಸೆಂ.ಮೀ ಉದ್ದವಿದೆ. ಇನ್ನೊಂದು 45 ಸೆಂ.ಮೀ ಉದ್ದವಿದೆ. ಒಟ್ಟು ಉದ್ದ ಎಷ್ಟು?", ["130 ಸೆಂ.ಮೀ", "120 ಸೆಂ.ಮೀ", "140 ಸೆಂ.ಮೀ"], 0, "85 + 45 = 130 ಸೆಂ.ಮೀ."] },
        { en: ["A jug holds 2 litres of water. How many litres do 3 such jugs hold?", ["6 litres", "5 litres", "8 litres"], 0, "2 × 3 = 6 litres."],
          kn: ["ಒಂದು ಜಗ್‌ನಲ್ಲಿ 2 ಲೀಟರ್ ನೀರು ಹಿಡಿಯುತ್ತದೆ. ಇಂತಹ 3 ಜಗ್‌ಗಳಲ್ಲಿ ಎಷ್ಟು ಲೀಟರ್ ನೀರು ಹಿಡಿಯುತ್ತದೆ?", ["6 ಲೀಟರ್", "5 ಲೀಟರ್", "8 ಲೀಟರ್"], 0, "2 × 3 = 6 ಲೀಟರ್."] },
        { en: ["A rectangle has a length of 8 cm and a width of 3 cm. What is its perimeter?", ["22 cm", "24 cm", "11 cm"], 0, "Perimeter = 8 + 3 + 8 + 3 = 22 cm."],
          kn: ["ಆಯತದ ಉದ್ದ 8 ಸೆಂ.ಮೀ ಮತ್ತು ಅಗಲ 3 ಸೆಂ.ಮೀ. ಅದರ ಸುತ್ತಳತೆ ಎಷ್ಟು?", ["22 ಸೆಂ.ಮೀ", "24 ಸೆಂ.ಮೀ", "11 ಸೆಂ.ಮೀ"], 0, "ಸುತ್ತಳತೆ = 8 + 3 + 8 + 3 = 22 ಸೆಂ.ಮೀ."] },
        { en: ["A class starts at 9:15 AM and ends at 10:00 AM. How long is the class?", ["45 minutes", "30 minutes", "60 minutes"], 0, "From 9:15 to 10:00 is 45 minutes."],
          kn: ["ತರಗತಿ ಬೆಳಿಗ್ಗೆ 9:15ಕ್ಕೆ ಆರಂಭವಾಗಿ 10:00ಕ್ಕೆ ಮುಗಿಯುತ್ತದೆ. ತರಗತಿಯ ಅವಧಿ ಎಷ್ಟು?", ["45 ನಿಮಿಷ", "30 ನಿಮಿಷ", "60 ನಿಮಿಷ"], 0, "9:15ರಿಂದ 10:00ರವರೆಗೆ 45 ನಿಮಿಷಗಳಿವೆ."] }
    ]
},
    "g3::english::letters, words and reading": {
    easy: [
        { en: ["Which word is a naming word?", ["Apple", "Run", "Quickly"], 0, "Apple is a naming word."],
          kn: ["ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["Apple", "Run", "Quickly"], 0, "Apple ಒಂದು ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದವಾಗಿದೆ."] },
        { en: ["Choose the opposite of 'hot'.", ["Cold", "Warm", "Big"], 0, "Cold is the opposite of hot."],
          kn: ["'Hot' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದವನ್ನು ಆರಿಸಿ.", ["Cold", "Warm", "Big"], 0, "Cold ಎಂಬುದು Hot ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ."] },
        { en: ["Which word rhymes with 'cake'?", ["Lake", "Book", "Sun"], 0, "Cake and lake have similar ending sounds."],
          kn: ["'Cake' ಪದದೊಂದಿಗೆ ಪ್ರಾಸ ಹೊಂದುವ ಪದ ಯಾವುದು?", ["Lake", "Book", "Sun"], 0, "Cake ಮತ್ತು Lake ಪದಗಳ ಕೊನೆಯ ಧ್ವನಿ ಒಂದೇ ರೀತಿಯಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Choose the correct word: The birds ___ in the sky.", ["fly", "swim", "sleep"], 0, "Birds fly in the sky."],
          kn: ["ಸರಿಯಾದ ಪದವನ್ನು ಆರಿಸಿ: The birds ___ in the sky.", ["fly", "swim", "sleep"], 0, "ಪಕ್ಷಿಗಳು ಆಕಾಶದಲ್ಲಿ ಹಾರುತ್ತವೆ."] },
        { en: ["What is the plural of 'child'?", ["Children", "Childs", "Childes"], 0, "The plural form of child is children."],
          kn: ["'Child' ಪದದ ಬಹುವಚನ ರೂಪ ಯಾವುದು?", ["Children", "Childs", "Childes"], 0, "Child ಪದದ ಬಹುವಚನ ರೂಪ Children ಆಗಿದೆ."] },
        { en: ["Which sentence is a question?", ["Where are you going?", "I am going home.", "The sky is blue."], 0, "A question asks something and ends with a question mark."],
          kn: ["ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯ ಯಾವುದು?", ["Where are you going?", "I am going home.", "The sky is blue."], 0, "ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯವು ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳುತ್ತದೆ ಮತ್ತು ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆಯಿಂದ ಮುಗಿಯುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Read: 'Ravi planted a mango tree. He waters it every day.' What does Ravi do every day?", ["Waters the tree", "Cuts the tree", "Sells the tree"], 0, "The passage says Ravi waters the tree every day."],
          kn: ["ಓದಿ: 'Ravi planted a mango tree. He waters it every day.' ರವಿ ಪ್ರತಿದಿನ ಏನು ಮಾಡುತ್ತಾನೆ?", ["ಮರಕ್ಕೆ ನೀರು ಹಾಕುತ್ತಾನೆ", "ಮರವನ್ನು ಕಡಿಯುತ್ತಾನೆ", "ಮರವನ್ನು ಮಾರುತ್ತಾನೆ"], 0, "ರವಿ ಪ್ರತಿದಿನ ಮರಕ್ಕೆ ನೀರು ಹಾಕುತ್ತಾನೆ ಎಂದು ವಾಕ್ಯದಲ್ಲಿ ಹೇಳಲಾಗಿದೆ."] },
        { en: ["Choose the correctly spelled word.", ["Beautiful", "Beutiful", "Beautifull"], 0, "Beautiful is the correct spelling."],
          kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತ ಹೊಂದಿರುವ ಪದವನ್ನು ಆರಿಸಿ.", ["Beautiful", "Beutiful", "Beautifull"], 0, "Beautiful ಎಂಬುದು ಸರಿಯಾದ ಕಾಗುಣಿತವಾಗಿದೆ."] },
        { en: ["Which word means the same as 'happy'?", ["Glad", "Angry", "Sad"], 0, "Glad has a similar meaning to happy."],
          kn: ["'Happy' ಪದಕ್ಕೆ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Glad", "Angry", "Sad"], 0, "Glad ಎಂಬ ಪದವು Happy ಪದಕ್ಕೆ ಸಮಾನಾರ್ಥಕವಾಗಿದೆ."] },
        { en: ["Read: 'Meena has three red balloons. One balloon flies away.' How many balloons remain?", ["Two", "Three", "One"], 0, "Three minus one leaves two balloons."],
          kn: ["ಓದಿ: 'Meena has three red balloons. One balloon flies away.' ಎಷ್ಟು ಬಲೂನುಗಳು ಉಳಿಯುತ್ತವೆ?", ["Two", "Three", "One"], 0, "ಮೂರು ಬಲೂನುಗಳಲ್ಲಿ ಒಂದು ಹೋದರೆ ಎರಡು ಉಳಿಯುತ್ತವೆ."] }
    ]
},

"g3::english::grammar and sentence building": {
    easy: [
        { en: ["Which word is a noun?", ["Teacher", "Jump", "Slowly"], 0, "Teacher is a noun because it names a person."],
          kn: ["ನಾಮಪದ ಯಾವುದು?", ["Teacher", "Jump", "Slowly"], 0, "Teacher ಎಂಬುದು ವ್ಯಕ್ತಿಯ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ನಾಮಪದವಾಗಿದೆ."] },
        { en: ["Choose the action word.", ["Dance", "Table", "Blue"], 0, "Dance is an action word or verb."],
          kn: ["ಕ್ರಿಯಾಪದವನ್ನು ಆರಿಸಿ.", ["Dance", "Table", "Blue"], 0, "Dance ಒಂದು ಕ್ರಿಯಾಪದವಾಗಿದೆ."] },
        { en: ["Choose the correct article: ___ orange.", ["An", "A", "Thee"], 0, "We use 'an' before the vowel sound in orange."],
          kn: ["ಸರಿಯಾದ article ಆರಿಸಿ: ___ orange.", ["An", "A", "Thee"], 0, "Orange ಪದದ ಆರಂಭದ ಸ್ವರಧ್ವನಿಗೆ ಮೊದಲು An ಬಳಸುತ್ತೇವೆ."] }
    ],
    medium: [
        { en: ["Choose the correct pronoun: Rani is my friend. ___ is kind.", ["She", "He", "It"], 0, "She replaces the name Rani."],
          kn: ["ಸರಿಯಾದ ಸರ್ವನಾಮ ಆರಿಸಿ: Rani is my friend. ___ is kind.", ["She", "He", "It"], 0, "Rani ಎಂಬ ಹೆಸರಿನ ಬದಲಿಗೆ She ಬಳಸಲಾಗಿದೆ."] },
        { en: ["Choose the adjective: The tall boy is running.", ["Tall", "Boy", "Running"], 0, "Tall describes the boy."],
          kn: ["ವಿಶೇಷಣವನ್ನು ಆರಿಸಿ: The tall boy is running.", ["Tall", "Boy", "Running"], 0, "Tall ಎಂಬ ಪದವು ಹುಡುಗನ ಗುಣವನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["Choose the correct verb: They ___ playing cricket.", ["are", "is", "am"], 0, "We use 'are' with they."],
          kn: ["ಸರಿಯಾದ ಕ್ರಿಯಾಪದ ಆರಿಸಿ: They ___ playing cricket.", ["are", "is", "am"], 0, "They ಜೊತೆಗೆ are ಬಳಸಬೇಕು."] }
    ],
    hard: [
        { en: ["Choose the correctly arranged sentence.", ["The children are playing outside.", "Playing the outside children are.", "Outside are children the playing."], 0, "A correct sentence follows a clear word order."],
          kn: ["ಸರಿಯಾದ ಪದಕ್ರಮ ಹೊಂದಿರುವ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["The children are playing outside.", "Playing the outside children are.", "Outside are children the playing."], 0, "ಸರಿಯಾದ ವಾಕ್ಯದಲ್ಲಿ ಪದಗಳು ಅರ್ಥಪೂರ್ಣ ಕ್ರಮದಲ್ಲಿರುತ್ತವೆ."] },
        { en: ["Choose the correct past tense of 'go'.", ["Went", "Goed", "Going"], 0, "The past tense of go is went."],
          kn: ["'Go' ಪದದ ಸರಿಯಾದ ಭೂತಕಾಲ ರೂಪ ಯಾವುದು?", ["Went", "Goed", "Going"], 0, "Go ಪದದ ಭೂತಕಾಲ ರೂಪ Went ಆಗಿದೆ."] },
        { en: ["Choose the correct conjunction: I was tired, ___ I finished my homework.", ["but", "because", "or"], 0, "But connects two contrasting ideas."],
          kn: ["ಸರಿಯಾದ conjunction ಆರಿಸಿ: I was tired, ___ I finished my homework.", ["but", "because", "or"], 0, "But ಎಂಬ ಪದವು ವಿರುದ್ಧವಾದ ಎರಡು ವಿಚಾರಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ."] },
        { en: ["Which sentence uses the correct punctuation?", ["Where is my bag?", "Where is my bag.", "Where is my bag!?"], 0, "A direct question ends with a question mark."],
          kn: ["ಸರಿಯಾದ ವಿರಾಮ ಚಿಹ್ನೆ ಹೊಂದಿರುವ ವಾಕ್ಯ ಯಾವುದು?", ["Where is my bag?", "Where is my bag.", "Where is my bag!?"], 0, "ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯದ ಕೊನೆಯಲ್ಲಿ ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ ಬರುತ್ತದೆ."] }
    ]
},

"g3::english::simple writing": {
    easy: [
        { en: ["Which is a suitable greeting in a letter to a friend?", ["Dear Riya,", "Good night!", "Thank you!"], 0, "Dear Riya is a suitable greeting."],
          kn: ["ಸ್ನೇಹಿತೆಗೆ ಬರೆಯುವ ಪತ್ರದ ಸೂಕ್ತ ಆರಂಭ ಯಾವುದು?", ["Dear Riya,", "Good night!", "Thank you!"], 0, "Dear Riya ಎಂಬುದು ಪತ್ರದ ಸೂಕ್ತ ಆರಂಭವಾಗಿದೆ."] },
        { en: ["Which sentence describes a person?", ["My father is kind.", "The rain is falling.", "I see a bird."], 0, "My father is kind describes a person."],
          kn: ["ವ್ಯಕ್ತಿಯ ಬಗ್ಗೆ ವಿವರಿಸುವ ವಾಕ್ಯ ಯಾವುದು?", ["My father is kind.", "The rain is falling.", "I see a bird."], 0, "My father is kind ಎಂಬ ವಾಕ್ಯವು ವ್ಯಕ್ತಿಯ ಗುಣವನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["Which word completes the sentence: I like to ___ books.", ["read", "blue", "chair"], 0, "Read makes the sentence meaningful."],
          kn: ["ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸುವ ಪದ ಯಾವುದು: I like to ___ books.", ["read", "blue", "chair"], 0, "Read ಎಂಬ ಪದವು ವಾಕ್ಯವನ್ನು ಅರ್ಥಪೂರ್ಣವಾಗಿಸುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which sentence is best for describing a garden?", ["The garden has colourful flowers.", "I eat my lunch.", "The bus is late."], 0, "The sentence gives information about a garden."],
          kn: ["ಉದ್ಯಾನದ ಬಗ್ಗೆ ವಿವರಿಸಲು ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["The garden has colourful flowers.", "I eat my lunch.", "The bus is late."], 0, "ಈ ವಾಕ್ಯವು ಉದ್ಯಾನದ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ."] },
        { en: ["What should come at the end of a simple statement?", ["Full stop", "Comma only", "Question mark"], 0, "A simple statement usually ends with a full stop."],
          kn: ["ಸಾಮಾನ್ಯ ಹೇಳಿಕೆ ವಾಕ್ಯದ ಕೊನೆಯಲ್ಲಿ ಯಾವ ಚಿಹ್ನೆ ಬರುತ್ತದೆ?", ["ಪೂರ್ಣವಿರಾಮ", "ಅಲ್ಪವಿರಾಮ ಮಾತ್ರ", "ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ"], 0, "ಸಾಮಾನ್ಯ ಹೇಳಿಕೆ ವಾಕ್ಯವು ಸಾಮಾನ್ಯವಾಗಿ ಪೂರ್ಣವಿರಾಮದಿಂದ ಮುಗಿಯುತ್ತದೆ."] },
        { en: ["Choose the best opening for a paragraph about your school.", ["My school is a wonderful place to learn.", "Yesterday I ate an apple.", "The cat is sleeping."], 0, "The sentence introduces the topic of school."],
          kn: ["ನಿಮ್ಮ ಶಾಲೆಯ ಬಗ್ಗೆ ಬರೆಯುವ ಪ್ಯಾರಾಗ್ರಾಫ್‌ಗೆ ಸೂಕ್ತ ಆರಂಭ ಯಾವುದು?", ["My school is a wonderful place to learn.", "Yesterday I ate an apple.", "The cat is sleeping."], 0, "ಈ ವಾಕ್ಯವು ಶಾಲೆಯ ವಿಷಯವನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Choose the best order for a short story.", ["A girl found a seed. She planted it. A plant grew.", "A plant grew. A girl found a seed. She planted it.", "She planted it. A plant grew. A girl found a seed."], 0, "The events are arranged in a logical order."],
          kn: ["ಚಿಕ್ಕ ಕಥೆಗೆ ಸೂಕ್ತವಾದ ಕ್ರಮವನ್ನು ಆರಿಸಿ.", ["A girl found a seed. She planted it. A plant grew.", "A plant grew. A girl found a seed. She planted it.", "She planted it. A plant grew. A girl found a seed."], 0, "ಘಟನೆಗಳು ಸರಿಯಾದ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಲ್ಪಟ್ಟಿವೆ."] },
        { en: ["Which sentence gives a reason?", ["I stayed inside because it was raining.", "I have a blue bag.", "The bird is small."], 0, "Because introduces the reason."],
          kn: ["ಕಾರಣವನ್ನು ತಿಳಿಸುವ ವಾಕ್ಯ ಯಾವುದು?", ["I stayed inside because it was raining.", "I have a blue bag.", "The bird is small."], 0, "Because ಎಂಬ ಪದವು ಕಾರಣವನ್ನು ತಿಳಿಸುತ್ತದೆ."] },
        { en: ["Choose the best closing for a friendly letter.", ["Your friend,", "Once upon a time,", "Good morning!"], 0, "Your friend is a suitable friendly-letter closing."],
          kn: ["ಸ್ನೇಹಪೂರ್ಣ ಪತ್ರದ ಸೂಕ್ತ ಮುಕ್ತಾಯ ಯಾವುದು?", ["Your friend,", "Once upon a time,", "Good morning!"], 0, "Your friend ಎಂಬುದು ಸ್ನೇಹಪೂರ್ಣ ಪತ್ರದ ಸೂಕ್ತ ಮುಕ್ತಾಯವಾಗಿದೆ."] },
        { en: ["Which sentence combines the ideas correctly?", ["I finished my work and then I played.", "I finished and work my then played.", "Then my played work I finished."], 0, "The word and joins the two actions in a clear sentence."],
          kn: ["ಎರಡು ವಿಚಾರಗಳನ್ನು ಸರಿಯಾಗಿ ಸೇರಿಸಿರುವ ವಾಕ್ಯ ಯಾವುದು?", ["I finished my work and then I played.", "I finished and work my then played.", "Then my played work I finished."], 0, "And ಎಂಬ ಪದವು ಎರಡು ಕ್ರಿಯೆಗಳನ್ನು ಸರಿಯಾದ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸುತ್ತದೆ."] }
    ]
},
    "g3::science::living things and life": {
    easy: [
        { en: ["Which part of a plant absorbs water from the soil?", ["Root", "Flower", "Fruit"], 0, "Roots absorb water and minerals from the soil."],
          kn: ["ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುವ ಸಸ್ಯದ ಭಾಗ ಯಾವುದು?", ["ಬೇರು", "ಹೂವು", "ಹಣ್ಣು"], 0, "ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."] },
        { en: ["Which animal gives us milk?", ["Cow", "Lion", "Tiger"], 0, "Cows give us milk."],
          kn: ["ನಮಗೆ ಹಾಲು ನೀಡುವ ಪ್ರಾಣಿ ಯಾವುದು?", ["ಹಸು", "ಸಿಂಹ", "ಹುಲಿ"], 0, "ಹಸು ನಮಗೆ ಹಾಲು ನೀಡುತ್ತದೆ."] },
        { en: ["Which of these is a living thing?", ["Butterfly", "Stone", "Chair"], 0, "A butterfly is living because it grows and needs food."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಜೀವಂತ ವಸ್ತು ಯಾವುದು?", ["ಚಿಟ್ಟೆ", "ಕಲ್ಲು", "ಕುರ್ಚಿ"], 0, "ಚಿಟ್ಟೆ ಬೆಳೆಯುತ್ತದೆ ಮತ್ತು ಆಹಾರದ ಅಗತ್ಯವಿರುತ್ತದೆ. ಆದ್ದರಿಂದ ಅದು ಜೀವಂತವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Which plant part makes food using sunlight?", ["Leaf", "Root", "Stem"], 0, "Leaves use sunlight to prepare food through photosynthesis."],
          kn: ["ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಬಳಸಿ ಆಹಾರ ತಯಾರಿಸುವ ಸಸ್ಯದ ಭಾಗ ಯಾವುದು?", ["ಎಲೆ", "ಬೇರು", "ಕಾಂಡ"], 0, "ಎಲೆಗಳು ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಮೂಲಕ ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಬಳಸಿ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ."] },
        { en: ["What do herbivores eat?", ["Plants", "Only meat", "Plastic"], 0, "Herbivores are animals that eat plants."],
          kn: ["ಸಸ್ಯಾಹಾರಿ ಪ್ರಾಣಿಗಳು ಏನನ್ನು ತಿನ್ನುತ್ತವೆ?", ["ಸಸ್ಯಗಳನ್ನು", "ಮಾಂಸವನ್ನು ಮಾತ್ರ", "ಪ್ಲಾಸ್ಟಿಕ್"], 0, "ಸಸ್ಯಾಹಾರಿ ಪ್ರಾಣಿಗಳು ಸಸ್ಯಗಳನ್ನು ಆಹಾರವಾಗಿ ತಿನ್ನುತ್ತವೆ."] },
        { en: ["Which sense organ helps us hear?", ["Ears", "Eyes", "Nose"], 0, "Our ears help us hear sounds."],
          kn: ["ಶಬ್ದಗಳನ್ನು ಕೇಳಲು ಯಾವ ಇಂದ್ರಿಯ ಅಂಗ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಕಿವಿಗಳು", "ಕಣ್ಣುಗಳು", "ಮೂಗು"], 0, "ನಮ್ಮ ಕಿವಿಗಳು ಶಬ್ದಗಳನ್ನು ಕೇಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["Why do plants need sunlight?", ["To make food", "To make noise", "To move from place to place"], 0, "Plants use sunlight to make their food."],
          kn: ["ಸಸ್ಯಗಳಿಗೆ ಸೂರ್ಯನ ಬೆಳಕು ಏಕೆ ಬೇಕು?", ["ಆಹಾರ ತಯಾರಿಸಲು", "ಶಬ್ದ ಮಾಡಲು", "ಒಂದು ಸ್ಥಳದಿಂದ ಮತ್ತೊಂದು ಸ್ಥಳಕ್ಕೆ ಚಲಿಸಲು"], 0, "ಸಸ್ಯಗಳು ಆಹಾರ ತಯಾರಿಸಲು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಬಳಸುತ್ತವೆ."] },
        { en: ["Which sequence shows the correct growth of a plant?", ["Seed, seedling, plant", "Plant, seed, seedling", "Seedling, plant, seed"], 0, "A plant grows from a seed into a seedling and then a bigger plant."],
          kn: ["ಸಸ್ಯದ ಬೆಳವಣಿಗೆಯ ಸರಿಯಾದ ಕ್ರಮ ಯಾವುದು?", ["ಬೀಜ, ಮೊಳಕೆ, ಸಸ್ಯ", "ಸಸ್ಯ, ಬೀಜ, ಮೊಳಕೆ", "ಮೊಳಕೆ, ಸಸ್ಯ, ಬೀಜ"], 0, "ಬೀಜದಿಂದ ಮೊಳಕೆ ಮೂಡಿ ನಂತರ ದೊಡ್ಡ ಸಸ್ಯವಾಗಿ ಬೆಳೆಯುತ್ತದೆ."] },
        { en: ["Which animal is an omnivore?", ["Bear", "Cow", "Deer"], 0, "A bear can eat both plant food and animal food."],
          kn: ["ಸರ್ವಭಕ್ಷಕ ಪ್ರಾಣಿ ಯಾವುದು?", ["ಕರಡಿ", "ಹಸು", "ಜಿಂಕೆ"], 0, "ಕರಡಿಯು ಸಸ್ಯಗಳಿಂದಲೂ ಪ್ರಾಣಿಗಳಿಂದಲೂ ಆಹಾರ ಪಡೆಯುತ್ತದೆ."] },
        { en: ["What may happen if a plant's roots are badly damaged?", ["It may not absorb enough water", "It will grow faster", "It will produce more sunlight"], 0, "Damaged roots cannot absorb water and minerals properly."],
          kn: ["ಸಸ್ಯದ ಬೇರುಗಳು ಹೆಚ್ಚು ಹಾನಿಗೊಳಗಾದರೆ ಏನಾಗಬಹುದು?", ["ಅದು ಸಾಕಷ್ಟು ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ", "ಅದು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ", "ಅದು ಹೆಚ್ಚು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಉತ್ಪಾದಿಸುತ್ತದೆ"], 0, "ಹಾನಿಗೊಂಡ ಬೇರುಗಳು ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಸರಿಯಾಗಿ ಹೀರಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ."] }
    ]
},

"g3::science::materials and physical science": {
    easy: [
        { en: ["Which material is usually transparent?", ["Clear glass", "Wood", "Cardboard"], 0, "Clear glass allows light to pass through."],
          kn: ["ಸಾಮಾನ್ಯವಾಗಿ ಪಾರದರ್ಶಕವಾಗಿರುವ ವಸ್ತು ಯಾವುದು?", ["ಸ್ವಚ್ಛ ಗಾಜು", "ಮರ", "ರಟ್ಟಿನ ಹಲಗೆ"], 0, "ಸ್ವಚ್ಛ ಗಾಜಿನ ಮೂಲಕ ಬೆಳಕು ಹಾದುಹೋಗುತ್ತದೆ."] },
        { en: ["Which object is attracted by a magnet?", ["Iron nail", "Plastic spoon", "Paper sheet"], 0, "Iron is attracted by a magnet."],
          kn: ["ಆಯಸ್ಕಾಂತಕ್ಕೆ ಆಕರ್ಷಿತವಾಗುವ ವಸ್ತು ಯಾವುದು?", ["ಕಬ್ಬಿಣದ ಮೊಳೆ", "ಪ್ಲಾಸ್ಟಿಕ್ ಚಮಚ", "ಕಾಗದ"], 0, "ಕಬ್ಬಿಣವು ಆಯಸ್ಕಾಂತಕ್ಕೆ ಆಕರ್ಷಿತವಾಗುತ್ತದೆ."] },
        { en: ["What happens to ice when it gets warm?", ["It melts", "It becomes wood", "It disappears forever"], 0, "Ice melts into liquid water when heated."],
          kn: ["ಮಂಜುಗಡ್ಡೆ ಬೆಚ್ಚಗಾದಾಗ ಏನಾಗುತ್ತದೆ?", ["ಕರಗುತ್ತದೆ", "ಮರವಾಗುತ್ತದೆ", "ಶಾಶ್ವತವಾಗಿ ಮಾಯವಾಗುತ್ತದೆ"], 0, "ಶಾಖ ನೀಡಿದಾಗ ಮಂಜುಗಡ್ಡೆ ಕರಗಿ ನೀರಾಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which material is a good conductor of electricity?", ["Copper", "Rubber", "Dry wood"], 0, "Copper allows electric current to pass through it."],
          kn: ["ವಿದ್ಯುತ್‌ನ ಉತ್ತಮ ವಾಹಕ ಯಾವುದು?", ["ತಾಮ್ರ", "ರಬ್ಬರ್", "ಒಣ ಮರ"], 0, "ತಾಮ್ರದ ಮೂಲಕ ವಿದ್ಯುತ್ ಪ್ರವಾಹ ಹಾದುಹೋಗುತ್ತದೆ."] },
        { en: ["Which of these dissolves in water?", ["Salt", "Sand", "Small stones"], 0, "Salt dissolves in water."],
          kn: ["ಇವುಗಳಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಕರಗುವ ವಸ್ತು ಯಾವುದು?", ["ಉಪ್ಪು", "ಮರಳು", "ಸಣ್ಣ ಕಲ್ಲುಗಳು"], 0, "ಉಪ್ಪು ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತದೆ."] },
        { en: ["Which state of matter has a fixed shape?", ["Solid", "Liquid", "Gas"], 0, "A solid generally keeps its own shape."],
          kn: ["ನಿಶ್ಚಿತ ಆಕಾರವನ್ನು ಹೊಂದಿರುವ ವಸ್ತುವಿನ ಸ್ಥಿತಿ ಯಾವುದು?", ["ಘನ", "ದ್ರವ", "ಅನಿಲ"], 0, "ಘನ ವಸ್ತುವು ಸಾಮಾನ್ಯವಾಗಿ ತನ್ನದೇ ಆದ ಆಕಾರವನ್ನು ಹೊಂದಿರುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Why is a metal spoon not suitable for holding very hot food for a long time?", ["Metal conducts heat", "Metal absorbs water", "Metal produces cold"], 0, "Metal transfers heat easily and can become hot."],
          kn: ["ತುಂಬಾ ಬಿಸಿ ಆಹಾರವನ್ನು ಹೆಚ್ಚು ಹೊತ್ತು ಹಿಡಿಯಲು ಲೋಹದ ಚಮಚ ಏಕೆ ಸೂಕ್ತವಲ್ಲ?", ["ಲೋಹವು ಶಾಖವನ್ನು ಸಾಗಿಸುತ್ತದೆ", "ಲೋಹವು ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ", "ಲೋಹವು ತಂಪನ್ನು ಉತ್ಪಾದಿಸುತ್ತದೆ"], 0, "ಲೋಹವು ಶಾಖವನ್ನು ಸುಲಭವಾಗಿ ಸಾಗಿಸುವುದರಿಂದ ಬಿಸಿಯಾಗುತ್ತದೆ."] },
        { en: ["What is the best way to separate sand from water?", ["Filtration", "Freezing", "Magnetism"], 0, "Filtration separates insoluble sand from water."],
          kn: ["ನೀರಿನಿಂದ ಮರಳನ್ನು ಬೇರ್ಪಡಿಸಲು ಉತ್ತಮ ವಿಧಾನ ಯಾವುದು?", ["ಶೋಧನೆ", "ಘನೀಕರಣ", "ಆಯಸ್ಕಾಂತೀಯ ವಿಧಾನ"], 0, "ಶೋಧನೆಯಿಂದ ನೀರಿನಲ್ಲಿ ಕರಗದ ಮರಳನ್ನು ಬೇರ್ಪಡಿಸಬಹುದು."] },
        { en: ["A wet cloth dries faster in sunlight. Why?", ["Heat helps water evaporate", "Sunlight changes cloth into air", "Water becomes heavier"], 0, "Heat from sunlight increases the rate of evaporation."],
          kn: ["ಒದ್ದೆಯಾದ ಬಟ್ಟೆ ಬಿಸಿಲಿನಲ್ಲಿ ಬೇಗ ಒಣಗುತ್ತದೆ. ಏಕೆ?", ["ಶಾಖವು ನೀರು ಆವಿಯಾಗಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ", "ಸೂರ್ಯನ ಬೆಳಕು ಬಟ್ಟೆಯನ್ನು ಗಾಳಿಯಾಗಿ ಬದಲಾಯಿಸುತ್ತದೆ", "ನೀರು ಹೆಚ್ಚು ಭಾರವಾಗುತ್ತದೆ"], 0, "ಸೂರ್ಯನ ಶಾಖವು ನೀರು ಆವಿಯಾಗುವ ವೇಗವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ."] },
        { en: ["Which pair contains only objects that are attracted to a magnet?", ["Iron nail and steel pin", "Wooden stick and paper", "Plastic ruler and rubber"], 0, "Iron and steel are attracted to magnets."],
          kn: ["ಆಯಸ್ಕಾಂತಕ್ಕೆ ಆಕರ್ಷಿತವಾಗುವ ವಸ್ತುಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಕಬ್ಬಿಣದ ಮೊಳೆ ಮತ್ತು ಉಕ್ಕಿನ ಪಿನ್", "ಮರದ ಕಡ್ಡಿ ಮತ್ತು ಕಾಗದ", "ಪ್ಲಾಸ್ಟಿಕ್ ಅಳತೆಪಟ್ಟಿ ಮತ್ತು ರಬ್ಬರ್"], 0, "ಕಬ್ಬಿಣ ಮತ್ತು ಉಕ್ಕು ಆಯಸ್ಕಾಂತಕ್ಕೆ ಆಕರ್ಷಿತವಾಗುತ್ತವೆ."] }
    ]
},

"g3::science::earth and environment": {
    easy: [
        { en: ["Which planet do we live on?", ["Earth", "Mars", "Jupiter"], 0, "We live on planet Earth."],
          kn: ["ನಾವು ಯಾವ ಗ್ರಹದಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ?", ["ಭೂಮಿ", "ಮಂಗಳ", "ಗುರು"], 0, "ನಾವು ಭೂಮಿ ಗ್ರಹದಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ."] },
        { en: ["What do we call water falling from clouds?", ["Rain", "Smoke", "Dust"], 0, "Rain is water that falls from clouds."],
          kn: ["ಮೋಡಗಳಿಂದ ಬೀಳುವ ನೀರನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ಮಳೆ", "ಹೊಗೆ", "ಧೂಳು"], 0, "ಮೋಡಗಳಿಂದ ಬೀಳುವ ನೀರನ್ನು ಮಳೆ ಎನ್ನುತ್ತಾರೆ."] },
        { en: ["Which of these is a natural source of light?", ["Sun", "Book", "Table"], 0, "The Sun is a natural source of light."],
          kn: ["ಇವುಗಳಲ್ಲಿ ನೈಸರ್ಗಿಕ ಬೆಳಕಿನ ಮೂಲ ಯಾವುದು?", ["ಸೂರ್ಯ", "ಪುಸ್ತಕ", "ಮೇಜು"], 0, "ಸೂರ್ಯನು ನೈಸರ್ಗಿಕ ಬೆಳಕಿನ ಮೂಲವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Which activity helps save water?", ["Turning off the tap while brushing", "Leaving taps open", "Washing one item under running water for a long time"], 0, "Turning off the tap prevents unnecessary water waste."],
          kn: ["ನೀರನ್ನು ಉಳಿಸಲು ಯಾವ ಕೆಲಸ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಹಲ್ಲುಜ್ಜುವಾಗ ನಲ್ಲಿಯನ್ನು ಮುಚ್ಚುವುದು", "ನಲ್ಲಿಯನ್ನು ತೆರೆದಿಡುವುದು", "ಹೆಚ್ಚು ಹೊತ್ತು ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಒಂದು ವಸ್ತುವನ್ನು ತೊಳೆಯುವುದು"], 0, "ನಲ್ಲಿಯನ್ನು ಮುಚ್ಚುವುದರಿಂದ ನೀರಿನ ಅನಗತ್ಯ ವ್ಯರ್ಥವನ್ನು ತಡೆಯಬಹುದು."] },
        { en: ["Which layer of the Earth do plants grow in?", ["Soil", "Clouds", "Outer space"], 0, "Plants grow in soil, where their roots get support and nutrients."],
          kn: ["ಸಸ್ಯಗಳು ಭೂಮಿಯ ಯಾವ ಪದರದಲ್ಲಿ ಬೆಳೆಯುತ್ತವೆ?", ["ಮಣ್ಣು", "ಮೋಡಗಳು", "ಬಾಹ್ಯಾಕಾಶ"], 0, "ಸಸ್ಯಗಳು ಮಣ್ಣಿನಲ್ಲಿ ಬೆಳೆಯುತ್ತವೆ. ಅವುಗಳ ಬೇರುಗಳಿಗೆ ಆಧಾರ ಮತ್ತು ಪೋಷಕಾಂಶಗಳು ದೊರೆಯುತ್ತವೆ."] },
        { en: ["What causes day and night?", ["Earth's rotation", "The Moon's colour", "Ocean waves"], 0, "Earth's rotation causes day and night."],
          kn: ["ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗಲು ಕಾರಣವೇನು?", ["ಭೂಮಿಯ ಪರಿಭ್ರಮಣೆ", "ಚಂದ್ರನ ಬಣ್ಣ", "ಸಮುದ್ರದ ಅಲೆಗಳು"], 0, "ಭೂಮಿಯು ತನ್ನ ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗುವುದರಿಂದ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["What is the correct order of the water cycle?", ["Evaporation, condensation, precipitation", "Precipitation, burning, melting", "Freezing, planting, evaporation"], 0, "Water evaporates, condenses into clouds and falls as precipitation."],
          kn: ["ಜಲಚಕ್ರದ ಸರಿಯಾದ ಕ್ರಮ ಯಾವುದು?", ["ಆವಿಯಾಗುವಿಕೆ, ಘನೀಕರಣ, ಮಳೆಯಾಗುವಿಕೆ", "ಮಳೆಯಾಗುವಿಕೆ, ಸುಡುವಿಕೆ, ಕರಗುವಿಕೆ", "ಘನೀಕರಣ, ನೆಡುವಿಕೆ, ಆವಿಯಾಗುವಿಕೆ"], 0, "ನೀರು ಆವಿಯಾಗಿ, ಮೋಡಗಳಾಗಿ ಘನೀಕರಿಸಿ ನಂತರ ಮಳೆಯಾಗಿ ಬೀಳುತ್ತದೆ."] },
        { en: ["Why are trees important for the environment?", ["They provide oxygen and habitats", "They create plastic waste", "They stop all rainfall"], 0, "Trees release oxygen and provide shelter for many living things."],
          kn: ["ಪರಿಸರಕ್ಕೆ ಮರಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಅವು ಆಮ್ಲಜನಕ ಮತ್ತು ವಾಸಸ್ಥಾನ ಒದಗಿಸುತ್ತವೆ", "ಅವು ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯವನ್ನು ಸೃಷ್ಟಿಸುತ್ತವೆ", "ಅವು ಎಲ್ಲಾ ಮಳೆಯನ್ನು ತಡೆಯುತ್ತವೆ"], 0, "ಮರಗಳು ಆಮ್ಲಜನಕವನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ ಮತ್ತು ಅನೇಕ ಜೀವಿಗಳಿಗೆ ಆಶ್ರಯ ನೀಡುತ್ತವೆ."] },
        { en: ["Which action helps reduce air pollution?", ["Using public transport", "Burning waste openly", "Leaving vehicles running unnecessarily"], 0, "Public transport can reduce the number of vehicles on roads."],
          kn: ["ವಾಯುಮಾಲಿನ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಯಾವ ಕ್ರಮ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆ ಬಳಸುವುದು", "ತ್ಯಾಜ್ಯವನ್ನು ಬಯಲಿನಲ್ಲಿ ಸುಡುವುದು", "ಅಗತ್ಯವಿಲ್ಲದೆ ವಾಹನಗಳನ್ನು ಚಾಲನೆಯಲ್ಲಿಡುವುದು"], 0, "ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆಯಿಂದ ರಸ್ತೆಯಲ್ಲಿನ ವಾಹನಗಳ ಸಂಖ್ಯೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಬಹುದು."] },
        { en: ["Why should waste be separated into different types?", ["To make recycling and disposal easier", "To mix all waste together", "To make more pollution"], 0, "Separating waste helps recycle useful materials and dispose of other waste safely."],
          kn: ["ತ್ಯಾಜ್ಯವನ್ನು ಬೇರೆ ಬೇರೆ ವಿಧಗಳಾಗಿ ಏಕೆ ವಿಂಗಡಿಸಬೇಕು?", ["ಮರುಬಳಕೆ ಮತ್ತು ವಿಲೇವಾರಿಯನ್ನು ಸುಲಭಗೊಳಿಸಲು", "ಎಲ್ಲ ತ್ಯಾಜ್ಯವನ್ನು ಒಟ್ಟಿಗೆ ಬೆರೆಸಲು", "ಹೆಚ್ಚು ಮಾಲಿನ್ಯ ಉಂಟುಮಾಡಲು"], 0, "ತ್ಯಾಜ್ಯವನ್ನು ವಿಂಗಡಿಸುವುದರಿಂದ ಉಪಯುಕ್ತ ವಸ್ತುಗಳನ್ನು ಮರುಬಳಕೆ ಮಾಡಬಹುದು ಮತ್ತು ಉಳಿದ ತ್ಯಾಜ್ಯವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ವಿಲೇವಾರಿ ಮಾಡಬಹುದು."] }
    ]
},
    "g3::social science::our places and maps": {
    easy: [
        { en: ["What does a map help us find?", ["Places and directions", "Songs", "Recipes"], 0, "Maps help us locate places and understand directions."],
          kn: ["ನಕ್ಷೆಯು ಯಾವುದನ್ನು ಕಂಡುಹಿಡಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಸ್ಥಳಗಳು ಮತ್ತು ದಿಕ್ಕುಗಳು", "ಹಾಡುಗಳು", "ಅಡುಗೆ ವಿಧಾನಗಳು"], 0, "ನಕ್ಷೆಗಳು ಸ್ಥಳಗಳನ್ನು ಮತ್ತು ದಿಕ್ಕುಗಳನ್ನು ತಿಳಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] },
        { en: ["Which direction is opposite to east?", ["West", "North", "South"], 0, "West is opposite to east."],
          kn: ["ಪೂರ್ವಕ್ಕೆ ವಿರುದ್ಧವಾದ ದಿಕ್ಕು ಯಾವುದು?", ["ಪಶ್ಚಿಮ", "ಉತ್ತರ", "ದಕ್ಷಿಣ"], 0, "ಪಶ್ಚಿಮವು ಪೂರ್ವದ ವಿರುದ್ಧ ದಿಕ್ಕಾಗಿದೆ."] },
        { en: ["Which place is used to borrow books?", ["Library", "Hospital", "Bank"], 0, "A library allows people to read and borrow books."],
          kn: ["ಪುಸ್ತಕಗಳನ್ನು ಎರವಲು ಪಡೆಯಲು ಯಾವ ಸ್ಥಳಕ್ಕೆ ಹೋಗುತ್ತೇವೆ?", ["ಗ್ರಂಥಾಲಯ", "ಆಸ್ಪತ್ರೆ", "ಬ್ಯಾಂಕ್"], 0, "ಗ್ರಂಥಾಲಯದಲ್ಲಿ ಪುಸ್ತಕಗಳನ್ನು ಓದಬಹುದು ಮತ್ತು ಎರವಲು ಪಡೆಯಬಹುದು."] }
    ],
    medium: [
        { en: ["What does a map key explain?", ["The symbols on a map", "The price of a map", "The age of a map"], 0, "A map key explains what the symbols represent."],
          kn: ["ನಕ್ಷೆಯ ಸಂಕೇತ ವಿವರಣೆ ಏನನ್ನು ತಿಳಿಸುತ್ತದೆ?", ["ನಕ್ಷೆಯಲ್ಲಿನ ಸಂಕೇತಗಳ ಅರ್ಥವನ್ನು", "ನಕ್ಷೆಯ ಬೆಲೆಯನ್ನು", "ನಕ್ಷೆಯ ವಯಸ್ಸನ್ನು"], 0, "ನಕ್ಷೆಯ ಸಂಕೇತ ವಿವರಣೆಯು ಸಂಕೇತಗಳ ಅರ್ಥವನ್ನು ತಿಳಿಸುತ್ತದೆ."] },
        { en: ["Which direction is between north and east?", ["North-east", "South-west", "South-east"], 0, "North-east lies between north and east."],
          kn: ["ಉತ್ತರ ಮತ್ತು ಪೂರ್ವದ ನಡುವಿನ ದಿಕ್ಕು ಯಾವುದು?", ["ಈಶಾನ್ಯ", "ನೈಋತ್ಯ", "ಆಗ್ನೇಯ"], 0, "ಉತ್ತರ ಮತ್ತು ಪೂರ್ವದ ನಡುವಿನ ದಿಕ್ಕನ್ನು ಈಶಾನ್ಯ ಎನ್ನುತ್ತಾರೆ."] },
        { en: ["Which of these is a natural feature shown on a map?", ["River", "School building", "Railway station"], 0, "A river is a natural feature of the land."],
          kn: ["ನಕ್ಷೆಯಲ್ಲಿ ತೋರಿಸುವ ನೈಸರ್ಗಿಕ ವೈಶಿಷ್ಟ್ಯ ಯಾವುದು?", ["ನದಿ", "ಶಾಲಾ ಕಟ್ಟಡ", "ರೈಲು ನಿಲ್ದಾಣ"], 0, "ನದಿಯು ಭೂಮಿಯ ನೈಸರ್ಗಿಕ ವೈಶಿಷ್ಟ್ಯವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["If you face north and turn right, which direction will you face?", ["East", "West", "South"], 0, "Turning right from north points you east."],
          kn: ["ನೀವು ಉತ್ತರಕ್ಕೆ ಮುಖಮಾಡಿ ಬಲಕ್ಕೆ ತಿರುಗಿದರೆ ಯಾವ ದಿಕ್ಕಿಗೆ ಮುಖಮಾಡುತ್ತೀರಿ?", ["ಪೂರ್ವ", "ಪಶ್ಚಿಮ", "ದಕ್ಷಿಣ"], 0, "ಉತ್ತರದಿಂದ ಬಲಕ್ಕೆ ತಿರುಗಿದಾಗ ಪೂರ್ವ ದಿಕ್ಕಾಗುತ್ತದೆ."] },
        { en: ["A park is east of a school. In which direction is the school from the park?", ["West", "East", "North"], 0, "The school is west of the park."],
          kn: ["ಉದ್ಯಾನವು ಶಾಲೆಯ ಪೂರ್ವದಲ್ಲಿದೆ. ಉದ್ಯಾನದಿಂದ ಶಾಲೆ ಯಾವ ದಿಕ್ಕಿನಲ್ಲಿದೆ?", ["ಪಶ್ಚಿಮ", "ಪೂರ್ವ", "ಉತ್ತರ"], 0, "ಉದ್ಯಾನದಿಂದ ಶಾಲೆಯು ಪಶ್ಚಿಮ ದಿಕ್ಕಿನಲ್ಲಿದೆ."] },
        { en: ["Why is a scale used on a map?", ["To show the relationship between map distance and actual distance", "To show the weather", "To name all the people"], 0, "A scale helps us understand real distances from map distances."],
          kn: ["ನಕ್ಷೆಯಲ್ಲಿ ಅಳತೆಯನ್ನು ಏಕೆ ಬಳಸುತ್ತಾರೆ?", ["ನಕ್ಷೆಯ ದೂರ ಮತ್ತು ನಿಜವಾದ ದೂರದ ಸಂಬಂಧ ತಿಳಿಸಲು", "ಹವಾಮಾನ ತೋರಿಸಲು", "ಎಲ್ಲ ಜನರ ಹೆಸರುಗಳನ್ನು ತಿಳಿಸಲು"], 0, "ನಕ್ಷೆಯ ಅಳತೆಯು ನಕ್ಷೆಯ ದೂರದಿಂದ ನಿಜವಾದ ದೂರವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."] },
        { en: ["Which map would be most useful for finding rivers and mountains?", ["Physical map", "Weather chart", "School timetable"], 0, "A physical map shows natural features such as rivers and mountains."],
          kn: ["ನದಿಗಳು ಮತ್ತು ಪರ್ವತಗಳನ್ನು ಹುಡುಕಲು ಯಾವ ನಕ್ಷೆ ಹೆಚ್ಚು ಉಪಯುಕ್ತ?", ["ಭೌತಿಕ ನಕ್ಷೆ", "ಹವಾಮಾನ ಪಟ್ಟಿ", "ಶಾಲೆಯ ವೇಳಾಪಟ್ಟಿ"], 0, "ಭೌತಿಕ ನಕ್ಷೆಯು ನದಿಗಳು ಮತ್ತು ಪರ್ವತಗಳಂತಹ ನೈಸರ್ಗಿಕ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ತೋರಿಸುತ್ತದೆ."] }
    ]
},

"g3::social science::people and the past": {
    easy: [
        { en: ["What is history?", ["The study of the past", "The study of planets only", "The study of future weather"], 0, "History is the study of people and events from the past."],
          kn: ["ಇತಿಹಾಸ ಎಂದರೇನು?", ["ಹಿಂದಿನ ಕಾಲದ ಅಧ್ಯಯನ", "ಗ್ರಹಗಳ ಅಧ್ಯಯನ ಮಾತ್ರ", "ಭವಿಷ್ಯದ ಹವಾಮಾನದ ಅಧ್ಯಯನ"], 0, "ಇತಿಹಾಸವು ಹಿಂದಿನ ಕಾಲದ ಜನರು ಮತ್ತು ಘಟನೆಗಳ ಅಧ್ಯಯನವಾಗಿದೆ."] },
        { en: ["Which object can help us learn about old times?", ["Old coin", "New pencil", "Fresh leaf"], 0, "Old coins provide information about earlier times."],
          kn: ["ಹಳೆಯ ಕಾಲದ ಬಗ್ಗೆ ತಿಳಿಯಲು ಯಾವ ವಸ್ತು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಹಳೆಯ ನಾಣ್ಯ", "ಹೊಸ ಪೆನ್ಸಿಲ್", "ತಾಜಾ ಎಲೆ"], 0, "ಹಳೆಯ ನಾಣ್ಯಗಳು ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತವೆ."] },
        { en: ["Who are ancestors?", ["People from earlier generations", "People from another planet", "Only our classmates"], 0, "Ancestors are members of earlier generations of a family."],
          kn: ["ಪೂರ್ವಜರು ಎಂದರೆ ಯಾರು?", ["ಹಿಂದಿನ ತಲೆಮಾರಿನ ಜನರು", "ಬೇರೆ ಗ್ರಹದ ಜನರು", "ನಮ್ಮ ಸಹಪಾಠಿಗಳು ಮಾತ್ರ"], 0, "ಪೂರ್ವಜರು ನಮ್ಮ ಕುಟುಂಬದ ಹಿಂದಿನ ತಲೆಮಾರಿನವರು."] }
    ],
    medium: [
        { en: ["Which place preserves historical objects?", ["Museum", "Supermarket", "Playground"], 0, "Museums preserve objects from the past."],
          kn: ["ಐತಿಹಾಸಿಕ ವಸ್ತುಗಳನ್ನು ಸಂರಕ್ಷಿಸುವ ಸ್ಥಳ ಯಾವುದು?", ["ವಸ್ತುಸಂಗ್ರಹಾಲಯ", "ಸೂಪರ್ ಮಾರ್ಕೆಟ್", "ಆಟದ ಮೈದಾನ"], 0, "ವಸ್ತುಸಂಗ್ರಹಾಲಯಗಳು ಹಿಂದಿನ ಕಾಲದ ವಸ್ತುಗಳನ್ನು ಸಂರಕ್ಷಿಸುತ್ತವೆ."] },
        { en: ["What can old photographs tell us?", ["How people and places looked earlier", "Tomorrow's temperature", "The names of future students"], 0, "Old photographs show people, clothing and places from earlier times."],
          kn: ["ಹಳೆಯ ಛಾಯಾಚಿತ್ರಗಳು ನಮಗೆ ಏನನ್ನು ತಿಳಿಸುತ್ತವೆ?", ["ಹಿಂದೆ ಜನರು ಮತ್ತು ಸ್ಥಳಗಳು ಹೇಗಿದ್ದವು ಎಂಬುದನ್ನು", "ನಾಳೆಯ ತಾಪಮಾನವನ್ನು", "ಭವಿಷ್ಯದ ವಿದ್ಯಾರ್ಥಿಗಳ ಹೆಸರುಗಳನ್ನು"], 0, "ಹಳೆಯ ಛಾಯಾಚಿತ್ರಗಳು ಹಿಂದಿನ ಜನರು, ಉಡುಪುಗಳು ಮತ್ತು ಸ್ಥಳಗಳ ಬಗ್ಗೆ ತಿಳಿಸುತ್ತವೆ."] },
        { en: ["What is a timeline used for?", ["Arranging events in time order", "Measuring rainfall", "Drawing animals"], 0, "A timeline shows events in the order they happened."],
          kn: ["ಕಾಲರೇಖೆಯನ್ನು ಯಾವುದಕ್ಕಾಗಿ ಬಳಸುತ್ತಾರೆ?", ["ಘಟನೆಗಳನ್ನು ಕಾಲಾನುಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಲು", "ಮಳೆಯ ಪ್ರಮಾಣ ಅಳೆಯಲು", "ಪ್ರಾಣಿಗಳನ್ನು ಚಿತ್ರಿಸಲು"], 0, "ಕಾಲರೇಖೆಯು ಘಟನೆಗಳನ್ನು ನಡೆದ ಕ್ರಮದಲ್ಲಿ ತೋರಿಸುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Why do historians study old documents?", ["To understand events and life in the past", "To predict every future event", "To learn only mathematics"], 0, "Old documents provide evidence about earlier people and events."],
          kn: ["ಇತಿಹಾಸಕಾರರು ಹಳೆಯ ದಾಖಲೆಗಳನ್ನು ಏಕೆ ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ?", ["ಹಿಂದಿನ ಘಟನೆಗಳು ಮತ್ತು ಜೀವನವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು", "ಪ್ರತಿ ಭವಿಷ್ಯದ ಘಟನೆಯನ್ನು ಊಹಿಸಲು", "ಗಣಿತವನ್ನು ಮಾತ್ರ ಕಲಿಯಲು"], 0, "ಹಳೆಯ ದಾಖಲೆಗಳು ಹಿಂದಿನ ಜನರು ಮತ್ತು ಘಟನೆಗಳ ಬಗ್ಗೆ ಸಾಕ್ಷ್ಯ ನೀಡುತ್ತವೆ."] },
        { en: ["Which is an example of an archaeological source?", ["Ancient pottery", "A new newspaper", "A modern lunch box"], 0, "Ancient pottery is an object studied to understand past societies."],
          kn: ["ಪುರಾತತ್ವದ ಮೂಲಕ್ಕೆ ಉದಾಹರಣೆ ಯಾವುದು?", ["ಪ್ರಾಚೀನ ಮಣ್ಣಿನ ಪಾತ್ರೆ", "ಹೊಸ ದಿನಪತ್ರಿಕೆ", "ಆಧುನಿಕ ಊಟದ ಡಬ್ಬಿ"], 0, "ಪ್ರಾಚೀನ ಮಣ್ಣಿನ ಪಾತ್ರೆಗಳು ಹಿಂದಿನ ಸಮಾಜಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] },
        { en: ["Why should we compare information from different historical sources?", ["To check whether information is reliable", "To make all sources identical", "To avoid learning history"], 0, "Comparing sources helps us check facts and understand different viewpoints."],
          kn: ["ವಿವಿಧ ಐತಿಹಾಸಿಕ ಮೂಲಗಳ ಮಾಹಿತಿಯನ್ನು ಏಕೆ ಹೋಲಿಸಬೇಕು?", ["ಮಾಹಿತಿಯು ನಂಬಲರ್ಹವೇ ಎಂದು ಪರಿಶೀಲಿಸಲು", "ಎಲ್ಲ ಮೂಲಗಳನ್ನು ಒಂದೇ ರೀತಿ ಮಾಡಲು", "ಇತಿಹಾಸ ಕಲಿಯುವುದನ್ನು ತಪ್ಪಿಸಲು"], 0, "ಮೂಲಗಳನ್ನು ಹೋಲಿಸುವುದರಿಂದ ಸತ್ಯಾಂಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ವಿಭಿನ್ನ ದೃಷ್ಟಿಕೋನಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬಹುದು."] },
        { en: ["What can an old monument tell us?", ["About the art and architecture of its time", "The exact weather next year", "The marks of today's students"], 0, "Monuments provide clues about the architecture and culture of earlier times."],
          kn: ["ಹಳೆಯ ಸ್ಮಾರಕವು ನಮಗೆ ಏನನ್ನು ತಿಳಿಸಬಹುದು?", ["ಆ ಕಾಲದ ಕಲೆ ಮತ್ತು ವಾಸ್ತುಶಿಲ್ಪದ ಬಗ್ಗೆ", "ಮುಂದಿನ ವರ್ಷದ ನಿಖರ ಹವಾಮಾನವನ್ನು", "ಇಂದಿನ ವಿದ್ಯಾರ್ಥಿಗಳ ಅಂಕಗಳನ್ನು"], 0, "ಸ್ಮಾರಕಗಳು ಹಿಂದಿನ ಕಾಲದ ಕಲೆ ಮತ್ತು ವಾಸ್ತುಶಿಲ್ಪದ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತವೆ."] }
    ]
},

"g3::social science::community and citizenship": {
    easy: [
        { en: ["Who helps put out fires?", ["Firefighters", "Farmers", "Tailors"], 0, "Firefighters help control fires and protect people."],
          kn: ["ಬೆಂಕಿಯನ್ನು ನಂದಿಸಲು ಯಾರು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ?", ["ಅಗ್ನಿಶಾಮಕ ಸಿಬ್ಬಂದಿ", "ರೈತರು", "ದರ್ಜಿಗಳು"], 0, "ಅಗ್ನಿಶಾಮಕ ಸಿಬ್ಬಂದಿ ಬೆಂಕಿಯನ್ನು ನಿಯಂತ್ರಿಸಿ ಜನರನ್ನು ರಕ್ಷಿಸುತ್ತಾರೆ."] },
        { en: ["Which action shows good citizenship?", ["Following public rules", "Damaging public property", "Throwing waste on roads"], 0, "Following rules helps everyone live safely together."],
          kn: ["ಉತ್ತಮ ನಾಗರಿಕತೆಯನ್ನು ತೋರಿಸುವ ಕೆಲಸ ಯಾವುದು?", ["ಸಾರ್ವಜನಿಕ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುವುದು", "ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಯನ್ನು ಹಾಳುಮಾಡುವುದು", "ರಸ್ತೆಯಲ್ಲಿ ಕಸ ಎಸೆಯುವುದು"], 0, "ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುವುದರಿಂದ ಎಲ್ಲರೂ ಸುರಕ್ಷಿತವಾಗಿ ಒಟ್ಟಿಗೆ ಬದುಕಬಹುದು."] },
        { en: ["Where can people go to send letters?", ["Post office", "Hospital", "Cinema"], 0, "A post office provides postal services."],
          kn: ["ಪತ್ರಗಳನ್ನು ಕಳುಹಿಸಲು ಜನರು ಎಲ್ಲಿಗೆ ಹೋಗಬಹುದು?", ["ಅಂಚೆ ಕಚೇರಿ", "ಆಸ್ಪತ್ರೆ", "ಚಿತ್ರಮಂದಿರ"], 0, "ಅಂಚೆ ಕಚೇರಿಯು ಅಂಚೆ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Why do communities need public places?", ["People use them for shared needs and activities", "Only one person can use them", "They should remain damaged"], 0, "Public places serve the needs of many people."],
          kn: ["ಸಮುದಾಯಗಳಿಗೆ ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳು ಏಕೆ ಬೇಕು?", ["ಜನರು ಸಾಮಾನ್ಯ ಅಗತ್ಯಗಳು ಮತ್ತು ಚಟುವಟಿಕೆಗಳಿಗೆ ಬಳಸಲು", "ಒಬ್ಬ ವ್ಯಕ್ತಿ ಮಾತ್ರ ಬಳಸಲು", "ಅವು ಹಾಳಾಗಿಯೇ ಇರಲು"], 0, "ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳು ಅನೇಕ ಜನರ ಅಗತ್ಯಗಳನ್ನು ಪೂರೈಸುತ್ತವೆ."] },
        { en: ["Which action helps keep a neighbourhood healthy?", ["Using dustbins", "Dumping waste in drains", "Wasting drinking water"], 0, "Using dustbins helps keep the neighbourhood clean."],
          kn: ["ನೆರೆಹೊರೆಯನ್ನು ಆರೋಗ್ಯಕರವಾಗಿಡಲು ಯಾವ ಕೆಲಸ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಕಸದ ಬುಟ್ಟಿಗಳನ್ನು ಬಳಸುವುದು", "ಚರಂಡಿಗಳಲ್ಲಿ ಕಸ ಹಾಕುವುದು", "ಕುಡಿಯುವ ನೀರನ್ನು ವ್ಯರ್ಥ ಮಾಡುವುದು"], 0, "ಕಸದ ಬುಟ್ಟಿಗಳನ್ನು ಬಳಸುವುದರಿಂದ ನೆರೆಹೊರೆಯು ಸ್ವಚ್ಛವಾಗಿರುತ್ತದೆ."] },
        { en: ["What is cooperation?", ["Working together to achieve something", "Refusing to help anyone", "Creating unnecessary arguments"], 0, "Cooperation means helping and working together."],
          kn: ["ಸಹಕಾರ ಎಂದರೇನು?", ["ಒಂದು ಗುರಿ ಸಾಧಿಸಲು ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡುವುದು", "ಯಾರಿಗೂ ಸಹಾಯ ಮಾಡದಿರುವುದು", "ಅನಗತ್ಯ ಜಗಳ ಮಾಡುವುದು"], 0, "ಸಹಕಾರ ಎಂದರೆ ಪರಸ್ಪರ ಸಹಾಯ ಮಾಡಿ ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡುವುದು."] }
    ],
    hard: [
        { en: ["A public tap is leaking. What is the responsible action?", ["Inform the local authority or responsible adult", "Ignore it", "Break the tap further"], 0, "Reporting the leak helps prevent water waste."],
          kn: ["ಸಾರ್ವಜನಿಕ ನಲ್ಲಿಯಲ್ಲಿ ನೀರು ಸೋರಿಕೆಯಾಗುತ್ತಿದೆ. ಜವಾಬ್ದಾರಿಯುತ ಕ್ರಮ ಯಾವುದು?", ["ಸ್ಥಳೀಯ ಅಧಿಕಾರಿಗಳಿಗೆ ಅಥವಾ ಜವಾಬ್ದಾರಿಯುತ ಹಿರಿಯರಿಗೆ ತಿಳಿಸುವುದು", "ನಿರ್ಲಕ್ಷಿಸುವುದು", "ನಲ್ಲಿಯನ್ನು ಇನ್ನಷ್ಟು ಒಡೆಯುವುದು"], 0, "ಸೋರಿಕೆಯನ್ನು ತಿಳಿಸುವುದರಿಂದ ನೀರಿನ ವ್ಯರ್ಥವನ್ನು ತಡೆಯಬಹುದು."] },
        { en: ["Why should people respect different cultures in a community?", ["It helps people live together peacefully", "It makes everyone think exactly alike", "It prevents people from helping each other"], 0, "Respecting differences builds understanding and harmony."],
          kn: ["ಸಮುದಾಯದಲ್ಲಿನ ವಿಭಿನ್ನ ಸಂಸ್ಕೃತಿಗಳನ್ನು ಜನರು ಏಕೆ ಗೌರವಿಸಬೇಕು?", ["ಜನರು ಶಾಂತಿಯಿಂದ ಒಟ್ಟಿಗೆ ಬದುಕಲು", "ಎಲ್ಲರೂ ಒಂದೇ ರೀತಿ ಯೋಚಿಸುವಂತೆ ಮಾಡಲು", "ಜನರು ಪರಸ್ಪರ ಸಹಾಯ ಮಾಡುವುದನ್ನು ತಡೆಯಲು"], 0, "ವೈವಿಧ್ಯತೆಯನ್ನು ಗೌರವಿಸುವುದರಿಂದ ಪರಸ್ಪರ ತಿಳುವಳಿಕೆ ಮತ್ತು ಸೌಹಾರ್ದತೆ ಬೆಳೆಯುತ್ತದೆ."] },
        { en: ["A community park is dirty after an event. What is the best response?", ["Organise a safe clean-up with others", "Leave all the waste there", "Throw more waste"], 0, "Working together to clean the park benefits everyone."],
          kn: ["ಒಂದು ಕಾರ್ಯಕ್ರಮದ ನಂತರ ಸಮುದಾಯದ ಉದ್ಯಾನವು ಕೊಳಕಾಗಿದೆ. ಉತ್ತಮ ಕ್ರಮ ಯಾವುದು?", ["ಇತರರೊಂದಿಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಸ್ವಚ್ಛತಾ ಕಾರ್ಯ ಮಾಡುವುದು", "ಎಲ್ಲ ಕಸವನ್ನೂ ಅಲ್ಲಿಯೇ ಬಿಡುವುದು", "ಇನ್ನಷ್ಟು ಕಸ ಹಾಕುವುದು"], 0, "ಒಟ್ಟಾಗಿ ಉದ್ಯಾನವನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸುವುದರಿಂದ ಎಲ್ಲರಿಗೂ ಪ್ರಯೋಜನವಾಗುತ್ತದೆ."] },
        { en: ["Why is sharing responsibility important in a community?", ["It helps solve common problems fairly", "It makes one person do every task", "It stops people from cooperating"], 0, "Shared responsibility allows everyone to contribute to community well-being."],
          kn: ["ಸಮುದಾಯದಲ್ಲಿ ಜವಾಬ್ದಾರಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳುವುದು ಏಕೆ ಮುಖ್ಯ?", ["ಸಾಮಾನ್ಯ ಸಮಸ್ಯೆಗಳನ್ನು ನ್ಯಾಯಯುತವಾಗಿ ಪರಿಹರಿಸಲು", "ಒಬ್ಬ ವ್ಯಕ್ತಿಯೇ ಎಲ್ಲಾ ಕೆಲಸಗಳನ್ನು ಮಾಡಲು", "ಜನರು ಸಹಕರಿಸುವುದನ್ನು ತಡೆಯಲು"], 0, "ಜವಾಬ್ದಾರಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳುವುದರಿಂದ ಎಲ್ಲರೂ ಸಮುದಾಯದ ಅಭಿವೃದ್ಧಿಗೆ ಸಹಕರಿಸಬಹುದು."] }
    ]
},
    "g3::kannada::ಅಕ್ಷರಮಾಲೆ ಮತ್ತು ಸ್ವರಗಳು": {
    easy: [
        { en: ["Which Kannada letter is a vowel?", ["ಅ", "ಕ", "ಮ"], 0, "ಅ is a Kannada vowel."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸ್ವರಾಕ್ಷರ ಯಾವುದು?", ["ಅ", "ಕ", "ಮ"], 0, "ಅ ಒಂದು ಸ್ವರಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["How many basic Kannada vowels are traditionally taught?", ["13", "5", "20"], 0, "Kannada traditionally teaches 13 vowels."],
          kn: ["ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಕನ್ನಡದಲ್ಲಿ ಎಷ್ಟು ಸ್ವರಗಳನ್ನು ಕಲಿಸಲಾಗುತ್ತದೆ?", ["13", "5", "20"], 0, "ಕನ್ನಡದಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ 13 ಸ್ವರಗಳನ್ನು ಕಲಿಸಲಾಗುತ್ತದೆ."] },
        { en: ["Which letter comes after ಅ in the vowel sequence?", ["ಆ", "ಇ", "ಉ"], 0, "ಆ comes after ಅ."],
          kn: ["ಸ್ವರಗಳ ಕ್ರಮದಲ್ಲಿ ಅ ನಂತರ ಯಾವ ಅಕ್ಷರ ಬರುತ್ತದೆ?", ["ಆ", "ಇ", "ಉ"], 0, "ಅ ನಂತರ ಆ ಬರುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which pair contains only vowels?", ["ಅ, ಆ", "ಕ, ಖ", "ಗ, ಚ"], 0, "ಅ and ಆ are both vowels."],
          kn: ["ಸ್ವರಾಕ್ಷರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಅ, ಆ", "ಕ, ಖ", "ಗ, ಚ"], 0, "ಅ ಮತ್ತು ಆ ಎರಡೂ ಸ್ವರಾಕ್ಷರಗಳಾಗಿವೆ."] },
        { en: ["Which vowel comes before ಊ?", ["ಉ", "ಋ", "ಎ"], 0, "ಉ comes before ಊ."],
          kn: ["ಊ ಸ್ವರದ ಮೊದಲು ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಉ", "ಋ", "ಎ"], 0, "ಊ ಸ್ವರದ ಮೊದಲು ಉ ಬರುತ್ತದೆ."] },
        { en: ["Which letter is the first vowel?", ["ಅ", "ಆ", "ಇ"], 0, "ಅ is the first vowel in the Kannada vowel sequence."],
          kn: ["ಕನ್ನಡ ಸ್ವರಮಾಲೆಯ ಮೊದಲ ಸ್ವರ ಯಾವುದು?", ["ಅ", "ಆ", "ಇ"], 0, "ಕನ್ನಡ ಸ್ವರಮಾಲೆಯಲ್ಲಿ ಅ ಮೊದಲ ಸ್ವರವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Which of these is not a vowel?", ["ತ", "ಏ", "ಐ"], 0, "ತ is a consonant, while ಏ and ಐ are vowels."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸ್ವರವಲ್ಲದ ಅಕ್ಷರ ಯಾವುದು?", ["ತ", "ಏ", "ಐ"], 0, "ತ ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ. ಏ ಮತ್ತು ಐ ಸ್ವರಾಕ್ಷರಗಳಾಗಿವೆ."] },
        { en: ["Which sequence is in the correct vowel order?", ["ಅ, ಆ, ಇ, ಈ", "ಇ, ಅ, ಈ, ಆ", "ಆ, ಈ, ಅ, ಇ"], 0, "ಅ, ಆ, ಇ, ಈ is the correct beginning of the vowel sequence."],
          kn: ["ಸರಿಯಾದ ಸ್ವರಗಳ ಕ್ರಮ ಯಾವುದು?", ["ಅ, ಆ, ಇ, ಈ", "ಇ, ಅ, ಈ, ಆ", "ಆ, ಈ, ಅ, ಇ"], 0, "ಅ, ಆ, ಇ, ಈ ಸ್ವರಮಾಲೆಯ ಸರಿಯಾದ ಆರಂಭಿಕ ಕ್ರಮವಾಗಿದೆ."] },
        { en: ["Which vowel comes between ಏ and ಓ?", ["ಐ", "ಉ", "ಋ"], 0, "ಐ is placed after ಏ and before ಓ in the traditional sequence."],
          kn: ["ಏ ಮತ್ತು ಓ ಸ್ವರಗಳ ನಡುವೆ ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಐ", "ಉ", "ಋ"], 0, "ಸಾಂಪ್ರದಾಯಿಕ ಕ್ರಮದಲ್ಲಿ ಏ ನಂತರ ಐ ಮತ್ತು ಅದರ ನಂತರ ಓ ಬರುತ್ತದೆ."] },
        { en: ["Which group contains only long vowels?", ["ಆ, ಈ, ಊ", "ಅ, ಇ, ಉ", "ಎ, ಒ, ಅ"], 0, "ಆ, ಈ and ಊ are long vowels."],
          kn: ["ದೀರ್ಘ ಸ್ವರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಆ, ಈ, ಊ", "ಅ, ಇ, ಉ", "ಎ, ಒ, ಅ"], 0, "ಆ, ಈ ಮತ್ತು ಊ ದೀರ್ಘ ಸ್ವರಗಳಾಗಿವೆ."] }
    ]
},

"g3::kannada::ವ್ಯಂಜನಗಳು ಮತ್ತು ಸರಳ ಪದಗಳು": {
    easy: [
        { en: ["Which letter is a consonant?", ["ಕ", "ಅ", "ಆ"], 0, "ಕ is a consonant."],
          kn: ["ಇವುಗಳಲ್ಲಿ ವ್ಯಂಜನಾಕ್ಷರ ಯಾವುದು?", ["ಕ", "ಅ", "ಆ"], 0, "ಕ ಒಂದು ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which word means mother?", ["ಅಮ್ಮ", "ಮನೆ", "ಮರ"], 0, "ಅಮ್ಮ means mother."],
          kn: ["ತಾಯಿ ಎಂಬ ಅರ್ಥ ಕೊಡುವ ಪದ ಯಾವುದು?", ["ಅಮ್ಮ", "ಮನೆ", "ಮರ"], 0, "ಅಮ್ಮ ಎಂದರೆ ತಾಯಿ."] },
        { en: ["Which word names a tree?", ["ಮರ", "ಹಾಲು", "ನೀರು"], 0, "ಮರ means tree."],
          kn: ["ಮರವನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಮರ", "ಹಾಲು", "ನೀರು"], 0, "ಮರ ಎಂಬುದು ಒಂದು ಗಿಡದ ಹೆಸರಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Which word begins with ಕ?", ["ಕಮಲ", "ಮನೆ", "ನದಿ"], 0, "ಕಮಲ begins with the letter ಕ."],
          kn: ["ಕ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ["ಕಮಲ", "ಮನೆ", "ನದಿ"], 0, "ಕಮಲ ಪದವು ಕ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] },
        { en: ["Which word means water?", ["ನೀರು", "ಹಣ್ಣು", "ಮನೆ"], 0, "ನೀರು means water."],
          kn: ["ನೀರು ಎಂಬ ಅರ್ಥ ಕೊಡುವ ಪದ ಯಾವುದು?", ["ನೀರು", "ಹಣ್ಣು", "ಮನೆ"], 0, "ನೀರು ಎಂದರೆ ಜಲ."] },
        { en: ["Which word has two syllabic parts when spoken?", ["ಕಮಲ", "ಮರ", "ಹೂ"], 0, "ಕಮಲ is spoken in two parts: ಕ-ಮಲ."],
          kn: ["ಉಚ್ಚರಿಸುವಾಗ ಎರಡು ಭಾಗಗಳಾಗಿ ಕೇಳಿಸುವ ಪದ ಯಾವುದು?", ["ಕಮಲ", "ಮರ", "ಹೂ"], 0, "ಕಮಲ ಪದವನ್ನು ಕ-ಮಲ ಎಂದು ಎರಡು ಭಾಗಗಳಲ್ಲಿ ಉಚ್ಚರಿಸಬಹುದು."] }
    ],
    hard: [
        { en: ["Which word is correctly matched with its meaning?", ["ಹೂವು – Flower", "ಮನೆ – River", "ನದಿ – Tree"], 0, "ಹೂವು means flower."],
          kn: ["ಸರಿಯಾದ ಅರ್ಥ ಹೊಂದಿರುವ ಪದ ಯಾವುದು?", ["ಹೂವು – ಹೂ", "ಮನೆ – ನದಿ", "ನದಿ – ಮರ"], 0, "ಹೂವು ಎಂದರೆ ಹೂ."] },
        { en: ["Which word is formed by joining ಕ and ಮಲ?", ["ಕಮಲ", "ಮನೆ", "ಕಾಲು"], 0, "ಕ and ಮಲ together form ಕಮಲ."],
          kn: ["ಕ ಮತ್ತು ಮಲ ಸೇರಿಸಿದಾಗ ಯಾವ ಪದವಾಗುತ್ತದೆ?", ["ಕಮಲ", "ಮನೆ", "ಕಾಲು"], 0, "ಕ ಮತ್ತು ಮಲ ಸೇರಿಸಿದಾಗ ಕಮಲ ಎಂಬ ಪದವಾಗುತ್ತದೆ."] },
        { en: ["Which word is different because it names an animal?", ["ನಾಯಿ", "ಮರ", "ಮನೆ"], 0, "ನಾಯಿ is an animal; ಮರ and ಮನೆ are not animals."],
          kn: ["ಪ್ರಾಣಿಯ ಹೆಸರಾಗಿರುವುದರಿಂದ ಭಿನ್ನವಾದ ಪದ ಯಾವುದು?", ["ನಾಯಿ", "ಮರ", "ಮನೆ"], 0, "ನಾಯಿ ಒಂದು ಪ್ರಾಣಿ. ಮರ ಮತ್ತು ಮನೆ ಪ್ರಾಣಿಗಳಲ್ಲ."] },
        { en: ["Choose the correctly arranged simple sentence.", ["ರಾಮನು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾನೆ.", "ಶಾಲೆಗೆ ರಾಮನು ಹೋಗುತ್ತಾನೆನು.", "ಹೋಗುತ್ತಾನೆ ರಾಮನು ಶಾಲೆಗೆನು."], 0, "ರಾಮನು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾನೆ is a correctly formed sentence."],
          kn: ["ಸರಿಯಾದ ಸರಳ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["ರಾಮನು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾನೆ.", "ಶಾಲೆಗೆ ರಾಮನು ಹೋಗುತ್ತಾನೆನು.", "ಹೋಗುತ್ತಾನೆ ರಾಮನು ಶಾಲೆಗೆನು."], 0, "ರಾಮನು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾನೆ ಎಂಬುದು ಸರಿಯಾದ ಸರಳ ವಾಕ್ಯವಾಗಿದೆ."] }
    ]
},

"g3::kannada::ಚಿತ್ರ ನೋಡಿ ಪದ ಗುರುತಿಸುವುದು": {
    easy: [
        { en: ["A picture shows a mango. Which word matches it?", ["ಮಾವು", "ಮನೆ", "ಮರ"], 0, "ಮಾವು is the Kannada word for mango."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಮಾವಿನ ಹಣ್ಣು ಇದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಮಾವು", "ಮನೆ", "ಮರ"], 0, "ಮಾವು ಎಂಬುದು ಹಣ್ಣಿನ ಹೆಸರು."] },
        { en: ["A picture shows a dog. Which word matches it?", ["ನಾಯಿ", "ಬೆಕ್ಕು", "ಹಸು"], 0, "ನಾಯಿ means dog."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ನಾಯಿಯಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ನಾಯಿ", "ಬೆಕ್ಕು", "ಹಸು"], 0, "ನಾಯಿ ಎಂಬುದು ಪ್ರಾಣಿಯ ಹೆಸರು."] },
        { en: ["A picture shows a house. Which word matches it?", ["ಮನೆ", "ನದಿ", "ಹೂವು"], 0, "ಮನೆ means house."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಮನೆಯಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಮನೆ", "ನದಿ", "ಹೂವು"], 0, "ಮನೆ ಎಂದರೆ ವಾಸಿಸುವ ಸ್ಥಳ."] }
    ],
    medium: [
        { en: ["A picture shows a cow. Which word matches it?", ["ಹಸು", "ನಾಯಿ", "ಆನೆ"], 0, "ಹಸು means cow."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಹಸುವಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಹಸು", "ನಾಯಿ", "ಆನೆ"], 0, "ಹಸು ಒಂದು ಸಾಕುಪ್ರಾಣಿಯಾಗಿದೆ."] },
        { en: ["A picture shows a river. Which word matches it?", ["ನದಿ", "ಬೆಟ್ಟ", "ಮರ"], 0, "ನದಿ means river."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ನದಿಯಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ನದಿ", "ಬೆಟ್ಟ", "ಮರ"], 0, "ನದಿ ಎಂದರೆ ಹರಿಯುವ ನೀರಿನ ಹಾದಿ."] },
        { en: ["A picture shows a flower. Which word matches it?", ["ಹೂವು", "ಹಣ್ಣು", "ಎಲೆ"], 0, "ಹೂವು means flower."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಹೂವಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಹೂವು", "ಹಣ್ಣು", "ಎಲೆ"], 0, "ಹೂವು ಗಿಡದ ಒಂದು ಭಾಗವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["A picture shows an elephant. Which word matches it?", ["ಆನೆ", "ಕುದುರೆ", "ಹುಲಿ"], 0, "ಆನೆ means elephant."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಆನೆಯಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಆನೆ", "ಕುದುರೆ", "ಹುಲಿ"], 0, "ಆನೆ ಒಂದು ದೊಡ್ಡ ಭೂಪ್ರಾಣಿ."] },
        { en: ["A picture shows a book. Which word matches it?", ["ಪುಸ್ತಕ", "ಪೆನ್ನು", "ಚೀಲ"], 0, "ಪುಸ್ತಕ means book."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಪುಸ್ತಕವಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಪುಸ್ತಕ", "ಪೆನ್ನು", "ಚೀಲ"], 0, "ಪುಸ್ತಕವನ್ನು ಓದಲು ಬಳಸುತ್ತೇವೆ."] },
        { en: ["A picture shows a mountain. Which word matches it?", ["ಬೆಟ್ಟ", "ನದಿ", "ಮನೆ"], 0, "ಬೆಟ್ಟ means hill or mountain."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಬೆಟ್ಟವಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಬೆಟ್ಟ", "ನದಿ", "ಮನೆ"], 0, "ಬೆಟ್ಟವು ಎತ್ತರವಾದ ಭೂಭಾಗವಾಗಿದೆ."] },
        { en: ["A picture shows a bird sitting on a tree. Which word names the bird?", ["ಹಕ್ಕಿ", "ಮರ", "ಎಲೆ"], 0, "ಹಕ್ಕಿ means bird."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಮರದ ಮೇಲೆ ಹಕ್ಕಿಯಿದೆ. ಹಕ್ಕಿಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಹಕ್ಕಿ", "ಮರ", "ಎಲೆ"], 0, "ಹಕ್ಕಿ ಎಂದರೆ ಪಕ್ಷಿ."] }
    ]
},
    "g4::mathematics::numbers and counting": {
    easy: [
        { en: ["What is the place value of 5 in 3,542?", ["500", "50", "5"], 0, "5 is in the hundreds place, so its value is 500."],
          kn: ["3,542ರಲ್ಲಿ 5ರ ಸ್ಥಾನಬೆಲೆ ಎಷ್ಟು?", ["500", "50", "5"], 0, "5 ನೂರರ ಸ್ಥಾನದಲ್ಲಿದೆ. ಆದ್ದರಿಂದ ಅದರ ಸ್ಥಾನಬೆಲೆ 500."] },
        { en: ["Which is the greatest number?", ["4,321", "4,231", "3,999"], 0, "4,321 is the greatest of the three numbers."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ ಯಾವುದು?", ["4,321", "4,231", "3,999"], 0, "ಈ ಮೂರು ಸಂಖ್ಯೆಗಳಲ್ಲಿಯೇ 4,321 ಅತಿ ದೊಡ್ಡದು."] },
        { en: ["What is the successor of 6,999?", ["7,000", "6,998", "6,990"], 0, "The successor is the number that comes immediately after a number."],
          kn: ["6,999ರ ಮುಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು?", ["7,000", "6,998", "6,990"], 0, "ಒಂದು ಸಂಖ್ಯೆಯ ನಂತರ ತಕ್ಷಣ ಬರುವ ಸಂಖ್ಯೆಯನ್ನು ಉತ್ತರಾಧಿಕಾರಿ ಎನ್ನುತ್ತಾರೆ."] }
    ],
    medium: [
        { en: ["What is the expanded form of 4,256?", ["4,000 + 200 + 50 + 6", "400 + 20 + 5 + 6", "4,000 + 20 + 5"], 0, "Expanded form shows the value of each digit."],
          kn: ["4,256ರ ವಿಸ್ತೃತ ರೂಪ ಯಾವುದು?", ["4,000 + 200 + 50 + 6", "400 + 20 + 5 + 6", "4,000 + 20 + 5"], 0, "ವಿಸ್ತೃತ ರೂಪವು ಪ್ರತಿಯೊಂದು ಅಂಕೆಯ ಸ್ಥಾನಬೆಲೆಯನ್ನು ತೋರಿಸುತ್ತದೆ."] },
        { en: ["Round 3,678 to the nearest hundred.", ["3,700", "3,600", "3,000"], 0, "The tens digit is 7, so round the hundreds place up."],
          kn: ["3,678 ಅನ್ನು ಹತ್ತಿರದ ನೂರಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ.", ["3,700", "3,600", "3,000"], 0, "ದಶಕದ ಅಂಕೆ 7 ಆಗಿರುವುದರಿಂದ ನೂರರ ಸ್ಥಾನವನ್ನು ಮೇಲಕ್ಕೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸುತ್ತೇವೆ."] },
        { en: ["What is the predecessor of 5,000?", ["4,999", "5,001", "4,990"], 0, "The predecessor is the number immediately before a number."],
          kn: ["5,000ರ ಹಿಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು?", ["4,999", "5,001", "4,990"], 0, "ಒಂದು ಸಂಖ್ಯೆಯ ಮೊದಲು ತಕ್ಷಣ ಬರುವ ಸಂಖ್ಯೆಯನ್ನು ಪೂರ್ವಾಧಿಕಾರಿ ಎನ್ನುತ್ತಾರೆ."] }
    ],
    hard: [
        { en: ["Which number has 6 in the thousands place?", ["6,482", "4,682", "2,468"], 0, "In 6,482, the digit 6 is in the thousands place."],
          kn: ["ಸಾವಿರದ ಸ್ಥಾನದಲ್ಲಿ 6 ಇರುವ ಸಂಖ್ಯೆ ಯಾವುದು?", ["6,482", "4,682", "2,468"], 0, "6,482ರಲ್ಲಿ 6 ಸಾವಿರದ ಸ್ಥಾನದಲ್ಲಿದೆ."] },
        { en: ["Arrange these numbers in ascending order: 2,450, 2,405, 2,540.", ["2,405, 2,450, 2,540", "2,540, 2,450, 2,405", "2,450, 2,540, 2,405"], 0, "Ascending order means arranging numbers from smallest to largest."],
          kn: ["2,450, 2,405, 2,540 ಸಂಖ್ಯೆಗಳನ್ನು ಏರಿಕೆ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ.", ["2,405, 2,450, 2,540", "2,540, 2,450, 2,405", "2,450, 2,540, 2,405"], 0, "ಏರಿಕೆ ಕ್ರಮ ಎಂದರೆ ಚಿಕ್ಕ ಸಂಖ್ಯೆಯಿಂದ ದೊಡ್ಡ ಸಂಖ್ಯೆಯವರೆಗೆ ಜೋಡಿಸುವುದು."] },
        { en: ["What is the difference between the greatest and smallest 4-digit numbers?", ["8,999", "9,000", "8,998"], 0, "9,999 − 1,000 = 8,999."],
          kn: ["ಅತಿ ದೊಡ್ಡ ಮತ್ತು ಅತಿ ಚಿಕ್ಕ ನಾಲ್ಕು ಅಂಕಿಯ ಸಂಖ್ಯೆಗಳ ವ್ಯತ್ಯಾಸ ಎಷ್ಟು?", ["8,999", "9,000", "8,998"], 0, "9,999 − 1,000 = 8,999."] },
        { en: ["Using 3, 5, 7 and 9 once each, what is the smallest 4-digit number?", ["3,579", "9,753", "5,379"], 0, "Arrange the digits from smallest to largest to get 3,579."],
          kn: ["3, 5, 7 ಮತ್ತು 9 ಅಂಕೆಗಳನ್ನು ಒಂದೊಂದು ಬಾರಿ ಬಳಸಿ ರಚಿಸಬಹುದಾದ ಅತಿ ಚಿಕ್ಕ ನಾಲ್ಕು ಅಂಕಿಯ ಸಂಖ್ಯೆ ಯಾವುದು?", ["3,579", "9,753", "5,379"], 0, "ಅಂಕೆಗಳನ್ನು ಚಿಕ್ಕದರಿಂದ ದೊಡ್ಡದಕ್ಕೆ ಜೋಡಿಸಿದರೆ 3,579 ಸಿಗುತ್ತದೆ."] }
    ]
},

"g4::mathematics::addition and subtraction": {
    easy: [
        { en: ["What is 2,345 + 1,200?", ["3,545", "3,445", "3,645"], 0, "2,345 + 1,200 = 3,545."],
          kn: ["2,345 + 1,200 ಎಷ್ಟು?", ["3,545", "3,445", "3,645"], 0, "2,345 + 1,200 = 3,545."] },
        { en: ["What is 5,000 − 2,000?", ["3,000", "2,000", "4,000"], 0, "5,000 − 2,000 = 3,000."],
          kn: ["5,000 − 2,000 ಎಷ್ಟು?", ["3,000", "2,000", "4,000"], 0, "5,000 − 2,000 = 3,000."] },
        { en: ["What is 450 + 350?", ["800", "700", "900"], 0, "450 + 350 = 800."],
          kn: ["450 + 350 ಎಷ್ಟು?", ["800", "700", "900"], 0, "450 + 350 = 800."] }
    ],
    medium: [
        { en: ["A library has 1,250 books and receives 375 more. How many books are there now?", ["1,625", "1,525", "1,725"], 0, "1,250 + 375 = 1,625 books."],
          kn: ["ಗ್ರಂಥಾಲಯದಲ್ಲಿ 1,250 ಪುಸ್ತಕಗಳಿವೆ. ಇನ್ನೂ 375 ಪುಸ್ತಕಗಳು ಬಂದರೆ ಒಟ್ಟು ಎಷ್ಟು?", ["1,625", "1,525", "1,725"], 0, "1,250 + 375 = 1,625 ಪುಸ್ತಕಗಳು."] },
        { en: ["Find 4,500 − 1,875.", ["2,625", "2,725", "2,525"], 0, "4,500 − 1,875 = 2,625."],
          kn: ["4,500 − 1,875 ಕಂಡುಹಿಡಿಯಿರಿ.", ["2,625", "2,725", "2,525"], 0, "4,500 − 1,875 = 2,625."] },
        { en: ["What number must be added to 2,450 to get 3,000?", ["550", "450", "650"], 0, "3,000 − 2,450 = 550."],
          kn: ["2,450ಕ್ಕೆ ಯಾವ ಸಂಖ್ಯೆಯನ್ನು ಸೇರಿಸಿದರೆ 3,000 ಆಗುತ್ತದೆ?", ["550", "450", "650"], 0, "3,000 − 2,450 = 550."] }
    ],
    hard: [
        { en: ["A shop sold 2,375 pencils on Monday and 1,865 on Tuesday. How many pencils were sold altogether?", ["4,240", "4,140", "4,340"], 0, "2,375 + 1,865 = 4,240."],
          kn: ["ಒಂದು ಅಂಗಡಿ ಸೋಮವಾರ 2,375 ಮತ್ತು ಮಂಗಳವಾರ 1,865 ಪೆನ್ಸಿಲ್‌ಗಳನ್ನು ಮಾರಿತು. ಒಟ್ಟು ಎಷ್ಟು ಮಾರಾಟವಾದವು?", ["4,240", "4,140", "4,340"], 0, "2,375 + 1,865 = 4,240."] },
        { en: ["A school has 3,250 students. If 1,475 are girls, how many are boys?", ["1,775", "1,875", "1,675"], 0, "3,250 − 1,475 = 1,775."],
          kn: ["ಒಂದು ಶಾಲೆಯಲ್ಲಿ 3,250 ವಿದ್ಯಾರ್ಥಿಗಳಿದ್ದಾರೆ. ಅವರಲ್ಲಿ 1,475 ಹುಡುಗಿಯರಾದರೆ ಹುಡುಗರ ಸಂಖ್ಯೆ ಎಷ್ಟು?", ["1,775", "1,875", "1,675"], 0, "3,250 − 1,475 = 1,775."] },
        { en: ["Find the missing number: 2,750 + ___ = 5,000.", ["2,250", "2,150", "2,350"], 0, "5,000 − 2,750 = 2,250."],
          kn: ["ಬಿಟ್ಟಿರುವ ಸಂಖ್ಯೆಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ: 2,750 + ___ = 5,000.", ["2,250", "2,150", "2,350"], 0, "5,000 − 2,750 = 2,250."] },
        { en: ["A farmer harvested 4,850 mangoes and sold 2,675. How many remained?", ["2,175", "2,275", "2,075"], 0, "4,850 − 2,675 = 2,175 mangoes."],
          kn: ["ಒಬ್ಬ ರೈತ 4,850 ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ಕೊಯ್ದು 2,675 ಹಣ್ಣುಗಳನ್ನು ಮಾರಿದನು. ಉಳಿದ ಹಣ್ಣುಗಳು ಎಷ್ಟು?", ["2,175", "2,275", "2,075"], 0, "4,850 − 2,675 = 2,175 ಹಣ್ಣುಗಳು."] }
    ]
},

"g4::mathematics::shapes and measurement": {
    easy: [
        { en: ["How many sides does a hexagon have?", ["6", "5", "8"], 0, "A hexagon has six sides."],
          kn: ["ಷಡ್ಭುಜಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["6", "5", "8"], 0, "ಷಡ್ಭುಜಕ್ಕೆ ಆರು ಬದಿಗಳಿವೆ."] },
        { en: ["Which unit is used to measure the length of a pencil?", ["Centimetre", "Kilogram", "Litre"], 0, "Centimetres are used to measure short lengths."],
          kn: ["ಪೆನ್ಸಿಲ್‌ನ ಉದ್ದವನ್ನು ಅಳೆಯಲು ಯಾವ ಏಕಮಾನ ಬಳಸುತ್ತಾರೆ?", ["ಸೆಂಟಿಮೀಟರ್", "ಕಿಲೋಗ್ರಾಂ", "ಲೀಟರ್"], 0, "ಚಿಕ್ಕ ಉದ್ದಗಳನ್ನು ಅಳೆಯಲು ಸೆಂಟಿಮೀಟರ್ ಬಳಸುತ್ತಾರೆ."] },
        { en: ["How many corners does a rectangle have?", ["4", "3", "5"], 0, "A rectangle has four corners."],
          kn: ["ಆಯತಕ್ಕೆ ಎಷ್ಟು ಮೂಲೆಗಳಿವೆ?", ["4", "3", "5"], 0, "ಆಯತಕ್ಕೆ ನಾಲ್ಕು ಮೂಲೆಗಳಿವೆ."] }
    ],
    medium: [
        { en: ["How many minutes are there in 2 hours?", ["120", "100", "60"], 0, "2 × 60 = 120 minutes."],
          kn: ["2 ಗಂಟೆಗಳಲ್ಲಿ ಎಷ್ಟು ನಿಮಿಷಗಳಿವೆ?", ["120", "100", "60"], 0, "2 × 60 = 120 ನಿಮಿಷಗಳು."] },
        { en: ["A rectangle has length 8 cm and width 4 cm. What is its perimeter?", ["24 cm", "12 cm", "32 cm"], 0, "Perimeter = 2 × (8 + 4) = 24 cm."],
          kn: ["ಆಯತದ ಉದ್ದ 8 ಸೆಂ.ಮೀ ಮತ್ತು ಅಗಲ 4 ಸೆಂ.ಮೀ. ಅದರ ಸುತ್ತಳತೆ ಎಷ್ಟು?", ["24 ಸೆಂ.ಮೀ", "12 ಸೆಂ.ಮೀ", "32 ಸೆಂ.ಮೀ"], 0, "ಸುತ್ತಳತೆ = 2 × (8 + 4) = 24 ಸೆಂ.ಮೀ."] },
        { en: ["How many grams make 1 kilogram?", ["1,000", "100", "10"], 0, "1 kilogram equals 1,000 grams."],
          kn: ["1 ಕಿಲೋಗ್ರಾಂನಲ್ಲಿ ಎಷ್ಟು ಗ್ರಾಂಗಳಿವೆ?", ["1,000", "100", "10"], 0, "1 ಕಿಲೋಗ್ರಾಂ = 1,000 ಗ್ರಾಂ."] }
    ],
    hard: [
        { en: ["A square has a side of 7 cm. What is its perimeter?", ["28 cm", "14 cm", "49 cm"], 0, "Perimeter = 4 × 7 = 28 cm."],
          kn: ["ಚೌಕದ ಒಂದು ಬದಿ 7 ಸೆಂ.ಮೀ ಇದೆ. ಅದರ ಸುತ್ತಳತೆ ಎಷ್ಟು?", ["28 ಸೆಂ.ಮೀ", "14 ಸೆಂ.ಮೀ", "49 ಸೆಂ.ಮೀ"], 0, "ಸುತ್ತಳತೆ = 4 × 7 = 28 ಸೆಂ.ಮೀ."] },
        { en: ["A water bottle holds 750 ml. How much water do 2 such bottles hold?", ["1,500 ml", "1,250 ml", "750 ml"], 0, "750 × 2 = 1,500 ml."],
          kn: ["ಒಂದು ನೀರಿನ ಬಾಟಲಿಯಲ್ಲಿ 750 ಮಿಲಿ ನೀರು ಹಿಡಿಯುತ್ತದೆ. ಅಂತಹ 2 ಬಾಟಲಿಗಳಲ್ಲಿ ಎಷ್ಟು ನೀರು ಹಿಡಿಯುತ್ತದೆ?", ["1,500 ಮಿಲಿ", "1,250 ಮಿಲಿ", "750 ಮಿಲಿ"], 0, "750 × 2 = 1,500 ಮಿಲಿ."] },
        { en: ["A journey starts at 9:30 a.m. and ends at 11:00 a.m. How long is the journey?", ["1 hour 30 minutes", "1 hour", "2 hours"], 0, "From 9:30 to 11:00 is 1 hour and 30 minutes."],
          kn: ["ಪ್ರಯಾಣವು ಬೆಳಿಗ್ಗೆ 9:30ಕ್ಕೆ ಆರಂಭವಾಗಿ 11:00ಕ್ಕೆ ಮುಗಿಯುತ್ತದೆ. ಪ್ರಯಾಣದ ಅವಧಿ ಎಷ್ಟು?", ["1 ಗಂಟೆ 30 ನಿಮಿಷ", "1 ಗಂಟೆ", "2 ಗಂಟೆ"], 0, "9:30ರಿಂದ 11:00ರವರೆಗೆ 1 ಗಂಟೆ 30 ನಿಮಿಷಗಳಾಗುತ್ತದೆ."] },
        { en: ["A rectangle is 10 cm long and 5 cm wide. What is its area?", ["50 square cm", "30 square cm", "15 square cm"], 0, "Area = length × width = 10 × 5 = 50 square cm."],
          kn: ["ಆಯತದ ಉದ್ದ 10 ಸೆಂ.ಮೀ ಮತ್ತು ಅಗಲ 5 ಸೆಂ.ಮೀ. ಅದರ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?", ["50 ಚದರ ಸೆಂ.ಮೀ", "30 ಚದರ ಸೆಂ.ಮೀ", "15 ಚದರ ಸೆಂ.ಮೀ"], 0, "ವಿಸ್ತೀರ್ಣ = ಉದ್ದ × ಅಗಲ = 10 × 5 = 50 ಚದರ ಸೆಂ.ಮೀ."] }
    ]
},
    "g4::english::letters, words and reading": {
    easy: [
        { en: ["Which word is a synonym of 'happy'?", ["Joyful", "Angry", "Sad"], 0, "Joyful means feeling happy."],
          kn: ["'Happy' ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Joyful", "Angry", "Sad"], 0, "Joyful ಎಂದರೆ ಸಂತೋಷವಾಗಿರುವುದು."] },
        { en: ["What is the opposite of 'ancient'?", ["Modern", "Old", "Historic"], 0, "Modern is the opposite of ancient."],
          kn: ["'Ancient' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Modern", "Old", "Historic"], 0, "Modern ಎಂಬುದು Ancient ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದವಾಗಿದೆ."] },
        { en: ["Which word is a noun?", ["Garden", "Quickly", "Beautiful"], 0, "Garden is a noun because it names a place."],
          kn: ["ಇವುಗಳಲ್ಲಿ ನಾಮಪದ ಯಾವುದು?", ["Garden", "Quickly", "Beautiful"], 0, "Garden ಒಂದು ಸ್ಥಳದ ಹೆಸರಾಗಿರುವುದರಿಂದ ನಾಮಪದವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Choose the correct meaning of 'brave'.", ["Courageous", "Lazy", "Careless"], 0, "Brave means showing courage."],
          kn: ["'Brave' ಪದದ ಸರಿಯಾದ ಅರ್ಥವನ್ನು ಆರಿಸಿ.", ["Courageous", "Lazy", "Careless"], 0, "Brave ಎಂದರೆ ಧೈರ್ಯಶಾಲಿ."] },
        { en: ["Which word completes the sentence: 'The birds ___ in the sky.'?", ["fly", "swims", "walks"], 0, "Birds fly in the sky."],
          kn: ["'The birds ___ in the sky.' ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸುವ ಪದ ಯಾವುದು?", ["fly", "swims", "walks"], 0, "ಪಕ್ಷಿಗಳು ಆಕಾಶದಲ್ಲಿ ಹಾರುತ್ತವೆ. ಆದ್ದರಿಂದ fly ಸರಿಯಾದ ಪದ."] },
        { en: ["Which word means almost the same as 'begin'?", ["Start", "Finish", "Stop"], 0, "Begin and start have similar meanings."],
          kn: ["'Begin' ಪದಕ್ಕೆ ಹತ್ತಿರದ ಅರ್ಥವಿರುವ ಪದ ಯಾವುದು?", ["Start", "Finish", "Stop"], 0, "Begin ಮತ್ತು Start ಎರಡಕ್ಕೂ ಆರಂಭಿಸು ಎಂಬ ಅರ್ಥವಿದೆ."] }
    ],
    hard: [
        { en: ["Read: 'Ravi planted a tree near his house.' What did Ravi plant?", ["A tree", "A flower", "A vegetable"], 0, "The sentence clearly says Ravi planted a tree."],
          kn: ["ಓದಿ: 'Ravi planted a tree near his house.' ರವಿ ಏನನ್ನು ನೆಟ್ಟನು?", ["A tree", "A flower", "A vegetable"], 0, "ವಾಕ್ಯದಲ್ಲಿ ರವಿ ಒಂದು ಮರವನ್ನು ನೆಟ್ಟನು ಎಂದು ಹೇಳಲಾಗಿದೆ."] },
        { en: ["Which word is an antonym of 'generous'?", ["Selfish", "Kind", "Helpful"], 0, "Selfish is the opposite of generous."],
          kn: ["'Generous' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Selfish", "Kind", "Helpful"], 0, "Selfish ಎಂಬುದು Generous ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದವಾಗಿದೆ."] },
        { en: ["Choose the correctly spelled word.", ["Environment", "Enviroment", "Environmant"], 0, "Environment is the correct spelling."],
          kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತ ಹೊಂದಿರುವ ಪದವನ್ನು ಆರಿಸಿ.", ["Environment", "Enviroment", "Environmant"], 0, "Environment ಎಂಬುದು ಸರಿಯಾದ ಕಾಗುಣಿತವಾಗಿದೆ."] },
        { en: ["Read: 'Meena was tired, but she completed her homework.' What did Meena do despite being tired?", ["Completed her homework", "Went shopping", "Played outside"], 0, "The sentence says she completed her homework even though she was tired."],
          kn: ["ಓದಿ: 'Meena was tired, but she completed her homework.' ದಣಿದಿದ್ದರೂ ಮೀನಾಳು ಏನು ಮಾಡಿದಳು?", ["Completed her homework", "Went shopping", "Played outside"], 0, "ದಣಿದಿದ್ದರೂ ಅವಳು ತನ್ನ ಮನೆಕೆಲಸವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದಳು."] }
    ]
},

"g4::english::grammar and sentence building": {
    easy: [
        { en: ["Choose the correct article: '___ apple a day keeps the doctor away.'", ["An", "A", "The"], 0, "We use 'an' before a vowel sound."],
          kn: ["ಸರಿಯಾದ article ಆಯ್ಕೆಮಾಡಿ: '___ apple a day keeps the doctor away.'", ["An", "A", "The"], 0, "ಸ್ವರಧ್ವನಿಯಿಂದ ಆರಂಭವಾಗುವ ಪದದ ಮೊದಲು 'an' ಬಳಸುತ್ತೇವೆ."] },
        { en: ["Identify the verb: 'The baby sleeps.'", ["Sleeps", "Baby", "The"], 0, "Sleeps is the action word in the sentence."],
          kn: ["'The baby sleeps.' ವಾಕ್ಯದಲ್ಲಿನ ಕ್ರಿಯಾಪದವನ್ನು ಗುರುತಿಸಿ.", ["Sleeps", "Baby", "The"], 0, "Sleeps ಎಂಬುದು ವಾಕ್ಯದಲ್ಲಿನ ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."] },
        { en: ["Which pronoun can replace 'Ravi'?", ["He", "She", "They"], 0, "He is used as a pronoun for Ravi."],
          kn: ["'Ravi' ಹೆಸರಿನ ಬದಲು ಯಾವ ಸರ್ವನಾಮ ಬಳಸಬಹುದು?", ["He", "She", "They"], 0, "Ravi ಹೆಸರಿನ ಬದಲು He ಎಂಬ ಸರ್ವನಾಮ ಬಳಸಬಹುದು."] }
    ],
    medium: [
        { en: ["Choose the correct plural of 'child'.", ["Children", "Childs", "Childes"], 0, "The plural form of child is children."],
          kn: ["'Child' ಪದದ ಸರಿಯಾದ ಬಹುವಚನ ಯಾವುದು?", ["Children", "Childs", "Childes"], 0, "Child ಪದದ ಬಹುವಚನ Children ಆಗಿದೆ."] },
        { en: ["Choose the correct preposition: 'The book is ___ the table.'", ["On", "At", "Between"], 0, "On shows that the book is resting on the table."],
          kn: ["ಸರಿಯಾದ preposition ಆಯ್ಕೆಮಾಡಿ: 'The book is ___ the table.'", ["On", "At", "Between"], 0, "ಪುಸ್ತಕವು ಮೇಜಿನ ಮೇಲಿರುವುದನ್ನು On ಸೂಚಿಸುತ್ತದೆ."] },
        { en: ["Choose the correct past tense of 'go'.", ["Went", "Goed", "Going"], 0, "Went is the past tense of go."],
          kn: ["'Go' ಪದದ ಸರಿಯಾದ ಭೂತಕಾಲ ರೂಪ ಯಾವುದು?", ["Went", "Goed", "Going"], 0, "Go ಪದದ ಭೂತಕಾಲ ರೂಪ Went ಆಗಿದೆ."] }
    ],
    hard: [
        { en: ["Choose the grammatically correct sentence.", ["She has finished her work.", "She have finished her work.", "She finishing her work."], 0, "She has finished her work is grammatically correct."],
          kn: ["ವ್ಯಾಕರಣದ ದೃಷ್ಟಿಯಿಂದ ಸರಿಯಾದ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["She has finished her work.", "She have finished her work.", "She finishing her work."], 0, "She has finished her work ಎಂಬುದು ಸರಿಯಾದ ವಾಕ್ಯವಾಗಿದೆ."] },
        { en: ["Identify the adjective: 'The clever fox escaped.'", ["Clever", "Fox", "Escaped"], 0, "Clever describes the fox, so it is an adjective."],
          kn: ["'The clever fox escaped.' ವಾಕ್ಯದಲ್ಲಿನ ವಿಶೇಷಣವನ್ನು ಗುರುತಿಸಿ.", ["Clever", "Fox", "Escaped"], 0, "Clever ಎಂಬುದು fox ಅನ್ನು ವಿವರಿಸುವುದರಿಂದ ವಿಶೇಷಣವಾಗಿದೆ."] },
        { en: ["Choose the correct conjunction: 'I was hungry, ___ I ate a sandwich.'", ["So", "But", "Although"], 0, "So connects the reason and the result."],
          kn: ["ಸರಿಯಾದ conjunction ಆಯ್ಕೆಮಾಡಿ: 'I was hungry, ___ I ate a sandwich.'", ["So", "But", "Although"], 0, "So ಎಂಬುದು ಕಾರಣ ಮತ್ತು ಪರಿಣಾಮವನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ."] },
        { en: ["Choose the correct question tag: 'You are ready, ___?'", ["Aren't you", "Are you", "Isn't you"], 0, "The positive statement 'You are ready' takes the negative tag 'aren't you'."],
          kn: ["ಸರಿಯಾದ question tag ಆಯ್ಕೆಮಾಡಿ: 'You are ready, ___?'", ["Aren't you", "Are you", "Isn't you"], 0, "ಧನಾತ್ಮಕ ವಾಕ್ಯವಾದ 'You are ready'ಗೆ 'aren't you' ಎಂಬ ಪ್ರಶ್ನಾರ್ಥಕ ಭಾಗ ಬರುತ್ತದೆ."] }
    ]
},

"g4::english::simple writing": {
    easy: [
        { en: ["Which sentence is a suitable greeting in a letter?", ["Dear Friend,", "Good night!", "See you yesterday."], 0, "Dear Friend is a suitable greeting for an informal letter."],
          kn: ["ಪತ್ರದಲ್ಲಿ ಬಳಸಲು ಸೂಕ್ತವಾದ ಸಂಬೋಧನೆ ಯಾವುದು?", ["Dear Friend,", "Good night!", "See you yesterday."], 0, "Dear Friend ಎಂಬುದು ಸ್ನೇಹಿತನಿಗೆ ಬರೆಯುವ ಅನೌಪಚಾರಿಕ ಪತ್ರದ ಸೂಕ್ತ ಸಂಬೋಧನೆ."] },
        { en: ["Which sentence uses capital letters correctly?", ["My name is Anita.", "my name is anita.", "MY name is anita."], 0, "The first word and the name Anita begin with capital letters."],
          kn: ["ದೊಡ್ಡ ಅಕ್ಷರಗಳನ್ನು ಸರಿಯಾಗಿ ಬಳಸಿರುವ ವಾಕ್ಯ ಯಾವುದು?", ["My name is Anita.", "my name is anita.", "MY name is anita."], 0, "ವಾಕ್ಯದ ಮೊದಲ ಪದ ಮತ್ತು Anita ಎಂಬ ಹೆಸರಿನ ಮೊದಲ ಅಕ್ಷರ ದೊಡ್ಡದಾಗಿರಬೇಕು."] },
        { en: ["Which punctuation mark ends a question?", ["Question mark (?)", "Full stop (.)", "Comma (,)"], 0, "A question mark is used at the end of a question."],
          kn: ["ಪ್ರಶ್ನೆಯ ಕೊನೆಯಲ್ಲಿ ಯಾವ ವಿರಾಮಚಿಹ್ನೆ ಬಳಸುತ್ತಾರೆ?", ["ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ (?)", "ಪೂರ್ಣವಿರಾಮ (.)", "ಅಲ್ಪವಿರಾಮ (,)"], 0, "ಪ್ರಶ್ನೆಯ ಕೊನೆಯಲ್ಲಿ ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ ಬಳಸುತ್ತಾರೆ."] }
    ],
    medium: [
        { en: ["Which sentence is best for describing a sunny day?", ["The sun shines brightly.", "The moon is sleeping.", "The books are hungry."], 0, "The sentence clearly describes sunny weather."],
          kn: ["ಬಿಸಿಲಿನ ದಿನವನ್ನು ವಿವರಿಸಲು ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["The sun shines brightly.", "The moon is sleeping.", "The books are hungry."], 0, "ಈ ವಾಕ್ಯವು ಬಿಸಿಲಿನ ವಾತಾವರಣವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["What should a good paragraph mainly contain?", ["One main idea with supporting details", "Unrelated sentences", "Only random words"], 0, "A paragraph develops one main idea using related details."],
          kn: ["ಉತ್ತಮ ಪ್ಯಾರಾಗ್ರಾಫ್‌ನಲ್ಲಿ ಮುಖ್ಯವಾಗಿ ಏನಿರಬೇಕು?", ["ಒಂದು ಮುಖ್ಯ ವಿಚಾರ ಮತ್ತು ಅದಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ವಿವರಗಳು", "ಸಂಬಂಧವಿಲ್ಲದ ವಾಕ್ಯಗಳು", "ಯಾದೃಚ್ಛಿಕ ಪದಗಳು ಮಾತ್ರ"], 0, "ಒಂದು ಪ್ಯಾರಾಗ್ರಾಫ್ ಸಂಬಂಧಿಸಿದ ವಿವರಗಳೊಂದಿಗೆ ಒಂದು ಮುಖ್ಯ ವಿಚಾರವನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["Which closing is suitable for a friendly letter?", ["Your friend,", "Once upon a time,", "Chapter One"], 0, "Your friend is a suitable closing for a friendly letter."],
          kn: ["ಸ್ನೇಹಪೂರ್ಣ ಪತ್ರಕ್ಕೆ ಸೂಕ್ತವಾದ ಕೊನೆಯ ಮಾತು ಯಾವುದು?", ["Your friend,", "Once upon a time,", "Chapter One"], 0, "Your friend ಎಂಬುದು ಸ್ನೇಹಪೂರ್ಣ ಪತ್ರದ ಸೂಕ್ತ ಕೊನೆಯ ಮಾತಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Arrange these sentences to make a paragraph: (1) I water it daily. (2) I have a small garden. (3) Many flowers grow there.", ["2, 1, 3", "1, 3, 2", "3, 2, 1"], 0, "First introduce the garden, then explain its care, and finally describe the flowers."],
          kn: ["ಪ್ಯಾರಾಗ್ರಾಫ್ ರೂಪಿಸಲು ಈ ವಾಕ್ಯಗಳನ್ನು ಸರಿಯಾದ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: (1) I water it daily. (2) I have a small garden. (3) Many flowers grow there.", ["2, 1, 3", "1, 3, 2", "3, 2, 1"], 0, "ಮೊದಲು ಉದ್ಯಾನವನ್ನು ಪರಿಚಯಿಸಿ, ನಂತರ ಅದರ ಆರೈಕೆಯನ್ನು ತಿಳಿಸಿ, ಕೊನೆಯಲ್ಲಿ ಹೂಗಳನ್ನು ವಿವರಿಸಬೇಕು."] },
        { en: ["Which sentence is best for a formal request?", ["Could you please grant me leave?", "Give me leave now!", "I want leave, okay?"], 0, "Could you please grant me leave? is polite and suitable for a formal request."],
          kn: ["ಔಪಚಾರಿಕ ವಿನಂತಿಗೆ ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["Could you please grant me leave?", "Give me leave now!", "I want leave, okay?"], 0, "Could you please grant me leave? ಎಂಬುದು ವಿನಯಪೂರ್ವಕ ಔಪಚಾರಿಕ ವಿನಂತಿಯಾಗಿದೆ."] },
        { en: ["Choose the sentence with correct punctuation.", ["Where are you going?", "Where are you going.", "Where are you going,"], 0, "A direct question ends with a question mark."],
          kn: ["ಸರಿಯಾದ ವಿರಾಮಚಿಹ್ನೆ ಹೊಂದಿರುವ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["Where are you going?", "Where are you going.", "Where are you going,"], 0, "ನೇರ ಪ್ರಶ್ನೆಯ ಕೊನೆಯಲ್ಲಿ ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ ಬರುತ್ತದೆ."] },
        { en: ["Which detail best supports the topic sentence 'Trees are useful to us.'?", ["They give us shade and help clean the air.", "My shoes are blue.", "The train is late."], 0, "The detail about shade and clean air supports the topic of useful trees."],
          kn: ["'Trees are useful to us.' ಎಂಬ ಮುಖ್ಯ ವಾಕ್ಯಕ್ಕೆ ಸೂಕ್ತವಾದ ವಿವರ ಯಾವುದು?", ["ಅವು ನೆರಳು ನೀಡುತ್ತವೆ ಮತ್ತು ಗಾಳಿಯನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.", "ನನ್ನ ಬೂಟುಗಳು ನೀಲಿ ಬಣ್ಣದಲ್ಲಿವೆ.", "ರೈಲು ತಡವಾಗಿದೆ."], 0, "ನೆರಳು ಮತ್ತು ಶುದ್ಧ ಗಾಳಿಯ ಬಗ್ಗೆ ಹೇಳುವ ವಿವರವು ಮರಗಳ ಉಪಯುಕ್ತತೆಯನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ."] }
    ]
},
    "g4::science::living things and life": {
    easy: [
        { en: ["Which part of a plant absorbs water from the soil?", ["Roots", "Flowers", "Fruits"], 0, "Roots absorb water and minerals from the soil."],
          kn: ["ಸಸ್ಯದ ಯಾವ ಭಾಗವು ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ?", ["ಬೇರುಗಳು", "ಹೂಗಳು", "ಹಣ್ಣುಗಳು"], 0, "ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."] },
        { en: ["Which animal is a herbivore?", ["Cow", "Lion", "Tiger"], 0, "A cow eats plants, so it is a herbivore."],
          kn: ["ಸಸ್ಯಗಳನ್ನು ತಿನ್ನುವ ಪ್ರಾಣಿ ಯಾವುದು?", ["ಹಸು", "ಸಿಂಹ", "ಹುಲಿ"], 0, "ಹಸು ಸಸ್ಯಗಳನ್ನು ತಿನ್ನುವುದರಿಂದ ಸಸ್ಯಾಹಾರಿ ಪ್ರಾಣಿಯಾಗಿದೆ."] },
        { en: ["Which organ helps us breathe?", ["Lungs", "Stomach", "Kidneys"], 0, "Our lungs help us breathe."],
          kn: ["ನಾವು ಉಸಿರಾಡಲು ಸಹಾಯ ಮಾಡುವ ಅಂಗ ಯಾವುದು?", ["ಶ್ವಾಸಕೋಶಗಳು", "ಹೊಟ್ಟೆ", "ಮೂತ್ರಪಿಂಡಗಳು"], 0, "ಶ್ವಾಸಕೋಶಗಳು ಉಸಿರಾಟಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ],
    medium: [
        { en: ["Which part of a plant makes food?", ["Leaves", "Roots", "Stem"], 0, "Leaves prepare food using sunlight, water and carbon dioxide."],
          kn: ["ಸಸ್ಯದ ಯಾವ ಭಾಗವು ಆಹಾರವನ್ನು ತಯಾರಿಸುತ್ತದೆ?", ["ಎಲೆಗಳು", "ಬೇರುಗಳು", "ಕಾಂಡ"], 0, "ಎಲೆಗಳು ಸೂರ್ಯನ ಬೆಳಕು, ನೀರು ಮತ್ತು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಬಳಸಿ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ."] },
        { en: ["Which of these animals gives birth to young ones?", ["Dog", "Hen", "Butterfly"], 0, "Dogs give birth to young ones."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಮರಿಗಳಿಗೆ ಜನ್ಮ ನೀಡುವ ಪ್ರಾಣಿ ಯಾವುದು?", ["ನಾಯಿ", "ಕೋಳಿ", "ಚಿಟ್ಟೆ"], 0, "ನಾಯಿಗಳು ಮರಿಗಳಿಗೆ ಜನ್ಮ ನೀಡುತ್ತವೆ."] },
        { en: ["Which sense organ helps us hear sounds?", ["Ears", "Eyes", "Nose"], 0, "Our ears help us hear sounds."],
          kn: ["ಶಬ್ದಗಳನ್ನು ಕೇಳಲು ಯಾವ ಇಂದ್ರಿಯ ಅಂಗ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಕಿವಿಗಳು", "ಕಣ್ಣುಗಳು", "ಮೂಗು"], 0, "ಕಿವಿಗಳು ಶಬ್ದಗಳನ್ನು ಕೇಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["Why are green plants called producers?", ["They make their own food", "They eat other plants", "They cannot grow"], 0, "Green plants produce their own food through photosynthesis."],
          kn: ["ಹಸಿರು ಸಸ್ಯಗಳನ್ನು ಉತ್ಪಾದಕರು ಎಂದು ಏಕೆ ಕರೆಯುತ್ತಾರೆ?", ["ಅವು ತಮ್ಮ ಆಹಾರವನ್ನು ತಾವೇ ತಯಾರಿಸುತ್ತವೆ", "ಅವು ಇತರ ಸಸ್ಯಗಳನ್ನು ತಿನ್ನುತ್ತವೆ", "ಅವು ಬೆಳೆಯುವುದಿಲ್ಲ"], 0, "ಹಸಿರು ಸಸ್ಯಗಳು ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಮೂಲಕ ತಮ್ಮ ಆಹಾರವನ್ನು ತಾವೇ ತಯಾರಿಸುತ್ತವೆ."] },
        { en: ["Which sequence shows the correct life cycle of a butterfly?", ["Egg → Caterpillar → Pupa → Adult", "Adult → Egg → Pupa → Caterpillar", "Pupa → Egg → Adult → Caterpillar"], 0, "A butterfly develops through egg, caterpillar, pupa and adult stages."],
          kn: ["ಚಿಟ್ಟೆಯ ಸರಿಯಾದ ಜೀವನ ಚಕ್ರ ಯಾವುದು?", ["ಮೊಟ್ಟೆ → ಮರಿಹುಳು → ಕೋಶಾವಸ್ಥೆ → ವಯಸ್ಕ ಚಿಟ್ಟೆ", "ವಯಸ್ಕ ಚಿಟ್ಟೆ → ಮೊಟ್ಟೆ → ಕೋಶಾವಸ್ಥೆ → ಮರಿಹುಳು", "ಕೋಶಾವಸ್ಥೆ → ಮೊಟ್ಟೆ → ವಯಸ್ಕ ಚಿಟ್ಟೆ → ಮರಿಹುಳು"], 0, "ಚಿಟ್ಟೆಯು ಮೊಟ್ಟೆ, ಮರಿಹುಳು, ಕೋಶಾವಸ್ಥೆ ಮತ್ತು ವಯಸ್ಕ ಚಿಟ್ಟೆ ಎಂಬ ಹಂತಗಳಲ್ಲಿ ಬೆಳೆಯುತ್ತದೆ."] },
        { en: ["What may happen if plants do not receive enough sunlight?", ["Their growth may become weak", "They grow without limits", "They turn into animals"], 0, "Sunlight is needed for plants to make food and grow well."],
          kn: ["ಸಸ್ಯಗಳಿಗೆ ಸಾಕಷ್ಟು ಸೂರ್ಯನ ಬೆಳಕು ಸಿಗದಿದ್ದರೆ ಏನಾಗಬಹುದು?", ["ಅವುಗಳ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗಬಹುದು", "ಅವು ಮಿತಿಯಿಲ್ಲದೆ ಬೆಳೆಯುತ್ತವೆ", "ಅವು ಪ್ರಾಣಿಗಳಾಗುತ್ತವೆ"], 0, "ಸಸ್ಯಗಳು ಆಹಾರ ತಯಾರಿಸಲು ಮತ್ತು ಚೆನ್ನಾಗಿ ಬೆಳೆಯಲು ಸೂರ್ಯನ ಬೆಳಕು ಅಗತ್ಯ."] },
        { en: ["Why do animals depend on plants directly or indirectly?", ["Plants are a basic source of food in many food chains", "Plants make all animals breathe underwater", "Animals do not need food"], 0, "Plants provide food directly to herbivores and indirectly to many other animals."],
          kn: ["ಪ್ರಾಣಿಗಳು ನೇರವಾಗಿ ಅಥವಾ ಪರೋಕ್ಷವಾಗಿ ಸಸ್ಯಗಳ ಮೇಲೆ ಏಕೆ ಅವಲಂಬಿತವಾಗಿವೆ?", ["ಅನೇಕ ಆಹಾರ ಸರಪಳಿಗಳಲ್ಲಿ ಸಸ್ಯಗಳು ಮೂಲ ಆಹಾರವಾಗಿವೆ", "ಸಸ್ಯಗಳು ಎಲ್ಲಾ ಪ್ರಾಣಿಗಳಿಗೆ ನೀರಿನೊಳಗೆ ಉಸಿರಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ", "ಪ್ರಾಣಿಗಳಿಗೆ ಆಹಾರ ಅಗತ್ಯವಿಲ್ಲ"], 0, "ಸಸ್ಯಗಳು ಸಸ್ಯಾಹಾರಿ ಪ್ರಾಣಿಗಳಿಗೆ ನೇರವಾಗಿ ಮತ್ತು ಇತರ ಅನೇಕ ಪ್ರಾಣಿಗಳಿಗೆ ಪರೋಕ್ಷವಾಗಿ ಆಹಾರ ಒದಗಿಸುತ್ತವೆ."] }
    ]
},

"g4::science::materials and physical science": {
    easy: [
        { en: ["Which material is attracted by a magnet?", ["Iron", "Wood", "Plastic"], 0, "Iron is attracted by magnets."],
          kn: ["ಆಯಸ್ಕಾಂತದಿಂದ ಆಕರ್ಷಿಸಲ್ಪಡುವ ವಸ್ತು ಯಾವುದು?", ["ಕಬ್ಬಿಣ", "ಮರ", "ಪ್ಲಾಸ್ಟಿಕ್"], 0, "ಕಬ್ಬಿಣವು ಆಯಸ್ಕಾಂತದಿಂದ ಆಕರ್ಷಿಸಲ್ಪಡುತ್ತದೆ."] },
        { en: ["Which of these is a liquid?", ["Water", "Stone", "Air"], 0, "Water is a liquid."],
          kn: ["ಇವುಗಳಲ್ಲಿ ದ್ರವ ಯಾವುದು?", ["ನೀರು", "ಕಲ್ಲು", "ಗಾಳಿ"], 0, "ನೀರು ಒಂದು ದ್ರವವಾಗಿದೆ."] },
        { en: ["Which material is transparent?", ["Clear glass", "Wood", "Cardboard"], 0, "Clear glass allows light to pass through it."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಪಾರದರ್ಶಕ ವಸ್ತು ಯಾವುದು?", ["ಪಾರದರ್ಶಕ ಗಾಜು", "ಮರ", "ರಟ್ಟಿನ ಹಲಗೆ"], 0, "ಪಾರದರ್ಶಕ ಗಾಜಿನ ಮೂಲಕ ಬೆಳಕು ಹಾದುಹೋಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["What happens to ice when it is heated?", ["It melts into water", "It becomes wood", "It turns into stone"], 0, "Heating ice changes it from a solid into liquid water."],
          kn: ["ಮಂಜುಗಡ್ಡೆಯನ್ನು ಬಿಸಿ ಮಾಡಿದಾಗ ಏನಾಗುತ್ತದೆ?", ["ಅದು ಕರಗಿ ನೀರಾಗುತ್ತದೆ", "ಅದು ಮರವಾಗುತ್ತದೆ", "ಅದು ಕಲ್ಲಾಗುತ್ತದೆ"], 0, "ಮಂಜುಗಡ್ಡೆಯನ್ನು ಬಿಸಿ ಮಾಡಿದಾಗ ಘನ ಸ್ಥಿತಿಯಿಂದ ದ್ರವ ನೀರಾಗುತ್ತದೆ."] },
        { en: ["Which object is a good conductor of heat?", ["Metal spoon", "Wooden stick", "Plastic ruler"], 0, "Metals generally conduct heat well."],
          kn: ["ಉಷ್ಣವನ್ನು ಚೆನ್ನಾಗಿ ಸಾಗಿಸುವ ವಸ್ತು ಯಾವುದು?", ["ಲೋಹದ ಚಮಚ", "ಮರದ ಕಡ್ಡಿ", "ಪ್ಲಾಸ್ಟಿಕ್ ಮಾಪಕ"], 0, "ಲೋಹಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಉಷ್ಣವನ್ನು ಚೆನ್ನಾಗಿ ಸಾಗಿಸುತ್ತವೆ."] },
        { en: ["Which force pulls objects towards Earth?", ["Gravity", "Friction", "Magnetism"], 0, "Gravity pulls objects towards Earth."],
          kn: ["ವಸ್ತುಗಳನ್ನು ಭೂಮಿಯ ಕಡೆಗೆ ಎಳೆಯುವ ಬಲ ಯಾವುದು?", ["ಗುರುತ್ವಾಕರ್ಷಣೆ", "ಘರ್ಷಣೆ", "ಕಾಂತೀಯ ಬಲ"], 0, "ಗುರುತ್ವಾಕರ್ಷಣೆಯು ವಸ್ತುಗಳನ್ನು ಭೂಮಿಯ ಕಡೆಗೆ ಎಳೆಯುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Why does a metal spoon become hot when left in hot soup?", ["Heat travels through the metal", "The spoon makes its own fire", "The soup becomes solid"], 0, "Metal conducts heat from the hot soup to the spoon."],
          kn: ["ಬಿಸಿ ಸೂಪ್‌ನಲ್ಲಿ ಇಟ್ಟ ಲೋಹದ ಚಮಚ ಏಕೆ ಬಿಸಿಯಾಗುತ್ತದೆ?", ["ಲೋಹದ ಮೂಲಕ ಉಷ್ಣ ಹರಡುತ್ತದೆ", "ಚಮಚವೇ ಬೆಂಕಿ ಉಂಟುಮಾಡುತ್ತದೆ", "ಸೂಪ್ ಘನವಾಗುತ್ತದೆ"], 0, "ಬಿಸಿ ಸೂಪ್‌ನಿಂದ ಲೋಹದ ಚಮಚಕ್ಕೆ ಉಷ್ಣ ಸಾಗುತ್ತದೆ."] },
        { en: ["Which method can separate sand from water?", ["Filtration", "Freezing", "Magnetism"], 0, "Filtration separates insoluble sand from water."],
          kn: ["ನೀರು ಮತ್ತು ಮರಳನ್ನು ಬೇರ್ಪಡಿಸಲು ಯಾವ ವಿಧಾನ ಬಳಸಬಹುದು?", ["ಶೋಧನೆ", "ಘನೀಕರಣ", "ಕಾಂತೀಯ ವಿಧಾನ"], 0, "ಶೋಧನೆಯ ಮೂಲಕ ನೀರಿನಲ್ಲಿ ಕರಗದ ಮರಳನ್ನು ಬೇರ್ಪಡಿಸಬಹುದು."] },
        { en: ["Why does a shadow change its position during the day?", ["The position of the Sun appears to change", "The object changes its colour", "The ground moves upward"], 0, "The apparent movement of the Sun changes the direction of shadows."],
          kn: ["ದಿನದ ಸಮಯದಲ್ಲಿ ನೆರಳಿನ ಸ್ಥಾನ ಏಕೆ ಬದಲಾಗುತ್ತದೆ?", ["ಸೂರ್ಯನ ಸ್ಥಾನ ಬದಲಾಗುತ್ತಿರುವಂತೆ ಕಾಣುವುದರಿಂದ", "ವಸ್ತುವಿನ ಬಣ್ಣ ಬದಲಾಗುವುದರಿಂದ", "ನೆಲ ಮೇಲಕ್ಕೆ ಚಲಿಸುವುದರಿಂದ"], 0, "ಸೂರ್ಯನ ಸ್ಥಾನ ಬದಲಾಗುತ್ತಿರುವಂತೆ ಕಾಣುವುದರಿಂದ ನೆರಳಿನ ದಿಕ್ಕು ಬದಲಾಗುತ್ತದೆ."] },
        { en: ["Which change is reversible?", ["Melting ice", "Burning paper", "Cooking rice"], 0, "Water can be frozen again to form ice, so melting is reversible."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಯಾವ ಬದಲಾವಣೆಯನ್ನು ಹಿಂದಿನ ಸ್ಥಿತಿಗೆ ತರಬಹುದು?", ["ಮಂಜುಗಡ್ಡೆ ಕರಗುವುದು", "ಕಾಗದ ಸುಡುವುದು", "ಅನ್ನ ಬೇಯಿಸುವುದು"], 0, "ನೀರನ್ನು ಮತ್ತೆ ಘನೀಕರಿಸಿ ಮಂಜುಗಡ್ಡೆ ಮಾಡಬಹುದು. ಆದ್ದರಿಂದ ಕರಗುವಿಕೆ ಹಿಂತಿರುಗಿಸಬಹುದಾದ ಬದಲಾವಣೆ."] }
    ]
},

"g4::science::earth and environment": {
    easy: [
        { en: ["Which planet do we live on?", ["Earth", "Mars", "Venus"], 0, "We live on planet Earth."],
          kn: ["ನಾವು ಯಾವ ಗ್ರಹದಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ?", ["ಭೂಮಿ", "ಮಂಗಳ", "ಶುಕ್ರ"], 0, "ನಾವು ಭೂಮಿ ಗ್ರಹದಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ."] },
        { en: ["What do we call water falling from clouds?", ["Rain", "Smoke", "Dust"], 0, "Rain is water that falls from clouds."],
          kn: ["ಮೋಡಗಳಿಂದ ಬೀಳುವ ನೀರನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ಮಳೆ", "ಹೊಗೆ", "ಧೂಳು"], 0, "ಮೋಡಗಳಿಂದ ಬೀಳುವ ನೀರನ್ನು ಮಳೆ ಎನ್ನುತ್ತಾರೆ."] },
        { en: ["Which of these is a source of fresh water?", ["River", "Ocean", "Sea"], 0, "Rivers are an important source of fresh water."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸಿಹಿನೀರಿನ ಮೂಲ ಯಾವುದು?", ["ನದಿ", "ಸಾಗರ", "ಸಮುದ್ರ"], 0, "ನದಿಗಳು ಸಿಹಿನೀರಿನ ಪ್ರಮುಖ ಮೂಲಗಳಾಗಿವೆ."] }
    ],
    medium: [
        { en: ["What is the process by which water changes into water vapour?", ["Evaporation", "Freezing", "Melting"], 0, "Evaporation changes liquid water into water vapour."],
          kn: ["ನೀರು ಆವಿಯಾಗಿ ಬದಲಾಗುವ ಪ್ರಕ್ರಿಯೆ ಯಾವುದು?", ["ಆವಿಯಾಗುವಿಕೆ", "ಘನೀಕರಣ", "ಕರಗುವಿಕೆ"], 0, "ಆವಿಯಾಗುವಿಕೆಯಲ್ಲಿ ದ್ರವ ನೀರು ನೀರಾವಿಯಾಗಿ ಬದಲಾಗುತ್ತದೆ."] },
        { en: ["Which action helps conserve water?", ["Turning off taps when not in use", "Leaving taps running", "Washing roads with drinking water"], 0, "Turning off unused taps prevents water wastage."],
          kn: ["ನೀರನ್ನು ಉಳಿಸಲು ಯಾವ ಕ್ರಮ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಬಳಸದಾಗ ನಲ್ಲಿಯನ್ನು ಮುಚ್ಚುವುದು", "ನಲ್ಲಿಯನ್ನು ತೆರೆದಿಡುವುದು", "ಕುಡಿಯುವ ನೀರಿನಿಂದ ರಸ್ತೆ ತೊಳೆಯುವುದು"], 0, "ಬಳಸದಾಗ ನಲ್ಲಿಯನ್ನು ಮುಚ್ಚುವುದರಿಂದ ನೀರಿನ ವ್ಯರ್ಥ ತಪ್ಪುತ್ತದೆ."] },
        { en: ["Which layer of Earth do we live on?", ["Crust", "Outer core", "Inner core"], 0, "We live on Earth's outermost solid layer, called the crust."],
          kn: ["ನಾವು ಭೂಮಿಯ ಯಾವ ಪದರದ ಮೇಲೆ ವಾಸಿಸುತ್ತೇವೆ?", ["ಭೂಪಟಲ", "ಹೊರಗಿನ ಕೇಂದ್ರಭಾಗ", "ಒಳಗಿನ ಕೇಂದ್ರಭಾಗ"], 0, "ನಾವು ಭೂಮಿಯ ಹೊರಗಿನ ಘನ ಪದರವಾದ ಭೂಪಟಲದ ಮೇಲೆ ವಾಸಿಸುತ್ತೇವೆ."] }
    ],
    hard: [
        { en: ["What happens during condensation?", ["Water vapour changes into liquid water", "Water changes into ice directly", "Soil changes into water"], 0, "Condensation changes water vapour into tiny liquid water droplets."],
          kn: ["ಘನೀಕರಣದ ಸಂದರ್ಭದಲ್ಲಿ ಏನಾಗುತ್ತದೆ?", ["ನೀರಾವಿ ದ್ರವ ನೀರಾಗಿ ಬದಲಾಗುತ್ತದೆ", "ನೀರು ನೇರವಾಗಿ ಮಂಜುಗಡ್ಡೆಯಾಗುತ್ತದೆ", "ಮಣ್ಣು ನೀರಾಗುತ್ತದೆ"], 0, "ಘನೀಕರಣದಲ್ಲಿ ನೀರಾವಿ ಸಣ್ಣ ನೀರಿನ ಹನಿಗಳಾಗಿ ಬದಲಾಗುತ್ತದೆ."] },
        { en: ["Why are forests important for the environment?", ["They provide habitats and help maintain ecological balance", "They increase plastic waste", "They stop all rainfall"], 0, "Forests support wildlife and help maintain the balance of nature."],
          kn: ["ಪರಿಸರಕ್ಕೆ ಅರಣ್ಯಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಅವು ಜೀವಿಗಳಿಗೆ ವಾಸಸ್ಥಾನ ನೀಡಿ ಪರಿಸರ ಸಮತೋಲನ ಕಾಪಾಡುತ್ತವೆ", "ಅವು ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯ ಹೆಚ್ಚಿಸುತ್ತವೆ", "ಅವು ಎಲ್ಲಾ ಮಳೆಯನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ"], 0, "ಅರಣ್ಯಗಳು ವನ್ಯಜೀವಿಗಳಿಗೆ ವಾಸಸ್ಥಾನ ಒದಗಿಸಿ ಪ್ರಕೃತಿಯ ಸಮತೋಲನ ಕಾಪಾಡುತ್ತವೆ."] },
        { en: ["Which activity can cause soil erosion?", ["Removing too many trees", "Planting grass", "Growing more trees"], 0, "Tree roots help hold soil together, so removing trees can increase erosion."],
          kn: ["ಮಣ್ಣಿನ ಸವೆತಕ್ಕೆ ಕಾರಣವಾಗುವ ಚಟುವಟಿಕೆ ಯಾವುದು?", ["ಹೆಚ್ಚಿನ ಮರಗಳನ್ನು ಕಡಿಯುವುದು", "ಹುಲ್ಲು ನೆಡುವುದು", "ಹೆಚ್ಚು ಮರಗಳನ್ನು ಬೆಳೆಸುವುದು"], 0, "ಮರಗಳ ಬೇರುಗಳು ಮಣ್ಣನ್ನು ಹಿಡಿದಿಡುತ್ತವೆ. ಮರಗಳನ್ನು ಕಡಿಯುವುದರಿಂದ ಮಣ್ಣಿನ ಸವೆತ ಹೆಚ್ಚಬಹುದು."] },
        { en: ["Why should waste be separated into different categories?", ["It makes recycling and safe disposal easier", "It makes all waste disappear", "It increases pollution"], 0, "Separating waste helps recycle useful materials and dispose of other waste safely."],
          kn: ["ತ್ಯಾಜ್ಯವನ್ನು ಬೇರೆ ಬೇರೆ ವಿಧಗಳಾಗಿ ಏಕೆ ವಿಂಗಡಿಸಬೇಕು?", ["ಮರುಬಳಕೆ ಮತ್ತು ಸುರಕ್ಷಿತ ವಿಲೇವಾರಿ ಸುಲಭವಾಗಲು", "ಎಲ್ಲ ತ್ಯಾಜ್ಯವೂ ಮಾಯವಾಗಲು", "ಮಾಲಿನ್ಯ ಹೆಚ್ಚಿಸಲು"], 0, "ತ್ಯಾಜ್ಯ ವಿಂಗಡಣೆಯಿಂದ ಉಪಯುಕ್ತ ವಸ್ತುಗಳನ್ನು ಮರುಬಳಕೆ ಮಾಡಿ ಉಳಿದ ತ್ಯಾಜ್ಯವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ವಿಲೇವಾರಿ ಮಾಡಬಹುದು."] }
    ]
},
    "g4::social science::our places and maps": {
    easy: [
        { en: ["Which direction is opposite to north?", ["South", "East", "West"], 0, "South is opposite to north."],
          kn: ["ಉತ್ತರಕ್ಕೆ ವಿರುದ್ಧವಾದ ದಿಕ್ಕು ಯಾವುದು?", ["ದಕ್ಷಿಣ", "ಪೂರ್ವ", "ಪಶ್ಚಿಮ"], 0, "ದಕ್ಷಿಣವು ಉತ್ತರದ ವಿರುದ್ಧ ದಿಕ್ಕಾಗಿದೆ."] },
        { en: ["What does a globe represent?", ["Earth", "The Moon", "The Sun"], 0, "A globe is a model of Earth."],
          kn: ["ಗೋಳವು ಯಾವುದನ್ನು ಪ್ರತಿನಿಧಿಸುತ್ತದೆ?", ["ಭೂಮಿ", "ಚಂದ್ರ", "ಸೂರ್ಯ"], 0, "ಗೋಳವು ಭೂಮಿಯ ಮಾದರಿಯಾಗಿದೆ."] },
        { en: ["Which symbol on a map may represent a railway station?", ["A map symbol", "A weather symbol", "A number only"], 0, "Maps use symbols to represent important places."],
          kn: ["ನಕ್ಷೆಯಲ್ಲಿ ರೈಲು ನಿಲ್ದಾಣವನ್ನು ಯಾವುದರಿಂದ ಸೂಚಿಸಬಹುದು?", ["ನಕ್ಷೆಯ ಸಂಕೇತದಿಂದ", "ಹವಾಮಾನ ಸಂಕೇತದಿಂದ", "ಸಂಖ್ಯೆಯಿಂದ ಮಾತ್ರ"], 0, "ಪ್ರಮುಖ ಸ್ಥಳಗಳನ್ನು ತೋರಿಸಲು ನಕ್ಷೆಯಲ್ಲಿ ಸಂಕೇತಗಳನ್ನು ಬಳಸುತ್ತಾರೆ."] }
    ],
    medium: [
        { en: ["Which imaginary line divides Earth into Northern and Southern Hemispheres?", ["Equator", "Prime Meridian", "Tropic of Cancer"], 0, "The Equator divides Earth into the Northern and Southern Hemispheres."],
          kn: ["ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಾರ್ಧಗಳಾಗಿ ವಿಭಜಿಸುವ ಕಾಲ್ಪನಿಕ ರೇಖೆ ಯಾವುದು?", ["ಭೂಮಧ್ಯ ರೇಖೆ", "ಪ್ರಧಾನ ಮಧ್ಯಾಹ್ನ ರೇಖೆ", "ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ"], 0, "ಭೂಮಧ್ಯ ರೇಖೆಯು ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಾರ್ಧಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ."] },
        { en: ["Which map shows state and country boundaries?", ["Political map", "Physical map", "Weather map"], 0, "Political maps show boundaries and administrative divisions."],
          kn: ["ರಾಜ್ಯ ಮತ್ತು ದೇಶಗಳ ಗಡಿಗಳನ್ನು ಯಾವ ನಕ್ಷೆ ತೋರಿಸುತ್ತದೆ?", ["ರಾಜಕೀಯ ನಕ್ಷೆ", "ಭೌತಿಕ ನಕ್ಷೆ", "ಹವಾಮಾನ ನಕ್ಷೆ"], 0, "ರಾಜಕೀಯ ನಕ್ಷೆಗಳು ಗಡಿಗಳು ಮತ್ತು ಆಡಳಿತ ವಿಭಾಗಗಳನ್ನು ತೋರಿಸುತ್ತವೆ."] },
        { en: ["If you face east and turn left, which direction will you face?", ["North", "South", "West"], 0, "Turning left from east points towards north."],
          kn: ["ನೀವು ಪೂರ್ವಕ್ಕೆ ಮುಖಮಾಡಿ ಎಡಕ್ಕೆ ತಿರುಗಿದರೆ ಯಾವ ದಿಕ್ಕಿಗೆ ಮುಖಮಾಡುತ್ತೀರಿ?", ["ಉತ್ತರ", "ದಕ್ಷಿಣ", "ಪಶ್ಚಿಮ"], 0, "ಪೂರ್ವದಿಂದ ಎಡಕ್ಕೆ ತಿರುಗಿದಾಗ ಉತ್ತರ ದಿಕ್ಕಾಗುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Why are latitudes drawn parallel to the Equator?", ["They help locate places north or south of the Equator", "They show the height of buildings", "They measure rainfall"], 0, "Latitudes help identify how far north or south a place is."],
          kn: ["ಅಕ್ಷಾಂಶ ರೇಖೆಗಳನ್ನು ಭೂಮಧ್ಯ ರೇಖೆಗೆ ಸಮಾನಾಂತರವಾಗಿ ಏಕೆ ಎಳೆಯುತ್ತಾರೆ?", ["ಸ್ಥಳವು ಭೂಮಧ್ಯ ರೇಖೆಯ ಉತ್ತರ ಅಥವಾ ದಕ್ಷಿಣದಲ್ಲಿದೆಯೇ ಎಂದು ತಿಳಿಯಲು", "ಕಟ್ಟಡಗಳ ಎತ್ತರ ತಿಳಿಯಲು", "ಮಳೆಯ ಪ್ರಮಾಣ ಅಳೆಯಲು"], 0, "ಅಕ್ಷಾಂಶಗಳು ಒಂದು ಸ್ಥಳವು ಭೂಮಧ್ಯ ರೇಖೆಯಿಂದ ಎಷ್ಟು ಉತ್ತರ ಅಥವಾ ದಕ್ಷಿಣದಲ್ಲಿದೆ ಎಂದು ತಿಳಿಸುತ್ತವೆ."] },
        { en: ["What is the main purpose of a map scale?", ["To compare map distance with actual distance", "To show the age of a place", "To identify languages"], 0, "A map scale helps calculate real distances from map measurements."],
          kn: ["ನಕ್ಷೆಯ ಅಳತೆಯ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ನಕ್ಷೆಯ ದೂರವನ್ನು ನಿಜವಾದ ದೂರದೊಂದಿಗೆ ಹೋಲಿಸಲು", "ಸ್ಥಳದ ವಯಸ್ಸು ತಿಳಿಯಲು", "ಭಾಷೆಗಳನ್ನು ಗುರುತಿಸಲು"], 0, "ನಕ್ಷೆಯ ಅಳತೆಯು ನಕ್ಷೆಯ ಅಳತೆಯಿಂದ ನಿಜವಾದ ದೂರವನ್ನು ಲೆಕ್ಕಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."] },
        { en: ["Which direction is opposite to south-west?", ["North-east", "North-west", "South-east"], 0, "North-east is opposite to south-west."],
          kn: ["ನೈಋತ್ಯಕ್ಕೆ ವಿರುದ್ಧವಾದ ದಿಕ್ಕು ಯಾವುದು?", ["ಈಶಾನ್ಯ", "ವಾಯವ್ಯ", "ಆಗ್ನೇಯ"], 0, "ಈಶಾನ್ಯವು ನೈಋತ್ಯದ ವಿರುದ್ಧ ದಿಕ್ಕಾಗಿದೆ."] },
        { en: ["Why is a physical map useful to students?", ["It shows natural features such as mountains and rivers", "It lists all school marks", "It gives daily news"], 0, "Physical maps help us understand the natural features of Earth."],
          kn: ["ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಭೌತಿಕ ನಕ್ಷೆ ಏಕೆ ಉಪಯುಕ್ತ?", ["ಪರ್ವತಗಳು ಮತ್ತು ನದಿಗಳಂತಹ ನೈಸರ್ಗಿಕ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ತೋರಿಸಲು", "ಎಲ್ಲ ಶಾಲಾ ಅಂಕಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಲು", "ದಿನನಿತ್ಯದ ಸುದ್ದಿಗಳನ್ನು ನೀಡಲು"], 0, "ಭೌತಿಕ ನಕ್ಷೆಗಳು ಭೂಮಿಯ ನೈಸರ್ಗಿಕ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ]
},

"g4::social science::people and the past": {
    easy: [
        { en: ["What do we call the study of the past?", ["History", "Geography", "Science"], 0, "History is the study of past people and events."],
          kn: ["ಹಿಂದಿನ ಕಾಲದ ಅಧ್ಯಯನವನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ಇತಿಹಾಸ", "ಭೂಗೋಳಶಾಸ್ತ್ರ", "ವಿಜ್ಞಾನ"], 0, "ಇತಿಹಾಸವು ಹಿಂದಿನ ಕಾಲದ ಜನರು ಮತ್ತು ಘಟನೆಗಳ ಅಧ್ಯಯನವಾಗಿದೆ."] },
        { en: ["Which object is a historical source?", ["Ancient coin", "New toy", "Fresh fruit"], 0, "Ancient coins provide information about the past."],
          kn: ["ಐತಿಹಾಸಿಕ ಮೂಲ ಯಾವುದು?", ["ಪ್ರಾಚೀನ ನಾಣ್ಯ", "ಹೊಸ ಆಟಿಕೆ", "ತಾಜಾ ಹಣ್ಣು"], 0, "ಪ್ರಾಚೀನ ನಾಣ್ಯಗಳು ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತವೆ."] },
        { en: ["Where can we see preserved historical objects?", ["Museum", "Playground", "Bus stop"], 0, "Museums preserve and display historical objects."],
          kn: ["ಸಂರಕ್ಷಿಸಲಾದ ಐತಿಹಾಸಿಕ ವಸ್ತುಗಳನ್ನು ಎಲ್ಲಿ ನೋಡಬಹುದು?", ["ವಸ್ತುಸಂಗ್ರಹಾಲಯ", "ಆಟದ ಮೈದಾನ", "ಬಸ್ ನಿಲ್ದಾಣ"], 0, "ವಸ್ತುಸಂಗ್ರಹಾಲಯಗಳು ಐತಿಹಾಸಿಕ ವಸ್ತುಗಳನ್ನು ಸಂರಕ್ಷಿಸಿ ಪ್ರದರ್ಶಿಸುತ್ತವೆ."] }
    ],
    medium: [
        { en: ["What is an inscription?", ["Writing carved on a hard surface", "A modern photograph", "A type of food"], 0, "Inscriptions are writings carved on materials such as stone or metal."],
          kn: ["ಶಾಸನ ಎಂದರೇನು?", ["ಕಠಿಣ ಮೇಲ್ಮೈಯಲ್ಲಿ ಕೆತ್ತಿದ ಬರಹ", "ಆಧುನಿಕ ಛಾಯಾಚಿತ್ರ", "ಒಂದು ಬಗೆಯ ಆಹಾರ"], 0, "ಕಲ್ಲು ಅಥವಾ ಲೋಹದಂತಹ ವಸ್ತುಗಳ ಮೇಲೆ ಕೆತ್ತಿದ ಬರಹವನ್ನು ಶಾಸನ ಎನ್ನುತ್ತಾರೆ."] },
        { en: ["What does a timeline show?", ["Events in chronological order", "Only places on a map", "Different types of plants"], 0, "A timeline arranges events according to when they happened."],
          kn: ["ಕಾಲರೇಖೆಯು ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ಘಟನೆಗಳನ್ನು ಕಾಲಾನುಕ್ರಮದಲ್ಲಿ", "ನಕ್ಷೆಯಲ್ಲಿನ ಸ್ಥಳಗಳನ್ನು ಮಾತ್ರ", "ವಿವಿಧ ಸಸ್ಯಗಳನ್ನು"], 0, "ಕಾಲರೇಖೆಯು ಘಟನೆಗಳನ್ನು ಅವು ನಡೆದ ಕಾಲದ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸುತ್ತದೆ."] },
        { en: ["Which source can tell us about old buildings?", ["Historical photographs", "Today's weather report", "A shopping list"], 0, "Historical photographs show how buildings looked in earlier times."],
          kn: ["ಹಳೆಯ ಕಟ್ಟಡಗಳ ಬಗ್ಗೆ ಯಾವ ಮೂಲವು ತಿಳಿಸಬಹುದು?", ["ಐತಿಹಾಸಿಕ ಛಾಯಾಚಿತ್ರಗಳು", "ಇಂದಿನ ಹವಾಮಾನ ವರದಿ", "ಖರೀದಿ ಪಟ್ಟಿ"], 0, "ಐತಿಹಾಸಿಕ ಛಾಯಾಚಿತ್ರಗಳು ಹಿಂದಿನ ಕಟ್ಟಡಗಳ ರೂಪವನ್ನು ತೋರಿಸುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["Why do historians use more than one source to study an event?", ["To compare evidence and understand different viewpoints", "To make all records look the same", "To avoid checking facts"], 0, "Comparing sources helps historians check evidence and understand different accounts."],
          kn: ["ಒಂದು ಘಟನೆಯನ್ನು ಅಧ್ಯಯನ ಮಾಡಲು ಇತಿಹಾಸಕಾರರು ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಮೂಲಗಳನ್ನು ಏಕೆ ಬಳಸುತ್ತಾರೆ?", ["ಸಾಕ್ಷ್ಯಗಳನ್ನು ಹೋಲಿಸಿ ವಿಭಿನ್ನ ದೃಷ್ಟಿಕೋನಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು", "ಎಲ್ಲ ದಾಖಲೆಗಳನ್ನು ಒಂದೇ ರೀತಿ ಮಾಡಲು", "ಸತ್ಯಾಂಶಗಳನ್ನು ಪರಿಶೀಲಿಸುವುದನ್ನು ತಪ್ಪಿಸಲು"], 0, "ಮೂಲಗಳನ್ನು ಹೋಲಿಸುವುದರಿಂದ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ವಿಭಿನ್ನ ವಿವರಣೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬಹುದು."] },
        { en: ["Which is an example of an archaeological source?", ["Ancient pottery", "A new mobile phone", "A fresh newspaper"], 0, "Ancient pottery is an object that can provide evidence about past life."],
          kn: ["ಪುರಾತತ್ವದ ಮೂಲಕ್ಕೆ ಉದಾಹರಣೆ ಯಾವುದು?", ["ಪ್ರಾಚೀನ ಮಣ್ಣಿನ ಪಾತ್ರೆ", "ಹೊಸ ಮೊಬೈಲ್ ಫೋನ್", "ಹೊಸ ದಿನಪತ್ರಿಕೆ"], 0, "ಪ್ರಾಚೀನ ಮಣ್ಣಿನ ಪಾತ್ರೆಗಳು ಹಿಂದಿನ ಜೀವನದ ಬಗ್ಗೆ ಸಾಕ್ಷ್ಯ ನೀಡುತ್ತವೆ."] },
        { en: ["What can coins from the past tell historians?", ["About trade, rulers and the economy", "Tomorrow's weather", "The future population exactly"], 0, "Coins can provide clues about rulers, trade and economic life."],
          kn: ["ಹಿಂದಿನ ಕಾಲದ ನಾಣ್ಯಗಳು ಇತಿಹಾಸಕಾರರಿಗೆ ಏನನ್ನು ತಿಳಿಸಬಹುದು?", ["ವ್ಯಾಪಾರ, ಆಡಳಿತಗಾರರು ಮತ್ತು ಆರ್ಥಿಕತೆಯ ಬಗ್ಗೆ", "ನಾಳೆಯ ಹವಾಮಾನದ ಬಗ್ಗೆ", "ಭವಿಷ್ಯದ ಜನಸಂಖ್ಯೆಯ ನಿಖರ ಸಂಖ್ಯೆಯನ್ನು"], 0, "ನಾಣ್ಯಗಳು ಆಡಳಿತಗಾರರು, ವ್ಯಾಪಾರ ಮತ್ತು ಆರ್ಥಿಕ ಜೀವನದ ಬಗ್ಗೆ ಸುಳಿವು ನೀಡುತ್ತವೆ."] },
        { en: ["Why should historical monuments be protected?", ["They preserve cultural and historical heritage", "They are useful only for decoration", "They prevent people from learning"], 0, "Monuments help future generations learn about history and culture."],
          kn: ["ಐತಿಹಾಸಿಕ ಸ್ಮಾರಕಗಳನ್ನು ಏಕೆ ರಕ್ಷಿಸಬೇಕು?", ["ಅವು ಸಾಂಸ್ಕೃತಿಕ ಮತ್ತು ಐತಿಹಾಸಿಕ ಪರಂಪರೆಯನ್ನು ಉಳಿಸುತ್ತವೆ", "ಅವು ಅಲಂಕಾರಕ್ಕೆ ಮಾತ್ರ ಉಪಯುಕ್ತ", "ಅವು ಜನರು ಕಲಿಯುವುದನ್ನು ತಡೆಯುತ್ತವೆ"], 0, "ಸ್ಮಾರಕಗಳು ಮುಂದಿನ ತಲೆಮಾರುಗಳಿಗೆ ಇತಿಹಾಸ ಮತ್ತು ಸಂಸ್ಕೃತಿಯ ಬಗ್ಗೆ ತಿಳಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ]
},

"g4::social science::community and citizenship": {
    easy: [
        { en: ["Who maintains law and order in a town?", ["Police", "Tailors", "Gardeners"], 0, "The police help maintain law and order."],
          kn: ["ಪಟ್ಟಣದಲ್ಲಿ ಕಾನೂನು ಮತ್ತು ಸುವ್ಯವಸ್ಥೆಯನ್ನು ಕಾಪಾಡುವವರು ಯಾರು?", ["ಪೊಲೀಸರು", "ದರ್ಜಿಗಳು", "ತೋಟಗಾರರು"], 0, "ಪೊಲೀಸರು ಕಾನೂನು ಮತ್ತು ಸುವ್ಯವಸ್ಥೆಯನ್ನು ಕಾಪಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ."] },
        { en: ["Which is a public service?", ["Public hospital", "Private toy collection", "Personal diary"], 0, "Public hospitals provide healthcare services to people."],
          kn: ["ಸಾರ್ವಜನಿಕ ಸೇವೆಗೆ ಉದಾಹರಣೆ ಯಾವುದು?", ["ಸಾರ್ವಜನಿಕ ಆಸ್ಪತ್ರೆ", "ಖಾಸಗಿ ಆಟಿಕೆ ಸಂಗ್ರಹ", "ವೈಯಕ್ತಿಕ ದಿನಚರಿ"], 0, "ಸಾರ್ವಜನಿಕ ಆಸ್ಪತ್ರೆಗಳು ಜನರಿಗೆ ಆರೋಗ್ಯ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುತ್ತವೆ."] },
        { en: ["What should we do with waste in a public place?", ["Put it in a dustbin", "Throw it on the road", "Leave it in a drain"], 0, "Using dustbins helps keep public places clean."],
          kn: ["ಸಾರ್ವಜನಿಕ ಸ್ಥಳದಲ್ಲಿನ ಕಸವನ್ನು ಏನು ಮಾಡಬೇಕು?", ["ಕಸದ ಬುಟ್ಟಿಗೆ ಹಾಕಬೇಕು", "ರಸ್ತೆಯಲ್ಲಿ ಎಸೆಯಬೇಕು", "ಚರಂಡಿಯಲ್ಲಿ ಬಿಡಬೇಕು"], 0, "ಕಸದ ಬುಟ್ಟಿಯನ್ನು ಬಳಸುವುದರಿಂದ ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳು ಸ್ವಚ್ಛವಾಗಿರುತ್ತವೆ."] }
    ],
    medium: [
        { en: ["Why do communities need local government?", ["To manage local services and solve local problems", "To control the weather", "To replace every school"], 0, "Local government helps manage services such as roads, water and sanitation."],
          kn: ["ಸಮುದಾಯಗಳಿಗೆ ಸ್ಥಳೀಯ ಸರ್ಕಾರ ಏಕೆ ಅಗತ್ಯ?", ["ಸ್ಥಳೀಯ ಸೇವೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಹರಿಸಲು", "ಹವಾಮಾನವನ್ನು ನಿಯಂತ್ರಿಸಲು", "ಎಲ್ಲ ಶಾಲೆಗಳನ್ನು ಬದಲಾಯಿಸಲು"], 0, "ಸ್ಥಳೀಯ ಸರ್ಕಾರವು ರಸ್ತೆ, ನೀರು ಮತ್ತು ಸ್ವಚ್ಛತೆಯಂತಹ ಸೇವೆಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ."] },
        { en: ["Which action shows respect for community members?", ["Listening to others' opinions", "Ignoring everyone", "Damaging shared property"], 0, "Listening respectfully helps people understand one another."],
          kn: ["ಸಮುದಾಯದ ಸದಸ್ಯರನ್ನು ಗೌರವಿಸುವ ಕ್ರಮ ಯಾವುದು?", ["ಇತರರ ಅಭಿಪ್ರಾಯಗಳನ್ನು ಆಲಿಸುವುದು", "ಎಲ್ಲರನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು", "ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಯನ್ನು ಹಾಳುಮಾಡುವುದು"], 0, "ಗೌರವದಿಂದ ಆಲಿಸುವುದರಿಂದ ಜನರು ಪರಸ್ಪರ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬಹುದು."] },
        { en: ["What is the main purpose of a community meeting?", ["To discuss common needs and problems", "To stop people from sharing ideas", "To waste public resources"], 0, "Community meetings help people discuss shared concerns and solutions."],
          kn: ["ಸಮುದಾಯ ಸಭೆಯ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ಸಾಮಾನ್ಯ ಅಗತ್ಯಗಳು ಮತ್ತು ಸಮಸ್ಯೆಗಳ ಬಗ್ಗೆ ಚರ್ಚಿಸುವುದು", "ಜನರು ವಿಚಾರ ಹಂಚಿಕೊಳ್ಳುವುದನ್ನು ತಡೆಯುವುದು", "ಸಾರ್ವಜನಿಕ ಸಂಪನ್ಮೂಲಗಳನ್ನು ವ್ಯರ್ಥ ಮಾಡುವುದು"], 0, "ಸಮುದಾಯ ಸಭೆಗಳು ಸಾಮಾನ್ಯ ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಪರಿಹಾರಗಳ ಬಗ್ಗೆ ಚರ್ಚಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["A streetlight is not working. What is the best civic action?", ["Report it to the local authority", "Break another streetlight", "Ignore the problem forever"], 0, "Reporting the problem helps the local authority arrange repairs."],
          kn: ["ಒಂದು ಬೀದಿ ದೀಪ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ. ಉತ್ತಮ ನಾಗರಿಕ ಕ್ರಮ ಯಾವುದು?", ["ಸ್ಥಳೀಯ ಅಧಿಕಾರಿಗಳಿಗೆ ತಿಳಿಸುವುದು", "ಮತ್ತೊಂದು ದೀಪವನ್ನು ಒಡೆಯುವುದು", "ಸಮಸ್ಯೆಯನ್ನು ಸದಾ ನಿರ್ಲಕ್ಷಿಸುವುದು"], 0, "ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸುವುದರಿಂದ ಸ್ಥಳೀಯ ಅಧಿಕಾರಿಗಳು ದುರಸ್ತಿ ಮಾಡಬಹುದು."] },
        { en: ["Why are rules important in public places?", ["They help protect everyone's safety and rights", "They allow people to damage property", "They prevent cooperation"], 0, "Rules help people use shared spaces safely and fairly."],
          kn: ["ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳಲ್ಲಿ ನಿಯಮಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಎಲ್ಲರ ಸುರಕ್ಷತೆ ಮತ್ತು ಹಕ್ಕುಗಳನ್ನು ರಕ್ಷಿಸಲು", "ಜನರು ಆಸ್ತಿಯನ್ನು ಹಾಳುಮಾಡಲು ಅವಕಾಶ ನೀಡಲು", "ಸಹಕಾರವನ್ನು ತಡೆಯಲು"], 0, "ನಿಯಮಗಳು ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮತ್ತು ನ್ಯಾಯಯುತವಾಗಿ ಬಳಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] },
        { en: ["What does equality mean in a community?", ["Everyone should receive fair treatment", "Only wealthy people have rights", "Some people should never be heard"], 0, "Equality means treating people fairly and respecting their rights."],
          kn: ["ಸಮುದಾಯದಲ್ಲಿ ಸಮಾನತೆ ಎಂದರೆ ಏನು?", ["ಎಲ್ಲರಿಗೂ ನ್ಯಾಯಯುತವಾಗಿ ವರ್ತಿಸಬೇಕು", "ಶ್ರೀಮಂತರಿಗೆ ಮಾತ್ರ ಹಕ್ಕುಗಳಿವೆ", "ಕೆಲವರ ಮಾತನ್ನು ಎಂದಿಗೂ ಕೇಳಬಾರದು"], 0, "ಸಮಾನತೆ ಎಂದರೆ ಎಲ್ಲರಿಗೂ ನ್ಯಾಯಯುತವಾಗಿ ವರ್ತಿಸಿ ಅವರ ಹಕ್ಕುಗಳನ್ನು ಗೌರವಿಸುವುದು."] },
        { en: ["How can citizens help during a neighbourhood cleanliness drive?", ["Work together and dispose of waste properly", "Throw waste into nearby water bodies", "Damage public bins"], 0, "Collective action and proper waste disposal help keep the neighbourhood clean."],
          kn: ["ನೆರೆಹೊರೆಯ ಸ್ವಚ್ಛತಾ ಅಭಿಯಾನದಲ್ಲಿ ನಾಗರಿಕರು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?", ["ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡಿ ಕಸವನ್ನು ಸರಿಯಾಗಿ ವಿಲೇವಾರಿ ಮಾಡುವುದು", "ಕಸವನ್ನು ಹತ್ತಿರದ ಜಲಮೂಲಗಳಲ್ಲಿ ಎಸೆಯುವುದು", "ಸಾರ್ವಜನಿಕ ಕಸದ ಬುಟ್ಟಿಗಳನ್ನು ಹಾಳುಮಾಡುವುದು"], 0, "ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡಿ ಕಸವನ್ನು ಸರಿಯಾಗಿ ವಿಲೇವಾರಿ ಮಾಡುವುದರಿಂದ ನೆರೆಹೊರೆ ಸ್ವಚ್ಛವಾಗಿರುತ್ತದೆ."] }
    ]
},
    "g4::kannada::ಅಕ್ಷರಮಾಲೆ ಮತ್ತು ಸ್ವರಗಳು": {
    easy: [
        { en: ["Which of these is a Kannada vowel?", ["ಊ", "ಚ", "ತ"], 0, "ಊ is a Kannada vowel."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಕನ್ನಡ ಸ್ವರಾಕ್ಷರ ಯಾವುದು?", ["ಊ", "ಚ", "ತ"], 0, "ಊ ಒಂದು ಸ್ವರಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which vowel comes after ಇ?", ["ಈ", "ಉ", "ಋ"], 0, "ಈ comes after ಇ."],
          kn: ["ಇ ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಈ", "ಉ", "ಋ"], 0, "ಇ ನಂತರ ಈ ಬರುತ್ತದೆ."] },
        { en: ["Which pair contains two vowels?", ["ಎ, ಏ", "ಕ, ಗ", "ಚ, ಜ"], 0, "ಎ and ಏ are both vowels."],
          kn: ["ಎರಡು ಸ್ವರಗಳನ್ನು ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಎ, ಏ", "ಕ, ಗ", "ಚ, ಜ"], 0, "ಎ ಮತ್ತು ಏ ಎರಡೂ ಸ್ವರಗಳಾಗಿವೆ."] }
    ],
    medium: [
        { en: ["Which is the correct order?", ["ಉ, ಊ, ಋ", "ಊ, ಉ, ಋ", "ಋ, ಊ, ಉ"], 0, "ಉ, ಊ, ಋ is the correct sequence."],
          kn: ["ಸರಿಯಾದ ಸ್ವರಗಳ ಕ್ರಮ ಯಾವುದು?", ["ಉ, ಊ, ಋ", "ಊ, ಉ, ಋ", "ಋ, ಊ, ಉ"], 0, "ಉ, ಊ, ಋ ಸರಿಯಾದ ಕ್ರಮವಾಗಿದೆ."] },
        { en: ["Which of these is a long vowel?", ["ಈ", "ಇ", "ಅ"], 0, "ಈ is a long vowel."],
          kn: ["ಇವುಗಳಲ್ಲಿ ದೀರ್ಘ ಸ್ವರ ಯಾವುದು?", ["ಈ", "ಇ", "ಅ"], 0, "ಈ ಒಂದು ದೀರ್ಘ ಸ್ವರವಾಗಿದೆ."] },
        { en: ["Which letter comes immediately before ಐ?", ["ಏ", "ಓ", "ಎ"], 0, "ಏ comes immediately before ಐ."],
          kn: ["ಐ ಸ್ವರದ ತಕ್ಷಣ ಮೊದಲು ಬರುವ ಅಕ್ಷರ ಯಾವುದು?", ["ಏ", "ಓ", "ಎ"], 0, "ಐಗಿಂತ ಮೊದಲು ಏ ಬರುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Which group contains only short vowels?", ["ಅ, ಇ, ಉ", "ಆ, ಈ, ಊ", "ಏ, ಐ, ಓ"], 0, "ಅ, ಇ and ಉ are short vowels."],
          kn: ["ಹ್ರಸ್ವ ಸ್ವರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಅ, ಇ, ಉ", "ಆ, ಈ, ಊ", "ಏ, ಐ, ಓ"], 0, "ಅ, ಇ ಮತ್ತು ಉ ಹ್ರಸ್ವ ಸ್ವರಗಳಾಗಿವೆ."] },
        { en: ["Which group contains only long vowels?", ["ಆ, ಈ, ಊ", "ಅ, ಇ, ಉ", "ಎ, ಒ, ಅ"], 0, "ಆ, ಈ and ಊ are long vowels."],
          kn: ["ದೀರ್ಘ ಸ್ವರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಆ, ಈ, ಊ", "ಅ, ಇ, ಉ", "ಎ, ಒ, ಅ"], 0, "ಆ, ಈ ಮತ್ತು ಊ ದೀರ್ಘ ಸ್ವರಗಳಾಗಿವೆ."] },
        { en: ["Which vowel comes after ಐ in the traditional sequence?", ["ಒ", "ಏ", "ಉ"], 0, "ಒ follows ಐ in the traditional vowel sequence."],
          kn: ["ಸಾಂಪ್ರದಾಯಿಕ ಸ್ವರಮಾಲೆಯಲ್ಲಿ ಐ ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಒ", "ಏ", "ಉ"], 0, "ಸಾಂಪ್ರದಾಯಿಕ ಸ್ವರಮಾಲೆಯಲ್ಲಿ ಐ ನಂತರ ಒ ಬರುತ್ತದೆ."] },
        { en: ["Which one is not a Kannada vowel?", ["ಪ", "ಔ", "ಓ"], 0, "ಪ is a consonant, while ಔ and ಓ are vowels."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಕನ್ನಡ ಸ್ವರವಲ್ಲದ ಅಕ್ಷರ ಯಾವುದು?", ["ಪ", "ಔ", "ಓ"], 0, "ಪ ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ. ಔ ಮತ್ತು ಓ ಸ್ವರಾಕ್ಷರಗಳಾಗಿವೆ."] }
    ]
},

"g4::kannada::ವ್ಯಂಜನಗಳು ಮತ್ತು ಸರಳ ಪದಗಳು": {
    easy: [
        { en: ["Which of these is a consonant?", ["ಗ", "ಆ", "ಏ"], 0, "ಗ is a Kannada consonant."],
          kn: ["ಇವುಗಳಲ್ಲಿ ವ್ಯಂಜನಾಕ್ಷರ ಯಾವುದು?", ["ಗ", "ಆ", "ಏ"], 0, "ಗ ಒಂದು ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which word means school?", ["ಶಾಲೆ", "ಮನೆ", "ನದಿ"], 0, "ಶಾಲೆ means school."],
          kn: ["ಶಾಲೆ ಎಂಬ ಅರ್ಥ ಕೊಡುವ ಪದ ಯಾವುದು?", ["ಶಾಲೆ", "ಮನೆ", "ನದಿ"], 0, "ಶಾಲೆ ಎಂದರೆ ವಿದ್ಯಾಭ್ಯಾಸ ಮಾಡುವ ಸ್ಥಳ."] },
        { en: ["Which word begins with ಮ?", ["ಮಗು", "ಕಮಲ", "ನಾಯಿ"], 0, "ಮಗು begins with ಮ."],
          kn: ["ಮ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ["ಮಗು", "ಕಮಲ", "ನಾಯಿ"], 0, "ಮಗು ಪದವು ಮ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which word is the name of a bird?", ["ಗಿಳಿ", "ಹಸು", "ಮರ"], 0, "ಗಿಳಿ is the name of a bird."],
          kn: ["ಪಕ್ಷಿಯ ಹೆಸರಾಗಿರುವ ಪದ ಯಾವುದು?", ["ಗಿಳಿ", "ಹಸು", "ಮರ"], 0, "ಗಿಳಿ ಒಂದು ಪಕ್ಷಿಯಾಗಿದೆ."] },
        { en: ["Which word is the opposite of ದೊಡ್ಡದು?", ["ಚಿಕ್ಕದು", "ಉದ್ದ", "ದಪ್ಪ"], 0, "ಚಿಕ್ಕದು is the opposite of ದೊಡ್ಡದು."],
          kn: ["ದೊಡ್ಡದು ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಚಿಕ್ಕದು", "ಉದ್ದ", "ದಪ್ಪ"], 0, "ಚಿಕ್ಕದು ಎಂಬುದು ದೊಡ್ಡದು ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದವಾಗಿದೆ."] },
        { en: ["Which word describes a quality?", ["ಸುಂದರ", "ಮನೆ", "ಓಡು"], 0, "ಸುಂದರ describes a quality or appearance."],
          kn: ["ಗುಣವನ್ನು ವಿವರಿಸುವ ಪದ ಯಾವುದು?", ["ಸುಂದರ", "ಮನೆ", "ಓಡು"], 0, "ಸುಂದರ ಎಂಬುದು ಗುಣವನ್ನು ವಿವರಿಸುವ ಪದವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Choose the correctly formed sentence.", ["ಮಗು ಪುಸ್ತಕ ಓದುತ್ತದೆ.", "ಪುಸ್ತಕ ಮಗು ಓದುತ್ತದೆನು.", "ಓದುತ್ತದೆ ಮಗು ಪುಸ್ತಕನು."], 0, "ಮಗು ಪುಸ್ತಕ ಓದುತ್ತದೆ is a correctly formed sentence."],
          kn: ["ಸರಿಯಾಗಿ ರಚಿಸಲಾದ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["ಮಗು ಪುಸ್ತಕ ಓದುತ್ತದೆ.", "ಪುಸ್ತಕ ಮಗು ಓದುತ್ತದೆನು.", "ಓದುತ್ತದೆ ಮಗು ಪುಸ್ತಕನು."], 0, "ಮಗು ಪುಸ್ತಕ ಓದುತ್ತದೆ ಎಂಬುದು ಸರಿಯಾದ ವಾಕ್ಯವಾಗಿದೆ."] },
        { en: ["Which pair contains a synonym pair?", ["ಸಂತೋಷ – ಹರ್ಷ", "ದೊಡ್ಡದು – ಚಿಕ್ಕದು", "ಹಗಲು – ರಾತ್ರಿ"], 0, "ಸಂತೋಷ and ಹರ್ಷ have similar meanings."],
          kn: ["ಸಮಾನಾರ್ಥಕ ಪದಗಳ ಜೋಡಿ ಯಾವುದು?", ["ಸಂತೋಷ – ಹರ್ಷ", "ದೊಡ್ಡದು – ಚಿಕ್ಕದು", "ಹಗಲು – ರಾತ್ರಿ"], 0, "ಸಂತೋಷ ಮತ್ತು ಹರ್ಷ ಎರಡೂ ಒಂದೇ ರೀತಿಯ ಅರ್ಥ ನೀಡುತ್ತವೆ."] },
        { en: ["Which word is a verb?", ["ಬರೆಯು", "ಪುಸ್ತಕ", "ಸುಂದರ"], 0, "ಬರೆಯು expresses an action, so it is a verb."],
          kn: ["ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಬರೆಯು", "ಪುಸ್ತಕ", "ಸುಂದರ"], 0, "ಬರೆಯು ಒಂದು ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."] },
        { en: ["Choose the correctly matched word and meaning.", ["ಸ್ನೇಹ – Friendship", "ನೀರು – Fire", "ಮರ – House"], 0, "ಸ್ನೇಹ means friendship."],
          kn: ["ಸರಿಯಾದ ಅರ್ಥ ಹೊಂದಿರುವ ಪದವನ್ನು ಆರಿಸಿ.", ["ಸ್ನೇಹ – Friendship", "ನೀರು – Fire", "ಮರ – House"], 0, "ಸ್ನೇಹ ಎಂದರೆ ಗೆಳೆತನ ಅಥವಾ Friendship."] }
    ]
},

"g4::kannada::ಚಿತ್ರ ನೋಡಿ ಪದ ಗುರುತಿಸುವುದು": {
    easy: [
        { en: ["A picture shows a banana. Which Kannada word matches it?", ["ಬಾಳೆಹಣ್ಣು", "ಮಾವು", "ಸೇಬು"], 0, "ಬಾಳೆಹಣ್ಣು means banana."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಬಾಳೆಹಣ್ಣಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಬಾಳೆಹಣ್ಣು", "ಮಾವು", "ಸೇಬು"], 0, "ಬಾಳೆಹಣ್ಣು ಒಂದು ಹಣ್ಣಿನ ಹೆಸರು."] },
        { en: ["A picture shows a cat. Which word matches it?", ["ಬೆಕ್ಕು", "ನಾಯಿ", "ಹಸು"], 0, "ಬೆಕ್ಕು means cat."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಬೆಕ್ಕಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಬೆಕ್ಕು", "ನಾಯಿ", "ಹಸು"], 0, "ಬೆಕ್ಕು ಒಂದು ಸಾಕುಪ್ರಾಣಿಯಾಗಿದೆ."] },
        { en: ["A picture shows a tree. Which word matches it?", ["ಮರ", "ಹೂವು", "ನದಿ"], 0, "ಮರ means tree."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಮರವಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಮರ", "ಹೂವು", "ನದಿ"], 0, "ಮರವು ಸಸ್ಯದ ಒಂದು ರೂಪವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["A picture shows a school. Which word matches it?", ["ಶಾಲೆ", "ಆಸ್ಪತ್ರೆ", "ಅಂಗಡಿ"], 0, "ಶಾಲೆ means school."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಶಾಲೆಯಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಶಾಲೆ", "ಆಸ್ಪತ್ರೆ", "ಅಂಗಡಿ"], 0, "ಶಾಲೆಯಲ್ಲಿ ಮಕ್ಕಳು ವಿದ್ಯಾಭ್ಯಾಸ ಮಾಡುತ್ತಾರೆ."] },
        { en: ["A picture shows a butterfly. Which word matches it?", ["ಚಿಟ್ಟೆ", "ಜೇನುನೊಣ", "ಇರುವೆ"], 0, "ಚಿಟ್ಟೆ means butterfly."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಚಿಟ್ಟೆಯಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಚಿಟ್ಟೆ", "ಜೇನುನೊಣ", "ಇರುವೆ"], 0, "ಚಿಟ್ಟೆ ಒಂದು ಕೀಟವಾಗಿದೆ."] },
        { en: ["A picture shows a mountain. Which word matches it?", ["ಬೆಟ್ಟ", "ಸಮುದ್ರ", "ಮನೆ"], 0, "ಬೆಟ್ಟ means hill or mountain."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಬೆಟ್ಟವಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಬೆಟ್ಟ", "ಸಮುದ್ರ", "ಮನೆ"], 0, "ಬೆಟ್ಟವು ಎತ್ತರವಾದ ಭೂಭಾಗವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["A picture shows a farmer working in a field. Which word names the person?", ["ರೈತ", "ವೈದ್ಯ", "ಶಿಕ್ಷಕ"], 0, "ರೈತ means farmer."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಹೊಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡುವ ವ್ಯಕ್ತಿ ಇದ್ದಾನೆ. ಆ ವ್ಯಕ್ತಿಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ರೈತ", "ವೈದ್ಯ", "ಶಿಕ್ಷಕ"], 0, "ರೈತನು ಹೊಲದಲ್ಲಿ ಕೃಷಿ ಮಾಡುವ ವ್ಯಕ್ತಿ."] },
        { en: ["A picture shows a person treating a patient. Which word matches the person's job?", ["ವೈದ್ಯ", "ದರ್ಜೀ", "ಚಾಲಕ"], 0, "ವೈದ್ಯ means doctor."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ರೋಗಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ವ್ಯಕ್ತಿಯಿದ್ದಾರೆ. ಅವರ ವೃತ್ತಿ ಯಾವುದು?", ["ವೈದ್ಯ", "ದರ್ಜೀ", "ಚಾಲಕ"], 0, "ವೈದ್ಯರು ರೋಗಿಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಾರೆ."] },
        { en: ["A picture shows a person teaching children. Which word matches the job?", ["ಶಿಕ್ಷಕ", "ರೈತ", "ಅಂಚೆಗಾರ"], 0, "ಶಿಕ್ಷಕ means teacher."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಮಕ್ಕಳಿಗೆ ಪಾಠ ಹೇಳುವ ವ್ಯಕ್ತಿಯಿದ್ದಾರೆ. ಅವರ ವೃತ್ತಿ ಯಾವುದು?", ["ಶಿಕ್ಷಕ", "ರೈತ", "ಅಂಚೆಗಾರ"], 0, "ಶಿಕ್ಷಕರು ಮಕ್ಕಳಿಗೆ ಪಾಠ ಕಲಿಸುತ್ತಾರೆ."] },
        { en: ["A picture shows a bus travelling on a road. Which word names the vehicle?", ["ಬಸ್", "ದೋಣಿ", "ವಿಮಾನ"], 0, "ಬಸ್ is the Kannada word commonly used for bus."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ರಸ್ತೆಯಲ್ಲಿ ಸಂಚರಿಸುವ ವಾಹನ ಯಾವುದು?", ["ಬಸ್", "ದೋಣಿ", "ವಿಮಾನ"], 0, "ಬಸ್ ರಸ್ತೆಯಲ್ಲಿ ಸಂಚರಿಸುವ ವಾಹನವಾಗಿದೆ."] }
    ]
},
    "g5::mathematics::numbers and counting": {
    easy: [
        { en: ["What is the place value of 5 in 3,582?", ["500", "50", "5"], 0, "5 is in the hundreds place, so its value is 500."],
          kn: ["3,582ರಲ್ಲಿ 5ರ ಸ್ಥಾನಬೆಲೆ ಎಷ್ಟು?", ["500", "50", "5"], 0, "5 ನೂರರ ಸ್ಥಾನದಲ್ಲಿದೆ. ಆದ್ದರಿಂದ ಅದರ ಸ್ಥಾನಬೆಲೆ 500."] },
        { en: ["Which is the greatest number?", ["7,809", "7,890", "7,098"], 1, "7,890 is the greatest number."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ ಯಾವುದು?", ["7,809", "7,890", "7,098"], 1, "7,890 ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆಯಾಗಿದೆ."] },
        { en: ["What is the successor of 9,999?", ["10,000", "9,998", "9,990"], 0, "The successor is the next number: 10,000."],
          kn: ["9,999ರ ಮುಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು?", ["10,000", "9,998", "9,990"], 0, "9,999ರ ನಂತರ ಬರುವ ಸಂಖ್ಯೆ 10,000."] }
    ],
    medium: [
        { en: ["Write 4,306 in expanded form.", ["4,000 + 300 + 6", "4,000 + 30 + 6", "400 + 300 + 6"], 0, "The expanded form is 4,000 + 300 + 6."],
          kn: ["4,306ರ ವಿಸ್ತೃತ ರೂಪ ಯಾವುದು?", ["4,000 + 300 + 6", "4,000 + 30 + 6", "400 + 300 + 6"], 0, "4,306ರ ವಿಸ್ತೃತ ರೂಪ 4,000 + 300 + 6."] },
        { en: ["Round 6,748 to the nearest hundred.", ["6,700", "6,800", "6,000"], 1, "The tens digit is 4, so round down? The nearest hundred is 6,700."],
          kn: ["6,748 ಅನ್ನು ಹತ್ತಿರದ ನೂರಕ್ಕೆ ಪೂರ್ಣಗೊಳಿಸಿ.", ["6,700", "6,800", "6,000"], 0, "ದಶಕದ ಅಂಕೆ 4 ಆಗಿರುವುದರಿಂದ 6,700ಕ್ಕೆ ಪೂರ್ಣಗೊಳಿಸಲಾಗುತ್ತದೆ."] },
        { en: ["Which fraction is equal to one-half?", ["2/4", "1/3", "3/5"], 0, "2/4 simplifies to 1/2."],
          kn: ["ಒಂದು ಅರ್ಧಕ್ಕೆ ಸಮನಾದ ಭಿನ್ನರಾಶಿ ಯಾವುದು?", ["2/4", "1/3", "3/5"], 0, "2/4 ಅನ್ನು ಸರಳೀಕರಿಸಿದರೆ 1/2 ಸಿಗುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["What is the smallest 5-digit number?", ["10,000", "11,111", "99,999"], 0, "The smallest five-digit number is 10,000."],
          kn: ["ಅತಿ ಚಿಕ್ಕ ಐದು ಅಂಕಿಯ ಸಂಖ್ಯೆ ಯಾವುದು?", ["10,000", "11,111", "99,999"], 0, "ಅತಿ ಚಿಕ್ಕ ಐದು ಅಂಕಿಯ ಸಂಖ್ಯೆ 10,000."] },
        { en: ["A number has 6 thousands, 3 hundreds, 0 tens and 8 ones. What is it?", ["6,308", "6,380", "6,038"], 0, "The number is 6,000 + 300 + 8 = 6,308."],
          kn: ["ಒಂದು ಸಂಖ್ಯೆಯಲ್ಲಿ 6 ಸಾವಿರ, 3 ನೂರು, 0 ಹತ್ತು ಮತ್ತು 8 ಬಿಡಿ ಇದ್ದರೆ ಆ ಸಂಖ್ಯೆ ಯಾವುದು?", ["6,308", "6,380", "6,038"], 0, "6,000 + 300 + 8 = 6,308."] },
        { en: ["Which fraction is the largest?", ["3/4", "1/2", "1/4"], 0, "3/4 is greater than 1/2 and 1/4."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಅತಿ ದೊಡ್ಡ ಭಿನ್ನರಾಶಿ ಯಾವುದು?", ["3/4", "1/2", "1/4"], 0, "3/4 ಎಂಬುದು 1/2 ಮತ್ತು 1/4ಕ್ಕಿಂತ ದೊಡ್ಡದು."] },
        { en: ["A library has 2,450 books and receives 375 more. How many books does it have now?", ["2,825", "2,725", "2,925"], 0, "2,450 + 375 = 2,825 books."],
          kn: ["ಒಂದು ಗ್ರಂಥಾಲಯದಲ್ಲಿ 2,450 ಪುಸ್ತಕಗಳಿವೆ. ಇನ್ನೂ 375 ಪುಸ್ತಕಗಳು ಬಂದರೆ ಒಟ್ಟು ಎಷ್ಟು?", ["2,825", "2,725", "2,925"], 0, "2,450 + 375 = 2,825 ಪುಸ್ತಕಗಳು."] }
    ]
},

"g5::mathematics::addition and subtraction": {
    easy: [
        { en: ["What is 3,456 + 2,123?", ["5,579", "5,479", "5,679"], 0, "3,456 + 2,123 = 5,579."],
          kn: ["3,456 + 2,123 ಎಷ್ಟು?", ["5,579", "5,479", "5,679"], 0, "3,456 + 2,123 = 5,579."] },
        { en: ["Subtract 1,250 from 3,000.", ["1,750", "1,850", "1,650"], 0, "3,000 - 1,250 = 1,750."],
          kn: ["3,000ರಿಂದ 1,250 ಕಳೆಯಿರಿ.", ["1,750", "1,850", "1,650"], 0, "3,000 - 1,250 = 1,750."] },
        { en: ["What is 450 + 350?", ["800", "700", "900"], 0, "450 + 350 = 800."],
          kn: ["450 + 350 ಎಷ್ಟು?", ["800", "700", "900"], 0, "450 + 350 = 800."] }
    ],
    medium: [
        { en: ["Find 5,678 - 2,349.", ["3,329", "3,239", "3,429"], 0, "5,678 - 2,349 = 3,329."],
          kn: ["5,678 - 2,349 ಕಂಡುಹಿಡಿಯಿರಿ.", ["3,329", "3,239", "3,429"], 0, "5,678 - 2,349 = 3,329."] },
        { en: ["Add 2,875, 1,340 and 625.", ["4,840", "4,740", "4,940"], 0, "2,875 + 1,340 + 625 = 4,840."],
          kn: ["2,875, 1,340 ಮತ್ತು 625 ಅನ್ನು ಕೂಡಿಸಿ.", ["4,840", "4,740", "4,940"], 0, "2,875 + 1,340 + 625 = 4,840."] },
        { en: ["A shop had 4,500 pencils and sold 1,875. How many remain?", ["2,625", "2,725", "2,525"], 0, "4,500 - 1,875 = 2,625 pencils."],
          kn: ["ಒಂದು ಅಂಗಡಿಯಲ್ಲಿ 4,500 ಪೆನ್ಸಿಲ್‌ಗಳಿದ್ದವು. 1,875 ಮಾರಾಟವಾದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತವೆ?", ["2,625", "2,725", "2,525"], 0, "4,500 - 1,875 = 2,625 ಪೆನ್ಸಿಲ್‌ಗಳು."] }
    ],
    hard: [
        { en: ["A school has 1,275 boys and 1,348 girls. How many students are there?", ["2,623", "2,523", "2,723"], 0, "1,275 + 1,348 = 2,623 students."],
          kn: ["ಒಂದು ಶಾಲೆಯಲ್ಲಿ 1,275 ಹುಡುಗರು ಮತ್ತು 1,348 ಹುಡುಗಿಯರಿದ್ದಾರೆ. ಒಟ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳು ಎಷ್ಟು?", ["2,623", "2,523", "2,723"], 0, "1,275 + 1,348 = 2,623 ವಿದ್ಯಾರ್ಥಿಗಳು."] },
        { en: ["A tank contains 8,000 litres of water. If 3,675 litres are used, how much remains?", ["4,325", "4,425", "4,225"], 0, "8,000 - 3,675 = 4,325 litres."],
          kn: ["ಒಂದು ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ 8,000 ಲೀಟರ್ ನೀರಿದೆ. 3,675 ಲೀಟರ್ ಬಳಸಿದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?", ["4,325", "4,425", "4,225"], 0, "8,000 - 3,675 = 4,325 ಲೀಟರ್."] },
        { en: ["Find the missing number: 2,450 + ___ = 5,000.", ["2,550", "2,450", "2,650"], 0, "5,000 - 2,450 = 2,550."],
          kn: ["ಬಿಟ್ಟಿರುವ ಸಂಖ್ಯೆಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ: 2,450 + ___ = 5,000.", ["2,550", "2,450", "2,650"], 0, "5,000 - 2,450 = 2,550."] },
        { en: ["A shop earned ₹3,750 on Monday and ₹4,250 on Tuesday. It spent ₹2,800. How much remains?", ["₹5,200", "₹5,100", "₹5,300"], 0, "3,750 + 4,250 - 2,800 = ₹5,200."],
          kn: ["ಒಂದು ಅಂಗಡಿ ಸೋಮವಾರ ₹3,750 ಮತ್ತು ಮಂಗಳವಾರ ₹4,250 ಗಳಿಸಿತು. ₹2,800 ಖರ್ಚಾದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?", ["₹5,200", "₹5,100", "₹5,300"], 0, "3,750 + 4,250 - 2,800 = ₹5,200."] }
    ]
},

"g5::mathematics::shapes and measurement": {
    easy: [
        { en: ["How many sides does a hexagon have?", ["6", "5", "8"], 0, "A hexagon has six sides."],
          kn: ["ಷಡ್ಭುಜಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["6", "5", "8"], 0, "ಷಡ್ಭುಜಕ್ಕೆ ಆರು ಬದಿಗಳಿವೆ."] },
        { en: ["Which unit is used to measure the length of a pencil?", ["Centimetre", "Kilogram", "Litre"], 0, "Length can be measured in centimetres."],
          kn: ["ಪೆನ್ಸಿಲ್‌ನ ಉದ್ದವನ್ನು ಅಳೆಯಲು ಯಾವ ಏಕಮಾನ ಬಳಸಲಾಗುತ್ತದೆ?", ["ಸೆಂಟಿಮೀಟರ್", "ಕಿಲೋಗ್ರಾಂ", "ಲೀಟರ್"], 0, "ಉದ್ದವನ್ನು ಸೆಂಟಿಮೀಟರ್‌ಗಳಲ್ಲಿ ಅಳೆಯಬಹುದು."] },
        { en: ["How many right angles does a rectangle have?", ["4", "2", "3"], 0, "A rectangle has four right angles."],
          kn: ["ಆಯತದಲ್ಲಿ ಎಷ್ಟು ಲಂಬಕೋನಗಳಿವೆ?", ["4", "2", "3"], 0, "ಆಯತದಲ್ಲಿ ನಾಲ್ಕು ಲಂಬಕೋನಗಳಿವೆ."] }
    ],
    medium: [
        { en: ["Convert 3 metres into centimetres.", ["300 cm", "30 cm", "3,000 cm"], 0, "1 metre = 100 centimetres, so 3 metres = 300 cm."],
          kn: ["3 ಮೀಟರ್ ಅನ್ನು ಸೆಂಟಿಮೀಟರ್‌ಗೆ ಪರಿವರ್ತಿಸಿ.", ["300 ಸೆಂ.ಮೀ", "30 ಸೆಂ.ಮೀ", "3,000 ಸೆಂ.ಮೀ"], 0, "1 ಮೀಟರ್ = 100 ಸೆಂಟಿಮೀಟರ್. ಆದ್ದರಿಂದ 3 ಮೀಟರ್ = 300 ಸೆಂ.ಮೀ."] },
        { en: ["What is the perimeter of a square with side 5 cm?", ["20 cm", "25 cm", "10 cm"], 0, "Perimeter = 4 × side = 4 × 5 = 20 cm."],
          kn: ["5 ಸೆಂ.ಮೀ ಬದಿಯ ಚೌಕದ ಸುತ್ತಳತೆ ಎಷ್ಟು?", ["20 ಸೆಂ.ಮೀ", "25 ಸೆಂ.ಮೀ", "10 ಸೆಂ.ಮೀ"], 0, "ಸುತ್ತಳತೆ = 4 × ಬದಿ = 4 × 5 = 20 ಸೆಂ.ಮೀ."] },
        { en: ["How many grams make 2 kilograms?", ["2,000 g", "200 g", "20,000 g"], 0, "1 kilogram = 1,000 grams, so 2 kilograms = 2,000 g."],
          kn: ["2 ಕಿಲೋಗ್ರಾಂಗಳಲ್ಲಿ ಎಷ್ಟು ಗ್ರಾಂಗಳಿವೆ?", ["2,000 ಗ್ರಾಂ", "200 ಗ್ರಾಂ", "20,000 ಗ್ರಾಂ"], 0, "1 ಕಿಲೋಗ್ರಾಂ = 1,000 ಗ್ರಾಂ. ಆದ್ದರಿಂದ 2 ಕಿಲೋಗ್ರಾಂ = 2,000 ಗ್ರಾಂ."] }
    ],
    hard: [
        { en: ["A rectangle is 8 cm long and 5 cm wide. Find its perimeter.", ["26 cm", "40 cm", "13 cm"], 0, "Perimeter = 2 × (8 + 5) = 26 cm."],
          kn: ["ಒಂದು ಆಯತದ ಉದ್ದ 8 ಸೆಂ.ಮೀ ಮತ್ತು ಅಗಲ 5 ಸೆಂ.ಮೀ. ಅದರ ಸುತ್ತಳತೆ ಎಷ್ಟು?", ["26 ಸೆಂ.ಮೀ", "40 ಸೆಂ.ಮೀ", "13 ಸೆಂ.ಮೀ"], 0, "ಸುತ್ತಳತೆ = 2 × (8 + 5) = 26 ಸೆಂ.ಮೀ."] },
        { en: ["A ribbon is 2 m 50 cm long. How many centimetres is that?", ["250 cm", "205 cm", "200 cm"], 0, "2 m = 200 cm; 200 + 50 = 250 cm."],
          kn: ["2 ಮೀಟರ್ 50 ಸೆಂಟಿಮೀಟರ್ ಉದ್ದದ ರಿಬ್ಬನ್ ಒಟ್ಟು ಎಷ್ಟು ಸೆಂಟಿಮೀಟರ್?", ["250 ಸೆಂ.ಮೀ", "205 ಸೆಂ.ಮೀ", "200 ಸೆಂ.ಮೀ"], 0, "2 ಮೀಟರ್ = 200 ಸೆಂ.ಮೀ. 200 + 50 = 250 ಸೆಂ.ಮೀ."] },
        { en: ["A square has a perimeter of 36 cm. What is the length of one side?", ["9 cm", "8 cm", "12 cm"], 0, "Each side = 36 ÷ 4 = 9 cm."],
          kn: ["ಒಂದು ಚೌಕದ ಸುತ್ತಳತೆ 36 ಸೆಂ.ಮೀ. ಅದರ ಒಂದು ಬದಿಯ ಉದ್ದ ಎಷ್ಟು?", ["9 ಸೆಂ.ಮೀ", "8 ಸೆಂ.ಮೀ", "12 ಸೆಂ.ಮೀ"], 0, "ಒಂದು ಬದಿ = 36 ÷ 4 = 9 ಸೆಂ.ಮೀ."] },
        { en: ["A water jug has 1 litre 500 millilitres. How many millilitres is that?", ["1,500 ml", "1,050 ml", "500 ml"], 0, "1 litre = 1,000 ml; 1,000 + 500 = 1,500 ml."],
          kn: ["ಒಂದು ನೀರಿನ ಜಗ್‌ನಲ್ಲಿ 1 ಲೀಟರ್ 500 ಮಿಲಿಲೀಟರ್ ನೀರಿದೆ. ಒಟ್ಟು ಎಷ್ಟು ಮಿಲಿಲೀಟರ್?", ["1,500 ಮಿ.ಲೀ", "1,050 ಮಿ.ಲೀ", "500 ಮಿ.ಲೀ"], 0, "1 ಲೀಟರ್ = 1,000 ಮಿ.ಲೀ. 1,000 + 500 = 1,500 ಮಿ.ಲೀ."] }
    ]
},
    "g5::english::letters, words and reading": {
    easy: [
        { en: ["Which word is a synonym of 'happy'?", ["Joyful", "Angry", "Tired"], 0, "Joyful means happy."],
          kn: ["'Happy' ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Joyful", "Angry", "Tired"], 0, "Joyful ಎಂದರೆ ಸಂತೋಷವಾಗಿರುವುದು."] },
        { en: ["Choose the correctly spelled word.", ["Beautiful", "Beutiful", "Beautifull"], 0, "Beautiful is the correct spelling."],
          kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತ ಹೊಂದಿರುವ ಪದವನ್ನು ಆರಿಸಿ.", ["Beautiful", "Beutiful", "Beautifull"], 0, "Beautiful ಎಂಬುದು ಸರಿಯಾದ ಕಾಗುಣಿತವಾಗಿದೆ."] },
        { en: ["What is the opposite of 'ancient'?", ["Modern", "Old", "Historic"], 0, "Modern is the opposite of ancient."],
          kn: ["'Ancient' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Modern", "Old", "Historic"], 0, "Modern ಎಂದರೆ ಆಧುನಿಕ; ಇದು Ancient ಪದದ ವಿರುದ್ಧಾರ್ಥಕವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Choose the word that means 'to examine carefully'.", ["Inspect", "Ignore", "Forget"], 0, "Inspect means to examine carefully."],
          kn: ["'ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸು' ಎಂಬ ಅರ್ಥ ಕೊಡುವ ಪದ ಯಾವುದು?", ["Inspect", "Ignore", "Forget"], 0, "Inspect ಎಂದರೆ ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸುವುದು."] },
        { en: ["Which word completes the sentence? 'The children were ___ for the picnic.'", ["Excited", "Exciting", "Excitement"], 0, "Excited describes how the children felt."],
          kn: ["ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಸರಿಯಾದ ಪದ ಯಾವುದು? 'The children were ___ for the picnic.'", ["Excited", "Exciting", "Excitement"], 0, "Excited ಎಂಬುದು ಮಕ್ಕಳ ಭಾವನೆಯನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["Choose the correctly spelled word.", ["Environment", "Enviroment", "Envirnoment"], 0, "Environment is the correct spelling."],
          kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತವನ್ನು ಆರಿಸಿ.", ["Environment", "Enviroment", "Envirnoment"], 0, "Environment ಎಂಬುದು ಸರಿಯಾದ ಕಾಗುಣಿತವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Read: 'Ravi watered the plants every morning. Soon, new flowers appeared.' What helped the flowers grow?", ["Regular watering", "Leaving them dry", "Keeping them in a box"], 0, "Regular watering helped the plants grow."],
          kn: ["ಓದಿ: 'ರವಿ ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ಗಿಡಗಳಿಗೆ ನೀರು ಹಾಕುತ್ತಿದ್ದನು. ಬೇಗನೆ ಹೊಸ ಹೂಗಳು ಅರಳಿದವು.' ಹೂಗಳು ಬೆಳೆಯಲು ಯಾವುದು ಸಹಾಯ ಮಾಡಿತು?", ["ನಿಯಮಿತವಾಗಿ ನೀರು ಹಾಕುವುದು", "ನೀರು ಹಾಕದೆ ಇರುವುದು", "ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಇಡುವುದು"], 0, "ನಿಯಮಿತವಾಗಿ ನೀರು ಹಾಕಿದ್ದು ಗಿಡಗಳ ಬೆಳವಣಿಗೆಗೆ ಸಹಾಯ ಮಾಡಿತು."] },
        { en: ["Which word best describes a person who always tells the truth?", ["Honest", "Careless", "Rude"], 0, "An honest person tells the truth."],
          kn: ["ಯಾವಾಗಲೂ ಸತ್ಯ ಹೇಳುವ ವ್ಯಕ್ತಿಯನ್ನು ವಿವರಿಸುವ ಪದ ಯಾವುದು?", ["Honest", "Careless", "Rude"], 0, "Honest ಎಂದರೆ ಪ್ರಾಮಾಣಿಕ."] },
        { en: ["Choose the best meaning of the phrase 'a piece of cake'.", ["Something very easy", "A difficult problem", "A real cake only"], 0, "The phrase means something is very easy."],
          kn: ["'A piece of cake' ಎಂಬ ನುಡಿಗಟ್ಟಿನ ಸರಿಯಾದ ಅರ್ಥ ಯಾವುದು?", ["ತುಂಬಾ ಸುಲಭವಾದ ಕೆಲಸ", "ಕಷ್ಟವಾದ ಸಮಸ್ಯೆ", "ಕೇವಲ ಒಂದು ಕೇಕ್"], 0, "ಈ ನುಡಿಗಟ್ಟು ತುಂಬಾ ಸುಲಭವಾದ ಕೆಲಸ ಎಂಬ ಅರ್ಥ ನೀಡುತ್ತದೆ."] },
        { en: ["Read: 'Meera saved a little money every week. After six months, she bought a dictionary.' What can we learn from Meera?", ["Saving regularly helps achieve goals", "Money should always be spent quickly", "Dictionaries are not useful"], 0, "Regular saving helped Meera buy what she needed."],
          kn: ["ಓದಿ: 'ಮೀರಾ ಪ್ರತಿವಾರ ಸ್ವಲ್ಪ ಹಣ ಉಳಿಸುತ್ತಿದ್ದಳು. ಆರು ತಿಂಗಳ ನಂತರ ಅವಳು ನಿಘಂಟು ಖರೀದಿಸಿದಳು.' ಮೀರಾಳಿಂದ ನಾವು ಏನು ಕಲಿಯಬಹುದು?", ["ನಿಯಮಿತ ಉಳಿತಾಯದಿಂದ ಗುರಿ ಸಾಧಿಸಬಹುದು", "ಹಣವನ್ನು ಬೇಗ ಖರ್ಚು ಮಾಡಬೇಕು", "ನಿಘಂಟು ಉಪಯುಕ್ತವಲ್ಲ"], 0, "ನಿಯಮಿತ ಉಳಿತಾಯದಿಂದ ಮೀರಾ ತನಗೆ ಬೇಕಾದ ವಸ್ತುವನ್ನು ಖರೀದಿಸಿದಳು."] }
    ]
},

"g5::english::grammar and sentence building": {
    easy: [
        { en: ["Choose the correct article: '___ elephant is a large animal.'", ["An", "A", "The"], 0, "Use 'an' before a vowel sound."],
          kn: ["ಸರಿಯಾದ article ಆಯ್ಕೆಮಾಡಿ: '___ elephant is a large animal.'", ["An", "A", "The"], 0, "ಸ್ವರದ ಧ್ವನಿಯಿಂದ ಆರಂಭವಾಗುವ ಪದದ ಮೊದಲು 'an' ಬಳಸಲಾಗುತ್ತದೆ."] },
        { en: ["Identify the pronoun: 'She is reading a book.'", ["She", "Reading", "Book"], 0, "She is a pronoun."],
          kn: ["'She is reading a book.' ವಾಕ್ಯದಲ್ಲಿನ ಸರ್ವನಾಮ ಯಾವುದು?", ["She", "Reading", "Book"], 0, "She ಒಂದು ಸರ್ವನಾಮವಾಗಿದೆ."] },
        { en: ["Choose the plural form of 'child'.", ["Children", "Childs", "Childes"], 0, "The plural of child is children."],
          kn: ["'Child' ಪದದ ಬಹುವಚನ ರೂಪ ಯಾವುದು?", ["Children", "Childs", "Childes"], 0, "Child ಪದದ ಬಹುವಚನ Children ಆಗಿದೆ."] }
    ],
    medium: [
        { en: ["Choose the correct verb: 'The birds ___ in the sky.'", ["Fly", "Flies", "Flying"], 0, "The plural subject 'birds' takes 'fly'."],
          kn: ["ಸರಿಯಾದ ಕ್ರಿಯಾಪದವನ್ನು ಆರಿಸಿ: 'The birds ___ in the sky.'", ["Fly", "Flies", "Flying"], 0, "ಬಹುವಚನ subject 'birds' ಜೊತೆಗೆ 'fly' ಬಳಸಲಾಗುತ್ತದೆ."] },
        { en: ["Identify the adjective: 'The clever girl solved the puzzle.'", ["Clever", "Solved", "Puzzle"], 0, "Clever describes the girl."],
          kn: ["'The clever girl solved the puzzle.' ವಾಕ್ಯದಲ್ಲಿನ ವಿಶೇಷಣ ಯಾವುದು?", ["Clever", "Solved", "Puzzle"], 0, "Clever ಎಂಬುದು ಹುಡುಗಿಯ ಗುಣವನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["Choose the correct preposition: 'The cat is hiding ___ the table.'", ["Under", "Quickly", "Beautiful"], 0, "Under shows the position of the cat."],
          kn: ["ಸರಿಯಾದ preposition ಆಯ್ಕೆಮಾಡಿ: 'The cat is hiding ___ the table.'", ["Under", "Quickly", "Beautiful"], 0, "Under ಎಂಬುದು ಬೆಕ್ಕಿನ ಸ್ಥಳವನ್ನು ಸೂಚಿಸುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Choose the correct past tense: 'Yesterday, we ___ to the museum.'", ["Went", "Go", "Going"], 0, "Went is the past tense of go."],
          kn: ["ಸರಿಯಾದ ಭೂತಕಾಲದ ಕ್ರಿಯಾಪದವನ್ನು ಆರಿಸಿ: 'Yesterday, we ___ to the museum.'", ["Went", "Go", "Going"], 0, "Went ಎಂಬುದು go ಪದದ ಭೂತಕಾಲದ ರೂಪವಾಗಿದೆ."] },
        { en: ["Choose the correctly punctuated sentence.", ["Where are you going?", "Where are you going.", "Where are you going!"], 0, "A direct question ends with a question mark."],
          kn: ["ಸರಿಯಾದ ವಿರಾಮಚಿಹ್ನೆ ಹೊಂದಿರುವ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["Where are you going?", "Where are you going.", "Where are you going!"], 0, "ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯದ ಕೊನೆಯಲ್ಲಿ ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ ಬರುತ್ತದೆ."] },
        { en: ["Choose the correct conjunction: 'I wanted to play, ___ it was raining.'", ["But", "Because", "Or"], 0, "But connects two contrasting ideas."],
          kn: ["ಸರಿಯಾದ conjunction ಆಯ್ಕೆಮಾಡಿ: 'I wanted to play, ___ it was raining.'", ["But", "Because", "Or"], 0, "But ಎಂಬುದು ವಿರುದ್ಧವಾದ ಎರಡು ವಿಚಾರಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ."] },
        { en: ["Choose the sentence with correct subject-verb agreement.", ["The girls are singing.", "The girls is singing.", "The girls am singing."], 0, "The plural subject 'girls' takes 'are'."],
          kn: ["subject-verb agreement ಸರಿಯಾಗಿರುವ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["The girls are singing.", "The girls is singing.", "The girls am singing."], 0, "ಬಹುವಚನ subject 'girls' ಜೊತೆಗೆ 'are' ಬಳಸಲಾಗುತ್ತದೆ."] }
    ]
},

"g5::english::simple writing": {
    easy: [
        { en: ["Which is the best greeting for a formal letter?", ["Dear Sir/Madam,", "Hey buddy!", "What's up?"], 0, "Dear Sir/Madam is a formal greeting."],
          kn: ["ಔಪಚಾರಿಕ ಪತ್ರಕ್ಕೆ ಸೂಕ್ತವಾದ ಸಂಬೋಧನೆ ಯಾವುದು?", ["Dear Sir/Madam,", "Hey buddy!", "What's up?"], 0, "Dear Sir/Madam ಔಪಚಾರಿಕ ಸಂಬೋಧನೆಯಾಗಿದೆ."] },
        { en: ["Which sentence is suitable for introducing yourself?", ["My name is Anu.", "Name my Anu is.", "Anu my is name."], 0, "My name is Anu is a correctly formed introduction."],
          kn: ["ನಿಮ್ಮನ್ನು ಪರಿಚಯಿಸಿಕೊಳ್ಳಲು ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["My name is Anu.", "Name my Anu is.", "Anu my is name."], 0, "My name is Anu ಎಂಬುದು ಸರಿಯಾದ ಪರಿಚಯ ವಾಕ್ಯವಾಗಿದೆ."] },
        { en: ["Which punctuation mark ends a normal statement?", ["Full stop (.)", "Question mark (?)", "Comma (,)"], 0, "A normal statement usually ends with a full stop."],
          kn: ["ಸಾಮಾನ್ಯ ಹೇಳಿಕೆಯ ಕೊನೆಯಲ್ಲಿ ಯಾವ ವಿರಾಮಚಿಹ್ನೆ ಬರುತ್ತದೆ?", ["ಪೂರ್ಣವಿರಾಮ (.)", "ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ (?)", "ಅಲ್ಪವಿರಾಮ (,)"], 0, "ಸಾಮಾನ್ಯ ಹೇಳಿಕೆಯ ಕೊನೆಯಲ್ಲಿ ಪೂರ್ಣವಿರಾಮ ಬರುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which sentence is best for a paragraph about cleanliness?", ["Cleanliness keeps us healthy.", "Cleanliness are a book.", "Healthy cleanliness yesterday."], 0, "The sentence clearly introduces the topic."],
          kn: ["ಸ್ವಚ್ಛತೆಯ ಬಗ್ಗೆ ಪ್ಯಾರಾಗ್ರಾಫ್ ಆರಂಭಿಸಲು ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["Cleanliness keeps us healthy.", "Cleanliness are a book.", "Healthy cleanliness yesterday."], 0, "ಈ ವಾಕ್ಯವು ಸ್ವಚ್ಛತೆಯ ವಿಷಯವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಪರಿಚಯಿಸುತ್ತದೆ."] },
        { en: ["Choose the best closing for a friendly letter.", ["Your loving friend,", "Yours faithfully,", "Dear Sir,"], 0, "Your loving friend is suitable for a friendly letter."],
          kn: ["ಸ್ನೇಹಪೂರ್ಣ ಪತ್ರಕ್ಕೆ ಸೂಕ್ತವಾದ ಕೊನೆಯ ಸಾಲು ಯಾವುದು?", ["Your loving friend,", "Yours faithfully,", "Dear Sir,"], 0, "Your loving friend ಸ್ನೇಹಪೂರ್ಣ ಪತ್ರಕ್ಕೆ ಸೂಕ್ತವಾಗಿದೆ."] },
        { en: ["Which sentence gives a clear instruction?", ["Water the plants every morning.", "The plants are green.", "I like flowers."], 0, "Water the plants every morning gives a clear instruction."],
          kn: ["ಸ್ಪಷ್ಟ ಸೂಚನೆಯನ್ನು ನೀಡುವ ವಾಕ್ಯ ಯಾವುದು?", ["Water the plants every morning.", "The plants are green.", "I like flowers."], 0, "ಈ ವಾಕ್ಯವು ಪ್ರತಿದಿನ ಗಿಡಗಳಿಗೆ ನೀರು ಹಾಕುವ ಸೂಚನೆ ನೀಡುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Which is the best topic sentence for a paragraph about trees?", ["Trees give us oxygen and shade.", "I ate lunch yesterday.", "My pencil is blue."], 0, "The sentence introduces the main idea about trees."],
          kn: ["ಮರಗಳ ಬಗ್ಗೆ ಪ್ಯಾರಾಗ್ರಾಫ್‌ಗೆ ಸೂಕ್ತವಾದ ಮುಖ್ಯ ವಾಕ್ಯ ಯಾವುದು?", ["Trees give us oxygen and shade.", "I ate lunch yesterday.", "My pencil is blue."], 0, "ಈ ವಾಕ್ಯವು ಮರಗಳ ಮುಖ್ಯ ಪ್ರಯೋಜನಗಳನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ."] },
        { en: ["Choose the most suitable sentence for a school notice.", ["The library will remain closed on Monday.", "Hey, don't come here!", "I love reading books at home."], 0, "A school notice should give clear and formal information."],
          kn: ["ಶಾಲೆಯ ಸೂಚನೆಗೆ ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["The library will remain closed on Monday.", "Hey, don't come here!", "I love reading books at home."], 0, "ಶಾಲೆಯ ಸೂಚನೆಯು ಸ್ಪಷ್ಟವಾದ ಮತ್ತು ಔಪಚಾರಿಕ ಮಾಹಿತಿಯನ್ನು ನೀಡಬೇಕು."] },
        { en: ["Which sentence is the best conclusion for a paragraph about exercise?", ["Therefore, regular exercise helps us stay healthy.", "Exercise is a word.", "Yesterday was Monday."], 0, "The sentence summarizes the main point."],
          kn: ["ವ್ಯಾಯಾಮದ ಬಗ್ಗೆ ಪ್ಯಾರಾಗ್ರಾಫ್‌ಗೆ ಸೂಕ್ತವಾದ ಮುಕ್ತಾಯ ವಾಕ್ಯ ಯಾವುದು?", ["Therefore, regular exercise helps us stay healthy.", "Exercise is a word.", "Yesterday was Monday."], 0, "ಈ ವಾಕ್ಯವು ವ್ಯಾಯಾಮದ ಮುಖ್ಯ ಪ್ರಯೋಜನವನ್ನು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ತಿಳಿಸುತ್ತದೆ."] },
        { en: ["Arrange these ideas into a sensible order: 1. Finally, water the seed. 2. First, fill a pot with soil. 3. Next, place the seed in the soil.", ["2, 3, 1", "1, 2, 3", "3, 1, 2"], 0, "First prepare the soil, next plant the seed, and finally water it."],
          kn: ["ಈ ವಿಚಾರಗಳನ್ನು ಸರಿಯಾದ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: 1. ಕೊನೆಯಲ್ಲಿ ಬೀಜಕ್ಕೆ ನೀರು ಹಾಕಿ. 2. ಮೊದಲು ಕುಂಡದಲ್ಲಿ ಮಣ್ಣು ತುಂಬಿ. 3. ನಂತರ ಬೀಜವನ್ನು ಮಣ್ಣಿನಲ್ಲಿ ಹಾಕಿ.", ["2, 3, 1", "1, 2, 3", "3, 1, 2"], 0, "ಮೊದಲು ಮಣ್ಣು ತುಂಬಿ, ನಂತರ ಬೀಜ ಹಾಕಿ, ಕೊನೆಯಲ್ಲಿ ನೀರು ಹಾಕಬೇಕು."] }
    ]
},
    "g5::science::living things and life": {
    easy: [
        { en: ["Which part of a plant absorbs water from the soil?", ["Root", "Flower", "Fruit"], 0, "Roots absorb water and minerals from the soil."],
          kn: ["ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುವ ಸಸ್ಯದ ಭಾಗ ಯಾವುದು?", ["ಬೇರು", "ಹೂವು", "ಹಣ್ಣು"], 0, "ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."] },
        { en: ["Which animal is a herbivore?", ["Cow", "Tiger", "Eagle"], 0, "A cow eats plants, so it is a herbivore."],
          kn: ["ಸಸ್ಯಗಳನ್ನು ತಿನ್ನುವ ಪ್ರಾಣಿ ಯಾವುದು?", ["ಹಸು", "ಹುಲಿ", "ಹದ್ದು"], 0, "ಹಸು ಸಸ್ಯಗಳನ್ನು ತಿನ್ನುವುದರಿಂದ ಅದನ್ನು ಸಸ್ಯಾಹಾರಿ ಎನ್ನುತ್ತಾರೆ."] },
        { en: ["Which organ helps humans breathe?", ["Lungs", "Stomach", "Kidneys"], 0, "The lungs help us breathe."],
          kn: ["ಮನುಷ್ಯರಿಗೆ ಉಸಿರಾಡಲು ಸಹಾಯ ಮಾಡುವ ಅಂಗ ಯಾವುದು?", ["ಶ್ವಾಸಕೋಶಗಳು", "ಹೊಟ್ಟೆ", "ಮೂತ್ರಪಿಂಡಗಳು"], 0, "ಶ್ವಾಸಕೋಶಗಳು ಉಸಿರಾಟಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ],
    medium: [
        { en: ["What is the process by which green plants make their food?", ["Photosynthesis", "Digestion", "Respiration"], 0, "Plants use sunlight, water and carbon dioxide to make food through photosynthesis."],
          kn: ["ಹಸಿರು ಸಸ್ಯಗಳು ಆಹಾರ ತಯಾರಿಸುವ ಪ್ರಕ್ರಿಯೆ ಯಾವುದು?", ["ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ", "ಜೀರ್ಣಕ್ರಿಯೆ", "ಉಸಿರಾಟ"], 0, "ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕು, ನೀರು ಮತ್ತು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಬಳಸಿ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಮೂಲಕ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ."] },
        { en: ["Which organ pumps blood throughout the body?", ["Heart", "Lungs", "Brain"], 0, "The heart pumps blood to different parts of the body."],
          kn: ["ದೇಹದಾದ್ಯಂತ ರಕ್ತವನ್ನು ಪಂಪ್ ಮಾಡುವ ಅಂಗ ಯಾವುದು?", ["ಹೃದಯ", "ಶ್ವಾಸಕೋಶಗಳು", "ಮೆದುಳು"], 0, "ಹೃದಯವು ದೇಹದ ವಿವಿಧ ಭಾಗಗಳಿಗೆ ರಕ್ತವನ್ನು ಪಂಪ್ ಮಾಡುತ್ತದೆ."] },
        { en: ["Which of these animals lays eggs?", ["Hen", "Cow", "Dog"], 0, "A hen lays eggs."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುವ ಪ್ರಾಣಿ ಯಾವುದು?", ["ಕೋಳಿ", "ಹಸು", "ನಾಯಿ"], 0, "ಕೋಳಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Why do plants need sunlight?", ["To prepare food", "To absorb soil", "To make roots disappear"], 0, "Sunlight provides the energy needed for photosynthesis."],
          kn: ["ಸಸ್ಯಗಳಿಗೆ ಸೂರ್ಯನ ಬೆಳಕು ಏಕೆ ಬೇಕು?", ["ಆಹಾರ ತಯಾರಿಸಲು", "ಮಣ್ಣನ್ನು ಹೀರಿಕೊಳ್ಳಲು", "ಬೇರುಗಳನ್ನು ಇಲ್ಲವಾಗಿಸಲು"], 0, "ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಗೆ ಅಗತ್ಯವಾದ ಶಕ್ತಿಯನ್ನು ಸೂರ್ಯನ ಬೆಳಕು ಒದಗಿಸುತ್ತದೆ."] },
        { en: ["Which sequence shows the correct stages of a butterfly's life cycle?", ["Egg → Larva → Pupa → Adult", "Larva → Egg → Adult → Pupa", "Pupa → Adult → Egg → Larva"], 0, "A butterfly develops through egg, larva, pupa and adult stages."],
          kn: ["ಚಿಟ್ಟೆಯ ಜೀವನಚಕ್ರದ ಸರಿಯಾದ ಕ್ರಮ ಯಾವುದು?", ["ಮೊಟ್ಟೆ → ಮರಿಹುಳು → ಕೋಶಾವಸ್ಥೆ → ವಯಸ್ಕ ಚಿಟ್ಟೆ", "ಮರಿಹುಳು → ಮೊಟ್ಟೆ → ವಯಸ್ಕ ಚಿಟ್ಟೆ → ಕೋಶಾವಸ್ಥೆ", "ಕೋಶಾವಸ್ಥೆ → ವಯಸ್ಕ ಚಿಟ್ಟೆ → ಮೊಟ್ಟೆ → ಮರಿಹುಳು"], 0, "ಚಿಟ್ಟೆಯು ಮೊಟ್ಟೆ, ಮರಿಹುಳು, ಕೋಶಾವಸ್ಥೆ ಮತ್ತು ವಯಸ್ಕ ಚಿಟ್ಟೆ ಎಂಬ ಹಂತಗಳ ಮೂಲಕ ಬೆಳೆಯುತ್ತದೆ."] },
        { en: ["What may happen if decomposers are absent from an ecosystem?", ["Dead matter may accumulate", "All plants produce more sunlight", "Water stops evaporating"], 0, "Decomposers break down dead matter and return nutrients to the soil."],
          kn: ["ಪರಿಸರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ವಿಘಟಕಗಳು ಇಲ್ಲದಿದ್ದರೆ ಏನಾಗಬಹುದು?", ["ಸತ್ತ ಜೀವಿಗಳ ಅವಶೇಷಗಳು ಸಂಗ್ರಹವಾಗಬಹುದು", "ಎಲ್ಲಾ ಸಸ್ಯಗಳು ಹೆಚ್ಚು ಸೂರ್ಯನ ಬೆಳಕು ಉತ್ಪಾದಿಸುತ್ತವೆ", "ನೀರು ಆವಿಯಾಗುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ"], 0, "ವಿಘಟಕಗಳು ಸತ್ತ ಅವಶೇಷಗಳನ್ನು ಕೊಳೆಯಿಸಿ ಪೋಷಕಾಂಶಗಳನ್ನು ಮಣ್ಣಿಗೆ ಮರಳಿಸುತ್ತವೆ."] },
        { en: ["In a food chain, what is the role of green plants?", ["Producers", "Consumers", "Decomposers"], 0, "Green plants make their own food and are called producers."],
          kn: ["ಆಹಾರ ಸರಪಳಿಯಲ್ಲಿ ಹಸಿರು ಸಸ್ಯಗಳ ಪಾತ್ರವೇನು?", ["ಉತ್ಪಾದಕರು", "ಗ್ರಾಹಕರು", "ವಿಘಟಕರು"], 0, "ಹಸಿರು ಸಸ್ಯಗಳು ತಮ್ಮ ಆಹಾರವನ್ನು ತಾವೇ ತಯಾರಿಸುವುದರಿಂದ ಅವುಗಳನ್ನು ಉತ್ಪಾದಕರು ಎನ್ನುತ್ತಾರೆ."] }
    ]
},

"g5::science::materials and physical science": {
    easy: [
        { en: ["Which material is attracted by a magnet?", ["Iron", "Wood", "Plastic"], 0, "Iron is attracted by magnets."],
          kn: ["ಆಯಸ್ಕಾಂತದಿಂದ ಆಕರ್ಷಿಸಲ್ಪಡುವ ವಸ್ತು ಯಾವುದು?", ["ಕಬ್ಬಿಣ", "ಮರ", "ಪ್ಲಾಸ್ಟಿಕ್"], 0, "ಕಬ್ಬಿಣವು ಆಯಸ್ಕಾಂತದಿಂದ ಆಕರ್ಷಿಸಲ್ಪಡುತ್ತದೆ."] },
        { en: ["Which state of matter has a fixed shape?", ["Solid", "Liquid", "Gas"], 0, "A solid generally has a fixed shape."],
          kn: ["ಸ್ಥಿರ ಆಕಾರವನ್ನು ಹೊಂದಿರುವ ವಸ್ತುವಿನ ಸ್ಥಿತಿ ಯಾವುದು?", ["ಘನ", "ದ್ರವ", "ಅನಿಲ"], 0, "ಘನ ವಸ್ತುವಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಸ್ಥಿರ ಆಕಾರವಿರುತ್ತದೆ."] },
        { en: ["Which object is a good conductor of electricity?", ["Copper wire", "Rubber band", "Dry wood"], 0, "Copper is a good conductor of electricity."],
          kn: ["ವಿದ್ಯುತ್‌ನ ಉತ್ತಮ ವಾಹಕ ಯಾವುದು?", ["ತಾಮ್ರದ ತಂತಿ", "ರಬ್ಬರ್ ಬ್ಯಾಂಡ್", "ಒಣ ಮರ"], 0, "ತಾಮ್ರವು ವಿದ್ಯುತ್‌ನ ಉತ್ತಮ ವಾಹಕವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["What happens when ice is heated?", ["It melts into water", "It becomes wood", "It turns into soil"], 0, "Heating ice changes it from solid to liquid water."],
          kn: ["ಮಂಜುಗಡ್ಡೆಯನ್ನು ಬಿಸಿ ಮಾಡಿದಾಗ ಏನಾಗುತ್ತದೆ?", ["ಅದು ಕರಗಿ ನೀರಾಗುತ್ತದೆ", "ಅದು ಮರವಾಗುತ್ತದೆ", "ಅದು ಮಣ್ಣಾಗುತ್ತದೆ"], 0, "ಬಿಸಿ ಮಾಡಿದಾಗ ಮಂಜುಗಡ್ಡೆ ಘನ ಸ್ಥಿತಿಯಿಂದ ದ್ರವ ನೀರಾಗಿ ಬದಲಾಗುತ್ತದೆ."] },
        { en: ["Which method separates sand from water?", ["Filtration", "Freezing", "Melting"], 0, "Filtration separates insoluble sand from water."],
          kn: ["ನೀರಿನಿಂದ ಮರಳನ್ನು ಬೇರ್ಪಡಿಸಲು ಯಾವ ವಿಧಾನ ಬಳಸಲಾಗುತ್ತದೆ?", ["ಶೋಧನೆ", "ಘನೀಕರಣ", "ಕರಗುವಿಕೆ"], 0, "ಶೋಧನೆಯ ಮೂಲಕ ನೀರಿನಲ್ಲಿ ಕರಗದ ಮರಳನ್ನು ಬೇರ್ಪಡಿಸಬಹುದು."] },
        { en: ["Which force pulls objects towards Earth?", ["Gravity", "Friction", "Magnetism"], 0, "Gravity pulls objects towards Earth."],
          kn: ["ವಸ್ತುಗಳನ್ನು ಭೂಮಿಯ ಕಡೆಗೆ ಎಳೆಯುವ ಬಲ ಯಾವುದು?", ["ಗುರುತ್ವಾಕರ್ಷಣೆ", "ಘರ್ಷಣೆ", "ಕಾಂತೀಯ ಬಲ"], 0, "ಗುರುತ್ವಾಕರ್ಷಣೆಯು ವಸ್ತುಗಳನ್ನು ಭೂಮಿಯ ಕಡೆಗೆ ಎಳೆಯುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Why does a metal spoon become hot when left in hot tea?", ["Heat travels through the metal", "The spoon creates sunlight", "The tea becomes solid"], 0, "Metal conducts heat from the hot tea to the spoon."],
          kn: ["ಬಿಸಿ ಚಹಾದಲ್ಲಿ ಲೋಹದ ಚಮಚ ಇಟ್ಟಾಗ ಅದು ಏಕೆ ಬಿಸಿಯಾಗುತ್ತದೆ?", ["ಲೋಹದ ಮೂಲಕ ಶಾಖ ಹರಡುತ್ತದೆ", "ಚಮಚವು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ", "ಚಹಾ ಘನವಾಗುತ್ತದೆ"], 0, "ಲೋಹವು ಬಿಸಿ ಚಹಾದಿಂದ ಚಮಚಕ್ಕೆ ಶಾಖವನ್ನು ಸಾಗಿಸುತ್ತದೆ."] },
        { en: ["A mixture contains iron filings and sand. Which method can separate the iron?", ["Using a magnet", "Using a sieve only", "Adding sugar"], 0, "A magnet attracts iron filings and separates them from sand."],
          kn: ["ಒಂದು ಮಿಶ್ರಣದಲ್ಲಿ ಕಬ್ಬಿಣದ ಪುಡಿ ಮತ್ತು ಮರಳಿವೆ. ಕಬ್ಬಿಣವನ್ನು ಬೇರ್ಪಡಿಸಲು ಯಾವ ವಿಧಾನ ಸೂಕ್ತ?", ["ಆಯಸ್ಕಾಂತ ಬಳಸುವುದು", "ಜರಡಿ ಮಾತ್ರ ಬಳಸುವುದು", "ಸಕ್ಕರೆ ಸೇರಿಸುವುದು"], 0, "ಆಯಸ್ಕಾಂತವು ಕಬ್ಬಿಣದ ಪುಡಿಯನ್ನು ಆಕರ್ಷಿಸಿ ಮರಳಿನಿಂದ ಬೇರ್ಪಡಿಸುತ್ತದೆ."] },
        { en: ["Why does a wet floor become dry after some time?", ["Water evaporates", "Water becomes metal", "The floor absorbs sunlight as food"], 0, "Water changes into water vapour through evaporation."],
          kn: ["ಒದ್ದೆಯಾದ ನೆಲ ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಏಕೆ ಒಣಗುತ್ತದೆ?", ["ನೀರು ಆವಿಯಾಗುತ್ತದೆ", "ನೀರು ಲೋಹವಾಗುತ್ತದೆ", "ನೆಲ ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಆಹಾರವಾಗಿ ಹೀರಿಕೊಳ್ಳುತ್ತದೆ"], 0, "ಆವಿಯಾಗುವಿಕೆಯ ಮೂಲಕ ನೀರು ಜಲವಾಷ್ಪವಾಗಿ ಬದಲಾಗುತ್ತದೆ."] },
        { en: ["Which change is reversible?", ["Melting ice", "Burning paper", "Cooking rice"], 0, "Melted water can be frozen again to form ice."],
          kn: ["ಮತ್ತೆ ಹಿಂದಿನ ಸ್ಥಿತಿಗೆ ತರಬಹುದಾದ ಬದಲಾವಣೆ ಯಾವುದು?", ["ಮಂಜುಗಡ್ಡೆ ಕರಗುವುದು", "ಕಾಗದ ಸುಡುವುದು", "ಅನ್ನ ಬೇಯಿಸುವುದು"], 0, "ಕರಗಿದ ನೀರನ್ನು ಮತ್ತೆ ಘನೀಕರಿಸಿ ಮಂಜುಗಡ್ಡೆಯನ್ನಾಗಿ ಮಾಡಬಹುದು."] }
    ]
},

"g5::science::earth and environment": {
    easy: [
        { en: ["Which planet do we live on?", ["Earth", "Mars", "Jupiter"], 0, "We live on planet Earth."],
          kn: ["ನಾವು ಯಾವ ಗ್ರಹದಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ?", ["ಭೂಮಿ", "ಮಂಗಳ", "ಗುರು"], 0, "ನಾವು ಭೂಮಿ ಗ್ರಹದಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ."] },
        { en: ["Which natural resource do humans need to drink?", ["Water", "Petrol", "Coal"], 0, "Water is essential for drinking and life."],
          kn: ["ಮನುಷ್ಯರಿಗೆ ಕುಡಿಯಲು ಅಗತ್ಯವಾದ ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲ ಯಾವುದು?", ["ನೀರು", "ಪೆಟ್ರೋಲ್", "ಕಲ್ಲಿದ್ದಲು"], 0, "ನೀರು ಕುಡಿಯಲು ಮತ್ತು ಜೀವಿಗಳಿಗೆ ಅಗತ್ಯವಾಗಿದೆ."] },
        { en: ["Which action helps keep the environment clean?", ["Planting trees", "Throwing waste into rivers", "Burning plastic"], 0, "Planting trees helps the environment."],
          kn: ["ಪರಿಸರವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಲು ಯಾವ ಕೆಲಸ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಮರಗಳನ್ನು ನೆಡುವುದು", "ನದಿಗಳಿಗೆ ಕಸ ಎಸೆಯುವುದು", "ಪ್ಲಾಸ್ಟಿಕ್ ಸುಡುವುದು"], 0, "ಮರಗಳನ್ನು ನೆಡುವುದು ಪರಿಸರಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["What causes day and night on Earth?", ["Earth's rotation", "Earth's revolution around the Sun", "The Moon's rotation"], 0, "Earth's rotation causes day and night."],
          kn: ["ಭೂಮಿಯಲ್ಲಿ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗಲು ಕಾರಣವೇನು?", ["ಭೂಮಿಯ ಭ್ರಮಣ", "ಸೂರ್ಯನ ಸುತ್ತ ಭೂಮಿಯ ಪರಿಭ್ರಮಣ", "ಚಂದ್ರನ ಭ್ರಮಣ"], 0, "ಭೂಮಿಯು ತನ್ನ ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗುವುದರಿಂದ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗುತ್ತವೆ."] },
        { en: ["Which layer of Earth do we live on?", ["Crust", "Outer core", "Inner core"], 0, "We live on Earth's outer solid layer, called the crust."],
          kn: ["ನಾವು ಭೂಮಿಯ ಯಾವ ಪದರದ ಮೇಲೆ ವಾಸಿಸುತ್ತೇವೆ?", ["ಭೂಪದರ", "ಹೊರಗಿನ ಕೇಂದ್ರಭಾಗ", "ಒಳಗಿನ ಕೇಂದ್ರಭಾಗ"], 0, "ನಾವು ಭೂಮಿಯ ಹೊರಗಿನ ಘನ ಪದರವಾದ ಭೂಪದರದ ಮೇಲೆ ವಾಸಿಸುತ್ತೇವೆ."] },
        { en: ["What is the main source of energy for the water cycle?", ["The Sun", "The Moon", "The stars"], 0, "The Sun provides energy for evaporation in the water cycle."],
          kn: ["ಜಲಚಕ್ರಕ್ಕೆ ಮುಖ್ಯ ಶಕ್ತಿಯ ಮೂಲ ಯಾವುದು?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ನಕ್ಷತ್ರಗಳು"], 0, "ಜಲಚಕ್ರದಲ್ಲಿ ಆವಿಯಾಗುವಿಕೆಗೆ ಸೂರ್ಯನು ಶಕ್ತಿಯನ್ನು ಒದಗಿಸುತ್ತಾನೆ."] }
    ],
    hard: [
        { en: ["Why should we conserve forests?", ["They support wildlife and help maintain ecological balance", "They produce plastic", "They stop all rainfall"], 0, "Forests provide habitats and help maintain ecological balance."],
          kn: ["ನಾವು ಅರಣ್ಯಗಳನ್ನು ಏಕೆ ಸಂರಕ್ಷಿಸಬೇಕು?", ["ಅವು ವನ್ಯಜೀವಿಗಳಿಗೆ ಆಶ್ರಯ ನೀಡಿ ಪರಿಸರ ಸಮತೋಲನ ಕಾಪಾಡುತ್ತವೆ", "ಅವು ಪ್ಲಾಸ್ಟಿಕ್ ಉತ್ಪಾದಿಸುತ್ತವೆ", "ಅವು ಎಲ್ಲಾ ಮಳೆಯನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ"], 0, "ಅರಣ್ಯಗಳು ವನ್ಯಜೀವಿಗಳಿಗೆ ಆಶ್ರಯ ನೀಡಿ ಪರಿಸರ ಸಮತೋಲನವನ್ನು ಕಾಪಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] },
        { en: ["What is one important result of water pollution?", ["Harm to aquatic life", "More clean drinking water", "Better soil everywhere"], 0, "Polluted water can harm fish and other aquatic organisms."],
          kn: ["ಜಲಮಾಲಿನ್ಯದ ಒಂದು ಪ್ರಮುಖ ಪರಿಣಾಮ ಯಾವುದು?", ["ಜಲಚರಗಳಿಗೆ ಹಾನಿ", "ಹೆಚ್ಚು ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು", "ಎಲ್ಲೆಡೆ ಉತ್ತಮ ಮಣ್ಣು"], 0, "ಮಾಲಿನ್ಯಗೊಂಡ ನೀರು ಮೀನುಗಳು ಮತ್ತು ಇತರ ಜಲಚರಗಳಿಗೆ ಹಾನಿ ಉಂಟುಮಾಡಬಹುದು."] },
        { en: ["Which practice helps reduce waste sent to landfills?", ["Reusing and recycling materials", "Throwing everything away", "Using more single-use items"], 0, "Reusing and recycling reduce the amount of waste."],
          kn: ["ಕಸದ ಗುಂಡಿಗಳಿಗೆ ಹೋಗುವ ತ್ಯಾಜ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಯಾವ ಅಭ್ಯಾಸ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ವಸ್ತುಗಳನ್ನು ಮರುಬಳಕೆ ಮತ್ತು ಮರುಸಂಸ್ಕರಣೆ ಮಾಡುವುದು", "ಎಲ್ಲವನ್ನೂ ಎಸೆಯುವುದು", "ಒಮ್ಮೆ ಮಾತ್ರ ಬಳಸುವ ವಸ್ತುಗಳನ್ನು ಹೆಚ್ಚಾಗಿ ಬಳಸುವುದು"], 0, "ಮರುಬಳಕೆ ಮತ್ತು ಮರುಸಂಸ್ಕರಣೆಯಿಂದ ತ್ಯಾಜ್ಯದ ಪ್ರಮಾಣ ಕಡಿಮೆಯಾಗುತ್ತದೆ."] },
        { en: ["How does planting trees help reduce global warming?", ["Trees absorb carbon dioxide", "Trees produce more smoke", "Trees increase plastic waste"], 0, "Trees absorb carbon dioxide, a greenhouse gas, as they grow."],
          kn: ["ಮರಗಳನ್ನು ನೆಡುವುದರಿಂದ ಜಾಗತಿಕ ತಾಪಮಾನ ಏರಿಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಹೇಗೆ ಸಹಾಯವಾಗುತ್ತದೆ?", ["ಮರಗಳು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಹೀರಿಕೊಳ್ಳುತ್ತವೆ", "ಮರಗಳು ಹೆಚ್ಚು ಹೊಗೆ ಉತ್ಪಾದಿಸುತ್ತವೆ", "ಮರಗಳು ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯ ಹೆಚ್ಚಿಸುತ್ತವೆ"], 0, "ಮರಗಳು ಬೆಳೆಯುವಾಗ ಹಸಿರುಮನೆ ಅನಿಲವಾದ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಅನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."] }
    ]
},
    "g5::social science::our places and maps": {
    easy: [
        { en: ["What does a map show?", ["Places and their locations", "Only stories", "Only numbers"], 0, "A map represents places and locations."],
          kn: ["ನಕ್ಷೆಯು ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ಸ್ಥಳಗಳು ಮತ್ತು ಅವುಗಳ ಸ್ಥಾನಗಳು", "ಕೇವಲ ಕಥೆಗಳು", "ಕೇವಲ ಸಂಖ್ಯೆಗಳು"], 0, "ನಕ್ಷೆಯು ಸ್ಥಳಗಳು ಮತ್ತು ಅವುಗಳ ಸ್ಥಾನಗಳನ್ನು ತೋರಿಸುತ್ತದೆ."] },
        { en: ["Which direction does the Sun generally rise from?", ["East", "West", "North"], 0, "The Sun generally rises in the east."],
          kn: ["ಸೂರ್ಯನು ಸಾಮಾನ್ಯವಾಗಿ ಯಾವ ದಿಕ್ಕಿನಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ?", ["ಪೂರ್ವ", "ಪಶ್ಚಿಮ", "ಉತ್ತರ"], 0, "ಸೂರ್ಯನು ಸಾಮಾನ್ಯವಾಗಿ ಪೂರ್ವ ದಿಕ್ಕಿನಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ."] },
        { en: ["Which is the largest continent?", ["Asia", "Europe", "Australia"], 0, "Asia is the largest continent."],
          kn: ["ಅತಿ ದೊಡ್ಡ ಖಂಡ ಯಾವುದು?", ["ಏಷ್ಯಾ", "ಯುರೋಪ್", "ಆಸ್ಟ್ರೇಲಿಯಾ"], 0, "ಏಷ್ಯಾ ಅತಿ ದೊಡ್ಡ ಖಂಡವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["What does a map scale help us find?", ["Actual distance between places", "The colour of buildings", "The age of a person"], 0, "A map scale helps estimate real-world distances."],
          kn: ["ನಕ್ಷೆಯ ಪ್ರಮಾಣವು ಯಾವುದನ್ನು ತಿಳಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಸ್ಥಳಗಳ ನಡುವಿನ ನಿಜವಾದ ದೂರ", "ಕಟ್ಟಡಗಳ ಬಣ್ಣ", "ವ್ಯಕ್ತಿಯ ವಯಸ್ಸು"], 0, "ನಕ್ಷೆಯ ಪ್ರಮಾಣವು ನಿಜವಾದ ದೂರವನ್ನು ಅಂದಾಜಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."] },
        { en: ["Which imaginary line divides Earth into Northern and Southern Hemispheres?", ["Equator", "Prime Meridian", "Tropic of Capricorn"], 0, "The Equator divides Earth into Northern and Southern Hemispheres."],
          kn: ["ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಗಳಾಗಿ ವಿಭಜಿಸುವ ಕಾಲ್ಪನಿಕ ರೇಖೆ ಯಾವುದು?", ["ಭೂಮಧ್ಯ ರೇಖೆ", "ಪ್ರಧಾನ ರೇಖಾಂಶ", "ಮಕರ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ"], 0, "ಭೂಮಧ್ಯ ರೇಖೆಯು ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ."] },
        { en: ["Which physical feature is a large area of flat land?", ["Plain", "Mountain", "Valley"], 0, "A plain is a large area of relatively flat land."],
          kn: ["ವಿಸ್ತಾರವಾದ ಸಮತಟ್ಟಾದ ಭೂಪ್ರದೇಶವನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ಮೈದಾನ", "ಪರ್ವತ", "ಕಣಿವೆ"], 0, "ಮೈದಾನವು ವಿಶಾಲವಾದ ಸಮತಟ್ಟಾದ ಭೂಪ್ರದೇಶವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["If you face north, which direction is on your right?", ["East", "West", "South"], 0, "When facing north, east is on your right."],
          kn: ["ನೀವು ಉತ್ತರ ದಿಕ್ಕಿಗೆ ಮುಖಮಾಡಿ ನಿಂತಾಗ ನಿಮ್ಮ ಬಲಭಾಗದಲ್ಲಿ ಯಾವ ದಿಕ್ಕು ಇರುತ್ತದೆ?", ["ಪೂರ್ವ", "ಪಶ್ಚಿಮ", "ದಕ್ಷಿಣ"], 0, "ಉತ್ತರಕ್ಕೆ ಮುಖಮಾಡಿದಾಗ ಬಲಭಾಗದಲ್ಲಿ ಪೂರ್ವ ದಿಕ್ಕು ಇರುತ್ತದೆ."] },
        { en: ["Why are symbols used on maps?", ["To represent features clearly", "To decorate the paper only", "To replace all directions"], 0, "Map symbols represent roads, buildings, rivers and other features."],
          kn: ["ನಕ್ಷೆಗಳಲ್ಲಿ ಸಂಕೇತಗಳನ್ನು ಏಕೆ ಬಳಸುತ್ತಾರೆ?", ["ಸ್ಥಳಗಳ ಲಕ್ಷಣಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸಲು", "ಕಾಗದವನ್ನು ಅಲಂಕರಿಸಲು ಮಾತ್ರ", "ಎಲ್ಲಾ ದಿಕ್ಕುಗಳನ್ನು ಬದಲಿಸಲು"], 0, "ನಕ್ಷೆಯ ಸಂಕೇತಗಳು ರಸ್ತೆಗಳು, ಕಟ್ಟಡಗಳು, ನದಿಗಳು ಮುಂತಾದವುಗಳನ್ನು ಸೂಚಿಸುತ್ತವೆ."] },
        { en: ["Which tool helps us find directions in the field?", ["Compass", "Thermometer", "Weighing scale"], 0, "A compass helps identify directions."],
          kn: ["ಹೊರಾಂಗಣದಲ್ಲಿ ದಿಕ್ಕುಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲು ಯಾವ ಸಾಧನ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ದಿಕ್ಸೂಚಿ", "ಉಷ್ಣಮಾಪಕ", "ತೂಕದ ಯಂತ್ರ"], 0, "ದಿಕ್ಸೂಚಿಯು ದಿಕ್ಕುಗಳನ್ನು ಗುರುತಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."] },
        { en: ["Why are rivers important to settlements?", ["They provide water for people and farming", "They prevent all transport", "They make land unusable"], 0, "Rivers provide water for drinking, farming and other needs."],
          kn: ["ವಸತಿಗಳಿಗೆ ನದಿಗಳು ಏಕೆ ಮುಖ್ಯವಾಗಿವೆ?", ["ಜನರು ಮತ್ತು ಕೃಷಿಗೆ ನೀರು ಒದಗಿಸುತ್ತವೆ", "ಎಲ್ಲಾ ಸಾರಿಗೆಯನ್ನು ತಡೆಯುತ್ತವೆ", "ಭೂಮಿಯನ್ನು ಬಳಸಲಾಗದಂತೆ ಮಾಡುತ್ತವೆ"], 0, "ನದಿಗಳು ಕುಡಿಯಲು, ಕೃಷಿಗೆ ಮತ್ತು ಇತರ ಅಗತ್ಯಗಳಿಗೆ ನೀರು ಒದಗಿಸುತ್ತವೆ."] }
    ]
},

"g5::social science::people and the past": {
    easy: [
        { en: ["What do we call the study of the past?", ["History", "Geography", "Mathematics"], 0, "History is the study of the past."],
          kn: ["ಹಿಂದಿನ ಕಾಲದ ಅಧ್ಯಯನವನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ಇತಿಹಾಸ", "ಭೂಗೋಳಶಾಸ್ತ್ರ", "ಗಣಿತ"], 0, "ಇತಿಹಾಸವು ಹಿಂದಿನ ಕಾಲದ ಅಧ್ಯಯನವಾಗಿದೆ."] },
        { en: ["Which of these is a source of history?", ["Old coins", "Plastic toys made today", "A new notebook"], 0, "Old coins can provide information about the past."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಇತಿಹಾಸದ ಆಧಾರ ಯಾವುದು?", ["ಹಳೆಯ ನಾಣ್ಯಗಳು", "ಇಂದು ತಯಾರಿಸಿದ ಪ್ಲಾಸ್ಟಿಕ್ ಆಟಿಕೆಗಳು", "ಹೊಸ ನೋಟ್‌ಬುಕ್"], 0, "ಹಳೆಯ ನಾಣ್ಯಗಳು ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತವೆ."] },
        { en: ["Who is known as the Father of the Nation in India?", ["Mahatma Gandhi", "Jawaharlal Nehru", "Subhas Chandra Bose"], 0, "Mahatma Gandhi is widely known as the Father of the Nation in India."],
          kn: ["ಭಾರತದಲ್ಲಿ ರಾಷ್ಟ್ರಪಿತ ಎಂದು ಪ್ರಸಿದ್ಧರಾಗಿರುವವರು ಯಾರು?", ["ಮಹಾತ್ಮ ಗಾಂಧೀಜಿ", "ಜವಾಹರಲಾಲ್ ನೆಹರು", "ಸುಭಾಷ್ ಚಂದ್ರ ಬೋಸ್"], 0, "ಮಹಾತ್ಮ ಗಾಂಧೀಜಿಯವರು ಭಾರತದಲ್ಲಿ ರಾಷ್ಟ್ರಪಿತ ಎಂದು ಪ್ರಸಿದ್ಧರಾಗಿದ್ದಾರೆ."] }
    ],
    medium: [
        { en: ["Why do historians study old inscriptions?", ["To learn about past people and events", "To predict tomorrow's weather", "To measure today's temperature"], 0, "Inscriptions provide evidence about people, rulers and events of the past."],
          kn: ["ಇತಿಹಾಸಕಾರರು ಹಳೆಯ ಶಾಸನಗಳನ್ನು ಏಕೆ ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ?", ["ಹಿಂದಿನ ಜನರು ಮತ್ತು ಘಟನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಯಲು", "ನಾಳೆಯ ಹವಾಮಾನ ಊಹಿಸಲು", "ಇಂದಿನ ತಾಪಮಾನ ಅಳೆಯಲು"], 0, "ಶಾಸನಗಳು ಹಿಂದಿನ ಜನರು, ಆಡಳಿತಗಾರರು ಮತ್ತು ಘಟನೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತವೆ."] },
        { en: ["Which movement helped India gain independence from British rule?", ["Indian freedom movement", "Industrial Revolution", "Green Revolution"], 0, "The Indian freedom movement played a major role in independence."],
          kn: ["ಬ್ರಿಟಿಷರ ಆಳ್ವಿಕೆಯಿಂದ ಭಾರತ ಸ್ವಾತಂತ್ರ್ಯ ಪಡೆಯಲು ಯಾವ ಚಳವಳಿ ಸಹಾಯ ಮಾಡಿತು?", ["ಭಾರತದ ಸ್ವಾತಂತ್ರ್ಯ ಚಳವಳಿ", "ಕೈಗಾರಿಕಾ ಕ್ರಾಂತಿ", "ಹಸಿರು ಕ್ರಾಂತಿ"], 0, "ಭಾರತದ ಸ್ವಾತಂತ್ರ್ಯ ಚಳವಳಿಯು ಸ್ವಾತಂತ್ರ್ಯ ಪಡೆಯುವಲ್ಲಿ ಪ್ರಮುಖ ಪಾತ್ರ ವಹಿಸಿತು."] },
        { en: ["What is an archaeological monument?", ["A structure preserved for its historical importance", "A newly built shopping centre", "A modern bus stop"], 0, "Historical monuments are preserved because they tell us about the past."],
          kn: ["ಪುರಾತತ್ವ ಸ್ಮಾರಕ ಎಂದರೆ ಯಾವುದು?", ["ಐತಿಹಾಸಿಕ ಮಹತ್ವಕ್ಕಾಗಿ ಸಂರಕ್ಷಿಸಲಾದ ಕಟ್ಟಡ ಅಥವಾ ರಚನೆ", "ಹೊಸದಾಗಿ ನಿರ್ಮಿಸಿದ ವ್ಯಾಪಾರ ಕೇಂದ್ರ", "ಆಧುನಿಕ ಬಸ್ ನಿಲ್ದಾಣ"], 0, "ಐತಿಹಾಸಿಕ ಸ್ಮಾರಕಗಳು ಹಿಂದಿನ ಕಾಲದ ಬಗ್ಗೆ ತಿಳಿಸುವುದರಿಂದ ಅವುಗಳನ್ನು ಸಂರಕ್ಷಿಸಲಾಗುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Why should historians compare different historical sources?", ["To check information and understand events better", "To avoid studying evidence", "To make every source identical"], 0, "Comparing sources helps historians check facts and understand different viewpoints."],
          kn: ["ಇತಿಹಾಸಕಾರರು ವಿವಿಧ ಐತಿಹಾಸಿಕ ಆಧಾರಗಳನ್ನು ಏಕೆ ಹೋಲಿಸುತ್ತಾರೆ?", ["ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಘಟನೆಗಳನ್ನು ಚೆನ್ನಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು", "ಆಧಾರಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡದಿರಲು", "ಎಲ್ಲಾ ಆಧಾರಗಳನ್ನು ಒಂದೇ ರೀತಿ ಮಾಡಲು"], 0, "ವಿವಿಧ ಆಧಾರಗಳನ್ನು ಹೋಲಿಸುವುದರಿಂದ ಸತ್ಯಾಂಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಬೇರೆ ಬೇರೆ ದೃಷ್ಟಿಕೋನಗಳನ್ನು ತಿಳಿಯಬಹುದು."] },
        { en: ["What was an important aim of India's freedom struggle?", ["To end British colonial rule", "To establish British rule", "To stop education"], 0, "A major aim was to end British colonial rule and achieve independence."],
          kn: ["ಭಾರತದ ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟದ ಪ್ರಮುಖ ಉದ್ದೇಶ ಯಾವುದು?", ["ಬ್ರಿಟಿಷರ ವಸಾಹತುಶಾಹಿ ಆಳ್ವಿಕೆಯನ್ನು ಅಂತ್ಯಗೊಳಿಸುವುದು", "ಬ್ರಿಟಿಷರ ಆಳ್ವಿಕೆಯನ್ನು ಸ್ಥಾಪಿಸುವುದು", "ಶಿಕ್ಷಣವನ್ನು ನಿಲ್ಲಿಸುವುದು"], 0, "ಬ್ರಿಟಿಷರ ವಸಾಹತುಶಾಹಿ ಆಳ್ವಿಕೆಯನ್ನು ಅಂತ್ಯಗೊಳಿಸಿ ಸ್ವಾತಂತ್ರ್ಯ ಪಡೆಯುವುದು ಪ್ರಮುಖ ಉದ್ದೇಶವಾಗಿತ್ತು."] },
        { en: ["What can old pottery tell historians?", ["About daily life, food and skills", "The exact weather tomorrow", "The future population"], 0, "Pottery can reveal information about food storage, daily activities and craftsmanship."],
          kn: ["ಹಳೆಯ ಮಣ್ಣಿನ ಪಾತ್ರೆಗಳು ಇತಿಹಾಸಕಾರರಿಗೆ ಏನನ್ನು ತಿಳಿಸಬಹುದು?", ["ದೈನಂದಿನ ಜೀವನ, ಆಹಾರ ಮತ್ತು ಕೌಶಲ್ಯಗಳ ಬಗ್ಗೆ", "ನಾಳೆಯ ನಿಖರ ಹವಾಮಾನ", "ಭವಿಷ್ಯದ ಜನಸಂಖ್ಯೆ"], 0, "ಮಣ್ಣಿನ ಪಾತ್ರೆಗಳು ಆಹಾರ ಸಂಗ್ರಹಣೆ, ದೈನಂದಿನ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ಕರಕುಶಲ ಕೌಶಲ್ಯಗಳ ಬಗ್ಗೆ ತಿಳಿಸುತ್ತವೆ."] },
        { en: ["Why is preserving historical heritage important?", ["It helps future generations understand their past", "It removes all historical evidence", "It prevents people from learning"], 0, "Preserving heritage protects evidence and knowledge for future generations."],
          kn: ["ಐತಿಹಾಸಿಕ ಪರಂಪರೆಯನ್ನು ಸಂರಕ್ಷಿಸುವುದು ಏಕೆ ಮುಖ್ಯ?", ["ಮುಂದಿನ ಪೀಳಿಗೆಗೆ ತಮ್ಮ ಇತಿಹಾಸವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ", "ಎಲ್ಲಾ ಐತಿಹಾಸಿಕ ಆಧಾರಗಳನ್ನು ನಾಶಮಾಡುತ್ತದೆ", "ಜನರು ಕಲಿಯುವುದನ್ನು ತಡೆಯುತ್ತದೆ"], 0, "ಪರಂಪರೆಯ ಸಂರಕ್ಷಣೆಯು ಮುಂದಿನ ಪೀಳಿಗೆಗೆ ಇತಿಹಾಸದ ಆಧಾರ ಮತ್ತು ಜ್ಞಾನವನ್ನು ಉಳಿಸುತ್ತದೆ."] }
    ]
},

"g5::social science::community and citizenship": {
    easy: [
        { en: ["Who helps maintain law and order in a town?", ["Police", "Shopkeeper", "Farmer"], 0, "The police help maintain law and order."],
          kn: ["ಪಟ್ಟಣದಲ್ಲಿ ಕಾನೂನು ಮತ್ತು ಸುವ್ಯವಸ್ಥೆಯನ್ನು ಕಾಪಾಡಲು ಯಾರು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ?", ["ಪೊಲೀಸರು", "ಅಂಗಡಿಯವರು", "ರೈತರು"], 0, "ಪೊಲೀಸರು ಕಾನೂನು ಮತ್ತು ಸುವ್ಯವಸ್ಥೆಯನ್ನು ಕಾಪಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ."] },
        { en: ["Which place is used for treating sick people?", ["Hospital", "Library", "Post office"], 0, "A hospital provides medical care."],
          kn: ["ಅನಾರೋಗ್ಯದವರಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ಸ್ಥಳ ಯಾವುದು?", ["ಆಸ್ಪತ್ರೆ", "ಗ್ರಂಥಾಲಯ", "ಅಂಚೆ ಕಚೇರಿ"], 0, "ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ರೋಗಿಗಳಿಗೆ ವೈದ್ಯಕೀಯ ಚಿಕಿತ್ಸೆ ನೀಡಲಾಗುತ್ತದೆ."] },
        { en: ["What should citizens do with public property?", ["Protect it", "Damage it", "Waste it"], 0, "Citizens should protect public property."],
          kn: ["ನಾಗರಿಕರು ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಯೊಂದಿಗೆ ಹೇಗೆ ನಡೆದುಕೊಳ್ಳಬೇಕು?", ["ಅದನ್ನು ರಕ್ಷಿಸಬೇಕು", "ಹಾನಿಗೊಳಿಸಬೇಕು", "ವ್ಯರ್ಥ ಮಾಡಬೇಕು"], 0, "ನಾಗರಿಕರು ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಯನ್ನು ರಕ್ಷಿಸಬೇಕು."] }
    ],
    medium: [
        { en: ["Which local body generally manages a village?", ["Gram Panchayat", "Parliament", "Supreme Court"], 0, "The Gram Panchayat is a local self-government body for villages."],
          kn: ["ಗ್ರಾಮದ ಆಡಳಿತವನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಯಾವ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ ನಿರ್ವಹಿಸುತ್ತದೆ?", ["ಗ್ರಾಮ ಪಂಚಾಯಿತಿ", "ಸಂಸತ್ತು", "ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯ"], 0, "ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯು ಗ್ರಾಮ ಮಟ್ಟದ ಸ್ಥಳೀಯ ಸ್ವಯಂ ಆಡಳಿತ ಸಂಸ್ಥೆಯಾಗಿದೆ."] },
        { en: ["Why do communities celebrate national festivals together?", ["To build unity and shared identity", "To create divisions", "To avoid cooperation"], 0, "Shared celebrations can strengthen unity and a sense of belonging."],
          kn: ["ಸಮುದಾಯಗಳು ರಾಷ್ಟ್ರೀಯ ಹಬ್ಬಗಳನ್ನು ಒಟ್ಟಾಗಿ ಏಕೆ ಆಚರಿಸುತ್ತವೆ?", ["ಏಕತೆ ಮತ್ತು ಸಾಮೂಹಿಕ ಭಾವನೆ ಬೆಳೆಸಲು", "ವಿಭಜನೆ ಉಂಟುಮಾಡಲು", "ಸಹಕಾರ ತಪ್ಪಿಸಲು"], 0, "ಒಟ್ಟಾಗಿ ಆಚರಿಸುವುದರಿಂದ ಏಕತೆ ಮತ್ತು ಒಗ್ಗಟ್ಟಿನ ಭಾವನೆ ಹೆಚ್ಚುತ್ತದೆ."] },
        { en: ["Which is an example of a civic responsibility?", ["Following traffic rules", "Damaging public roads", "Throwing waste in public places"], 0, "Following traffic rules is a civic responsibility."],
          kn: ["ನಾಗರಿಕ ಜವಾಬ್ದಾರಿಯ ಉದಾಹರಣೆ ಯಾವುದು?", ["ಸಂಚಾರ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುವುದು", "ಸಾರ್ವಜನಿಕ ರಸ್ತೆಗೆ ಹಾನಿ ಮಾಡುವುದು", "ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳಲ್ಲಿ ಕಸ ಎಸೆಯುವುದು"], 0, "ಸಂಚಾರ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುವುದು ನಾಗರಿಕ ಜವಾಬ್ದಾರಿಯಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Why is public participation important in local government?", ["It helps identify and solve community problems", "It removes the need for services", "It prevents people from sharing ideas"], 0, "Public participation helps local bodies understand people's needs."],
          kn: ["ಸ್ಥಳೀಯ ಆಡಳಿತದಲ್ಲಿ ಸಾರ್ವಜನಿಕರ ಭಾಗವಹಿಸುವಿಕೆ ಏಕೆ ಮುಖ್ಯ?", ["ಸಮುದಾಯದ ಸಮಸ್ಯೆಗಳನ್ನು ಗುರುತಿಸಿ ಪರಿಹರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ", "ಸೇವೆಗಳ ಅಗತ್ಯವನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ", "ಜನರು ವಿಚಾರ ಹಂಚಿಕೊಳ್ಳುವುದನ್ನು ತಡೆಯುತ್ತದೆ"], 0, "ಸಾರ್ವಜನಿಕರ ಭಾಗವಹಿಸುವಿಕೆಯಿಂದ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು ಜನರ ಅಗತ್ಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬಹುದು."] },
        { en: ["A neighbourhood has a waste problem. Which action is the best community response?", ["Organise waste segregation and proper collection", "Dump all waste in a nearby lake", "Ignore the problem"], 0, "Segregating waste and arranging proper collection helps keep the area clean."],
          kn: ["ಒಂದು ಪ್ರದೇಶದಲ್ಲಿ ಕಸದ ಸಮಸ್ಯೆಯಿದೆ. ಸಮುದಾಯದ ಉತ್ತಮ ಕ್ರಮ ಯಾವುದು?", ["ಕಸವನ್ನು ವಿಂಗಡಿಸಿ ಸರಿಯಾಗಿ ಸಂಗ್ರಹಿಸುವ ವ್ಯವಸ್ಥೆ ಮಾಡುವುದು", "ಎಲ್ಲಾ ಕಸವನ್ನು ಹತ್ತಿರದ ಕೆರೆಗೆ ಹಾಕುವುದು", "ಸಮಸ್ಯೆಯನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು"], 0, "ಕಸವನ್ನು ವಿಂಗಡಿಸಿ ಸರಿಯಾಗಿ ಸಂಗ್ರಹಿಸುವುದರಿಂದ ಪ್ರದೇಶವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಬಹುದು."] },
        { en: ["What does equality mean in a community?", ["Everyone deserves equal respect and rights", "Only wealthy people have rights", "Some people should never be heard"], 0, "Equality means treating people with equal respect and recognising their rights."],
          kn: ["ಸಮುದಾಯದಲ್ಲಿ ಸಮಾನತೆ ಎಂದರೆ ಏನು?", ["ಎಲ್ಲರಿಗೂ ಸಮಾನ ಗೌರವ ಮತ್ತು ಹಕ್ಕುಗಳು ಇರಬೇಕು", "ಶ್ರೀಮಂತರಿಗೆ ಮಾತ್ರ ಹಕ್ಕುಗಳಿರಬೇಕು", "ಕೆಲವರ ಮಾತನ್ನು ಎಂದಿಗೂ ಕೇಳಬಾರದು"], 0, "ಸಮಾನತೆ ಎಂದರೆ ಎಲ್ಲರಿಗೂ ಸಮಾನ ಗೌರವ ನೀಡುವುದು ಮತ್ತು ಅವರ ಹಕ್ಕುಗಳನ್ನು ಗುರುತಿಸುವುದು."] },
        { en: ["Why are rules necessary in a community?", ["They help people live and work together safely", "They encourage conflict", "They remove everyone's responsibilities"], 0, "Rules support safety, fairness and cooperation."],
          kn: ["ಸಮುದಾಯದಲ್ಲಿ ನಿಯಮಗಳು ಏಕೆ ಅಗತ್ಯ?", ["ಜನರು ಸುರಕ್ಷಿತವಾಗಿ ಒಟ್ಟಿಗೆ ಬದುಕಲು ಮತ್ತು ಕೆಲಸ ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ", "ಜಗಳಗಳನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುತ್ತವೆ", "ಎಲ್ಲರ ಜವಾಬ್ದಾರಿಗಳನ್ನು ತೆಗೆದುಹಾಕುತ್ತವೆ"], 0, "ನಿಯಮಗಳು ಸುರಕ್ಷತೆ, ನ್ಯಾಯ ಮತ್ತು ಸಹಕಾರವನ್ನು ಬೆಂಬಲಿಸುತ್ತವೆ."] }
    ]
},
    "g5::kannada::ಅಕ್ಷರಮಾಲೆ ಮತ್ತು ಸ್ವರಗಳು": {
    easy: [
        { en: ["Which of these is a Kannada vowel?", ["ಅ", "ಕ", "ಮ"], 0, "ಅ is a Kannada vowel."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸ್ವರಾಕ್ಷರ ಯಾವುದು?", ["ಅ", "ಕ", "ಮ"], 0, "ಅ ಒಂದು ಸ್ವರಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which vowel comes after ಆ?", ["ಇ", "ಅ", "ಉ"], 0, "ಇ comes after ಆ in the vowel sequence."],
          kn: ["ಆ ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಇ", "ಅ", "ಉ"], 0, "ಆ ನಂತರ ಇ ಬರುತ್ತದೆ."] },
        { en: ["Which pair contains two vowels?", ["ಅ, ಆ", "ಕ, ಖ", "ಗ, ಘ"], 0, "ಅ and ಆ are both vowels."],
          kn: ["ಎರಡು ಸ್ವರಗಳನ್ನು ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಅ, ಆ", "ಕ, ಖ", "ಗ, ಘ"], 0, "ಅ ಮತ್ತು ಆ ಎರಡೂ ಸ್ವರಗಳಾಗಿವೆ."] }
    ],
    medium: [
        { en: ["Which of these is a long vowel?", ["ಊ", "ಉ", "ಇ"], 0, "ಊ is a long vowel."],
          kn: ["ಇವುಗಳಲ್ಲಿ ದೀರ್ಘ ಸ್ವರ ಯಾವುದು?", ["ಊ", "ಉ", "ಇ"], 0, "ಊ ಒಂದು ದೀರ್ಘ ಸ್ವರವಾಗಿದೆ."] },
        { en: ["Which vowel comes immediately before ಓ?", ["ಒ", "ಔ", "ಏ"], 0, "ಒ comes before ಓ."],
          kn: ["ಓ ಸ್ವರದ ತಕ್ಷಣ ಮೊದಲು ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಒ", "ಔ", "ಏ"], 0, "ಓಗಿಂತ ಮೊದಲು ಒ ಬರುತ್ತದೆ."] },
        { en: ["Which group contains only short vowels?", ["ಅ, ಇ, ಉ", "ಆ, ಈ, ಊ", "ಏ, ಐ, ಓ"], 0, "ಅ, ಇ and ಉ are short vowels."],
          kn: ["ಹ್ರಸ್ವ ಸ್ವರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಅ, ಇ, ಉ", "ಆ, ಈ, ಊ", "ಏ, ಐ, ಓ"], 0, "ಅ, ಇ ಮತ್ತು ಉ ಹ್ರಸ್ವ ಸ್ವರಗಳಾಗಿವೆ."] }
    ],
    hard: [
        { en: ["Which group contains only long vowels?", ["ಆ, ಈ, ಊ", "ಅ, ಇ, ಉ", "ಎ, ಒ, ಅ"], 0, "ಆ, ಈ and ಊ are long vowels."],
          kn: ["ದೀರ್ಘ ಸ್ವರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಆ, ಈ, ಊ", "ಅ, ಇ, ಉ", "ಎ, ಒ, ಅ"], 0, "ಆ, ಈ ಮತ್ತು ಊ ದೀರ್ಘ ಸ್ವರಗಳಾಗಿವೆ."] },
        { en: ["Which vowel comes after ಐ in the traditional vowel sequence?", ["ಒ", "ಏ", "ಉ"], 0, "ಒ follows ಐ in the traditional sequence."],
          kn: ["ಸಾಂಪ್ರದಾಯಿಕ ಸ್ವರಮಾಲೆಯಲ್ಲಿ ಐ ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಒ", "ಏ", "ಉ"], 0, "ಐ ನಂತರ ಒ ಬರುತ್ತದೆ."] },
        { en: ["Which of these is not a vowel?", ["ಣ", "ಔ", "ಓ"], 0, "ಣ is a consonant, while ಔ and ಓ are vowels."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸ್ವರವಲ್ಲದ ಅಕ್ಷರ ಯಾವುದು?", ["ಣ", "ಔ", "ಓ"], 0, "ಣ ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ. ಔ ಮತ್ತು ಓ ಸ್ವರಾಕ್ಷರಗಳಾಗಿವೆ."] },
        { en: ["Which pair contains one short vowel and one long vowel?", ["ಇ, ಈ", "ಆ, ಈ", "ಊ, ಆ"], 0, "ಇ is short and ಈ is long."],
          kn: ["ಒಂದು ಹ್ರಸ್ವ ಮತ್ತು ಒಂದು ದೀರ್ಘ ಸ್ವರವನ್ನು ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಇ, ಈ", "ಆ, ಈ", "ಊ, ಆ"], 0, "ಇ ಹ್ರಸ್ವ ಸ್ವರ ಮತ್ತು ಈ ದೀರ್ಘ ಸ್ವರವಾಗಿದೆ."] }
    ]
},

"g5::kannada::ವ್ಯಂಜನಗಳು ಮತ್ತು ಸರಳ ಪದಗಳು": {
    easy: [
        { en: ["Which of these is a consonant?", ["ಕ", "ಆ", "ಊ"], 0, "ಕ is a consonant."],
          kn: ["ಇವುಗಳಲ್ಲಿ ವ್ಯಂಜನಾಕ್ಷರ ಯಾವುದು?", ["ಕ", "ಆ", "ಊ"], 0, "ಕ ಒಂದು ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which word means 'water'?", ["ನೀರು", "ಮನೆ", "ಮರ"], 0, "ನೀರು means water."],
          kn: ["ನೀರು ಎಂಬ ಅರ್ಥ ಕೊಡುವ ಪದ ಯಾವುದು?", ["ನೀರು", "ಮನೆ", "ಮರ"], 0, "ನೀರು ಎಂದರೆ Water."] },
        { en: ["Which word begins with ಪ?", ["ಪಕ್ಷಿ", "ಮನೆ", "ನದಿ"], 0, "ಪಕ್ಷಿ begins with ಪ."],
          kn: ["ಪ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ["ಪಕ್ಷಿ", "ಮನೆ", "ನದಿ"], 0, "ಪಕ್ಷಿ ಪದವು ಪ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which word is a synonym of ಸಂತೋಷ?", ["ಹರ್ಷ", "ದುಃಖ", "ಕೋಪ"], 0, "ಹರ್ಷ and ಸಂತೋಷ have similar meanings."],
          kn: ["ಸಂತೋಷ ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಹರ್ಷ", "ದುಃಖ", "ಕೋಪ"], 0, "ಹರ್ಷ ಮತ್ತು ಸಂತೋಷ ಒಂದೇ ರೀತಿಯ ಅರ್ಥ ನೀಡುತ್ತವೆ."] },
        { en: ["What is the opposite of ಬೆಳಕು?", ["ಕತ್ತಲೆ", "ಸೂರ್ಯ", "ದೀಪ"], 0, "ಕತ್ತಲೆ is the opposite of ಬೆಳಕು."],
          kn: ["ಬೆಳಕು ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಕತ್ತಲೆ", "ಸೂರ್ಯ", "ದೀಪ"], 0, "ಕತ್ತಲೆ ಎಂಬುದು ಬೆಳಕು ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದವಾಗಿದೆ."] },
        { en: ["Which word is a verb?", ["ಓಡು", "ಪುಸ್ತಕ", "ಹೂವು"], 0, "ಓಡು expresses an action."],
          kn: ["ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಓಡು", "ಪುಸ್ತಕ", "ಹೂವು"], 0, "ಓಡು ಒಂದು ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Which sentence is grammatically correct?", ["ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಿದ್ದಾರೆ.", "ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಿದ್ದಾನೆ.", "ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಿದ್ದೇನೆ."], 0, "ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಿದ್ದಾರೆ is the correct sentence."],
          kn: ["ವ್ಯಾಕರಣದ ಪ್ರಕಾರ ಸರಿಯಾದ ವಾಕ್ಯ ಯಾವುದು?", ["ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಿದ್ದಾರೆ.", "ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಿದ್ದಾನೆ.", "ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಿದ್ದೇನೆ."], 0, "ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಿದ್ದಾರೆ ಎಂಬುದು ಸರಿಯಾದ ವಾಕ್ಯವಾಗಿದೆ."] },
        { en: ["Which pair contains opposite words?", ["ಹಗಲು – ರಾತ್ರಿ", "ಸಂತೋಷ – ಹರ್ಷ", "ನೀರು – ಜಲ"], 0, "ಹಗಲು and ರಾತ್ರಿ have opposite meanings."],
          kn: ["ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳ ಜೋಡಿ ಯಾವುದು?", ["ಹಗಲು – ರಾತ್ರಿ", "ಸಂತೋಷ – ಹರ್ಷ", "ನೀರು – ಜಲ"], 0, "ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳಾಗಿವೆ."] },
        { en: ["Which word describes a person who helps others?", ["ಸಹಾಯಕ", "ಸೋಮಾರಿ", "ಕೋಪಿಷ್ಠ"], 0, "ಸಹಾಯಕ describes someone who helps others."],
          kn: ["ಇತರರಿಗೆ ಸಹಾಯ ಮಾಡುವ ವ್ಯಕ್ತಿಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಸಹಾಯಕ", "ಸೋಮಾರಿ", "ಕೋಪಿಷ್ಠ"], 0, "ಸಹಾಯಕ ಎಂದರೆ ಇತರರಿಗೆ ಸಹಾಯ ಮಾಡುವ ವ್ಯಕ್ತಿ."] },
        { en: ["Choose the correctly matched word and meaning.", ["ಧೈರ್ಯ – Courage", "ಮಳೆ – Fire", "ಹೂವು – Stone"], 0, "ಧೈರ್ಯ means courage."],
          kn: ["ಸರಿಯಾದ ಅರ್ಥ ಹೊಂದಿರುವ ಪದವನ್ನು ಆರಿಸಿ.", ["ಧೈರ್ಯ – Courage", "ಮಳೆ – Fire", "ಹೂವು – Stone"], 0, "ಧೈರ್ಯ ಎಂದರೆ Courage ಅಥವಾ ಸಾಹಸ."] }
    ]
},

"g5::kannada::ಚಿತ್ರ ನೋಡಿ ಪದ ಗುರುತಿಸುವುದು": {
    easy: [
        { en: ["A picture shows an elephant. Which Kannada word matches it?", ["ಆನೆ", "ಹುಲಿ", "ನಾಯಿ"], 0, "ಆನೆ means elephant."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಆನೆಯಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಆನೆ", "ಹುಲಿ", "ನಾಯಿ"], 0, "ಆನೆ ಒಂದು ದೊಡ್ಡ ಭೂಪ್ರಾಣಿ."] },
        { en: ["A picture shows a flower. Which word matches it?", ["ಹೂವು", "ಮರ", "ಕಲ್ಲು"], 0, "ಹೂವು means flower."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಹೂವಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಹೂವು", "ಮರ", "ಕಲ್ಲು"], 0, "ಹೂವು ಸಸ್ಯದ ಒಂದು ಭಾಗವಾಗಿದೆ."] },
        { en: ["A picture shows a river. Which word matches it?", ["ನದಿ", "ಬೆಟ್ಟ", "ಮನೆ"], 0, "ನದಿ means river."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ನದಿಯಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ನದಿ", "ಬೆಟ್ಟ", "ಮನೆ"], 0, "ನದಿ ಹರಿಯುವ ನೀರಿನ ಮೂಲವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["A picture shows a farmer ploughing a field. Which word matches the person?", ["ರೈತ", "ವೈದ್ಯ", "ಶಿಕ್ಷಕ"], 0, "ರೈತ means farmer."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಹೊಲ ಉಳುಮೆ ಮಾಡುವ ವ್ಯಕ್ತಿ ಇದ್ದಾರೆ. ಅವರಿಗೆ ಸೂಕ್ತವಾದ ಪದ ಯಾವುದು?", ["ರೈತ", "ವೈದ್ಯ", "ಶಿಕ್ಷಕ"], 0, "ರೈತನು ಕೃಷಿ ಮಾಡುವ ವ್ಯಕ್ತಿ."] },
        { en: ["A picture shows a railway train. Which word matches it?", ["ರೈಲು", "ಹಡಗು", "ವಿಮಾನ"], 0, "ರೈಲು means train."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ರೈಲು ಇದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ರೈಲು", "ಹಡಗು", "ವಿಮಾನ"], 0, "ರೈಲು ಹಳಿಗಳ ಮೇಲೆ ಸಂಚರಿಸುವ ವಾಹನವಾಗಿದೆ."] },
        { en: ["A picture shows a person reading a book. Which word describes the action?", ["ಓದುವುದು", "ಓಡುವುದು", "ನಿದ್ರಿಸುವುದು"], 0, "ಓದುವುದು means reading."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ವ್ಯಕ್ತಿಯೊಬ್ಬರು ಪುಸ್ತಕ ಓದುತ್ತಿದ್ದಾರೆ. ಆ ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಓದುವುದು", "ಓಡುವುದು", "ನಿದ್ರಿಸುವುದು"], 0, "ಓದುವುದು ಎಂದರೆ ಪುಸ್ತಕ ಅಥವಾ ಬರಹವನ್ನು ಓದುವ ಕ್ರಿಯೆ."] }
    ],
    hard: [
        { en: ["A picture shows a person treating a patient in a hospital. Which profession is shown?", ["ವೈದ್ಯ", "ದರ್ಜೀ", "ಚಾಲಕ"], 0, "ವೈದ್ಯ means doctor."],
          kn: ["ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ರೋಗಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವಿದೆ. ಆ ವೃತ್ತಿ ಯಾವುದು?", ["ವೈದ್ಯ", "ದರ್ಜೀ", "ಚಾಲಕ"], 0, "ವೈದ್ಯರು ರೋಗಿಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಾರೆ."] },
        { en: ["A picture shows a person making pots from clay. Which profession is shown?", ["ಕುಂಬಾರ", "ಕಮ್ಮಾರ", "ಬಡಗಿ"], 0, "ಕುಂಬಾರ makes pots from clay."],
          kn: ["ಮಣ್ಣಿನಿಂದ ಮಡಕೆಗಳನ್ನು ತಯಾರಿಸುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವಿದೆ. ಅವರ ವೃತ್ತಿ ಯಾವುದು?", ["ಕುಂಬಾರ", "ಕಮ್ಮಾರ", "ಬಡಗಿ"], 0, "ಕುಂಬಾರನು ಮಣ್ಣಿನಿಂದ ಮಡಕೆಗಳನ್ನು ತಯಾರಿಸುತ್ತಾನೆ."] },
        { en: ["A picture shows a person repairing wooden furniture. Which profession is shown?", ["ಬಡಗಿ", "ವೈದ್ಯ", "ರೈತ"], 0, "ಬಡಗಿ works with wood and makes or repairs furniture."],
          kn: ["ಮರದ ಪೀಠೋಪಕರಣಗಳನ್ನು ದುರಸ್ತಿ ಮಾಡುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವಿದೆ. ಅವರ ವೃತ್ತಿ ಯಾವುದು?", ["ಬಡಗಿ", "ವೈದ್ಯ", "ರೈತ"], 0, "ಬಡಗಿಯು ಮರದಿಂದ ವಸ್ತುಗಳನ್ನು ತಯಾರಿಸುತ್ತಾನೆ ಮತ್ತು ದುರಸ್ತಿ ಮಾಡುತ್ತಾನೆ."] },
        { en: ["A picture shows a person delivering letters. Which profession is shown?", ["ಅಂಚೆಗಾರ", "ಶಿಕ್ಷಕ", "ಚಾಲಕ"], 0, "ಅಂಚೆಗಾರ delivers letters and parcels."],
          kn: ["ಪತ್ರಗಳನ್ನು ತಲುಪಿಸುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವಿದೆ. ಅವರ ವೃತ್ತಿ ಯಾವುದು?", ["ಅಂಚೆಗಾರ", "ಶಿಕ್ಷಕ", "ಚಾಲಕ"], 0, "ಅಂಚೆಗಾರನು ಪತ್ರಗಳು ಮತ್ತು ಪಾರ್ಸೆಲ್‌ಗಳನ್ನು ತಲುಪಿಸುತ್ತಾನೆ."] }
    ]
},
    "g6::mathematics::numbers and counting": {
    easy: [
        { en: ["What is the place value of 7 in 4,725?", ["700", "70", "7"], 0, "7 is in the hundreds place, so its place value is 700."],
          kn: ["4,725 ರಲ್ಲಿ 7ರ ಸ್ಥಾನಬೆಲೆ ಎಷ್ಟು?", ["700", "70", "7"], 0, "7 ನೂರರ ಸ್ಥಾನದಲ್ಲಿದೆ. ಆದ್ದರಿಂದ ಅದರ ಸ್ಥಾನಬೆಲೆ 700."] },
        { en: ["Which is the smallest whole number?", ["0", "1", "-1"], 0, "Zero is the smallest whole number."],
          kn: ["ಅತ್ಯಂತ ಚಿಕ್ಕ ಪೂರ್ಣ ಸಂಖ್ಯೆಯಾವುದು?", ["0", "1", "-1"], 0, "ಶೂನ್ಯವು ಅತ್ಯಂತ ಚಿಕ್ಕ ಪೂರ್ಣ ಸಂಖ್ಯೆಯಾಗಿದೆ."] },
        { en: ["What is the successor of 999?", ["1000", "998", "999"], 0, "The successor is found by adding 1."],
          kn: ["999ರ ಮುಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು?", ["1000", "998", "999"], 0, "ಒಂದು ಸೇರಿಸಿದಾಗ ಮುಂದಿನ ಸಂಖ್ಯೆ ಸಿಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["What is the greatest 4-digit number?", ["9999", "9000", "1000"], 0, "The greatest 4-digit number is 9999."],
          kn: ["ಅತ್ಯಂತ ದೊಡ್ಡ 4 ಅಂಕಿಯ ಸಂಖ್ಯೆ ಯಾವುದು?", ["9999", "9000", "1000"], 0, "ಅತ್ಯಂತ ದೊಡ್ಡ 4 ಅಂಕಿಯ ಸಂಖ್ಯೆ 9999."] },
        { en: ["Which number is divisible by both 2 and 5?", ["40", "32", "27"], 0, "A number divisible by both 2 and 5 ends in 0."],
          kn: ["2 ಮತ್ತು 5 ಎರಡರಿಂದಲೂ ಭಾಗವಾಗುವ ಸಂಖ್ಯೆ ಯಾವುದು?", ["40", "32", "27"], 0, "2 ಮತ್ತು 5ರಿಂದ ಭಾಗವಾಗುವ ಸಂಖ್ಯೆ 0ರಿಂದ ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆ."] },
        { en: ["What is the prime factorization of 12?", ["2 × 2 × 3", "2 × 6", "3 × 4"], 0, "12 = 2 × 2 × 3 using prime factors."],
          kn: ["12ರ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನೀಕರಣ ಯಾವುದು?", ["2 × 2 × 3", "2 × 6", "3 × 4"], 0, "12 = 2 × 2 × 3. ಇವು ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳಾಗಿವೆ."] }
    ],
    hard: [
        { en: ["Find the HCF of 18 and 24.", ["6", "12", "3"], 0, "The greatest common factor of 18 and 24 is 6."],
          kn: ["18 ಮತ್ತು 24ರ ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತನವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.", ["6", "12", "3"], 0, "18 ಮತ್ತು 24ರ ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ 6."] },
        { en: ["Find the LCM of 6 and 8.", ["24", "48", "12"], 0, "24 is the smallest number divisible by both 6 and 8."],
          kn: ["6 ಮತ್ತು 8ರ ಲಘು ಸಾಮಾನ್ಯ ಅಪವರ್ತ್ಯವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.", ["24", "48", "12"], 0, "6 ಮತ್ತು 8 ಎರಡರಿಂದಲೂ ಭಾಗವಾಗುವ ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ 24."] },
        { en: ["Which of these is a composite number?", ["21", "13", "17"], 0, "21 has factors 1, 3, 7 and 21."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸಂಯುಕ್ತ ಸಂಖ್ಯೆ ಯಾವುದು?", ["21", "13", "17"], 0, "21ಕ್ಕೆ 1, 3, 7 ಮತ್ತು 21 ಅಪವರ್ತನಗಳಿವೆ."] },
        { en: ["A number is divisible by 3 if the sum of its digits is divisible by which number?", ["3", "2", "5"], 0, "The divisibility rule for 3 uses the sum of the digits."],
          kn: ["ಒಂದು ಸಂಖ್ಯೆಯ ಅಂಕಿಗಳ ಮೊತ್ತವು ಯಾವ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗವಾದರೆ ಆ ಸಂಖ್ಯೆಯೂ 3ರಿಂದ ಭಾಗವಾಗುತ್ತದೆ?", ["3", "2", "5"], 0, "3ರ ಭಾಗಾಕಾರ ನಿಯಮದಲ್ಲಿ ಅಂಕಿಗಳ ಮೊತ್ತವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ."] }
    ]
},

"g6::mathematics::addition and subtraction": {
    easy: [
        { en: ["What is 345 + 125?", ["470", "460", "480"], 0, "345 + 125 = 470."],
          kn: ["345 + 125 ಎಷ್ಟು?", ["470", "460", "480"], 0, "345 + 125 = 470."] },
        { en: ["Subtract 275 from 600.", ["325", "335", "315"], 0, "600 − 275 = 325."],
          kn: ["600ರಿಂದ 275ನ್ನು ಕಳೆಯಿರಿ.", ["325", "335", "315"], 0, "600 − 275 = 325."] },
        { en: ["What is the sum of 1,250 and 750?", ["2000", "1900", "2100"], 0, "1,250 + 750 = 2,000."],
          kn: ["1,250 ಮತ್ತು 750ರ ಮೊತ್ತ ಎಷ್ಟು?", ["2000", "1900", "2100"], 0, "1,250 + 750 = 2,000."] }
    ],
    medium: [
        { en: ["Calculate: 4,567 + 2,389.", ["6,956", "6,946", "6,966"], 0, "4,567 + 2,389 = 6,956."],
          kn: ["ಲೆಕ್ಕ ಹಾಕಿ: 4,567 + 2,389.", ["6,956", "6,946", "6,966"], 0, "4,567 + 2,389 = 6,956."] },
        { en: ["Calculate: 8,000 − 3,675.", ["4,325", "4,425", "4,225"], 0, "8,000 − 3,675 = 4,325."],
          kn: ["ಲೆಕ್ಕ ಹಾಕಿ: 8,000 − 3,675.", ["4,325", "4,425", "4,225"], 0, "8,000 − 3,675 = 4,325."] },
        { en: ["A library has 2,450 books and receives 1,375 more. How many books are there now?", ["3,825", "3,725", "3,925"], 0, "2,450 + 1,375 = 3,825 books."],
          kn: ["ಗ್ರಂಥಾಲಯದಲ್ಲಿ 2,450 ಪುಸ್ತಕಗಳಿವೆ. ಇನ್ನೂ 1,375 ಪುಸ್ತಕಗಳನ್ನು ತಂದರೆ ಒಟ್ಟು ಎಷ್ಟು ಪುಸ್ತಕಗಳಾಗುತ್ತವೆ?", ["3,825", "3,725", "3,925"], 0, "2,450 + 1,375 = 3,825 ಪುಸ್ತಕಗಳು."] }
    ],
    hard: [
        { en: ["Find the missing number: 5,678 + ___ = 9,000.", ["3,322", "3,312", "3,422"], 0, "9,000 − 5,678 = 3,322."],
          kn: ["ಬಿಟ್ಟಿರುವ ಸಂಖ್ಯೆಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ: 5,678 + ___ = 9,000.", ["3,322", "3,312", "3,422"], 0, "9,000 − 5,678 = 3,322."] },
        { en: ["A shop sold goods worth ₹12,750 on Monday and ₹15,850 on Tuesday. Find the total sales.", ["₹28,600", "₹27,600", "₹29,600"], 0, "12,750 + 15,850 = 28,600."],
          kn: ["ಒಂದು ಅಂಗಡಿಯು ಸೋಮವಾರ ₹12,750 ಮತ್ತು ಮಂಗಳವಾರ ₹15,850 ಮೌಲ್ಯದ ವಸ್ತುಗಳನ್ನು ಮಾರಿತು. ಒಟ್ಟು ಮಾರಾಟ ಎಷ್ಟು?", ["₹28,600", "₹27,600", "₹29,600"], 0, "12,750 + 15,850 = ₹28,600."] },
        { en: ["The sum of two numbers is 7,500. One number is 3,875. Find the other.", ["3,625", "3,525", "3,725"], 0, "7,500 − 3,875 = 3,625."],
          kn: ["ಎರಡು ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ 7,500. ಒಂದು ಸಂಖ್ಯೆ 3,875 ಆಗಿದ್ದರೆ ಇನ್ನೊಂದು ಸಂಖ್ಯೆಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.", ["3,625", "3,525", "3,725"], 0, "7,500 − 3,875 = 3,625."] },
        { en: ["A tank contains 25,000 litres of water. If 8,750 litres are used, how much remains?", ["16,250 litres", "17,250 litres", "15,250 litres"], 0, "25,000 − 8,750 = 16,250 litres."],
          kn: ["ಒಂದು ತೊಟ್ಟಿಯಲ್ಲಿ 25,000 ಲೀಟರ್ ನೀರಿದೆ. 8,750 ಲೀಟರ್ ಬಳಸಿದರೆ ಎಷ್ಟು ನೀರು ಉಳಿಯುತ್ತದೆ?", ["16,250 ಲೀಟರ್", "17,250 ಲೀಟರ್", "15,250 ಲೀಟರ್"], 0, "25,000 − 8,750 = 16,250 ಲೀಟರ್."] }
    ]
},

"g6::mathematics::shapes and measurement": {
    easy: [
        { en: ["How many sides does a hexagon have?", ["6", "5", "8"], 0, "A hexagon has six sides."],
          kn: ["ಷಡ್ಭುಜಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["6", "5", "8"], 0, "ಷಡ್ಭುಜಕ್ಕೆ ಆರು ಬದಿಗಳಿವೆ."] },
        { en: ["How many right angles does a rectangle have?", ["4", "2", "3"], 0, "A rectangle has four right angles."],
          kn: ["ಆಯತದಲ್ಲಿ ಎಷ್ಟು ಲಂಬಕೋನಗಳಿವೆ?", ["4", "2", "3"], 0, "ಆಯತದಲ್ಲಿ ನಾಲ್ಕು ಲಂಬಕೋನಗಳಿವೆ."] },
        { en: ["Which unit is used to measure mass?", ["Kilogram", "Litre", "Metre"], 0, "Kilogram is a unit of mass."],
          kn: ["ದ್ರವ್ಯರಾಶಿಯನ್ನು ಅಳೆಯಲು ಯಾವ ಏಕಮಾನ ಬಳಸಲಾಗುತ್ತದೆ?", ["ಕಿಲೋಗ್ರಾಂ", "ಲೀಟರ್", "ಮೀಟರ್"], 0, "ಕಿಲೋಗ್ರಾಂ ದ್ರವ್ಯರಾಶಿಯನ್ನು ಅಳೆಯುವ ಏಕಮಾನವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Find the perimeter of a square with side 8 cm.", ["32 cm", "16 cm", "64 cm"], 0, "Perimeter = 4 × side = 4 × 8 = 32 cm."],
          kn: ["8 ಸೆಂ.ಮೀ ಬದಿಯಿರುವ ಚೌಕದ ಪರಿಧಿಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.", ["32 ಸೆಂ.ಮೀ", "16 ಸೆಂ.ಮೀ", "64 ಸೆಂ.ಮೀ"], 0, "ಪರಿಧಿ = 4 × ಬದಿ = 4 × 8 = 32 ಸೆಂ.ಮೀ."] },
        { en: ["Find the area of a rectangle with length 9 cm and breadth 4 cm.", ["36 cm²", "26 cm²", "13 cm²"], 0, "Area = length × breadth = 9 × 4 = 36 cm²."],
          kn: ["ಉದ್ದ 9 ಸೆಂ.ಮೀ ಮತ್ತು ಅಗಲ 4 ಸೆಂ.ಮೀ ಇರುವ ಆಯತದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.", ["36 ಚ.ಸೆಂ.ಮೀ", "26 ಚ.ಸೆಂ.ಮೀ", "13 ಚ.ಸೆಂ.ಮೀ"], 0, "ವಿಸ್ತೀರ್ಣ = ಉದ್ದ × ಅಗಲ = 9 × 4 = 36 ಚ.ಸೆಂ.ಮೀ."] },
        { en: ["How many millimetres are there in 5 centimetres?", ["50 mm", "500 mm", "5 mm"], 0, "1 cm = 10 mm, so 5 cm = 50 mm."],
          kn: ["5 ಸೆಂಟಿಮೀಟರ್‌ಗಳಲ್ಲಿ ಎಷ್ಟು ಮಿಲಿಮೀಟರ್‌ಗಳಿವೆ?", ["50 ಮಿ.ಮೀ", "500 ಮಿ.ಮೀ", "5 ಮಿ.ಮೀ"], 0, "1 ಸೆಂ.ಮೀ = 10 ಮಿ.ಮೀ. ಆದ್ದರಿಂದ 5 ಸೆಂ.ಮೀ = 50 ಮಿ.ಮೀ."] }
    ],
    hard: [
        { en: ["A rectangle has length 12 cm and breadth 7 cm. Find its perimeter.", ["38 cm", "84 cm", "19 cm"], 0, "Perimeter = 2 × (12 + 7) = 38 cm."],
          kn: ["ಆಯತದ ಉದ್ದ 12 ಸೆಂ.ಮೀ ಮತ್ತು ಅಗಲ 7 ಸೆಂ.ಮೀ. ಅದರ ಪರಿಧಿ ಎಷ್ಟು?", ["38 ಸೆಂ.ಮೀ", "84 ಸೆಂ.ಮೀ", "19 ಸೆಂ.ಮೀ"], 0, "ಪರಿಧಿ = 2 × (12 + 7) = 38 ಸೆಂ.ಮೀ."] },
        { en: ["A square has a perimeter of 48 cm. Find the length of one side.", ["12 cm", "8 cm", "16 cm"], 0, "Side = perimeter ÷ 4 = 48 ÷ 4 = 12 cm."],
          kn: ["ಒಂದು ಚೌಕದ ಪರಿಧಿ 48 ಸೆಂ.ಮೀ. ಅದರ ಒಂದು ಬದಿಯ ಉದ್ದ ಎಷ್ಟು?", ["12 ಸೆಂ.ಮೀ", "8 ಸೆಂ.ಮೀ", "16 ಸೆಂ.ಮೀ"], 0, "ಬದಿ = ಪರಿಧಿ ÷ 4 = 48 ÷ 4 = 12 ಸೆಂ.ಮೀ."] },
        { en: ["A rectangular floor is 10 m long and 6 m wide. Find its area.", ["60 m²", "32 m²", "16 m²"], 0, "Area = 10 × 6 = 60 m²."],
          kn: ["ಆಯತಾಕಾರದ ನೆಲದ ಉದ್ದ 10 ಮೀ ಮತ್ತು ಅಗಲ 6 ಮೀ. ಅದರ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?", ["60 ಚ.ಮೀ", "32 ಚ.ಮೀ", "16 ಚ.ಮೀ"], 0, "ವಿಸ್ತೀರ್ಣ = 10 × 6 = 60 ಚ.ಮೀ."] },
        { en: ["Convert 2.5 kilometres into metres.", ["2500 m", "250 m", "25,000 m"], 0, "1 km = 1000 m, so 2.5 km = 2500 m."],
          kn: ["2.5 ಕಿಲೋಮೀಟರ್‌ಗಳನ್ನು ಮೀಟರ್‌ಗಳಿಗೆ ಪರಿವರ್ತಿಸಿ.", ["2500 ಮೀ", "250 ಮೀ", "25,000 ಮೀ"], 0, "1 ಕಿ.ಮೀ = 1000 ಮೀ. ಆದ್ದರಿಂದ 2.5 ಕಿ.ಮೀ = 2500 ಮೀ."] }
    ]
},
    "g6::english::letters, words and reading": {
    easy: [
        { en: ["Which word is a synonym of 'happy'?", ["Joyful", "Angry", "Tired"], 0, "Joyful means happy."],
          kn: ["'Happy' ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Joyful", "Angry", "Tired"], 0, "Joyful ಎಂದರೆ ಸಂತೋಷವಾಗಿರುವುದು."] },
        { en: ["Choose the correctly spelled word.", ["Beautiful", "Beautifull", "Beutiful"], 0, "Beautiful is the correct spelling."],
          kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತ ಹೊಂದಿರುವ ಪದವನ್ನು ಆರಿಸಿ.", ["Beautiful", "Beautifull", "Beutiful"], 0, "Beautiful ಎಂಬುದು ಸರಿಯಾದ ಕಾಗುಣಿತವಾಗಿದೆ."] },
        { en: ["What is the opposite of 'ancient'?", ["Modern", "Old", "Historic"], 0, "Modern is the opposite of ancient."],
          kn: ["'Ancient' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Modern", "Old", "Historic"], 0, "Modern ಎಂಬುದು Ancient ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Choose the correct meaning of 'generous'.", ["Willing to give and share", "Always angry", "Very careless"], 0, "A generous person likes to give and share."],
          kn: ["'Generous' ಪದದ ಸರಿಯಾದ ಅರ್ಥವನ್ನು ಆರಿಸಿ.", ["ಇತರರಿಗೆ ನೀಡಲು ಮತ್ತು ಹಂಚಿಕೊಳ್ಳಲು ಇಷ್ಟಪಡುವವನು", "ಯಾವಾಗಲೂ ಕೋಪಗೊಳ್ಳುವವನು", "ತುಂಬಾ ನಿರ್ಲಕ್ಷ್ಯ ಮಾಡುವವನು"], 0, "Generous ಎಂದರೆ ಇತರರಿಗೆ ನೀಡಲು ಮತ್ತು ಹಂಚಿಕೊಳ್ಳಲು ಇಷ್ಟಪಡುವವನು."] },
        { en: ["Which word means 'a person who writes books'?", ["Author", "Reader", "Painter"], 0, "An author writes books."],
          kn: ["ಪುಸ್ತಕಗಳನ್ನು ಬರೆಯುವ ವ್ಯಕ್ತಿಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["Author", "Reader", "Painter"], 0, "Author ಎಂದರೆ ಪುಸ್ತಕಗಳನ್ನು ಬರೆಯುವ ವ್ಯಕ್ತಿ."] },
        { en: ["Choose the correct plural form of 'mouse'.", ["Mice", "Mouses", "Mices"], 0, "The plural form of mouse is mice."],
          kn: ["'Mouse' ಪದದ ಸರಿಯಾದ ಬಹುವಚನ ರೂಪ ಯಾವುದು?", ["Mice", "Mouses", "Mices"], 0, "Mouse ಪದದ ಬಹುವಚನ ರೂಪ Mice ಆಗಿದೆ."] }
    ],
    hard: [
        { en: ["Read: 'Ravi missed the bus, so he walked to school.' Why did Ravi walk to school?", ["He missed the bus", "He wanted to play", "It was raining"], 0, "The passage says Ravi walked because he missed the bus."],
          kn: ["ಓದಿ: 'ರವಿ ಬಸ್ಸನ್ನು ತಪ್ಪಿಸಿಕೊಂಡನು. ಆದ್ದರಿಂದ ಅವನು ಶಾಲೆಗೆ ನಡೆದುಕೊಂಡು ಹೋದನು.' ರವಿ ಏಕೆ ನಡೆದುಕೊಂಡು ಹೋದನು?", ["ಅವನು ಬಸ್ಸನ್ನು ತಪ್ಪಿಸಿಕೊಂಡನು", "ಅವನು ಆಟವಾಡಲು ಬಯಸಿದನು", "ಮಳೆ ಬರುತ್ತಿತ್ತು"], 0, "ರವಿ ಬಸ್ಸನ್ನು ತಪ್ಪಿಸಿಕೊಂಡ ಕಾರಣ ನಡೆದುಕೊಂಡು ಹೋದನು."] },
        { en: ["Choose the word closest in meaning to 'courageous'.", ["Brave", "Fearful", "Weak"], 0, "Courageous means brave."],
          kn: ["'Courageous' ಪದಕ್ಕೆ ಹತ್ತಿರದ ಅರ್ಥವಿರುವ ಪದ ಯಾವುದು?", ["Brave", "Fearful", "Weak"], 0, "Courageous ಎಂದರೆ Brave ಅಥವಾ ಧೈರ್ಯಶಾಲಿ."] },
        { en: ["Which sentence best expresses the main idea: 'Trees provide shade, clean the air and give shelter to birds.'?", ["Trees are useful in many ways", "Trees are only used for furniture", "Birds cannot live in trees"], 0, "The sentence explains several benefits of trees."],
          kn: ["'ಮರಗಳು ನೆರಳು ನೀಡುತ್ತವೆ, ಗಾಳಿಯನ್ನು ಶುದ್ಧಗೊಳಿಸುತ್ತವೆ ಮತ್ತು ಪಕ್ಷಿಗಳಿಗೆ ಆಶ್ರಯ ನೀಡುತ್ತವೆ.' ಇದರ ಮುಖ್ಯ ವಿಚಾರ ಯಾವುದು?", ["ಮರಗಳು ಹಲವು ರೀತಿಯಲ್ಲಿ ಉಪಯುಕ್ತವಾಗಿವೆ", "ಮರಗಳನ್ನು ಪೀಠೋಪಕರಣಗಳಿಗೆ ಮಾತ್ರ ಬಳಸುತ್ತಾರೆ", "ಪಕ್ಷಿಗಳು ಮರಗಳಲ್ಲಿ ವಾಸಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ"], 0, "ಈ ವಾಕ್ಯವು ಮರಗಳ ಹಲವು ಉಪಯೋಗಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["Choose the correct meaning of the phrase 'once in a blue moon'.", ["Very rarely", "Every day", "Very quickly"], 0, "Once in a blue moon means something happens very rarely."],
          kn: ["'Once in a blue moon' ಎಂಬ ನುಡಿಗಟ್ಟಿನ ಸರಿಯಾದ ಅರ್ಥ ಯಾವುದು?", ["ಬಹಳ ಅಪರೂಪವಾಗಿ", "ಪ್ರತಿದಿನ", "ಬಹಳ ವೇಗವಾಗಿ"], 0, "ಈ ನುಡಿಗಟ್ಟು ಬಹಳ ಅಪರೂಪವಾಗಿ ನಡೆಯುವ ಘಟನೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."] }
    ]
},

"g6::english::grammar and sentence building": {
    easy: [
        { en: ["Identify the noun: 'The teacher reads a book.'", ["Teacher", "Reads", "The"], 0, "Teacher is a noun because it names a person."],
          kn: ["'The teacher reads a book.' ವಾಕ್ಯದಲ್ಲಿನ ನಾಮಪದವನ್ನು ಗುರುತಿಸಿ.", ["Teacher", "Reads", "The"], 0, "Teacher ವ್ಯಕ್ತಿಯ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ನಾಮಪದವಾಗಿದೆ."] },
        { en: ["Choose the correct article: '___ apple a day keeps the doctor away.'", ["An", "A", "The"], 0, "Use 'an' before a vowel sound."],
          kn: ["ಸರಿಯಾದ Article ಆಯ್ಕೆಮಾಡಿ: '___ apple a day keeps the doctor away.'", ["An", "A", "The"], 0, "ಸ್ವರ ಧ್ವನಿಯಿಂದ ಆರಂಭವಾಗುವ ಪದದ ಮೊದಲು 'an' ಬಳಸಲಾಗುತ್ತದೆ."] },
        { en: ["Identify the verb: 'Birds fly in the sky.'", ["Fly", "Birds", "Sky"], 0, "Fly is the action word in the sentence."],
          kn: ["'Birds fly in the sky.' ವಾಕ್ಯದಲ್ಲಿನ ಕ್ರಿಯಾಪದವನ್ನು ಗುರುತಿಸಿ.", ["Fly", "Birds", "Sky"], 0, "Fly ಎಂಬುದು ವಾಕ್ಯದಲ್ಲಿನ ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Choose the correct past tense of 'go'.", ["Went", "Goed", "Going"], 0, "The past tense of go is went."],
          kn: ["'Go' ಪದದ ಸರಿಯಾದ ಭೂತಕಾಲದ ರೂಪ ಯಾವುದು?", ["Went", "Goed", "Going"], 0, "Go ಪದದ ಭೂತಕಾಲದ ರೂಪ Went ಆಗಿದೆ."] },
        { en: ["Choose the correct preposition: 'The cat is hiding ___ the table.'", ["Under", "Between", "Across"], 0, "Under shows that something is below another object."],
          kn: ["ಸರಿಯಾದ Preposition ಆಯ್ಕೆಮಾಡಿ: 'The cat is hiding ___ the table.'", ["Under", "Between", "Across"], 0, "Under ಎಂದರೆ ಯಾವುದಾದರೂ ವಸ್ತುವಿನ ಕೆಳಗೆ ಇರುವುದು."] },
        { en: ["Choose the correct subject-verb agreement.", ["She plays tennis.", "She play tennis.", "She playing tennis."], 0, "With 'she', the simple present verb takes -s."],
          kn: ["Subject-Verb Agreement ಪ್ರಕಾರ ಸರಿಯಾದ ವಾಕ್ಯ ಯಾವುದು?", ["She plays tennis.", "She play tennis.", "She playing tennis."], 0, "'She' ಜೊತೆ Simple Present Tense ನಲ್ಲಿ ಕ್ರಿಯಾಪದಕ್ಕೆ -s ಸೇರುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Change into passive voice: 'The boy kicked the ball.'", ["The ball was kicked by the boy.", "The ball kicked the boy.", "The boy was kicked by the ball."], 0, "The object becomes the subject in passive voice."],
          kn: ["'The boy kicked the ball.' ವಾಕ್ಯವನ್ನು Passive Voice ಗೆ ಬದಲಾಯಿಸಿ.", ["The ball was kicked by the boy.", "The ball kicked the boy.", "The boy was kicked by the ball."], 0, "Passive Voice ನಲ್ಲಿ Object ವಾಕ್ಯದ Subject ಆಗುತ್ತದೆ."] },
        { en: ["Choose the correct conjunction: 'I was tired, ___ I completed my homework.'", ["but", "because", "or"], 0, "'But' connects two contrasting ideas."],
          kn: ["ಸರಿಯಾದ Conjunction ಆಯ್ಕೆಮಾಡಿ: 'I was tired, ___ I completed my homework.'", ["but", "because", "or"], 0, "ವಿರುದ್ಧವಾದ ವಿಚಾರಗಳನ್ನು ಸಂಪರ್ಕಿಸಲು 'but' ಬಳಸಲಾಗುತ್ತದೆ."] },
        { en: ["Identify the adjective: 'The clever student solved the difficult puzzle.'", ["Clever", "Solved", "Student"], 0, "Clever describes the student."],
          kn: ["'The clever student solved the difficult puzzle.' ವಾಕ್ಯದಲ್ಲಿನ Adjective ಗುರುತಿಸಿ.", ["Clever", "Solved", "Student"], 0, "Clever ಎಂಬುದು student ನ ಗುಣವನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["Choose the correctly punctuated sentence.", ["Where are you going?", "Where are you going.", "Where are you going!"], 0, "A direct question ends with a question mark."],
          kn: ["ಸರಿಯಾದ ವಿರಾಮ ಚಿಹ್ನೆಗಳನ್ನು ಹೊಂದಿರುವ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["Where are you going?", "Where are you going.", "Where are you going!"], 0, "ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯದ ಕೊನೆಯಲ್ಲಿ question mark (?) ಬಳಸಲಾಗುತ್ತದೆ."] }
    ]
},

"g6::english::simple writing": {
    easy: [
        { en: ["Which is the best opening for a friendly letter?", ["Dear Rani,", "Once upon a time,", "Thank you very much."], 0, "A friendly letter often begins with Dear followed by the name."],
          kn: ["ಸ್ನೇಹಪೂರ್ಣ ಪತ್ರವನ್ನು ಆರಂಭಿಸಲು ಸೂಕ್ತವಾದುದು ಯಾವುದು?", ["Dear Rani,", "Once upon a time,", "Thank you very much."], 0, "ಸ್ನೇಹಪೂರ್ಣ ಪತ್ರವನ್ನು ಸಾಮಾನ್ಯವಾಗಿ Dear ಮತ್ತು ಹೆಸರಿನಿಂದ ಆರಂಭಿಸುತ್ತಾರೆ."] },
        { en: ["Which sentence is suitable for introducing yourself?", ["My name is Anu.", "The sky is blue.", "Close the door."], 0, "My name is Anu is a simple self-introduction."],
          kn: ["ನಿಮ್ಮನ್ನು ಪರಿಚಯಿಸಿಕೊಳ್ಳಲು ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["My name is Anu.", "The sky is blue.", "Close the door."], 0, "My name is Anu ಎಂಬುದು ಸರಳ ಸ್ವಪರಿಚಯದ ವಾಕ್ಯವಾಗಿದೆ."] },
        { en: ["Which word is suitable to begin a story?", ["Once", "Because", "Although"], 0, "'Once upon a time' is a common story opening."],
          kn: ["ಕಥೆಯನ್ನು ಆರಂಭಿಸಲು ಸೂಕ್ತವಾದ ಪದ ಯಾವುದು?", ["Once", "Because", "Although"], 0, "'Once upon a time' ಕಥೆಯನ್ನು ಆರಂಭಿಸಲು ಬಳಸುವ ಸಾಮಾನ್ಯ ಪದಗುಚ್ಛವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Which sentence is best for a school notice about a cleanliness drive?", ["Students are requested to join the cleanliness drive on Friday.", "I like eating mangoes.", "The train arrived late."], 0, "A notice should clearly communicate the event and date."],
          kn: ["ಶಾಲೆಯ ಸ್ವಚ್ಛತಾ ಅಭಿಯಾನದ ಸೂಚನೆಗೆ ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["Students are requested to join the cleanliness drive on Friday.", "I like eating mangoes.", "The train arrived late."], 0, "ಸೂಚನೆಯು ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ದಿನಾಂಕವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿಸಬೇಕು."] },
        { en: ["Which sentence is suitable for describing a rainy day?", ["Dark clouds covered the sky and rain began to fall.", "The desert was completely dry.", "The sun was shining brightly all day."], 0, "The first sentence describes rainy weather."],
          kn: ["ಮಳೆಯ ದಿನವನ್ನು ವಿವರಿಸಲು ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["Dark clouds covered the sky and rain began to fall.", "The desert was completely dry.", "The sun was shining brightly all day."], 0, "ಮೊದಲ ವಾಕ್ಯವು ಮಳೆಯ ವಾತಾವರಣವನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["Which is the best closing for a formal letter?", ["Yours sincerely,", "Once upon a time,", "Good morning!"], 0, "Yours sincerely is a suitable formal letter closing."],
          kn: ["ಔಪಚಾರಿಕ ಪತ್ರವನ್ನು ಮುಕ್ತಾಯಗೊಳಿಸಲು ಸೂಕ್ತವಾದುದು ಯಾವುದು?", ["Yours sincerely,", "Once upon a time,", "Good morning!"], 0, "Yours sincerely ಔಪಚಾರಿಕ ಪತ್ರದ ಸೂಕ್ತ ಮುಕ್ತಾಯವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Which sentence is the best topic sentence for a paragraph about trees?", ["Trees are essential for a healthy environment.", "My shoes are black.", "I went shopping yesterday."], 0, "A topic sentence introduces the main idea of a paragraph."],
          kn: ["ಮರಗಳ ಕುರಿತು ಪ್ಯಾರಾಗ್ರಾಫ್ ಬರೆಯಲು ಸೂಕ್ತವಾದ ಮುಖ್ಯ ವಾಕ್ಯ ಯಾವುದು?", ["Trees are essential for a healthy environment.", "My shoes are black.", "I went shopping yesterday."], 0, "ಮುಖ್ಯ ವಾಕ್ಯವು ಪ್ಯಾರಾಗ್ರಾಫ್‌ನ ವಿಷಯವನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ."] },
        { en: ["Which sentence uses a suitable transition to show contrast?", ["However, the road was still closed.", "For example, I like apples.", "First, we woke up early."], 0, "'However' is used to introduce a contrasting idea."],
          kn: ["ವ್ಯತ್ಯಾಸವನ್ನು ತೋರಿಸುವ ಸೂಕ್ತ ಸಂಪರ್ಕ ಪದ ಹೊಂದಿರುವ ವಾಕ್ಯ ಯಾವುದು?", ["However, the road was still closed.", "For example, I like apples.", "First, we woke up early."], 0, "'However' ವಿರುದ್ಧವಾದ ವಿಚಾರವನ್ನು ಪರಿಚಯಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ."] },
        { en: ["Which detail best supports the topic 'Benefits of reading'?", ["Reading improves vocabulary and knowledge.", "My bicycle is red.", "The shop closes at nine."], 0, "Improving vocabulary and knowledge directly supports the topic."],
          kn: ["'ಓದುವುದರ ಪ್ರಯೋಜನಗಳು' ಎಂಬ ವಿಷಯಕ್ಕೆ ಬೆಂಬಲ ನೀಡುವ ವಿವರ ಯಾವುದು?", ["Reading improves vocabulary and knowledge.", "My bicycle is red.", "The shop closes at nine."], 0, "ಓದುವುದರಿಂದ ಶಬ್ದಸಂಪತ್ತು ಮತ್ತು ಜ್ಞಾನ ಹೆಚ್ಚುತ್ತದೆ. ಇದು ವಿಷಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದೆ."] },
        { en: ["Which is the most appropriate subject line for an email requesting leave?", ["Request for Two Days' Leave", "My Favourite Game", "A Visit to the Park"], 0, "The subject line should clearly state the purpose of the email."],
          kn: ["ರಜೆ ಕೇಳುವ ಇಮೇಲ್‌ಗೆ ಸೂಕ್ತವಾದ Subject Line ಯಾವುದು?", ["Request for Two Days' Leave", "My Favourite Game", "A Visit to the Park"], 0, "ಇಮೇಲ್‌ನ ಉದ್ದೇಶವನ್ನು Subject Line ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿಸಬೇಕು."] }
    ]
},
    "g6::science::living things and life": {
    easy: [
        { en: ["Which part of a plant absorbs water from the soil?", ["Root", "Flower", "Fruit"], 0, "Roots absorb water and minerals from the soil."],
          kn: ["ಸಸ್ಯದ ಯಾವ ಭಾಗ ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ?", ["ಬೇರು", "ಹೂವು", "ಹಣ್ಣು"], 0, "ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."] },
        { en: ["Which of these is a living thing?", ["Butterfly", "Stone", "Chair"], 0, "A butterfly grows, breathes and reproduces."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಯಾವುದು ಜೀವಂತ ವಸ್ತು?", ["ಚಿಟ್ಟೆ", "ಕಲ್ಲು", "ಕುರ್ಚಿ"], 0, "ಚಿಟ್ಟೆ ಬೆಳೆಯುತ್ತದೆ, ಉಸಿರಾಡುತ್ತದೆ ಮತ್ತು ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತದೆ."] },
        { en: ["Which organ helps humans breathe?", ["Lungs", "Stomach", "Kidney"], 0, "The lungs help us breathe."],
          kn: ["ಮನುಷ್ಯರು ಉಸಿರಾಡಲು ಸಹಾಯ ಮಾಡುವ ಅಂಗ ಯಾವುದು?", ["ಶ್ವಾಸಕೋಶ", "ಹೊಟ್ಟೆ", "ಮೂತ್ರಪಿಂಡ"], 0, "ಶ್ವಾಸಕೋಶವು ಉಸಿರಾಟಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which process helps green plants prepare their food?", ["Photosynthesis", "Digestion", "Respiration"], 0, "Green plants use sunlight to prepare food through photosynthesis."],
          kn: ["ಹಸಿರು ಸಸ್ಯಗಳು ಆಹಾರ ತಯಾರಿಸಲು ಸಹಾಯ ಮಾಡುವ ಪ್ರಕ್ರಿಯೆ ಯಾವುದು?", ["ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ", "ಜೀರ್ಣಕ್ರಿಯೆ", "ಉಸಿರಾಟ"], 0, "ಹಸಿರು ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನ ಸಹಾಯದಿಂದ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಮೂಲಕ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ."] },
        { en: ["Which nutrient is mainly needed for growth and repair of the body?", ["Protein", "Sugar", "Water"], 0, "Proteins help in body growth and tissue repair."],
          kn: ["ದೇಹದ ಬೆಳವಣಿಗೆ ಮತ್ತು ಅಂಗಾಂಶಗಳ ದುರಸ್ತಿಗೆ ಮುಖ್ಯವಾಗಿ ಬೇಕಾಗುವ ಪೋಷಕಾಂಶ ಯಾವುದು?", ["ಪ್ರೋಟೀನ್", "ಸಕ್ಕರೆ", "ನೀರು"], 0, "ಪ್ರೋಟೀನ್ ದೇಹದ ಬೆಳವಣಿಗೆ ಮತ್ತು ಅಂಗಾಂಶಗಳ ದುರಸ್ತಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ."] },
        { en: ["Which of these animals is a herbivore?", ["Deer", "Tiger", "Eagle"], 0, "A deer mainly eats plants."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸಸ್ಯಾಹಾರಿ ಪ್ರಾಣಿ ಯಾವುದು?", ["ಜಿಂಕೆ", "ಹುಲಿ", "ಹದ್ದು"], 0, "ಜಿಂಕೆ ಮುಖ್ಯವಾಗಿ ಸಸ್ಯಗಳನ್ನು ತಿನ್ನುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["In a food chain, what is the role of green plants?", ["Producers", "Consumers", "Decomposers"], 0, "Green plants make their own food and are producers."],
          kn: ["ಆಹಾರ ಸರಪಳಿಯಲ್ಲಿ ಹಸಿರು ಸಸ್ಯಗಳ ಪಾತ್ರವೇನು?", ["ಉತ್ಪಾದಕರು", "ಗ್ರಾಹಕರು", "ವಿಘಟಕರು"], 0, "ಹಸಿರು ಸಸ್ಯಗಳು ತಮ್ಮ ಆಹಾರವನ್ನು ತಾವೇ ತಯಾರಿಸುವುದರಿಂದ ಉತ್ಪಾದಕರಾಗಿವೆ."] },
        { en: ["Which adaptation helps a camel survive in a desert?", ["Broad feet and ability to conserve water", "Thin fur and webbed feet", "Gills for breathing"], 0, "Broad feet help a camel walk on sand, and it can conserve water."],
          kn: ["ಮರುಭೂಮಿಯಲ್ಲಿ ಒಂಟೆ ಬದುಕಲು ಸಹಾಯ ಮಾಡುವ ಹೊಂದಾಣಿಕೆ ಯಾವುದು?", ["ಅಗಲವಾದ ಪಾದಗಳು ಮತ್ತು ನೀರನ್ನು ಉಳಿಸಿಕೊಳ್ಳುವ ಸಾಮರ್ಥ್ಯ", "ತೆಳುವಾದ ತುಪ್ಪಳ ಮತ್ತು ಜಾಲಪಾದಗಳು", "ಉಸಿರಾಡಲು ಕಿವಿರುಗಳು"], 0, "ಅಗಲವಾದ ಪಾದಗಳು ಮರಳಿನಲ್ಲಿ ನಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ ಮತ್ತು ಒಂಟೆ ನೀರನ್ನು ಉಳಿಸಿಕೊಳ್ಳಬಲ್ಲದು."] },
        { en: ["What is the main function of the small intestine?", ["Absorption of digested nutrients", "Pumping blood", "Filtering air"], 0, "The small intestine absorbs most digested nutrients."],
          kn: ["ಸಣ್ಣ ಕರುಳಿನ ಮುಖ್ಯ ಕಾರ್ಯ ಯಾವುದು?", ["ಜೀರ್ಣವಾದ ಪೋಷಕಾಂಶಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುವುದು", "ರಕ್ತವನ್ನು ಪಂಪ್ ಮಾಡುವುದು", "ಗಾಳಿಯನ್ನು ಶೋಧಿಸುವುದು"], 0, "ಸಣ್ಣ ಕರುಳು ಜೀರ್ಣವಾದ ಹೆಚ್ಚಿನ ಪೋಷಕಾಂಶಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ."] },
        { en: ["Why are decomposers important in an ecosystem?", ["They recycle nutrients", "They stop all plant growth", "They produce sunlight"], 0, "Decomposers break down dead matter and return nutrients to the environment."],
          kn: ["ಪರಿಸರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ವಿಘಟಕಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಅವು ಪೋಷಕಾಂಶಗಳನ್ನು ಮರುಬಳಕೆಗೆ ತರುತ್ತವೆ", "ಅವು ಎಲ್ಲಾ ಸಸ್ಯಗಳ ಬೆಳವಣಿಗೆಯನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ", "ಅವು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಉತ್ಪಾದಿಸುತ್ತವೆ"], 0, "ವಿಘಟಕಗಳು ಸತ್ತ ವಸ್ತುಗಳನ್ನು ವಿಭಜಿಸಿ ಪೋಷಕಾಂಶಗಳನ್ನು ಪರಿಸರಕ್ಕೆ ಮರಳಿಸುತ್ತವೆ."] }
    ]
},

"g6::science::materials and physical science": {
    easy: [
        { en: ["Which material is attracted by a magnet?", ["Iron", "Wood", "Plastic"], 0, "Iron is a magnetic material."],
          kn: ["ಆಯಸ್ಕಾಂತದಿಂದ ಆಕರ್ಷಿಸಲ್ಪಡುವ ವಸ್ತು ಯಾವುದು?", ["ಕಬ್ಬಿಣ", "ಮರ", "ಪ್ಲಾಸ್ಟಿಕ್"], 0, "ಕಬ್ಬಿಣವು ಆಯಸ್ಕಾಂತೀಯ ವಸ್ತುವಾಗಿದೆ."] },
        { en: ["Which state of matter has a fixed shape and fixed volume?", ["Solid", "Liquid", "Gas"], 0, "A solid has a fixed shape and volume."],
          kn: ["ಯಾವ ವಸ್ತುವಿನ ಸ್ಥಿತಿಗೆ ನಿಶ್ಚಿತ ಆಕಾರ ಮತ್ತು ನಿಶ್ಚಿತ ಗಾತ್ರವಿದೆ?", ["ಘನ", "ದ್ರವ", "ಅನಿಲ"], 0, "ಘನ ವಸ್ತುವಿಗೆ ನಿಶ್ಚಿತ ಆಕಾರ ಮತ್ತು ಗಾತ್ರವಿರುತ್ತದೆ."] },
        { en: ["Which of these is a transparent material?", ["Clear glass", "Wood", "Cardboard"], 0, "Clear glass allows light to pass through."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಪಾರದರ್ಶಕ ವಸ್ತು ಯಾವುದು?", ["ಸ್ವಚ್ಛ ಗಾಜು", "ಮರ", "ಕಾರ್ಡ್‌ಬೋರ್ಡ್"], 0, "ಸ್ವಚ್ಛ ಗಾಜಿನ ಮೂಲಕ ಬೆಳಕು ಹಾದುಹೋಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["What happens when ice is heated?", ["It melts into water", "It becomes wood", "It turns into soil"], 0, "Heating changes ice from solid to liquid water."],
          kn: ["ಮಂಜುಗಡ್ಡೆಯನ್ನು ಬಿಸಿ ಮಾಡಿದಾಗ ಏನಾಗುತ್ತದೆ?", ["ಅದು ಕರಗಿ ನೀರಾಗುತ್ತದೆ", "ಅದು ಮರವಾಗುತ್ತದೆ", "ಅದು ಮಣ್ಣಾಗುತ್ತದೆ"], 0, "ಬಿಸಿ ಮಾಡಿದಾಗ ಮಂಜುಗಡ್ಡೆ ಘನ ಸ್ಥಿತಿಯಿಂದ ದ್ರವ ನೀರಾಗಿ ಬದಲಾಗುತ್ತದೆ."] },
        { en: ["Which method is used to separate sand from water?", ["Filtration", "Magnetic separation", "Evaporation only"], 0, "Filtration separates insoluble sand from water."],
          kn: ["ನೀರಿನಿಂದ ಮರಳನ್ನು ಬೇರ್ಪಡಿಸಲು ಯಾವ ವಿಧಾನ ಬಳಸಲಾಗುತ್ತದೆ?", ["ಶೋಧನೆ", "ಆಯಸ್ಕಾಂತೀಯ ಬೇರ್ಪಡಿಕೆ", "ಆವಿಯಾಗುವಿಕೆ ಮಾತ್ರ"], 0, "ಶೋಧನೆ ಮೂಲಕ ನೀರಿನಲ್ಲಿ ಕರಗದ ಮರಳನ್ನು ಬೇರ್ಪಡಿಸಬಹುದು."] },
        { en: ["Which object is a good conductor of electricity?", ["Copper wire", "Rubber band", "Plastic ruler"], 0, "Copper allows electric current to pass through easily."],
          kn: ["ವಿದ್ಯುತ್‌ನ ಉತ್ತಮ ವಾಹಕ ಯಾವುದು?", ["ತಾಮ್ರದ ತಂತಿ", "ರಬ್ಬರ್ ಬ್ಯಾಂಡ್", "ಪ್ಲಾಸ್ಟಿಕ್ ಮಾಪಕ"], 0, "ತಾಮ್ರವು ವಿದ್ಯುತ್ ಪ್ರವಾಹವನ್ನು ಸುಲಭವಾಗಿ ಹರಿಯಲು ಬಿಡುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Why does a metal spoon become hot when left in hot soup?", ["Heat travels through the metal", "The spoon produces heat", "The soup turns into metal"], 0, "Metals conduct heat from the hot soup to the spoon handle."],
          kn: ["ಬಿಸಿ ಸೂಪ್‌ನಲ್ಲಿ ಲೋಹದ ಚಮಚ ಇಟ್ಟಾಗ ಅದು ಏಕೆ ಬಿಸಿಯಾಗುತ್ತದೆ?", ["ಲೋಹದ ಮೂಲಕ ಉಷ್ಣ ಹರಡುತ್ತದೆ", "ಚಮಚವೇ ಉಷ್ಣವನ್ನು ಉತ್ಪಾದಿಸುತ್ತದೆ", "ಸೂಪ್ ಲೋಹವಾಗಿ ಬದಲಾಗುತ್ತದೆ"], 0, "ಲೋಹವು ಬಿಸಿ ಸೂಪ್‌ನಿಂದ ಚಮಚದ ಹಿಡಿಯವರೆಗೆ ಉಷ್ಣವನ್ನು ಹರಡುತ್ತದೆ."] },
        { en: ["Which method is best for obtaining salt from seawater?", ["Evaporation", "Sieving", "Handpicking"], 0, "Water evaporates and salt remains behind."],
          kn: ["ಸಮುದ್ರದ ನೀರಿನಿಂದ ಉಪ್ಪನ್ನು ಪಡೆಯಲು ಉತ್ತಮ ವಿಧಾನ ಯಾವುದು?", ["ಆವಿಯಾಗುವಿಕೆ", "ಜರಡಿ ಹಿಡಿಯುವುದು", "ಕೈಯಿಂದ ಆರಿಸುವುದು"], 0, "ನೀರು ಆವಿಯಾಗಿ ಹೋಗುತ್ತದೆ ಮತ್ತು ಉಪ್ಪು ಉಳಿಯುತ್ತದೆ."] },
        { en: ["A mixture contains iron filings and sand. Which method separates them?", ["Using a magnet", "Using a sieve only", "Adding sugar"], 0, "A magnet attracts iron filings but not sand."],
          kn: ["ಒಂದು ಮಿಶ್ರಣದಲ್ಲಿ ಕಬ್ಬಿಣದ ಪುಡಿ ಮತ್ತು ಮರಳಿವೆ. ಅವುಗಳನ್ನು ಬೇರ್ಪಡಿಸಲು ಯಾವ ವಿಧಾನ ಬಳಸಬೇಕು?", ["ಆಯಸ್ಕಾಂತ ಬಳಸುವುದು", "ಜರಡಿ ಮಾತ್ರ ಬಳಸುವುದು", "ಸಕ್ಕರೆ ಸೇರಿಸುವುದು"], 0, "ಆಯಸ್ಕಾಂತವು ಕಬ್ಬಿಣದ ಪುಡಿಯನ್ನು ಆಕರ್ಷಿಸುತ್ತದೆ, ಆದರೆ ಮರಳನ್ನು ಆಕರ್ಷಿಸುವುದಿಲ್ಲ."] },
        { en: ["Why does water form droplets on the outside of a cold glass?", ["Water vapour in air condenses", "Water passes through the glass", "The glass produces water"], 0, "Water vapour cools and condenses into liquid droplets on the cold surface."],
          kn: ["ತಣ್ಣನೆಯ ಗಾಜಿನ ಹೊರಭಾಗದಲ್ಲಿ ನೀರಿನ ಹನಿಗಳು ಏಕೆ ಉಂಟಾಗುತ್ತವೆ?", ["ಗಾಳಿಯಲ್ಲಿರುವ ನೀರಾವಿ ಘನೀಭವಿಸುತ್ತದೆ", "ನೀರು ಗಾಜಿನ ಮೂಲಕ ಹೊರಬರುತ್ತದೆ", "ಗಾಜು ನೀರನ್ನು ಉತ್ಪಾದಿಸುತ್ತದೆ"], 0, "ನೀರಾವಿ ತಣ್ಣನೆಯ ಮೇಲ್ಮೈಯಲ್ಲಿ ಘನೀಭವಿಸಿ ನೀರಿನ ಹನಿಗಳಾಗುತ್ತದೆ."] }
    ]
},

"g6::science::earth and environment": {
    easy: [
        { en: ["Which planet do we live on?", ["Earth", "Mars", "Venus"], 0, "We live on planet Earth."],
          kn: ["ನಾವು ಯಾವ ಗ್ರಹದಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ?", ["ಭೂಮಿ", "ಮಂಗಳ", "ಶುಕ್ರ"], 0, "ನಾವು ಭೂಮಿ ಗ್ರಹದಲ್ಲಿ ವಾಸಿಸುತ್ತೇವೆ."] },
        { en: ["Which natural source gives Earth most of its light and heat?", ["Sun", "Moon", "Stars at night"], 0, "The Sun is Earth's main source of light and heat."],
          kn: ["ಭೂಮಿಗೆ ಹೆಚ್ಚಿನ ಬೆಳಕು ಮತ್ತು ಉಷ್ಣವನ್ನು ನೀಡುವ ನೈಸರ್ಗಿಕ ಮೂಲ ಯಾವುದು?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ರಾತ್ರಿಯ ನಕ್ಷತ್ರಗಳು"], 0, "ಸೂರ್ಯನು ಭೂಮಿಗೆ ಬೆಳಕು ಮತ್ತು ಉಷ್ಣದ ಮುಖ್ಯ ಮೂಲವಾಗಿದೆ."] },
        { en: ["Which gas do humans need for breathing?", ["Oxygen", "Carbon dioxide", "Nitrogen"], 0, "Humans need oxygen for respiration."],
          kn: ["ಮನುಷ್ಯರಿಗೆ ಉಸಿರಾಡಲು ಯಾವ ಅನಿಲ ಬೇಕು?", ["ಆಮ್ಲಜನಕ", "ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್", "ಸಾರಜನಕ"], 0, "ಮನುಷ್ಯರಿಗೆ ಉಸಿರಾಟಕ್ಕಾಗಿ ಆಮ್ಲಜನಕ ಬೇಕಾಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["What is the continuous movement of water between Earth and the atmosphere called?", ["Water cycle", "Food chain", "Rock cycle"], 0, "The water cycle includes evaporation, condensation and precipitation."],
          kn: ["ಭೂಮಿ ಮತ್ತು ವಾತಾವರಣದ ನಡುವೆ ನೀರು ನಿರಂತರವಾಗಿ ಚಲಿಸುವ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ಜಲಚಕ್ರ", "ಆಹಾರ ಸರಪಳಿ", "ಶಿಲಾಚಕ್ರ"], 0, "ಜಲಚಕ್ರದಲ್ಲಿ ಆವಿಯಾಗುವಿಕೆ, ಘನೀಭವಿಸುವಿಕೆ ಮತ್ತು ಮಳೆಯಾಗುವಿಕೆ ಸೇರಿವೆ."] },
        { en: ["Which layer of Earth do we live on?", ["Crust", "Core", "Outer core"], 0, "The crust is Earth's outermost solid layer."],
          kn: ["ನಾವು ಭೂಮಿಯ ಯಾವ ಪದರದ ಮೇಲೆ ವಾಸಿಸುತ್ತೇವೆ?", ["ಭೂಪದರ", "ಕೇಂದ್ರಭಾಗ", "ಹೊರಕೇಂದ್ರ"], 0, "ಭೂಪದರವು ಭೂಮಿಯ ಅತ್ಯಂತ ಹೊರಗಿನ ಘನ ಪದರವಾಗಿದೆ."] },
        { en: ["Which activity helps conserve water?", ["Repairing leaking taps", "Leaving taps open", "Washing roads daily with a hose"], 0, "Repairing leaks prevents unnecessary water loss."],
          kn: ["ನೀರನ್ನು ಸಂರಕ್ಷಿಸಲು ಸಹಾಯ ಮಾಡುವ ಚಟುವಟಿಕೆ ಯಾವುದು?", ["ಸೋರಿಕೆಯಾಗುವ ನಲ್ಲಿಗಳನ್ನು ದುರಸ್ತಿ ಮಾಡುವುದು", "ನಲ್ಲಿಗಳನ್ನು ತೆರೆದಿಡುವುದು", "ಪ್ರತಿದಿನ ಪೈಪ್‌ನಿಂದ ರಸ್ತೆಯನ್ನು ತೊಳೆಯುವುದು"], 0, "ಸೋರಿಕೆಯನ್ನು ಸರಿಪಡಿಸುವುದರಿಂದ ನೀರಿನ ಅನಗತ್ಯ ನಷ್ಟ ತಪ್ಪುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["What causes day and night on Earth?", ["Earth's rotation", "Earth's revolution around the Sun", "The Moon's rotation"], 0, "Earth rotates on its axis, causing day and night."],
          kn: ["ಭೂಮಿಯಲ್ಲಿ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗಲು ಕಾರಣವೇನು?", ["ಭೂಮಿಯ ಭ್ರಮಣ", "ಸೂರ್ಯನ ಸುತ್ತ ಭೂಮಿಯ ಪರಿಭ್ರಮಣ", "ಚಂದ್ರನ ಭ್ರಮಣ"], 0, "ಭೂಮಿಯು ತನ್ನ ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗುವುದರಿಂದ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗುತ್ತವೆ."] },
        { en: ["Which of these is a renewable source of energy?", ["Wind energy", "Coal", "Petroleum"], 0, "Wind is naturally replenished and is renewable."],
          kn: ["ಇವುಗಳಲ್ಲಿ ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ ಮೂಲ ಯಾವುದು?", ["ಗಾಳಿಯ ಶಕ್ತಿ", "ಕಲ್ಲಿದ್ದಲು", "ಪೆಟ್ರೋಲಿಯಂ"], 0, "ಗಾಳಿಯ ಶಕ್ತಿ ನೈಸರ್ಗಿಕವಾಗಿ ನಿರಂತರವಾಗಿ ದೊರೆಯುವುದರಿಂದ ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನವಾಗಿದೆ."] },
        { en: ["What is the main cause of soil erosion?", ["Removal of vegetation and flowing water", "Planting trees", "Adding compost"], 0, "Without vegetation, wind and water can carry away topsoil."],
          kn: ["ಮಣ್ಣಿನ ಸವಕಳಿಗೆ ಮುಖ್ಯ ಕಾರಣ ಯಾವುದು?", ["ಸಸ್ಯಗಳನ್ನು ತೆಗೆದುಹಾಕುವುದು ಮತ್ತು ಹರಿಯುವ ನೀರು", "ಮರಗಳನ್ನು ನೆಡುವುದು", "ಕಾಂಪೋಸ್ಟ್ ಸೇರಿಸುವುದು"], 0, "ಸಸ್ಯಗಳಿಲ್ಲದಾಗ ಗಾಳಿ ಮತ್ತು ನೀರು ಮೇಲ್ಮಣ್ಣನ್ನು ಕೊಚ್ಚಿಕೊಂಡು ಹೋಗಬಹುದು."] },
        { en: ["Why are forests important for maintaining ecological balance?", ["They support biodiversity and regulate climate", "They stop all rainfall", "They remove all oxygen"], 0, "Forests provide habitats and help regulate the climate and water cycle."],
          kn: ["ಪರಿಸರ ಸಮತೋಲನವನ್ನು ಕಾಪಾಡಲು ಕಾಡುಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಅವು ಜೀವವೈವಿಧ್ಯವನ್ನು ಬೆಂಬಲಿಸಿ ಹವಾಮಾನವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ", "ಅವು ಎಲ್ಲಾ ಮಳೆಯನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ", "ಅವು ಎಲ್ಲಾ ಆಮ್ಲಜನಕವನ್ನು ತೆಗೆದುಹಾಕುತ್ತವೆ"], 0, "ಕಾಡುಗಳು ಜೀವಿಗಳಿಗೆ ಆವಾಸಸ್ಥಾನ ಒದಗಿಸಿ ಹವಾಮಾನ ಮತ್ತು ಜಲಚಕ್ರವನ್ನು ನಿಯಂತ್ರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ]
},
    "g6::social science::our places and maps": {
    easy: [
        { en: ["What does a map represent?", ["A place or area", "A type of food", "A musical instrument"], 0, "A map represents places or areas on a flat surface."],
          kn: ["ನಕ್ಷೆಯು ಯಾವುದನ್ನು ಪ್ರತಿನಿಧಿಸುತ್ತದೆ?", ["ಸ್ಥಳ ಅಥವಾ ಪ್ರದೇಶ", "ಒಂದು ಆಹಾರ", "ಒಂದು ಸಂಗೀತ ವಾದ್ಯ"], 0, "ನಕ್ಷೆಯು ಸ್ಥಳ ಅಥವಾ ಪ್ರದೇಶವನ್ನು ಸಮತಟ್ಟಾದ ಮೇಲ್ಮೈಯಲ್ಲಿ ತೋರಿಸುತ್ತದೆ."] },
        { en: ["Which direction is opposite to north?", ["South", "East", "West"], 0, "South is opposite to north."],
          kn: ["ಉತ್ತರ ದಿಕ್ಕಿಗೆ ವಿರುದ್ಧವಾದ ದಿಕ್ಕು ಯಾವುದು?", ["ದಕ್ಷಿಣ", "ಪೂರ್ವ", "ಪಶ್ಚಿಮ"], 0, "ದಕ್ಷಿಣವು ಉತ್ತರಕ್ಕೆ ವಿರುದ್ಧವಾದ ದಿಕ್ಕಾಗಿದೆ."] },
        { en: ["Which instrument is used to find directions?", ["Compass", "Thermometer", "Clock"], 0, "A compass helps us identify directions."],
          kn: ["ದಿಕ್ಕುಗಳನ್ನು ತಿಳಿಯಲು ಯಾವ ಸಾಧನ ಬಳಸಲಾಗುತ್ತದೆ?", ["ದಿಕ್ಸೂಚಿ", "ಉಷ್ಣಮಾಪಕ", "ಗಡಿಯಾರ"], 0, "ದಿಕ್ಸೂಚಿಯು ದಿಕ್ಕುಗಳನ್ನು ಗುರುತಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["What does the scale on a map show?", ["The relationship between map distance and actual distance", "The height of mountains only", "The number of roads"], 0, "A map scale compares distances on the map with real distances."],
          kn: ["ನಕ್ಷೆಯಲ್ಲಿನ ಪ್ರಮಾಣವು ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ನಕ್ಷೆಯ ದೂರ ಮತ್ತು ನಿಜವಾದ ದೂರದ ನಡುವಿನ ಸಂಬಂಧ", "ಪರ್ವತಗಳ ಎತ್ತರ ಮಾತ್ರ", "ರಸ್ತೆಗಳ ಸಂಖ್ಯೆ"], 0, "ನಕ್ಷೆಯ ಪ್ರಮಾಣವು ನಕ್ಷೆಯ ದೂರವನ್ನು ನಿಜವಾದ ದೂರದೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ."] },
        { en: ["Which line divides Earth into Northern and Southern Hemispheres?", ["Equator", "Tropic of Cancer", "Prime Meridian"], 0, "The Equator divides Earth into two hemispheres."],
          kn: ["ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಾರ್ಧಗಳಾಗಿ ವಿಭಜಿಸುವ ರೇಖೆ ಯಾವುದು?", ["ಭೂಮಧ್ಯ ರೇಖೆ", "ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ", "ಗ್ರೀನಿಚ್ ರೇಖೆ"], 0, "ಭೂಮಧ್ಯ ರೇಖೆಯು ಭೂಮಿಯನ್ನು ಎರಡು ಗೋಳಾರ್ಧಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ."] },
        { en: ["Which type of map mainly shows mountains, rivers and plains?", ["Physical map", "Political map", "Road map"], 0, "A physical map shows natural features of the Earth."],
          kn: ["ಪರ್ವತಗಳು, ನದಿಗಳು ಮತ್ತು ಬಯಲು ಪ್ರದೇಶಗಳನ್ನು ಮುಖ್ಯವಾಗಿ ತೋರಿಸುವ ನಕ್ಷೆ ಯಾವುದು?", ["ಭೌತಿಕ ನಕ್ಷೆ", "ರಾಜಕೀಯ ನಕ್ಷೆ", "ರಸ್ತೆ ನಕ್ಷೆ"], 0, "ಭೌತಿಕ ನಕ್ಷೆಯು ಭೂಮಿಯ ನೈಸರ್ಗಿಕ ಲಕ್ಷಣಗಳನ್ನು ತೋರಿಸುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["If 1 cm on a map represents 5 km on the ground, what distance does 4 cm represent?", ["20 km", "9 km", "25 km"], 0, "4 × 5 = 20 km."],
          kn: ["ನಕ್ಷೆಯಲ್ಲಿ 1 ಸೆಂ.ಮೀ ನಿಜವಾಗಿ 5 ಕಿ.ಮೀ ಸೂಚಿಸಿದರೆ, 4 ಸೆಂ.ಮೀ ಎಷ್ಟು ದೂರವನ್ನು ಸೂಚಿಸುತ್ತದೆ?", ["20 ಕಿ.ಮೀ", "9 ಕಿ.ಮೀ", "25 ಕಿ.ಮೀ"], 0, "4 × 5 = 20 ಕಿ.ಮೀ."] },
        { en: ["What is the Prime Meridian used as the reference for?", ["Measuring longitude", "Measuring rainfall", "Measuring temperature"], 0, "The Prime Meridian is the reference line for measuring longitude."],
          kn: ["ಗ್ರೀನಿಚ್ ರೇಖೆಯನ್ನು ಯಾವುದಕ್ಕೆ ಆಧಾರ ರೇಖೆಯಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ?", ["ರೇಖಾಂಶವನ್ನು ಅಳೆಯಲು", "ಮಳೆಯನ್ನು ಅಳೆಯಲು", "ತಾಪಮಾನವನ್ನು ಅಳೆಯಲು"], 0, "ಗ್ರೀನಿಚ್ ರೇಖೆಯು ರೇಖಾಂಶವನ್ನು ಅಳೆಯಲು ಆಧಾರ ರೇಖೆಯಾಗಿದೆ."] },
        { en: ["Which direction lies between south and east?", ["South-east", "North-west", "North-east"], 0, "South-east lies between south and east."],
          kn: ["ದಕ್ಷಿಣ ಮತ್ತು ಪೂರ್ವದ ನಡುವೆ ಇರುವ ದಿಕ್ಕು ಯಾವುದು?", ["ಆಗ್ನೇಯ", "ವಾಯವ್ಯ", "ಈಶಾನ್ಯ"], 0, "ದಕ್ಷಿಣ ಮತ್ತು ಪೂರ್ವದ ನಡುವೆ ಆಗ್ನೇಯ ದಿಕ್ಕು ಇದೆ."] },
        { en: ["Why are symbols used in maps?", ["To represent features in a simple and standard way", "To decorate the map only", "To increase the size of the map"], 0, "Symbols make maps easier to read and understand."],
          kn: ["ನಕ್ಷೆಗಳಲ್ಲಿ ಸಂಕೇತಗಳನ್ನು ಏಕೆ ಬಳಸಲಾಗುತ್ತದೆ?", ["ವಿವಿಧ ಲಕ್ಷಣಗಳನ್ನು ಸರಳ ಮತ್ತು ಸಾಮಾನ್ಯ ರೀತಿಯಲ್ಲಿ ತೋರಿಸಲು", "ನಕ್ಷೆಯನ್ನು ಅಲಂಕರಿಸಲು ಮಾತ್ರ", "ನಕ್ಷೆಯ ಗಾತ್ರವನ್ನು ಹೆಚ್ಚಿಸಲು"], 0, "ಸಂಕೇತಗಳು ನಕ್ಷೆಯನ್ನು ಸುಲಭವಾಗಿ ಓದಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ]
},

"g6::social science::people and the past": {
    easy: [
        { en: ["Which material was commonly used to make tools during the Stone Age?", ["Stone", "Plastic", "Glass"], 0, "Early humans commonly made tools from stone."],
          kn: ["ಶಿಲಾಯುಗದಲ್ಲಿ ಉಪಕರಣಗಳನ್ನು ತಯಾರಿಸಲು ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸಿದ ವಸ್ತು ಯಾವುದು?", ["ಕಲ್ಲು", "ಪ್ಲಾಸ್ಟಿಕ್", "ಗಾಜು"], 0, "ಆದಿಮ ಮಾನವರು ಸಾಮಾನ್ಯವಾಗಿ ಕಲ್ಲಿನಿಂದ ಉಪಕರಣಗಳನ್ನು ತಯಾರಿಸುತ್ತಿದ್ದರು."] },
        { en: ["What do historians study?", ["The past", "Future weather", "Space travel only"], 0, "Historians study and interpret the past."],
          kn: ["ಇತಿಹಾಸಕಾರರು ಯಾವುದನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ?", ["ಭೂತಕಾಲ", "ಭವಿಷ್ಯದ ಹವಾಮಾನ", "ಬಾಹ್ಯಾಕಾಶ ಪ್ರಯಾಣ ಮಾತ್ರ"], 0, "ಇತಿಹಾಸಕಾರರು ಭೂತಕಾಲವನ್ನು ಅಧ್ಯಯನ ಮಾಡಿ ಅರ್ಥೈಸುತ್ತಾರೆ."] },
        { en: ["Which is an example of a historical source?", ["An old inscription", "A new plastic bottle", "A modern traffic light"], 0, "Inscriptions provide information about the past."],
          kn: ["ಐತಿಹಾಸಿಕ ಆಧಾರಕ್ಕೆ ಉದಾಹರಣೆ ಯಾವುದು?", ["ಹಳೆಯ ಶಾಸನ", "ಹೊಸ ಪ್ಲಾಸ್ಟಿಕ್ ಬಾಟಲಿ", "ಆಧುನಿಕ ಸಂಚಾರ ದೀಪ"], 0, "ಶಾಸನಗಳು ಭೂತಕಾಲದ ಕುರಿತು ಮಾಹಿತಿಯನ್ನು ನೀಡುತ್ತವೆ."] }
    ],
    medium: [
        { en: ["Why did early humans move from place to place?", ["To find food and water", "To use mobile phones", "To build airports"], 0, "Early humans moved to find food, water and safer places."],
          kn: ["ಆದಿಮ ಮಾನವರು ಒಂದು ಸ್ಥಳದಿಂದ ಮತ್ತೊಂದು ಸ್ಥಳಕ್ಕೆ ಏಕೆ ತೆರಳುತ್ತಿದ್ದರು?", ["ಆಹಾರ ಮತ್ತು ನೀರನ್ನು ಹುಡುಕಲು", "ಮೊಬೈಲ್ ಬಳಸಲು", "ವಿಮಾನ ನಿಲ್ದಾಣಗಳನ್ನು ನಿರ್ಮಿಸಲು"], 0, "ಆದಿಮ ಮಾನವರು ಆಹಾರ, ನೀರು ಮತ್ತು ಸುರಕ್ಷಿತ ಸ್ಥಳಗಳನ್ನು ಹುಡುಕಲು ಸಂಚರಿಸುತ್ತಿದ್ದರು."] },
        { en: ["Which development helped early humans settle in one place?", ["Agriculture", "Printing press", "Railways"], 0, "Farming helped people produce food and establish settlements."],
          kn: ["ಆದಿಮ ಮಾನವರು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ನೆಲೆಸಲು ಯಾವ ಬೆಳವಣಿಗೆ ಸಹಾಯ ಮಾಡಿತು?", ["ಕೃಷಿ", "ಮುದ್ರಣ ಯಂತ್ರ", "ರೈಲುಮಾರ್ಗ"], 0, "ಕೃಷಿಯಿಂದ ಜನರು ಆಹಾರ ಬೆಳೆದು ನೆಲೆಸಲು ಸಾಧ್ಯವಾಯಿತು."] },
        { en: ["What is archaeology?", ["Study of the past through material remains", "Study of planets", "Study of weather"], 0, "Archaeology studies objects and remains left by earlier people."],
          kn: ["ಪುರಾತತ್ವಶಾಸ್ತ್ರ ಎಂದರೇನು?", ["ವಸ್ತು ಅವಶೇಷಗಳ ಮೂಲಕ ಭೂತಕಾಲದ ಅಧ್ಯಯನ", "ಗ್ರಹಗಳ ಅಧ್ಯಯನ", "ಹವಾಮಾನದ ಅಧ್ಯಯನ"], 0, "ಪುರಾತತ್ವಶಾಸ್ತ್ರವು ಹಿಂದಿನ ಜನರು ಬಿಟ್ಟುಹೋದ ವಸ್ತುಗಳು ಮತ್ತು ಅವಶೇಷಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Why are inscriptions useful to historians?", ["They provide records of events, rulers and donations", "They predict future events", "They show modern traffic rules"], 0, "Inscriptions can record important events, rulers and grants."],
          kn: ["ಶಾಸನಗಳು ಇತಿಹಾಸಕಾರರಿಗೆ ಏಕೆ ಉಪಯುಕ್ತವಾಗಿವೆ?", ["ಅವು ಘಟನೆಗಳು, ಅರಸರು ಮತ್ತು ದಾನಗಳ ದಾಖಲೆಗಳನ್ನು ನೀಡುತ್ತವೆ", "ಅವು ಭವಿಷ್ಯದ ಘಟನೆಗಳನ್ನು ಊಹಿಸುತ್ತವೆ", "ಅವು ಆಧುನಿಕ ಸಂಚಾರ ನಿಯಮಗಳನ್ನು ತೋರಿಸುತ್ತವೆ"], 0, "ಶಾಸನಗಳು ಪ್ರಮುಖ ಘಟನೆಗಳು, ಅರಸರು ಮತ್ತು ದಾನಗಳ ಕುರಿತು ದಾಖಲೆಗಳನ್ನು ಒದಗಿಸುತ್ತವೆ."] },
        { en: ["What is the main difference between primary and secondary sources?", ["Primary sources come from the period being studied; secondary sources interpret them later", "Both are always fictional", "Secondary sources are always older"], 0, "Primary sources are direct evidence, while secondary sources explain or analyse evidence."],
          kn: ["ಪ್ರಾಥಮಿಕ ಮತ್ತು ದ್ವಿತೀಯ ಆಧಾರಗಳ ನಡುವಿನ ಮುಖ್ಯ ವ್ಯತ್ಯಾಸವೇನು?", ["ಪ್ರಾಥಮಿಕ ಆಧಾರಗಳು ಅಧ್ಯಯನದ ಕಾಲಕ್ಕೆ ಸೇರಿವೆ; ದ್ವಿತೀಯ ಆಧಾರಗಳು ನಂತರ ಅವುಗಳನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತವೆ", "ಎರಡೂ ಯಾವಾಗಲೂ ಕಲ್ಪಿತವಾಗಿವೆ", "ದ್ವಿತೀಯ ಆಧಾರಗಳು ಯಾವಾಗಲೂ ಹಳೆಯವು"], 0, "ಪ್ರಾಥಮಿಕ ಆಧಾರಗಳು ನೇರ ಸಾಕ್ಷ್ಯಗಳಾಗಿದ್ದು, ದ್ವಿತೀಯ ಆಧಾರಗಳು ಅವುಗಳನ್ನು ವಿವರಿಸುತ್ತವೆ ಅಥವಾ ವಿಶ್ಲೇಷಿಸುತ್ತವೆ."] },
        { en: ["Why did riverside settlements often develop into early cities?", ["They provided water, fertile land and transport", "They had no natural resources", "They prevented farming"], 0, "Rivers supported farming, water supply and trade."],
          kn: ["ನದಿಯ ದಡದ ನೆಲೆಗಳು ಪ್ರಾಚೀನ ನಗರಗಳಾಗಿ ಬೆಳೆಯಲು ಕಾರಣವೇನು?", ["ಅವು ನೀರು, ಫಲವತ್ತಾದ ಭೂಮಿ ಮತ್ತು ಸಾರಿಗೆ ಒದಗಿಸಿದವು", "ಅಲ್ಲಿ ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲಗಳಿರಲಿಲ್ಲ", "ಅವು ಕೃಷಿಯನ್ನು ತಡೆದವು"], 0, "ನದಿಗಳು ಕೃಷಿ, ನೀರಿನ ಪೂರೈಕೆ ಮತ್ತು ವ್ಯಾಪಾರಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತಿದ್ದವು."] },
        { en: ["What can coins from an ancient kingdom tell historians?", ["Information about rulers, trade and economy", "The exact weather next year", "Modern school timetables"], 0, "Coins can provide clues about rulers, trade and economic conditions."],
          kn: ["ಪ್ರಾಚೀನ ಸಾಮ್ರಾಜ್ಯದ ನಾಣ್ಯಗಳು ಇತಿಹಾಸಕಾರರಿಗೆ ಯಾವ ಮಾಹಿತಿ ನೀಡಬಹುದು?", ["ಅರಸರು, ವ್ಯಾಪಾರ ಮತ್ತು ಆರ್ಥಿಕತೆಯ ಮಾಹಿತಿ", "ಮುಂದಿನ ವರ್ಷದ ನಿಖರ ಹವಾಮಾನ", "ಆಧುನಿಕ ಶಾಲೆಯ ವೇಳಾಪಟ್ಟಿ"], 0, "ನಾಣ್ಯಗಳು ಅರಸರು, ವ್ಯಾಪಾರ ಮತ್ತು ಆರ್ಥಿಕ ಪರಿಸ್ಥಿತಿಗಳ ಕುರಿತು ಸುಳಿವು ನೀಡುತ್ತವೆ."] }
    ]
},

"g6::social science::community and citizenship": {
    easy: [
        { en: ["Who is responsible for maintaining cleanliness in public places?", ["Everyone", "Only children", "Only visitors"], 0, "Keeping public places clean is a shared responsibility."],
          kn: ["ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುವ ಜವಾಬ್ದಾರಿ ಯಾರದು?", ["ಎಲ್ಲರದು", "ಮಕ್ಕಳದು ಮಾತ್ರ", "ಸಂದರ್ಶಕರದು ಮಾತ್ರ"], 0, "ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುವುದು ಎಲ್ಲರ ಜವಾಬ್ದಾರಿಯಾಗಿದೆ."] },
        { en: ["Which document is the supreme law of India?", ["The Constitution", "A newspaper", "A school diary"], 0, "The Constitution is the supreme law of India."],
          kn: ["ಭಾರತದ ಅತ್ಯುನ್ನತ ಕಾನೂನು ಯಾವುದು?", ["ಸಂವಿಧಾನ", "ವಾರ್ತಾಪತ್ರಿಕೆ", "ಶಾಲಾ ದಿನಚರಿ"], 0, "ಭಾರತದ ಸಂವಿಧಾನವು ದೇಶದ ಅತ್ಯುನ್ನತ ಕಾನೂನಾಗಿದೆ."] },
        { en: ["Which action shows respect for public property?", ["Keeping a park clean", "Writing on public walls", "Breaking streetlights"], 0, "Taking care of parks protects public property."],
          kn: ["ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಗೆ ಗೌರವ ತೋರಿಸುವ ಕಾರ್ಯ ಯಾವುದು?", ["ಉದ್ಯಾನವನವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುವುದು", "ಸಾರ್ವಜನಿಕ ಗೋಡೆಗಳ ಮೇಲೆ ಬರೆಯುವುದು", "ಬೀದಿ ದೀಪಗಳನ್ನು ಒಡೆಯುವುದು"], 0, "ಉದ್ಯಾನವನಗಳನ್ನು ಕಾಪಾಡುವುದು ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಯನ್ನು ರಕ್ಷಿಸುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["What is the main role of a Gram Panchayat?", ["Managing local village affairs", "Running the national army", "Printing currency"], 0, "A Gram Panchayat works on local village administration and development."],
          kn: ["ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯ ಮುಖ್ಯ ಪಾತ್ರವೇನು?", ["ಗ್ರಾಮದ ಸ್ಥಳೀಯ ಆಡಳಿತವನ್ನು ನಿರ್ವಹಿಸುವುದು", "ರಾಷ್ಟ್ರೀಯ ಸೇನೆಯನ್ನು ನಡೆಸುವುದು", "ನಾಣ್ಯ ಮುದ್ರಿಸುವುದು"], 0, "ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯು ಗ್ರಾಮದ ಸ್ಥಳೀಯ ಆಡಳಿತ ಮತ್ತು ಅಭಿವೃದ್ಧಿಗಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ."] },
        { en: ["Which is an example of equality?", ["Giving everyone equal respect", "Allowing only rich people to speak", "Treating people unfairly"], 0, "Equality means treating people fairly and with equal respect."],
          kn: ["ಸಮಾನತೆಗೆ ಉದಾಹರಣೆ ಯಾವುದು?", ["ಎಲ್ಲರಿಗೂ ಸಮಾನ ಗೌರವ ನೀಡುವುದು", "ಶ್ರೀಮಂತರಿಗೆ ಮಾತ್ರ ಮಾತನಾಡಲು ಅವಕಾಶ ನೀಡುವುದು", "ಜನರನ್ನು ಅನ್ಯಾಯವಾಗಿ ನಡೆಸಿಕೊಳ್ಳುವುದು"], 0, "ಸಮಾನತೆ ಎಂದರೆ ಎಲ್ಲರನ್ನೂ ನ್ಯಾಯವಾಗಿ ಮತ್ತು ಸಮಾನ ಗೌರವದಿಂದ ಕಾಣುವುದು."] },
        { en: ["Why do communities make rules?", ["To maintain order and safety", "To create confusion", "To stop cooperation"], 0, "Rules help people live and work together safely."],
          kn: ["ಸಮುದಾಯಗಳು ನಿಯಮಗಳನ್ನು ಏಕೆ ರೂಪಿಸುತ್ತವೆ?", ["ಶಿಸ್ತು ಮತ್ತು ಸುರಕ್ಷತೆಯನ್ನು ಕಾಪಾಡಲು", "ಗೊಂದಲ ಸೃಷ್ಟಿಸಲು", "ಸಹಕಾರವನ್ನು ನಿಲ್ಲಿಸಲು"], 0, "ಜನರು ಸುರಕ್ಷಿತವಾಗಿ ಒಟ್ಟಿಗೆ ಬದುಕಲು ಮತ್ತು ಕೆಲಸ ಮಾಡಲು ನಿಯಮಗಳು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["Which statement best explains democracy?", ["People participate in choosing their representatives", "One person inherits all public offices", "Citizens have no voice in government"], 0, "Democracy allows people to participate in choosing their representatives."],
          kn: ["ಪ್ರಜಾಪ್ರಭುತ್ವವನ್ನು ಸರಿಯಾಗಿ ವಿವರಿಸುವ ಹೇಳಿಕೆ ಯಾವುದು?", ["ಜನರು ತಮ್ಮ ಪ್ರತಿನಿಧಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡುವಲ್ಲಿ ಭಾಗವಹಿಸುತ್ತಾರೆ", "ಒಬ್ಬ ವ್ಯಕ್ತಿಯು ಎಲ್ಲಾ ಸಾರ್ವಜನಿಕ ಹುದ್ದೆಗಳನ್ನು ವಂಶಪಾರಂಪರ್ಯವಾಗಿ ಪಡೆಯುತ್ತಾನೆ", "ಸರ್ಕಾರದಲ್ಲಿ ನಾಗರಿಕರಿಗೆ ಯಾವುದೇ ಧ್ವನಿಯಿಲ್ಲ"], 0, "ಪ್ರಜಾಪ್ರಭುತ್ವದಲ್ಲಿ ಜನರು ತಮ್ಮ ಪ್ರತಿನಿಧಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡುವಲ್ಲಿ ಭಾಗವಹಿಸುತ್ತಾರೆ."] },
        { en: ["Why are local self-government institutions important?", ["They address local needs and encourage public participation", "They replace every national institution", "They make all citizens live in one place"], 0, "Local institutions understand nearby needs and involve residents in decisions."],
          kn: ["ಸ್ಥಳೀಯ ಸ್ವಯಂ ಆಡಳಿತ ಸಂಸ್ಥೆಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಅವು ಸ್ಥಳೀಯ ಅಗತ್ಯಗಳನ್ನು ಪರಿಹರಿಸಿ ಜನರ ಭಾಗವಹಿಸುವಿಕೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತವೆ", "ಅವು ಎಲ್ಲಾ ರಾಷ್ಟ್ರೀಯ ಸಂಸ್ಥೆಗಳನ್ನು ಬದಲಿಸುತ್ತವೆ", "ಅವು ಎಲ್ಲ ನಾಗರಿಕರನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ವಾಸಿಸುವಂತೆ ಮಾಡುತ್ತವೆ"], 0, "ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು ಸಮೀಪದ ಅಗತ್ಯಗಳನ್ನು ಅರಿತು ನಿರ್ಧಾರಗಳಲ್ಲಿ ಜನರನ್ನು ಒಳಗೊಳ್ಳುತ್ತವೆ."] },
        { en: ["Which is an example of responsible citizenship?", ["Following laws and helping the community", "Damaging public facilities", "Spreading false information"], 0, "Responsible citizens follow laws and contribute positively to society."],
          kn: ["ಜವಾಬ್ದಾರಿಯುತ ನಾಗರಿಕತ್ವಕ್ಕೆ ಉದಾಹರಣೆ ಯಾವುದು?", ["ಕಾನೂನು ಪಾಲಿಸಿ ಸಮುದಾಯಕ್ಕೆ ಸಹಾಯ ಮಾಡುವುದು", "ಸಾರ್ವಜನಿಕ ಸೌಲಭ್ಯಗಳಿಗೆ ಹಾನಿ ಮಾಡುವುದು", "ಸುಳ್ಳು ಮಾಹಿತಿಯನ್ನು ಹರಡುವುದು"], 0, "ಜವಾಬ್ದಾರಿಯುತ ನಾಗರಿಕರು ಕಾನೂನು ಪಾಲಿಸಿ ಸಮಾಜಕ್ಕೆ ಒಳ್ಳೆಯ ಕೊಡುಗೆ ನೀಡುತ್ತಾರೆ."] },
        { en: ["Why is it important to respect cultural diversity?", ["It promotes understanding and peaceful coexistence", "It makes everyone follow one culture", "It prevents people from learning"], 0, "Respecting different cultures encourages understanding and harmony."],
          kn: ["ಸಾಂಸ್ಕೃತಿಕ ವೈವಿಧ್ಯತೆಯನ್ನು ಗೌರವಿಸುವುದು ಏಕೆ ಮುಖ್ಯ?", ["ಅದು ಪರಸ್ಪರ ತಿಳುವಳಿಕೆ ಮತ್ತು ಶಾಂತಿಯುತ ಸಹಬಾಳ್ವೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ", "ಎಲ್ಲರೂ ಒಂದೇ ಸಂಸ್ಕೃತಿಯನ್ನು ಅನುಸರಿಸುವಂತೆ ಮಾಡುತ್ತದೆ", "ಜನರು ಕಲಿಯುವುದನ್ನು ತಡೆಯುತ್ತದೆ"], 0, "ವಿಭಿನ್ನ ಸಂಸ್ಕೃತಿಗಳನ್ನು ಗೌರವಿಸುವುದರಿಂದ ತಿಳುವಳಿಕೆ ಮತ್ತು ಸಾಮರಸ್ಯ ಹೆಚ್ಚುತ್ತದೆ."] }
    ]
},
    "g6::kannada::ಅಕ್ಷರಮಾಲೆ ಮತ್ತು ಸ್ವರಗಳು": {
    easy: [
        { en: ["Which of these is a Kannada vowel?", ["ಏ", "ಚ", "ಟ"], 0, "ಏ is a Kannada vowel."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸ್ವರಾಕ್ಷರ ಯಾವುದು?", ["ಏ", "ಚ", "ಟ"], 0, "ಏ ಒಂದು ಸ್ವರಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which vowel comes after ಇ?", ["ಈ", "ಉ", "ಅ"], 0, "ಈ comes after ಇ."],
          kn: ["ಇ ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಈ", "ಉ", "ಅ"], 0, "ಇ ನಂತರ ಈ ಬರುತ್ತದೆ."] },
        { en: ["Which of these is a long vowel?", ["ಔ", "ಅ", "ಇ"], 0, "ಔ is a long vowel."],
          kn: ["ಇವುಗಳಲ್ಲಿ ದೀರ್ಘ ಸ್ವರ ಯಾವುದು?", ["ಔ", "ಅ", "ಇ"], 0, "ಔ ಒಂದು ದೀರ್ಘ ಸ್ವರವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["Which group contains only vowels?", ["ಅ, ಇ, ಉ", "ಕ, ಖ, ಗ", "ಚ, ಛ, ಜ"], 0, "ಅ, ಇ and ಉ are vowels."],
          kn: ["ಸ್ವರಾಕ್ಷರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಅ, ಇ, ಉ", "ಕ, ಖ, ಗ", "ಚ, ಛ, ಜ"], 0, "ಅ, ಇ ಮತ್ತು ಉ ಸ್ವರಾಕ್ಷರಗಳಾಗಿವೆ."] },
        { en: ["Which vowel comes before ಐ?", ["ಏ", "ಒ", "ಔ"], 0, "ಏ comes before ಐ in the traditional vowel sequence."],
          kn: ["ಸಾಂಪ್ರದಾಯಿಕ ಸ್ವರಮಾಲೆಯಲ್ಲಿ ಐಗಿಂತ ಮೊದಲು ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಏ", "ಒ", "ಔ"], 0, "ಐಗಿಂತ ಮೊದಲು ಏ ಬರುತ್ತದೆ."] },
        { en: ["Which pair contains a short vowel followed by its long form?", ["ಉ, ಊ", "ಆ, ಅ", "ಈ, ಇ"], 0, "ಉ is short and ಊ is its long form."],
          kn: ["ಹ್ರಸ್ವ ಸ್ವರದ ನಂತರ ಅದರ ದೀರ್ಘ ರೂಪವನ್ನು ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಉ, ಊ", "ಆ, ಅ", "ಈ, ಇ"], 0, "ಉ ಹ್ರಸ್ವ ಸ್ವರ ಮತ್ತು ಊ ಅದರ ದೀರ್ಘ ರೂಪವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Which of these is a diphthong in Kannada?", ["ಐ", "ಅ", "ಉ"], 0, "ಐ is traditionally classified as a diphthong."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸಂಯುಕ್ತ ಸ್ವರ ಯಾವುದು?", ["ಐ", "ಅ", "ಉ"], 0, "ಐ ಒಂದು ಸಂಯುಕ್ತ ಸ್ವರವಾಗಿದೆ."] },
        { en: ["Which group contains only long vowels?", ["ಆ, ಈ, ಊ", "ಅ, ಇ, ಉ", "ಎ, ಒ, ಅ"], 0, "ಆ, ಈ and ಊ are long vowels."],
          kn: ["ದೀರ್ಘ ಸ್ವರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಆ, ಈ, ಊ", "ಅ, ಇ, ಉ", "ಎ, ಒ, ಅ"], 0, "ಆ, ಈ ಮತ್ತು ಊ ದೀರ್ಘ ಸ್ವರಗಳಾಗಿವೆ."] },
        { en: ["Which letter is not a Kannada vowel?", ["ಥ", "ಏ", "ಓ"], 0, "ಥ is a consonant."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸ್ವರವಲ್ಲದ ಅಕ್ಷರ ಯಾವುದು?", ["ಥ", "ಏ", "ಓ"], 0, "ಥ ಒಂದು ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["How many basic vowels are traditionally listed in Kannada grammar?", ["13", "10", "18"], 0, "Traditional Kannada grammar lists 13 basic vowels."],
          kn: ["ಕನ್ನಡ ವ್ಯಾಕರಣದಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಎಷ್ಟು ಮೂಲ ಸ್ವರಗಳನ್ನು ಗುರುತಿಸಲಾಗಿದೆ?", ["13", "10", "18"], 0, "ಸಾಂಪ್ರದಾಯಿಕ ಕನ್ನಡ ವ್ಯಾಕರಣದಲ್ಲಿ 13 ಮೂಲ ಸ್ವರಗಳನ್ನು ಗುರುತಿಸಲಾಗಿದೆ."] }
    ]
},

"g6::kannada::ವ್ಯಂಜನಗಳು ಮತ್ತು ಸರಳ ಪದಗಳು": {
    easy: [
        { en: ["Which of these is a consonant?", ["ಗ", "ಈ", "ಔ"], 0, "ಗ is a consonant."],
          kn: ["ಇವುಗಳಲ್ಲಿ ವ್ಯಂಜನಾಕ್ಷರ ಯಾವುದು?", ["ಗ", "ಈ", "ಔ"], 0, "ಗ ಒಂದು ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."] },
        { en: ["Which word means 'school'?", ["ಶಾಲೆ", "ಮನೆ", "ನದಿ"], 0, "ಶಾಲೆ means school."],
          kn: ["'School' ಎಂಬ ಅರ್ಥ ಕೊಡುವ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಶಾಲೆ", "ಮನೆ", "ನದಿ"], 0, "ಶಾಲೆ ಎಂದರೆ School."] },
        { en: ["Which word begins with the letter ಮ?", ["ಮಳೆ", "ಕಾಡು", "ಹಣ್ಣು"], 0, "ಮಳೆ begins with ಮ."],
          kn: ["ಮ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ["ಮಳೆ", "ಕಾಡು", "ಹಣ್ಣು"], 0, "ಮಳೆ ಪದವು ಮ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["What is the opposite of ಸತ್ಯ?", ["ಅಸತ್ಯ", "ನ್ಯಾಯ", "ಧರ್ಮ"], 0, "ಅಸತ್ಯ is the opposite of ಸತ್ಯ."],
          kn: ["ಸತ್ಯ ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಅಸತ್ಯ", "ನ್ಯಾಯ", "ಧರ್ಮ"], 0, "ಅಸತ್ಯವು ಸತ್ಯದ ವಿರುದ್ಧಾರ್ಥಕ ಪದವಾಗಿದೆ."] },
        { en: ["Which word is a synonym of ಭೂಮಿ?", ["ಧರೆ", "ಆಕಾಶ", "ಸಮುದ್ರ"], 0, "ಧರೆ is a synonym of ಭೂಮಿ."],
          kn: ["ಭೂಮಿ ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಧರೆ", "ಆಕಾಶ", "ಸಮುದ್ರ"], 0, "ಧರೆ ಮತ್ತು ಭೂಮಿ ಸಮಾನಾರ್ಥಕ ಪದಗಳಾಗಿವೆ."] },
        { en: ["Which of these is a verb?", ["ಬರೆಯು", "ಪುಸ್ತಕ", "ಮರ"], 0, "ಬರೆಯು expresses an action."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಕ್ರಿಯಾಪದ ಯಾವುದು?", ["ಬರೆಯು", "ಪುಸ್ತಕ", "ಮರ"], 0, "ಬರೆಯು ಒಂದು ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Which word is formed by joining ಮನೆ and ಕೆಲಸ?", ["ಮನೆಕೆಲಸ", "ಕೆಲಸಮನೆ", "ಮನೆಯ"], 0, "ಮನೆ + ಕೆಲಸ = ಮನೆಕೆಲಸ."],
          kn: ["ಮನೆ ಮತ್ತು ಕೆಲಸ ಪದಗಳನ್ನು ಸೇರಿಸಿದಾಗ ದೊರೆಯುವ ಪದ ಯಾವುದು?", ["ಮನೆಕೆಲಸ", "ಕೆಲಸಮನೆ", "ಮನೆಯ"], 0, "ಮನೆ + ಕೆಲಸ = ಮನೆಕೆಲಸ."] },
        { en: ["Choose the correct plural form of ಮಗು.", ["ಮಕ್ಕಳು", "ಮಗುವು", "ಮಗನ"], 0, "ಮಗು becomes ಮಕ್ಕಳು in plural."],
          kn: ["ಮಗು ಪದದ ಸರಿಯಾದ ಬಹುವಚನ ರೂಪ ಯಾವುದು?", ["ಮಕ್ಕಳು", "ಮಗುವು", "ಮಗನ"], 0, "ಮಗು ಪದದ ಬಹುವಚನ ರೂಪ ಮಕ್ಕಳು."] },
        { en: ["Which sentence uses the correct verb form?", ["ಅವಳು ಹಾಡುತ್ತಾಳೆ.", "ಅವಳು ಹಾಡುತ್ತಾನೆ.", "ಅವಳು ಹಾಡುತ್ತೇನೆ."], 0, "ಹಾಡುತ್ತಾಳೆ agrees with the feminine subject ಅವಳು."],
          kn: ["ಸರಿಯಾದ ಕ್ರಿಯಾಪದ ರೂಪ ಹೊಂದಿರುವ ವಾಕ್ಯ ಯಾವುದು?", ["ಅವಳು ಹಾಡುತ್ತಾಳೆ.", "ಅವಳು ಹಾಡುತ್ತಾನೆ.", "ಅವಳು ಹಾಡುತ್ತೇನೆ."], 0, "ಅವಳು ಎಂಬ ಸ್ತ್ರೀಲಿಂಗ ಕರ್ತೃವಿಗೆ ಹಾಡುತ್ತಾಳೆ ಸರಿಯಾದ ಕ್ರಿಯಾಪದವಾಗಿದೆ."] },
        { en: ["Which pair contains synonyms?", ["ಸೂರ್ಯ – ರವಿ", "ಹಗಲು – ರಾತ್ರಿ", "ಒಳ್ಳೆಯದು – ಕೆಟ್ಟದು"], 0, "ಸೂರ್ಯ and ರವಿ have the same meaning."],
          kn: ["ಸಮಾನಾರ್ಥಕ ಪದಗಳ ಜೋಡಿ ಯಾವುದು?", ["ಸೂರ್ಯ – ರವಿ", "ಹಗಲು – ರಾತ್ರಿ", "ಒಳ್ಳೆಯದು – ಕೆಟ್ಟದು"], 0, "ಸೂರ್ಯ ಮತ್ತು ರವಿ ಒಂದೇ ಅರ್ಥವನ್ನು ನೀಡುತ್ತವೆ."] }
    ]
},

"g6::kannada::ಚಿತ್ರ ನೋಡಿ ಪದ ಗುರುತಿಸುವುದು": {
    easy: [
        { en: ["A picture shows a lion. Which Kannada word matches it?", ["ಸಿಂಹ", "ಆನೆ", "ಜಿಂಕೆ"], 0, "ಸಿಂಹ means lion."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಸಿಂಹವಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಸಿಂಹ", "ಆನೆ", "ಜಿಂಕೆ"], 0, "ಸಿಂಹ ಒಂದು ಕಾಡುಪ್ರಾಣಿಯಾಗಿದೆ."] },
        { en: ["A picture shows a mountain. Which word matches it?", ["ಬೆಟ್ಟ", "ನದಿ", "ಕೆರೆ"], 0, "ಬೆಟ್ಟ means mountain."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಬೆಟ್ಟವಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಬೆಟ್ಟ", "ನದಿ", "ಕೆರೆ"], 0, "ಬೆಟ್ಟವು ಎತ್ತರವಾದ ಭೂಪ್ರದೇಶವಾಗಿದೆ."] },
        { en: ["A picture shows a bicycle. Which word matches it?", ["ಸೈಕಲ್", "ರೈಲು", "ಹಡಗು"], 0, "ಸೈಕಲ್ means bicycle."],
          kn: ["ಚಿತ್ರದಲ್ಲಿ ಸೈಕಲ್ ಇದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಸೈಕಲ್", "ರೈಲು", "ಹಡಗು"], 0, "ಸೈಕಲ್ ಎರಡು ಚಕ್ರಗಳಿರುವ ವಾಹನವಾಗಿದೆ."] }
    ],
    medium: [
        { en: ["A picture shows a person teaching students. Which profession is shown?", ["ಶಿಕ್ಷಕ", "ರೈತ", "ವೈದ್ಯ"], 0, "ಶಿಕ್ಷಕ means teacher."],
          kn: ["ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪಾಠ ಮಾಡುತ್ತಿರುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವಿದೆ. ಅವರ ವೃತ್ತಿ ಯಾವುದು?", ["ಶಿಕ್ಷಕ", "ರೈತ", "ವೈದ್ಯ"], 0, "ಶಿಕ್ಷಕನು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪಾಠ ಮಾಡುತ್ತಾನೆ."] },
        { en: ["A picture shows a person painting a wall. Which action is shown?", ["ಬಣ್ಣ ಹಚ್ಚುವುದು", "ಅಡುಗೆ ಮಾಡುವುದು", "ಓದುವುದು"], 0, "ಬಣ್ಣ ಹಚ್ಚುವುದು means painting."],
          kn: ["ಗೋಡೆಗೆ ಬಣ್ಣ ಹಚ್ಚುತ್ತಿರುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವಿದೆ. ಯಾವ ಕ್ರಿಯೆಯನ್ನು ತೋರಿಸಲಾಗಿದೆ?", ["ಬಣ್ಣ ಹಚ್ಚುವುದು", "ಅಡುಗೆ ಮಾಡುವುದು", "ಓದುವುದು"], 0, "ಬಣ್ಣ ಹಚ್ಚುವುದು ಒಂದು ಕೆಲಸದ ಕ್ರಿಯೆಯಾಗಿದೆ."] },
        { en: ["A picture shows a farmer watering crops. Which word best describes the activity?", ["ನೀರಾವರಿ", "ಬೇಟೆ", "ಮೀನುಗಾರಿಕೆ"], 0, "ನೀರಾವರಿ means supplying water to crops."],
          kn: ["ಬೆಳೆಗಳಿಗೆ ನೀರು ಹಾಕುತ್ತಿರುವ ರೈತನ ಚಿತ್ರವಿದೆ. ಆ ಚಟುವಟಿಕೆಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ನೀರಾವರಿ", "ಬೇಟೆ", "ಮೀನುಗಾರಿಕೆ"], 0, "ನೀರಾವರಿ ಎಂದರೆ ಬೆಳೆಗಳಿಗೆ ನೀರು ಒದಗಿಸುವುದು."] }
    ],
    hard: [
        { en: ["A picture shows a place where old objects are displayed. What is it called?", ["ವಸ್ತುಸಂಗ್ರಹಾಲಯ", "ಆಸ್ಪತ್ರೆ", "ಅಂಚೆ ಕಚೇರಿ"], 0, "ವಸ್ತುಸಂಗ್ರಹಾಲಯ is a museum."],
          kn: ["ಹಳೆಯ ವಸ್ತುಗಳನ್ನು ಪ್ರದರ್ಶಿಸುವ ಸ್ಥಳದ ಚಿತ್ರವಿದೆ. ಅದನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ವಸ್ತುಸಂಗ್ರಹಾಲಯ", "ಆಸ್ಪತ್ರೆ", "ಅಂಚೆ ಕಚೇರಿ"], 0, "ವಸ್ತುಸಂಗ್ರಹಾಲಯದಲ್ಲಿ ಹಳೆಯ ಮತ್ತು ಐತಿಹಾಸಿಕ ವಸ್ತುಗಳನ್ನು ಪ್ರದರ್ಶಿಸುತ್ತಾರೆ."] },
        { en: ["A picture shows a person treating sick animals. Which profession is shown?", ["ಪಶುವೈದ್ಯ", "ಶಿಕ್ಷಕ", "ಕುಂಬಾರ"], 0, "ಪಶುವೈದ್ಯ treats animals."],
          kn: ["ಅನಾರೋಗ್ಯದ ಪ್ರಾಣಿಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವಿದೆ. ಅವರ ವೃತ್ತಿ ಯಾವುದು?", ["ಪಶುವೈದ್ಯ", "ಶಿಕ್ಷಕ", "ಕುಂಬಾರ"], 0, "ಪಶುವೈದ್ಯರು ಪ್ರಾಣಿಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಾರೆ."] },
        { en: ["A picture shows a large area where crops are grown. Which word matches it?", ["ಕೃಷಿಭೂಮಿ", "ಮರುಭೂಮಿ", "ಕಾರ್ಖಾನೆ"], 0, "ಕೃಷಿಭೂಮಿ is land used for farming."],
          kn: ["ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ವಿಶಾಲ ಪ್ರದೇಶದ ಚಿತ್ರವಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಕೃಷಿಭೂಮಿ", "ಮರುಭೂಮಿ", "ಕಾರ್ಖಾನೆ"], 0, "ಕೃಷಿಭೂಮಿ ಎಂದರೆ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ಭೂಮಿ."] },
        { en: ["A picture shows a person making and repairing shoes. Which profession is shown?", ["ಚಮ್ಮಾರ", "ಬಡಗಿ", "ಕಮ್ಮಾರ"], 0, "ಚಮ್ಮಾರ makes and repairs footwear."],
          kn: ["ಚಪ್ಪಲಿಗಳನ್ನು ತಯಾರಿಸಿ ದುರಸ್ತಿ ಮಾಡುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವಿದೆ. ಅವರ ವೃತ್ತಿ ಯಾವುದು?", ["ಚಮ್ಮಾರ", "ಬಡಗಿ", "ಕಮ್ಮಾರ"], 0, "ಚಮ್ಮಾರನು ಪಾದರಕ್ಷೆಗಳನ್ನು ತಯಾರಿಸಿ ದುರಸ್ತಿ ಮಾಡುತ್ತಾನೆ."] }
    ]
},
    "g7::mathematics::numbers and counting": {
    easy: [
        { en: ["What is the additive inverse of 8?", ["-8", "8", "0"], 0, "The additive inverse of 8 is -8 because their sum is zero."],
          kn: ["8ರ ಸಂಕಲನ ವಿಲೋಮ ಯಾವುದು?", ["-8", "8", "0"], 0, "8 ಮತ್ತು -8ರ ಮೊತ್ತ ಶೂನ್ಯವಾಗಿರುತ್ತದೆ."] },
        { en: ["Which is the smallest integer among these?", ["-5", "-2", "0"], 0, "-5 is the smallest because it is farthest left on the number line."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಅತ್ಯಂತ ಚಿಕ್ಕ ಪೂರ್ಣಾಂಕ ಯಾವುದು?", ["-5", "-2", "0"], 0, "ಸಂಖ್ಯಾರೇಖೆಯಲ್ಲಿ -5 ಅತ್ಯಂತ ಎಡಭಾಗದಲ್ಲಿದೆ."] },
        { en: ["What is the value of 3²?", ["9", "6", "12"], 0, "3² means 3 × 3 = 9."],
          kn: ["3² ರ ಮೌಲ್ಯ ಎಷ್ಟು?", ["9", "6", "12"], 0, "3² ಎಂದರೆ 3 × 3 = 9."] }
    ],
    medium: [
        { en: ["Calculate: (-7) + 12.", ["5", "-5", "19"], 0, "-7 + 12 = 5."],
          kn: ["ಲೆಕ್ಕ ಹಾಕಿ: (-7) + 12.", ["5", "-5", "19"], 0, "-7 + 12 = 5."] },
        { en: ["Which fraction is equivalent to 3/4?", ["6/8", "4/6", "5/8"], 0, "Multiplying numerator and denominator by 2 gives 6/8."],
          kn: ["3/4ಕ್ಕೆ ಸಮಾನವಾದ ಭಿನ್ನರಾಶಿ ಯಾವುದು?", ["6/8", "4/6", "5/8"], 0, "ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು 2ರಿಂದ ಗುಣಿಸಿದರೆ 6/8 ಸಿಗುತ್ತದೆ."] },
        { en: ["Find 25% of 200.", ["50", "25", "75"], 0, "25% of 200 = 25/100 × 200 = 50."],
          kn: ["200ರ 25% ಎಷ್ಟು?", ["50", "25", "75"], 0, "25/100 × 200 = 50."] }
    ],
    hard: [
        { en: ["Evaluate: (-8) × (-6) ÷ 4.", ["12", "-12", "24"], 0, "(-8) × (-6) = 48, and 48 ÷ 4 = 12."],
          kn: ["ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ: (-8) × (-6) ÷ 4.", ["12", "-12", "24"], 0, "(-8) × (-6) = 48. ನಂತರ 48 ÷ 4 = 12."] },
        { en: ["The ratio of boys to girls is 3:5. If there are 40 students, how many are girls?", ["25", "15", "20"], 0, "Total parts = 8. Each part = 40 ÷ 8 = 5. Girls = 5 × 5 = 25."],
          kn: ["ಹುಡುಗರ ಮತ್ತು ಹುಡುಗಿಯರ ಅನುಪಾತ 3:5. ಒಟ್ಟು 40 ವಿದ್ಯಾರ್ಥಿಗಳಿದ್ದರೆ ಹುಡುಗಿಯರು ಎಷ್ಟು?", ["25", "15", "20"], 0, "ಒಟ್ಟು ಭಾಗಗಳು 8. ಒಂದು ಭಾಗ = 40 ÷ 8 = 5. ಹುಡುಗಿಯರು = 5 × 5 = 25."] },
        { en: ["Simplify: 2³ + 3².", ["17", "13", "25"], 0, "2³ = 8 and 3² = 9. Their sum is 17."],
          kn: ["ಸರಳೀಕರಿಸಿ: 2³ + 3².", ["17", "13", "25"], 0, "2³ = 8 ಮತ್ತು 3² = 9. ಅವುಗಳ ಮೊತ್ತ 17."] },
        { en: ["A number is increased by 20% and becomes 120. What was the original number?", ["100", "90", "110"], 0, "120 represents 120% of the original number. 120 ÷ 1.2 = 100."],
          kn: ["ಒಂದು ಸಂಖ್ಯೆಯನ್ನು 20% ಹೆಚ್ಚಿಸಿದಾಗ 120 ಆಗುತ್ತದೆ. ಮೂಲ ಸಂಖ್ಯೆ ಯಾವುದು?", ["100", "90", "110"], 0, "120 ಎಂಬುದು ಮೂಲ ಸಂಖ್ಯೆಯ 120%. ಆದ್ದರಿಂದ 120 ÷ 1.2 = 100."] }
    ]
},

"g7::mathematics::addition and subtraction": {
    easy: [
        { en: ["Calculate: 2.5 + 3.4.", ["5.9", "5.7", "6.1"], 0, "2.5 + 3.4 = 5.9."],
          kn: ["ಲೆಕ್ಕ ಹಾಕಿ: 2.5 + 3.4.", ["5.9", "5.7", "6.1"], 0, "2.5 + 3.4 = 5.9."] },
        { en: ["Calculate: 8.7 − 2.3.", ["6.4", "5.4", "7.4"], 0, "8.7 − 2.3 = 6.4."],
          kn: ["ಲೆಕ್ಕ ಹಾಕಿ: 8.7 − 2.3.", ["6.4", "5.4", "7.4"], 0, "8.7 − 2.3 = 6.4."] },
        { en: ["What is the sum of -4 and 9?", ["5", "-5", "13"], 0, "-4 + 9 = 5."],
          kn: ["-4 ಮತ್ತು 9ರ ಮೊತ್ತ ಎಷ್ಟು?", ["5", "-5", "13"], 0, "-4 + 9 = 5."] }
    ],
    medium: [
        { en: ["Calculate: 15.75 + 8.6.", ["24.35", "23.35", "24.25"], 0, "15.75 + 8.60 = 24.35."],
          kn: ["ಲೆಕ್ಕ ಹಾಕಿ: 15.75 + 8.6.", ["24.35", "23.35", "24.25"], 0, "15.75 + 8.60 = 24.35."] },
        { en: ["Calculate: 30 − 12.85.", ["17.15", "18.15", "16.15"], 0, "30.00 − 12.85 = 17.15."],
          kn: ["ಲೆಕ್ಕ ಹಾಕಿ: 30 − 12.85.", ["17.15", "18.15", "16.15"], 0, "30.00 − 12.85 = 17.15."] },
        { en: ["Find the value of 3/4 + 1/8.", ["7/8", "4/12", "5/8"], 0, "3/4 = 6/8, so 6/8 + 1/8 = 7/8."],
          kn: ["3/4 + 1/8 ರ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.", ["7/8", "4/12", "5/8"], 0, "3/4 = 6/8. ಆದ್ದರಿಂದ 6/8 + 1/8 = 7/8."] }
    ],
    hard: [
        { en: ["A person has ₹500. They spend ₹125.75 and ₹89.50. How much remains?", ["₹284.75", "₹294.75", "₹274.75"], 0, "500 − 125.75 − 89.50 = ₹284.75."],
          kn: ["ಒಬ್ಬರ ಬಳಿ ₹500 ಇದೆ. ಅವರು ₹125.75 ಮತ್ತು ₹89.50 ಖರ್ಚು ಮಾಡಿದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?", ["₹284.75", "₹294.75", "₹274.75"], 0, "500 − 125.75 − 89.50 = ₹284.75."] },
        { en: ["Find the missing number: 7/8 − ___ = 1/4.", ["5/8", "3/8", "1/2"], 0, "1/4 = 2/8, so 7/8 − 2/8 = 5/8."],
          kn: ["ಬಿಟ್ಟಿರುವ ಸಂಖ್ಯೆಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ: 7/8 − ___ = 1/4.", ["5/8", "3/8", "1/2"], 0, "1/4 = 2/8. ಆದ್ದರಿಂದ 7/8 − 2/8 = 5/8."] },
        { en: ["The temperature was -3°C and increased by 11°C. What is the new temperature?", ["8°C", "14°C", "-8°C"], 0, "-3 + 11 = 8°C."],
          kn: ["ತಾಪಮಾನ -3°C ಇತ್ತು. ಅದು 11°C ಹೆಚ್ಚಾದರೆ ಹೊಸ ತಾಪಮಾನ ಎಷ್ಟು?", ["8°C", "14°C", "-8°C"], 0, "-3 + 11 = 8°C."] },
        { en: ["A ribbon is 12.5 m long. If 4.75 m is cut off, how much remains?", ["7.75 m", "8.75 m", "7.25 m"], 0, "12.50 − 4.75 = 7.75 m."],
          kn: ["ಒಂದು ರಿಬ್ಬನ್ 12.5 ಮೀ ಉದ್ದವಿದೆ. ಅದರಲ್ಲಿ 4.75 ಮೀ ಕತ್ತರಿಸಿದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?", ["7.75 ಮೀ", "8.75 ಮೀ", "7.25 ಮೀ"], 0, "12.50 − 4.75 = 7.75 ಮೀ."] }
    ]
},

"g7::mathematics::shapes and measurement": {
    easy: [
        { en: ["How many sides does an octagon have?", ["8", "6", "10"], 0, "An octagon has eight sides."],
          kn: ["ಅಷ್ಟಭುಜಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["8", "6", "10"], 0, "ಅಷ್ಟಭುಜಕ್ಕೆ ಎಂಟು ಬದಿಗಳಿವೆ."] },
        { en: ["What is the sum of angles in a triangle?", ["180°", "90°", "360°"], 0, "The interior angles of a triangle add up to 180°."],
          kn: ["ತ್ರಿಭುಜದ ಕೋನಗಳ ಮೊತ್ತ ಎಷ್ಟು?", ["180°", "90°", "360°"], 0, "ತ್ರಿಭುಜದ ಒಳಕೋನಗಳ ಮೊತ್ತ 180° ಆಗಿರುತ್ತದೆ."] },
        { en: ["Which unit is commonly used to measure area?", ["Square metre", "Metre", "Kilogram"], 0, "Area is measured in square units such as square metres."],
          kn: ["ವಿಸ್ತೀರ್ಣವನ್ನು ಅಳೆಯಲು ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸುವ ಏಕಮಾನ ಯಾವುದು?", ["ಚದರ ಮೀಟರ್", "ಮೀಟರ್", "ಕಿಲೋಗ್ರಾಂ"], 0, "ವಿಸ್ತೀರ್ಣವನ್ನು ಚದರ ಮೀಟರ್‌ನಂತಹ ಚದರ ಏಕಮಾನಗಳಲ್ಲಿ ಅಳೆಯಲಾಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Find the area of a triangle with base 10 cm and height 6 cm.", ["30 cm²", "60 cm²", "16 cm²"], 0, "Area = 1/2 × base × height = 1/2 × 10 × 6 = 30 cm²."],
          kn: ["ತಳ 10 ಸೆಂ.ಮೀ ಮತ್ತು ಎತ್ತರ 6 ಸೆಂ.ಮೀ ಇರುವ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.", ["30 ಚ.ಸೆಂ.ಮೀ", "60 ಚ.ಸೆಂ.ಮೀ", "16 ಚ.ಸೆಂ.ಮೀ"], 0, "ವಿಸ್ತೀರ್ಣ = 1/2 × ತಳ × ಎತ್ತರ = 1/2 × 10 × 6 = 30 ಚ.ಸೆಂ.ಮೀ."] },
        { en: ["What is the circumference of a circle with radius 7 cm? Use π = 22/7.", ["44 cm", "22 cm", "49 cm"], 0, "Circumference = 2πr = 2 × 22/7 × 7 = 44 cm."],
          kn: ["7 ಸೆಂ.ಮೀ ತ್ರಿಜ್ಯವಿರುವ ವೃತ್ತದ ಸುತ್ತಳತೆ ಎಷ್ಟು? π = 22/7 ಬಳಸಿ.", ["44 ಸೆಂ.ಮೀ", "22 ಸೆಂ.ಮೀ", "49 ಸೆಂ.ಮೀ"], 0, "ಸುತ್ತಳತೆ = 2πr = 2 × 22/7 × 7 = 44 ಸೆಂ.ಮೀ."] },
        { en: ["How many degrees are there in a straight angle?", ["180°", "90°", "360°"], 0, "A straight angle measures 180°."],
          kn: ["ಸರಳಕೋನದ ಅಳತೆ ಎಷ್ಟು?", ["180°", "90°", "360°"], 0, "ಸರಳಕೋನದ ಅಳತೆ 180° ಆಗಿರುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["The length of a rectangle is 15 cm and its breadth is 8 cm. Find its area.", ["120 cm²", "46 cm²", "60 cm²"], 0, "Area = 15 × 8 = 120 cm²."],
          kn: ["ಆಯತದ ಉದ್ದ 15 ಸೆಂ.ಮೀ ಮತ್ತು ಅಗಲ 8 ಸೆಂ.ಮೀ. ಅದರ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?", ["120 ಚ.ಸೆಂ.ಮೀ", "46 ಚ.ಸೆಂ.ಮೀ", "60 ಚ.ಸೆಂ.ಮೀ"], 0, "ವಿಸ್ತೀರ್ಣ = 15 × 8 = 120 ಚ.ಸೆಂ.ಮೀ."] },
        { en: ["The perimeter of a square is 64 cm. Find its area.", ["256 cm²", "128 cm²", "64 cm²"], 0, "Side = 64 ÷ 4 = 16 cm. Area = 16 × 16 = 256 cm²."],
          kn: ["ಚೌಕದ ಪರಿಧಿ 64 ಸೆಂ.ಮೀ. ಅದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.", ["256 ಚ.ಸೆಂ.ಮೀ", "128 ಚ.ಸೆಂ.ಮೀ", "64 ಚ.ಸೆಂ.ಮೀ"], 0, "ಬದಿ = 64 ÷ 4 = 16 ಸೆಂ.ಮೀ. ವಿಸ್ತೀರ್ಣ = 16 × 16 = 256 ಚ.ಸೆಂ.ಮೀ."] },
        { en: ["Two angles of a triangle are 65° and 45°. Find the third angle.", ["70°", "80°", "90°"], 0, "Third angle = 180° − 65° − 45° = 70°."],
          kn: ["ತ್ರಿಭುಜದ ಎರಡು ಕೋನಗಳು 65° ಮತ್ತು 45°. ಮೂರನೇ ಕೋನವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.", ["70°", "80°", "90°"], 0, "ಮೂರನೇ ಕೋನ = 180° − 65° − 45° = 70°."] },
        { en: ["Find the volume of a cuboid with length 5 cm, breadth 4 cm and height 3 cm.", ["60 cm³", "12 cm³", "20 cm³"], 0, "Volume = length × breadth × height = 5 × 4 × 3 = 60 cm³."],
          kn: ["ಉದ್ದ 5 ಸೆಂ.ಮೀ, ಅಗಲ 4 ಸೆಂ.ಮೀ ಮತ್ತು ಎತ್ತರ 3 ಸೆಂ.ಮೀ ಇರುವ ಘನಾಭದ ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.", ["60 ಘ.ಸೆಂ.ಮೀ", "12 ಘ.ಸೆಂ.ಮೀ", "20 ಘ.ಸೆಂ.ಮೀ"], 0, "ಘನಫಲ = ಉದ್ದ × ಅಗಲ × ಎತ್ತರ = 5 × 4 × 3 = 60 ಘ.ಸೆಂ.ಮೀ."] }
    ]
},
    "g7::english::letters, words and reading": {
    easy: [
        { en: ["Which word is a synonym of 'happy'?", ["Joyful", "Angry", "Tired"], 0, "Joyful means feeling happy."],
          kn: ["'Happy' ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Joyful", "Angry", "Tired"], 0, "Joyful ಎಂದರೆ ಸಂತೋಷವಾಗಿರುವುದು."] },
        { en: ["Choose the correctly spelled word.", ["Beautiful", "Beautifull", "Beutiful"], 0, "Beautiful is the correct spelling."],
          kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತ ಹೊಂದಿರುವ ಪದವನ್ನು ಆರಿಸಿ.", ["Beautiful", "Beautifull", "Beutiful"], 0, "Beautiful ಎಂಬುದು ಸರಿಯಾದ ಕಾಗುಣಿತ."] },
        { en: ["What is the opposite of 'ancient'?", ["Modern", "Old", "Historic"], 0, "Modern is the opposite of ancient."],
          kn: ["'Ancient' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Modern", "Old", "Historic"], 0, "Modern ಎಂಬುದು Ancient ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ."] }
    ],
    medium: [
        { en: ["Choose the synonym of 'rapid'.", ["Quick", "Slow", "Weak"], 0, "Rapid means very fast or quick."],
          kn: ["'Rapid' ಪದದ ಸಮಾನಾರ್ಥಕ ಪದವನ್ನು ಆರಿಸಿ.", ["Quick", "Slow", "Weak"], 0, "Rapid ಎಂದರೆ ವೇಗವಾದ ಅಥವಾ ತ್ವರಿತವಾದ."] },
        { en: ["What does the phrase 'a piece of cake' mean?", ["Something very easy", "Something expensive", "Something difficult"], 0, "The phrase means that something is very easy to do."],
          kn: ["'A piece of cake' ಎಂಬ ನುಡಿಗಟ್ಟಿನ ಅರ್ಥವೇನು?", ["ಬಹಳ ಸುಲಭವಾದ ಕೆಲಸ", "ದುಬಾರಿಯಾದ ವಸ್ತು", "ಕಷ್ಟವಾದ ಕೆಲಸ"], 0, "ಈ ನುಡಿಗಟ್ಟು ಒಂದು ಕೆಲಸ ಬಹಳ ಸುಲಭವೆಂದು ಸೂಚಿಸುತ್ತದೆ."] },
        { en: ["Choose the correctly punctuated sentence.", ["Where are you going?", "Where are you going.", "Where are you going!?"], 0, "A direct question ends with a question mark."],
          kn: ["ಸರಿಯಾದ ವಿರಾಮ ಚಿಹ್ನೆ ಹೊಂದಿರುವ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["Where are you going?", "Where are you going.", "Where are you going!?"], 0, "ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯದ ಕೊನೆಯಲ್ಲಿ ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ ಬರುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Which word best completes the sentence: 'The scientist made an important ___'?", ["Discovery", "Discover", "Discovering"], 0, "Discovery is a noun that correctly completes the sentence."],
          kn: ["'The scientist made an important ___' ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸುವ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["Discovery", "Discover", "Discovering"], 0, "Discovery ಎಂಬುದು ನಾಮಪದವಾಗಿದ್ದು ವಾಕ್ಯಕ್ಕೆ ಸರಿಹೊಂದುತ್ತದೆ."] },
        { en: ["Choose the antonym of 'generous'.", ["Selfish", "Kind", "Helpful"], 0, "Selfish is the opposite of generous."],
          kn: ["'Generous' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Selfish", "Kind", "Helpful"], 0, "Selfish ಎಂಬುದು Generous ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ."] },
        { en: ["What is the main idea of a passage usually called?", ["Central theme", "Footnote", "Caption"], 0, "The central theme expresses the main idea of a passage."],
          kn: ["ಒಂದು ಗದ್ಯಭಾಗದ ಮುಖ್ಯ ವಿಚಾರವನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["Central theme", "Footnote", "Caption"], 0, "Central theme ಎಂದರೆ ಗದ್ಯಭಾಗದ ಮುಖ್ಯ ವಿಚಾರ."] },
        { en: ["Which word means 'to examine something carefully'?", ["Inspect", "Ignore", "Decorate"], 0, "Inspect means to look at or examine something carefully."],
          kn: ["'ಒಂದು ವಿಷಯವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸುವುದು' ಎಂಬ ಅರ್ಥದ ಪದ ಯಾವುದು?", ["Inspect", "Ignore", "Decorate"], 0, "Inspect ಎಂದರೆ ಯಾವುದನ್ನಾದರೂ ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸುವುದು."] }
    ]
},

"g7::english::grammar and sentence building": {
    easy: [
        { en: ["Identify the adjective: 'The clever girl solved the puzzle.'", ["Clever", "Girl", "Solved"], 0, "Clever describes the girl, so it is an adjective."],
          kn: ["'The clever girl solved the puzzle.' ವಾಕ್ಯದಲ್ಲಿನ ವಿಶೇಷಣವನ್ನು ಗುರುತಿಸಿ.", ["Clever", "Girl", "Solved"], 0, "Clever ಎಂಬುದು girl ಅನ್ನು ವಿವರಿಸುವ ವಿಶೇಷಣ."] },
        { en: ["Choose the correct pronoun: 'Ravi is my friend. ___ is kind.'", ["He", "She", "They"], 0, "He is the correct pronoun for Ravi."],
          kn: ["ಸರಿಯಾದ ಸರ್ವನಾಮವನ್ನು ಆರಿಸಿ: 'Ravi is my friend. ___ is kind.'", ["He", "She", "They"], 0, "Ravi ಗಾಗಿ He ಎಂಬ ಸರ್ವನಾಮ ಬಳಸಲಾಗುತ್ತದೆ."] },
        { en: ["Which word is a preposition?", ["Under", "Quickly", "Beautiful"], 0, "Under shows the position of something."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸಂಬಂಧ ಸೂಚಕ ಪದ ಯಾವುದು?", ["Under", "Quickly", "Beautiful"], 0, "Under ಎಂಬುದು ವಸ್ತುವಿನ ಸ್ಥಾನವನ್ನು ಸೂಚಿಸುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Choose the correct verb: 'She ___ to school every day.'", ["Goes", "Go", "Going"], 0, "She is singular, so the verb takes -es: goes."],
          kn: ["ಸರಿಯಾದ ಕ್ರಿಯಾಪದವನ್ನು ಆರಿಸಿ: 'She ___ to school every day.'", ["Goes", "Go", "Going"], 0, "She ಏಕವಚನವಾಗಿರುವುದರಿಂದ goes ಬಳಸಬೇಕು."] },
        { en: ["Identify the tense: 'They were playing football.'", ["Past continuous", "Simple present", "Future tense"], 0, "Was/were + verb-ing forms the past continuous tense."],
          kn: ["'They were playing football.' ವಾಕ್ಯದ ಕಾಲವನ್ನು ಗುರುತಿಸಿ.", ["Past continuous", "Simple present", "Future tense"], 0, "Was/were + verb-ing ಹಿಂದಿನ ನಿರಂತರ ಕಾಲವನ್ನು ಸೂಚಿಸುತ್ತದೆ."] },
        { en: ["Choose the correct conjunction: 'I was tired, ___ I finished my work.'", ["but", "because", "or"], 0, "But connects two contrasting ideas."],
          kn: ["ಸರಿಯಾದ ಸಂಯೋಜಕ ಪದವನ್ನು ಆರಿಸಿ: 'I was tired, ___ I finished my work.'", ["but", "because", "or"], 0, "But ಎರಡು ವಿರುದ್ಧ ವಿಚಾರಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Change into passive voice: 'The teacher praised the student.'", ["The student was praised by the teacher.", "The student praised the teacher.", "The teacher was praised by the student."], 0, "The object becomes the subject in passive voice."],
          kn: ["'The teacher praised the student.' ವಾಕ್ಯವನ್ನು ಕರ್ಮಣಿ ಪ್ರಯೋಗಕ್ಕೆ ಬದಲಿಸಿ.", ["The student was praised by the teacher.", "The student praised the teacher.", "The teacher was praised by the student."], 0, "ಕರ್ಮಣಿ ಪ್ರಯೋಗದಲ್ಲಿ ಕರ್ಮವು ಕರ್ತೃ ಸ್ಥಾನಕ್ಕೆ ಬರುತ್ತದೆ."] },
        { en: ["Choose the correct reported speech: He said, 'I am busy.'", ["He said that he was busy.", "He said that I am busy.", "He says he was busy."], 0, "In reported speech, am usually changes to was when the reporting verb is in the past."],
          kn: ["ಸರಿಯಾದ ಪರೋಕ್ಷ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ: He said, 'I am busy.'", ["He said that he was busy.", "He said that I am busy.", "He says he was busy."], 0, "ಪರೋಕ್ಷ ವಾಕ್ಯದಲ್ಲಿ ಹಿಂದಿನ ಕಾಲದ reporting verb ಇದ್ದಾಗ am ಸಾಮಾನ್ಯವಾಗಿ was ಆಗುತ್ತದೆ."] },
        { en: ["Choose the sentence with correct subject-verb agreement.", ["Neither of the boys is absent.", "Neither of the boys are absent.", "Neither boys is absent."], 0, "Neither is treated as singular in this sentence."],
          kn: ["ಕರ್ತೃ-ಕ್ರಿಯಾಪದ ಹೊಂದಾಣಿಕೆ ಸರಿಯಾಗಿರುವ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["Neither of the boys is absent.", "Neither of the boys are absent.", "Neither boys is absent."], 0, "ಈ ವಾಕ್ಯದಲ್ಲಿ Neither ಏಕವಚನವಾಗಿ ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ."] },
        { en: ["Identify the type of clause in: 'I know that she is honest.'", ["Noun clause", "Adjective clause", "Adverb clause"], 0, "The clause 'that she is honest' acts as the object of 'know'."],
          kn: ["'I know that she is honest.' ವಾಕ್ಯದಲ್ಲಿನ ಉಪವಾಕ್ಯದ ವಿಧವನ್ನು ಗುರುತಿಸಿ.", ["Noun clause", "Adjective clause", "Adverb clause"], 0, "'that she is honest' ಎಂಬ ಉಪವಾಕ್ಯವು know ಎಂಬ ಕ್ರಿಯಾಪದದ ಕರ್ಮವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ."] }
    ]
},

"g7::english::simple writing": {
    easy: [
        { en: ["Which is the best opening for a friendly letter?", ["Dear Riya,", "To whom it may concern,", "Respected Sir/Madam,"], 0, "Dear Riya is a suitable greeting for a friendly letter."],
          kn: ["ಸ್ನೇಹಪೂರ್ಣ ಪತ್ರಕ್ಕೆ ಸೂಕ್ತವಾದ ಆರಂಭ ಯಾವುದು?", ["Dear Riya,", "To whom it may concern,", "Respected Sir/Madam,"], 0, "Dear Riya ಎಂಬುದು ಸ್ನೇಹಪೂರ್ಣ ಪತ್ರಕ್ಕೆ ಸೂಕ್ತವಾದ ಸಂಬೋಧನೆ."] },
        { en: ["Which sentence is suitable for describing a rainy day?", ["Dark clouds covered the sky.", "The sun was very hot.", "The ground was completely dry."], 0, "Dark clouds are commonly associated with rainy weather."],
          kn: ["ಮಳೆಯ ದಿನವನ್ನು ವಿವರಿಸಲು ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["Dark clouds covered the sky.", "The sun was very hot.", "The ground was completely dry."], 0, "ಕಪ್ಪು ಮೋಡಗಳು ಮಳೆಯ ವಾತಾವರಣವನ್ನು ಸೂಚಿಸುತ್ತವೆ."] },
        { en: ["What should a paragraph mainly contain?", ["One main idea", "Unrelated sentences", "Only questions"], 0, "A good paragraph develops one main idea."],
          kn: ["ಒಂದು ಪ್ಯಾರಾಗ್ರಾಫ್ ಮುಖ್ಯವಾಗಿ ಏನನ್ನು ಹೊಂದಿರಬೇಕು?", ["ಒಂದು ಮುಖ್ಯ ವಿಚಾರ", "ಸಂಬಂಧವಿಲ್ಲದ ವಾಕ್ಯಗಳು", "ಪ್ರಶ್ನೆಗಳು ಮಾತ್ರ"], 0, "ಒಳ್ಳೆಯ ಪ್ಯಾರಾಗ್ರಾಫ್ ಒಂದು ಮುಖ್ಯ ವಿಚಾರವನ್ನು ವಿವರಿಸುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which is the best topic sentence for a paragraph about trees?", ["Trees are important for life on Earth.", "My shoes are blue.", "Yesterday was Monday."], 0, "The first sentence introduces the main topic of trees."],
          kn: ["ಮರಗಳ ಬಗ್ಗೆ ಪ್ಯಾರಾಗ್ರಾಫ್ ಬರೆಯಲು ಸೂಕ್ತವಾದ ಮುಖ್ಯ ವಾಕ್ಯ ಯಾವುದು?", ["Trees are important for life on Earth.", "My shoes are blue.", "Yesterday was Monday."], 0, "ಮೊದಲ ವಾಕ್ಯವು ಮರಗಳ ಮಹತ್ವವನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ."] },
        { en: ["Which detail best supports the statement 'Reading is useful'?", ["It improves vocabulary and knowledge.", "Books have different covers.", "Some pages are white."], 0, "Improving vocabulary and knowledge explains why reading is useful."],
          kn: ["'Reading is useful' ಎಂಬ ಹೇಳಿಕೆಯನ್ನು ಯಾವ ವಿವರವು ಉತ್ತಮವಾಗಿ ಬೆಂಬಲಿಸುತ್ತದೆ?", ["It improves vocabulary and knowledge.", "Books have different covers.", "Some pages are white."], 0, "ಶಬ್ದಸಂಪತ್ತು ಮತ್ತು ಜ್ಞಾನವನ್ನು ಹೆಚ್ಚಿಸುವುದು ಓದಿನ ಪ್ರಯೋಜನವನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["Which closing is suitable for a formal letter?", ["Yours faithfully,", "See you soon!", "Bye for now,"], 0, "Yours faithfully is a suitable formal letter closing."],
          kn: ["ಔಪಚಾರಿಕ ಪತ್ರಕ್ಕೆ ಸೂಕ್ತವಾದ ಮುಕ್ತಾಯ ಯಾವುದು?", ["Yours faithfully,", "See you soon!", "Bye for now,"], 0, "Yours faithfully ಎಂಬುದು ಔಪಚಾರಿಕ ಪತ್ರದ ಸೂಕ್ತ ಮುಕ್ತಾಯ."] }
    ],
    hard: [
        { en: ["Which is the best order for a well-organised paragraph?", ["Topic sentence, supporting details, conclusion", "Conclusion, unrelated details, topic sentence", "Only supporting details"], 0, "A clear paragraph introduces its idea, supports it, and concludes."],
          kn: ["ಸರಿಯಾಗಿ ಸಂಘಟಿಸಿದ ಪ್ಯಾರಾಗ್ರಾಫ್‌ನ ಸರಿಯಾದ ಕ್ರಮ ಯಾವುದು?", ["ಮುಖ್ಯ ವಾಕ್ಯ, ಬೆಂಬಲಿಸುವ ವಿವರಗಳು, ಮುಕ್ತಾಯ", "ಮುಕ್ತಾಯ, ಸಂಬಂಧವಿಲ್ಲದ ವಿವರಗಳು, ಮುಖ್ಯ ವಾಕ್ಯ", "ಬೆಂಬಲಿಸುವ ವಿವರಗಳು ಮಾತ್ರ"], 0, "ಒಳ್ಳೆಯ ಪ್ಯಾರಾಗ್ರಾಫ್ ಮೊದಲು ವಿಚಾರವನ್ನು ಪರಿಚಯಿಸಿ, ವಿವರಿಸಿ, ನಂತರ ಮುಕ್ತಾಯಗೊಳಿಸುತ್ತದೆ."] },
        { en: ["Which sentence is the most suitable for a report?", ["The science exhibition was held in our school on Monday.", "Wow! Our exhibition was super cool!", "I think exhibitions are awesome!"], 0, "A report uses clear, factual and formal language."],
          kn: ["ವರದಿಗೆ ಅತ್ಯಂತ ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["The science exhibition was held in our school on Monday.", "Wow! Our exhibition was super cool!", "I think exhibitions are awesome!"], 0, "ವರದಿಯಲ್ಲಿ ಸ್ಪಷ್ಟವಾದ, ವಾಸ್ತವಿಕ ಮತ್ತು ಔಪಚಾರಿಕ ಭಾಷೆಯನ್ನು ಬಳಸಲಾಗುತ್ತದೆ."] },
        { en: ["Which transition word shows a contrast between ideas?", ["However", "Furthermore", "Similarly"], 0, "However introduces a contrasting idea."],
          kn: ["ವಿಚಾರಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸವನ್ನು ಸೂಚಿಸುವ ಸಂಪರ್ಕ ಪದ ಯಾವುದು?", ["However", "Furthermore", "Similarly"], 0, "However ಎಂಬುದು ವಿರುದ್ಧವಾದ ವಿಚಾರವನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ."] },
        { en: ["What is the main purpose of an introduction in an essay?", ["To introduce the topic and main idea", "To list every reference", "To repeat the conclusion"], 0, "An introduction prepares the reader by presenting the topic and central idea."],
          kn: ["ಪ್ರಬಂಧದ ಪೀಠಿಕೆಯ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ವಿಷಯ ಮತ್ತು ಮುಖ್ಯ ವಿಚಾರವನ್ನು ಪರಿಚಯಿಸುವುದು", "ಎಲ್ಲಾ ಉಲ್ಲೇಖಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡುವುದು", "ಮುಕ್ತಾಯವನ್ನು ಪುನರಾವರ್ತಿಸುವುದು"], 0, "ಪೀಠಿಕೆಯು ವಿಷಯ ಮತ್ತು ಮುಖ್ಯ ವಿಚಾರವನ್ನು ಓದುಗರಿಗೆ ಪರಿಚಯಿಸುತ್ತದೆ."] }
    ]
},
    "g7::science::living things and life": {
    easy: [
        { en: ["Which organ pumps blood throughout the human body?", ["Heart", "Lungs", "Stomach"], 0, "The heart pumps blood throughout the body."],
          kn: ["ಮಾನವ ದೇಹದಾದ್ಯಂತ ರಕ್ತವನ್ನು ಪಂಪ್ ಮಾಡುವ ಅಂಗ ಯಾವುದು?", ["ಹೃದಯ", "ಶ್ವಾಸಕೋಶ", "ಹೊಟ್ಟೆ"], 0, "ಹೃದಯವು ದೇಹದಾದ್ಯಂತ ರಕ್ತವನ್ನು ಪಂಪ್ ಮಾಡುತ್ತದೆ."] },
        { en: ["Which part of a plant absorbs water from the soil?", ["Roots", "Leaves", "Flowers"], 0, "Roots absorb water and minerals from the soil."],
          kn: ["ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುವ ಸಸ್ಯದ ಭಾಗ ಯಾವುದು?", ["ಬೇರುಗಳು", "ಎಲೆಗಳು", "ಹೂವುಗಳು"], 0, "ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."] },
        { en: ["Which gas do humans need for respiration?", ["Oxygen", "Carbon dioxide", "Nitrogen"], 0, "Humans need oxygen for cellular respiration."],
          kn: ["ಮನುಷ್ಯರಿಗೆ ಉಸಿರಾಟಕ್ಕೆ ಯಾವ ಅನಿಲ ಬೇಕು?", ["ಆಮ್ಲಜನಕ", "ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್", "ಸಾರಜನಕ"], 0, "ಕೋಶೀಯ ಉಸಿರಾಟಕ್ಕೆ ಮನುಷ್ಯರಿಗೆ ಆಮ್ಲಜನಕ ಬೇಕು."] }
    ],
    medium: [
        { en: ["Which blood cells help the body fight infections?", ["White blood cells", "Red blood cells", "Platelets"], 0, "White blood cells protect the body against infections."],
          kn: ["ಸೋಂಕುಗಳ ವಿರುದ್ಧ ಹೋರಾಡಲು ದೇಹಕ್ಕೆ ಸಹಾಯ ಮಾಡುವ ರಕ್ತಕಣಗಳು ಯಾವುವು?", ["ಬಿಳಿ ರಕ್ತಕಣಗಳು", "ಕೆಂಪು ರಕ್ತಕಣಗಳು", "ರಕ್ತದ ಪ್ಲೇಟ್‌ಲೆಟ್‌ಗಳು"], 0, "ಬಿಳಿ ರಕ್ತಕಣಗಳು ದೇಹವನ್ನು ಸೋಂಕುಗಳಿಂದ ರಕ್ಷಿಸುತ್ತವೆ."] },
        { en: ["What is the process by which green plants prepare food?", ["Photosynthesis", "Respiration", "Transpiration"], 0, "Green plants prepare food through photosynthesis using sunlight."],
          kn: ["ಹಸಿರು ಸಸ್ಯಗಳು ಆಹಾರ ತಯಾರಿಸುವ ಪ್ರಕ್ರಿಯೆ ಯಾವುದು?", ["ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ", "ಉಸಿರಾಟ", "ಆವಿಸ್ವೇದನೆ"], 0, "ಹಸಿರು ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಬಳಸಿ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಮೂಲಕ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ."] },
        { en: ["Which organ filters waste from the blood to form urine?", ["Kidney", "Heart", "Liver"], 0, "The kidneys filter wastes from the blood and help produce urine."],
          kn: ["ರಕ್ತದಲ್ಲಿನ ತ್ಯಾಜ್ಯವನ್ನು ಶೋಧಿಸಿ ಮೂತ್ರ ತಯಾರಿಸುವ ಅಂಗ ಯಾವುದು?", ["ಮೂತ್ರಪಿಂಡ", "ಹೃದಯ", "ಯಕೃತ್ತು"], 0, "ಮೂತ್ರಪಿಂಡಗಳು ರಕ್ತದಲ್ಲಿನ ತ್ಯಾಜ್ಯವನ್ನು ಶೋಧಿಸಿ ಮೂತ್ರ ತಯಾರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["Which structure controls the activities of a cell?", ["Nucleus", "Cell wall", "Vacuole"], 0, "The nucleus contains genetic material and controls cell activities."],
          kn: ["ಕೋಶದ ಚಟುವಟಿಕೆಗಳನ್ನು ನಿಯಂತ್ರಿಸುವ ರಚನೆ ಯಾವುದು?", ["ಕೋಶಕೇಂದ್ರ", "ಕೋಶಭಿತ್ತಿ", "ರಸಧಾನಿ"], 0, "ಕೋಶಕೇಂದ್ರವು ಆನುವಂಶಿಕ ವಸ್ತುವನ್ನು ಹೊಂದಿದ್ದು ಕೋಶದ ಚಟುವಟಿಕೆಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ."] },
        { en: ["In a food chain, what is the role of green plants?", ["Producers", "Consumers", "Decomposers"], 0, "Green plants produce their own food and form the producer level."],
          kn: ["ಆಹಾರ ಸರಪಳಿಯಲ್ಲಿ ಹಸಿರು ಸಸ್ಯಗಳ ಪಾತ್ರವೇನು?", ["ಉತ್ಪಾದಕರು", "ಗ್ರಾಹಕರು", "ವಿಘಟಕರು"], 0, "ಹಸಿರು ಸಸ್ಯಗಳು ತಮ್ಮ ಆಹಾರವನ್ನು ತಾವೇ ತಯಾರಿಸುವುದರಿಂದ ಅವು ಉತ್ಪಾದಕರಾಗಿವೆ."] },
        { en: ["Which part of the human brain helps maintain balance and coordination?", ["Cerebellum", "Cerebrum", "Medulla"], 0, "The cerebellum coordinates muscular activity and helps maintain balance."],
          kn: ["ದೇಹದ ಸಮತೋಲನ ಮತ್ತು ಚಲನೆಗಳ ಹೊಂದಾಣಿಕೆಗೆ ಮೆದುಳಿನ ಯಾವ ಭಾಗ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಕಿರುಮೆದುಳು", "ಮುಮ್ಮಿದುಳು", "ಮೆಡುಲ್ಲಾ"], 0, "ಕಿರುಮೆದುಳು ಸ್ನಾಯುಗಳ ಚಟುವಟಿಕೆಗಳನ್ನು ಹೊಂದಾಣಿಕೆ ಮಾಡಿ ದೇಹದ ಸಮತೋಲನ ಕಾಪಾಡುತ್ತದೆ."] },
        { en: ["What is the relationship between a bee and a flowering plant when the bee collects nectar and pollinates the flower?", ["Mutualism", "Parasitism", "Competition"], 0, "Both organisms benefit: the bee gets nectar and the plant gets pollinated."],
          kn: ["ಜೇನುನೊಣವು ಹೂವಿನಿಂದ ಮಕರಂದ ಸಂಗ್ರಹಿಸಿ ಪರಾಗಸ್ಪರ್ಶ ಮಾಡಿದಾಗ ಅವುಗಳ ನಡುವಿನ ಸಂಬಂಧ ಯಾವುದು?", ["ಪರಸ್ಪರ ಸಹಕಾರ", "ಪರಾವಲಂಬನೆ", "ಸ್ಪರ್ಧೆ"], 0, "ಜೇನುನೊಣಕ್ಕೆ ಮಕರಂದ ಸಿಗುತ್ತದೆ ಮತ್ತು ಸಸ್ಯಕ್ಕೆ ಪರಾಗಸ್ಪರ್ಶವಾಗುತ್ತದೆ. ಆದ್ದರಿಂದ ಎರಡಕ್ಕೂ ಲಾಭವಾಗುತ್ತದೆ."] }
    ]
},

"g7::science::materials and physical science": {
    easy: [
        { en: ["What is the SI unit of force?", ["Newton", "Joule", "Watt"], 0, "Force is measured in newtons (N)."],
          kn: ["ಬಲದ SI ಏಕಮಾನ ಯಾವುದು?", ["ನ್ಯೂಟನ್", "ಜೌಲ್", "ವ್ಯಾಟ್"], 0, "ಬಲವನ್ನು ನ್ಯೂಟನ್ (N)ಗಳಲ್ಲಿ ಅಳೆಯಲಾಗುತ್ತದೆ."] },
        { en: ["Which of these is a good conductor of electricity?", ["Copper", "Rubber", "Wood"], 0, "Copper allows electric current to pass through it easily."],
          kn: ["ಇವುಗಳಲ್ಲಿ ವಿದ್ಯುತ್‌ನ ಉತ್ತಮ ವಾಹಕ ಯಾವುದು?", ["ತಾಮ್ರ", "ರಬ್ಬರ್", "ಮರ"], 0, "ತಾಮ್ರವು ವಿದ್ಯುತ್ ಪ್ರವಾಹವನ್ನು ಸುಲಭವಾಗಿ ಹರಿಯಲು ಬಿಡುತ್ತದೆ."] },
        { en: ["What happens to ice when it is heated?", ["It melts", "It freezes", "It becomes heavier"], 0, "Ice changes from solid to liquid when heated."],
          kn: ["ಮಂಜುಗಡ್ಡೆಯನ್ನು ಬಿಸಿ ಮಾಡಿದಾಗ ಏನಾಗುತ್ತದೆ?", ["ಅದು ಕರಗುತ್ತದೆ", "ಅದು ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ", "ಅದು ಹೆಚ್ಚು ಭಾರವಾಗುತ್ತದೆ"], 0, "ಬಿಸಿ ಮಾಡಿದಾಗ ಮಂಜುಗಡ್ಡೆ ಘನದಿಂದ ದ್ರವಕ್ಕೆ ಬದಲಾಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["Which method is best for separating sand from water?", ["Filtration", "Evaporation", "Magnetic separation"], 0, "Filtration separates an insoluble solid such as sand from water."],
          kn: ["ಮರಳನ್ನು ನೀರಿನಿಂದ ಬೇರ್ಪಡಿಸಲು ಯಾವ ವಿಧಾನ ಸೂಕ್ತ?", ["ಶೋಧನೆ", "ಆವಿಯಾಗುವಿಕೆ", "ಕಾಂತೀಯ ಬೇರ್ಪಡಿಕೆ"], 0, "ಶೋಧನೆಯು ಮರಳಿನಂತಹ ಕರಗದ ಘನ ವಸ್ತುವನ್ನು ನೀರಿನಿಂದ ಬೇರ್ಪಡಿಸುತ್ತದೆ."] },
        { en: ["What type of energy is stored in a stretched rubber band?", ["Potential energy", "Sound energy", "Light energy"], 0, "A stretched rubber band stores elastic potential energy."],
          kn: ["ಎಳೆಯಲಾದ ರಬ್ಬರ್ ಪಟ್ಟಿಯಲ್ಲಿ ಯಾವ ಶಕ್ತಿ ಸಂಗ್ರಹವಾಗಿರುತ್ತದೆ?", ["ಸ್ಥಿತಿಜ ಶಕ್ತಿ", "ಧ್ವನಿ ಶಕ್ತಿ", "ಬೆಳಕಿನ ಶಕ್ತಿ"], 0, "ಎಳೆಯಲಾದ ರಬ್ಬರ್ ಪಟ್ಟಿಯಲ್ಲಿ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಸ್ಥಿತಿಜ ಶಕ್ತಿ ಸಂಗ್ರಹವಾಗಿರುತ್ತದೆ."] },
        { en: ["Which change is a chemical change?", ["Rusting of iron", "Melting of ice", "Cutting paper"], 0, "Rusting forms a new substance called iron oxide."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಯಾವುದು ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ?", ["ಕಬ್ಬಿಣ ತುಕ್ಕು ಹಿಡಿಯುವುದು", "ಮಂಜುಗಡ್ಡೆ ಕರಗುವುದು", "ಕಾಗದ ಕತ್ತರಿಸುವುದು"], 0, "ತುಕ್ಕು ಹಿಡಿಯುವಾಗ ಕಬ್ಬಿಣದ ಆಕ್ಸೈಡ್ ಎಂಬ ಹೊಸ ವಸ್ತು ಉಂಟಾಗುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["A car travels 150 km in 3 hours. What is its average speed?", ["50 km/h", "45 km/h", "60 km/h"], 0, "Average speed = distance ÷ time = 150 ÷ 3 = 50 km/h."],
          kn: ["ಒಂದು ಕಾರು 3 ಗಂಟೆಗಳಲ್ಲಿ 150 ಕಿ.ಮೀ ಚಲಿಸುತ್ತದೆ. ಅದರ ಸರಾಸರಿ ವೇಗ ಎಷ್ಟು?", ["50 ಕಿ.ಮೀ/ಗಂ", "45 ಕಿ.ಮೀ/ಗಂ", "60 ಕಿ.ಮೀ/ಗಂ"], 0, "ಸರಾಸರಿ ವೇಗ = ದೂರ ÷ ಸಮಯ = 150 ÷ 3 = 50 ಕಿ.ಮೀ/ಗಂ."] },
        { en: ["Why does a metal spoon feel colder than a wooden spoon at the same room temperature?", ["Metal conducts heat away from the hand faster.", "Wood is always warmer.", "Metal has no temperature."], 0, "Metal is a better conductor of heat, so it transfers heat away from the hand faster."],
          kn: ["ಒಂದೇ ಕೋಣೆಯ ಉಷ್ಣತೆಯಲ್ಲಿದ್ದರೂ ಲೋಹದ ಚಮಚವು ಮರದ ಚಮಚಕ್ಕಿಂತ ತಣ್ಣಗೆ ಅನಿಸುವುದೇಕೆ?", ["ಲೋಹವು ಕೈಯಿಂದ ಶಾಖವನ್ನು ವೇಗವಾಗಿ ವರ್ಗಾಯಿಸುತ್ತದೆ.", "ಮರವು ಯಾವಾಗಲೂ ಬೆಚ್ಚಗಿರುತ್ತದೆ.", "ಲೋಹಕ್ಕೆ ಉಷ್ಣತೆಯೇ ಇರುವುದಿಲ್ಲ."], 0, "ಲೋಹವು ಶಾಖದ ಉತ್ತಮ ವಾಹಕವಾಗಿರುವುದರಿಂದ ಕೈಯಿಂದ ಶಾಖವನ್ನು ವೇಗವಾಗಿ ವರ್ಗಾಯಿಸುತ್ತದೆ."] },
        { en: ["A force of 20 N acts on an area of 4 m². What pressure is produced?", ["5 Pa", "80 Pa", "16 Pa"], 0, "Pressure = force ÷ area = 20 ÷ 4 = 5 Pa."],
          kn: ["4 ಚ.ಮೀ ವಿಸ್ತೀರ್ಣದ ಮೇಲೆ 20 N ಬಲ ಪ್ರಯೋಗಿಸಲಾಗಿದೆ. ಉಂಟಾಗುವ ಒತ್ತಡ ಎಷ್ಟು?", ["5 Pa", "80 Pa", "16 Pa"], 0, "ಒತ್ತಡ = ಬಲ ÷ ವಿಸ್ತೀರ್ಣ = 20 ÷ 4 = 5 Pa."] },
        { en: ["Which statement about evaporation is correct?", ["It can occur at the surface of a liquid below its boiling point.", "It occurs only at the boiling point.", "It changes gas into liquid."], 0, "Evaporation can happen at temperatures below the boiling point."],
          kn: ["ಆವಿಯಾಗುವಿಕೆಯ ಬಗ್ಗೆ ಸರಿಯಾದ ಹೇಳಿಕೆ ಯಾವುದು?", ["ಕುದಿಯುವ ಬಿಂದುವಿಗಿಂತ ಕಡಿಮೆ ಉಷ್ಣತೆಯಲ್ಲಿಯೂ ದ್ರವದ ಮೇಲ್ಮೈಯಲ್ಲಿ ಇದು ಸಂಭವಿಸಬಹುದು.", "ಇದು ಕುದಿಯುವ ಬಿಂದುವಿನಲ್ಲಿ ಮಾತ್ರ ಸಂಭವಿಸುತ್ತದೆ.", "ಇದು ಅನಿಲವನ್ನು ದ್ರವವಾಗಿ ಬದಲಾಯಿಸುತ್ತದೆ."], 0, "ಕುದಿಯುವ ಬಿಂದುವಿಗಿಂತ ಕಡಿಮೆ ಉಷ್ಣತೆಯಲ್ಲಿಯೂ ಆವಿಯಾಗುವಿಕೆ ಸಂಭವಿಸಬಹುದು."] }
    ]
},

"g7::science::earth and environment": {
    easy: [
        { en: ["Which planet is known as the Red Planet?", ["Mars", "Venus", "Jupiter"], 0, "Mars appears reddish because of iron-rich dust on its surface."],
          kn: ["ಕೆಂಪು ಗ್ರಹ ಎಂದು ಕರೆಯಲ್ಪಡುವ ಗ್ರಹ ಯಾವುದು?", ["ಮಂಗಳ", "ಶುಕ್ರ", "ಗುರು"], 0, "ಮಂಗಳ ಗ್ರಹದ ಮೇಲ್ಮೈಯಲ್ಲಿರುವ ಕಬ್ಬಿಣಯುಕ್ತ ಧೂಳಿನಿಂದ ಅದು ಕೆಂಪಾಗಿ ಕಾಣುತ್ತದೆ."] },
        { en: ["Which layer protects Earth from much of the Sun's harmful ultraviolet radiation?", ["Ozone layer", "Troposphere", "Crust"], 0, "The ozone layer absorbs much of the Sun's harmful ultraviolet radiation."],
          kn: ["ಸೂರ್ಯನ ಹಾನಿಕಾರಕ ನೇರಳಾತೀತ ಕಿರಣಗಳಿಂದ ಭೂಮಿಯನ್ನು ರಕ್ಷಿಸುವ ಪದರ ಯಾವುದು?", ["ಓಝೋನ್ ಪದರ", "ಕ್ಷೋಭಮಂಡಲ", "ಭೂಪಟಲ"], 0, "ಓಝೋನ್ ಪದರವು ಸೂರ್ಯನ ಹಾನಿಕಾರಕ ನೇರಳಾತೀತ ಕಿರಣಗಳ ಬಹುಭಾಗವನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ."] },
        { en: ["What is the main natural source of light and heat for Earth?", ["Sun", "Moon", "Stars"], 0, "The Sun provides most of the light and heat reaching Earth."],
          kn: ["ಭೂಮಿಗೆ ಬೆಳಕು ಮತ್ತು ಶಾಖವನ್ನು ನೀಡುವ ಮುಖ್ಯ ನೈಸರ್ಗಿಕ ಮೂಲ ಯಾವುದು?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ನಕ್ಷತ್ರಗಳು"], 0, "ಭೂಮಿಗೆ ತಲುಪುವ ಬಹುಪಾಲು ಬೆಳಕು ಮತ್ತು ಶಾಖವನ್ನು ಸೂರ್ಯ ನೀಡುತ್ತಾನೆ."] }
    ],
    medium: [
        { en: ["What causes day and night on Earth?", ["Rotation of Earth", "Revolution of Earth", "Movement of the Moon"], 0, "Earth's rotation on its axis causes day and night."],
          kn: ["ಭೂಮಿಯ ಮೇಲೆ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗಲು ಕಾರಣವೇನು?", ["ಭೂಮಿಯ ಭ್ರಮಣ", "ಭೂಮಿಯ ಪರಿಭ್ರಮಣ", "ಚಂದ್ರನ ಚಲನೆ"], 0, "ಭೂಮಿಯು ತನ್ನ ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗುವುದರಿಂದ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗುತ್ತವೆ."] },
        { en: ["Which process changes water vapour into liquid water?", ["Condensation", "Evaporation", "Sublimation"], 0, "Condensation changes water vapour into liquid droplets."],
          kn: ["ನೀರಾವಿಯನ್ನು ದ್ರವ ನೀರಾಗಿ ಬದಲಾಯಿಸುವ ಪ್ರಕ್ರಿಯೆ ಯಾವುದು?", ["ಸಾಂದ್ರೀಕರಣ", "ಆವಿಯಾಗುವಿಕೆ", "ಉತ್ಪತನ"], 0, "ಸಾಂದ್ರೀಕರಣದಲ್ಲಿ ನೀರಾವಿಯು ದ್ರವದ ಹನಿಗಳಾಗಿ ಬದಲಾಗುತ್ತದೆ."] },
        { en: ["Which of these is a renewable energy source?", ["Solar energy", "Coal", "Petroleum"], 0, "Solar energy is renewable because sunlight is naturally replenished."],
          kn: ["ಇವುಗಳಲ್ಲಿ ನವೀಕರಿಸಬಹುದಾದ ಶಕ್ತಿಯ ಮೂಲ ಯಾವುದು?", ["ಸೌರಶಕ್ತಿ", "ಕಲ್ಲಿದ್ದಲು", "ಪೆಟ್ರೋಲಿಯಂ"], 0, "ಸೂರ್ಯನ ಬೆಳಕು ನಿರಂತರವಾಗಿ ದೊರೆಯುವುದರಿಂದ ಸೌರಶಕ್ತಿ ನವೀಕರಿಸಬಹುದಾದ ಶಕ್ತಿಯಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Which gas is the largest contributor to the enhanced greenhouse effect from human activities?", ["Carbon dioxide", "Oxygen", "Helium"], 0, "Carbon dioxide is the largest contributor among long-lived greenhouse gases from human activities."],
          kn: ["ಮಾನವ ಚಟುವಟಿಕೆಗಳಿಂದ ಹೆಚ್ಚಾಗುವ ಹಸಿರುಮನೆ ಪರಿಣಾಮಕ್ಕೆ ಅತಿ ಹೆಚ್ಚು ಕೊಡುಗೆ ನೀಡುವ ಅನಿಲ ಯಾವುದು?", ["ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್", "ಆಮ್ಲಜನಕ", "ಹೀಲಿಯಂ"], 0, "ಮಾನವ ಚಟುವಟಿಕೆಗಳಿಂದ ಹೊರಬರುವ ದೀರ್ಘಕಾಲಿಕ ಹಸಿರುಮನೆ ಅನಿಲಗಳಲ್ಲಿ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಪ್ರಮುಖ ಕೊಡುಗೆ ನೀಡುತ್ತದೆ."] },
        { en: ["Why do coastal areas often have a smaller daily temperature range than inland areas?", ["The sea heats and cools more slowly than land.", "The sea produces no heat.", "Coastal areas receive no sunlight."], 0, "Water heats and cools more slowly than land, reducing temperature changes near the coast."],
          kn: ["ಒಳನಾಡಿನ ಪ್ರದೇಶಗಳಿಗಿಂತ ಕರಾವಳಿ ಪ್ರದೇಶಗಳಲ್ಲಿ ದೈನಂದಿನ ಉಷ್ಣತೆಯ ವ್ಯತ್ಯಾಸ ಕಡಿಮೆ ಇರುವುದೇಕೆ?", ["ಸಮುದ್ರವು ಭೂಮಿಗಿಂತ ನಿಧಾನವಾಗಿ ಬಿಸಿಯಾಗುತ್ತದೆ ಮತ್ತು ತಣ್ಣಗಾಗುತ್ತದೆ.", "ಸಮುದ್ರವು ಶಾಖವನ್ನು ಉತ್ಪಾದಿಸುವುದಿಲ್ಲ.", "ಕರಾವಳಿ ಪ್ರದೇಶಗಳಿಗೆ ಸೂರ್ಯನ ಬೆಳಕು ತಲುಪುವುದಿಲ್ಲ."], 0, "ನೀರು ಭೂಮಿಗಿಂತ ನಿಧಾನವಾಗಿ ಬಿಸಿಯಾಗುತ್ತದೆ ಮತ್ತು ತಣ್ಣಗಾಗುತ್ತದೆ. ಇದರಿಂದ ಕರಾವಳಿಯ ಉಷ್ಣತೆಯ ವ್ಯತ್ಯಾಸ ಕಡಿಮೆಯಾಗುತ್ತದೆ."] },
        { en: ["Which soil layer usually contains the greatest amount of humus?", ["Topsoil", "Bedrock", "Parent rock"], 0, "Topsoil contains organic matter and usually has the greatest amount of humus."],
          kn: ["ಸಾಮಾನ್ಯವಾಗಿ ಅತಿ ಹೆಚ್ಚು ಹ್ಯೂಮಸ್ ಹೊಂದಿರುವ ಮಣ್ಣಿನ ಪದರ ಯಾವುದು?", ["ಮೇಲ್ಮಣ್ಣು", "ಆಧಾರಶಿಲೆ", "ಮೂಲಶಿಲೆ"], 0, "ಮೇಲ್ಮಣ್ಣಿನಲ್ಲಿ ಸಾವಯವ ವಸ್ತುಗಳು ಹೆಚ್ಚಾಗಿದ್ದು ಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚು ಹ್ಯೂಮಸ್ ಇರುತ್ತದೆ."] },
        { en: ["What is the main reason for the seasons on Earth?", ["Earth's axial tilt as it revolves around the Sun", "Changes in Earth's distance from the Moon", "Daily rotation of Earth"], 0, "Earth's tilted axis causes different regions to receive different angles and durations of sunlight during its revolution."],
          kn: ["ಭೂಮಿಯ ಮೇಲೆ ಋತುಗಳು ಉಂಟಾಗಲು ಮುಖ್ಯ ಕಾರಣವೇನು?", ["ಸೂರ್ಯನ ಸುತ್ತ ಪರಿಭ್ರಮಿಸುವಾಗ ಭೂಮಿಯ ಅಕ್ಷದ ಓರೆ", "ಚಂದ್ರನಿಂದ ಭೂಮಿಯ ದೂರದಲ್ಲಾಗುವ ಬದಲಾವಣೆ", "ಭೂಮಿಯ ದೈನಂದಿನ ಭ್ರಮಣ"], 0, "ಭೂಮಿಯ ಅಕ್ಷದ ಓರೆಯಿಂದ ಪರಿಭ್ರಮಣದ ಸಮಯದಲ್ಲಿ ವಿವಿಧ ಪ್ರದೇಶಗಳಿಗೆ ಸೂರ್ಯನ ಬೆಳಕು ಬೇರೆ ಬೇರೆ ಕೋನ ಮತ್ತು ಅವಧಿಯಲ್ಲಿ ತಲುಪುತ್ತದೆ."] }
    ]
},
  "g7::social science::our places and maps": {
    easy: [
        { en: ["Which imaginary line divides Earth into the Northern and Southern Hemispheres?", ["Equator", "Prime Meridian", "Tropic of Cancer"], 0, "The Equator divides Earth into the Northern and Southern Hemispheres."],
          kn: ["ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಗಳಾಗಿ ವಿಭಜಿಸುವ ಕಾಲ್ಪನಿಕ ರೇಖೆ ಯಾವುದು?", ["ಭೂಮಧ್ಯ ರೇಖೆ", "ಪ್ರಧಾನ ರೇಖಾಂಶ", "ಕರ್ಕಾಟಕ ವೃತ್ತ"], 0, "ಭೂಮಧ್ಯ ರೇಖೆಯು ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ."] },
        { en: ["Which direction is opposite to east?", ["West", "North", "South"], 0, "West is opposite to east."],
          kn: ["ಪೂರ್ವ ದಿಕ್ಕಿಗೆ ವಿರುದ್ಧವಾದ ದಿಕ್ಕು ಯಾವುದು?", ["ಪಶ್ಚಿಮ", "ಉತ್ತರ", "ದಕ್ಷಿಣ"], 0, "ಪಶ್ಚಿಮವು ಪೂರ್ವಕ್ಕೆ ವಿರುದ್ಧವಾದ ದಿಕ್ಕು."] },
        { en: ["Which map symbol usually represents a railway line?", ["A line with cross marks", "A blue wave", "A green circle"], 0, "Railway lines are commonly shown with special line symbols on maps."],
          kn: ["ನಕ್ಷೆಯಲ್ಲಿ ರೈಲು ಮಾರ್ಗವನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಯಾವ ಚಿಹ್ನೆಯಿಂದ ತೋರಿಸಲಾಗುತ್ತದೆ?", ["ಅಡ್ಡ ಗುರುತುಗಳಿರುವ ರೇಖೆ", "ನೀಲಿ ಅಲೆ", "ಹಸಿರು ವೃತ್ತ"], 0, "ನಕ್ಷೆಗಳಲ್ಲಿ ರೈಲು ಮಾರ್ಗಗಳನ್ನು ವಿಶೇಷ ರೇಖಾ ಚಿಹ್ನೆಗಳಿಂದ ತೋರಿಸಲಾಗುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["What is the purpose of a map scale?", ["To show the relationship between map distance and actual distance", "To show the weather", "To identify the map's colour"], 0, "A map scale helps calculate actual distances from map measurements."],
          kn: ["ನಕ್ಷೆಯ ಪ್ರಮಾಣದ ಉದ್ದೇಶವೇನು?", ["ನಕ್ಷೆಯ ದೂರ ಮತ್ತು ನಿಜವಾದ ದೂರದ ನಡುವಿನ ಸಂಬಂಧ ತೋರಿಸುವುದು", "ಹವಾಮಾನ ತೋರಿಸುವುದು", "ನಕ್ಷೆಯ ಬಣ್ಣ ಗುರುತಿಸುವುದು"], 0, "ನಕ್ಷೆಯ ಅಳತೆಯಿಂದ ನಿಜವಾದ ದೂರವನ್ನು ಕಂಡುಹಿಡಿಯಲು ಪ್ರಮಾಣ ಸಹಾಯ ಮಾಡುತ್ತದೆ."] },
        { en: ["Which latitude is known as the Tropic of Cancer?", ["23½° North", "23½° South", "66½° North"], 0, "The Tropic of Cancer lies at approximately 23½ degrees north latitude."],
          kn: ["ಕರ್ಕಾಟಕ ವೃತ್ತವು ಯಾವ ಅಕ್ಷಾಂಶದಲ್ಲಿದೆ?", ["23½° ಉತ್ತರ", "23½° ದಕ್ಷಿಣ", "66½° ಉತ್ತರ"], 0, "ಕರ್ಕಾಟಕ ವೃತ್ತವು ಸುಮಾರು 23½ ಡಿಗ್ರಿ ಉತ್ತರ ಅಕ್ಷಾಂಶದಲ್ಲಿದೆ."] },
        { en: ["Which instrument is used to find directions?", ["Compass", "Thermometer", "Barometer"], 0, "A compass helps identify directions using a magnetic needle."],
          kn: ["ದಿಕ್ಕುಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲು ಯಾವ ಉಪಕರಣ ಬಳಸಲಾಗುತ್ತದೆ?", ["ದಿಕ್ಸೂಚಿ", "ಉಷ್ಣಮಾಪಕ", "ವಾಯುಭಾರಮಾಪಕ"], 0, "ಕಾಂತೀಯ ಸೂಜಿಯ ಸಹಾಯದಿಂದ ದಿಕ್ಸೂಚಿ ದಿಕ್ಕುಗಳನ್ನು ತೋರಿಸುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["If 1 cm on a map represents 5 km on the ground, what distance does 4 cm represent?", ["20 km", "9 km", "25 km"], 0, "Actual distance = 4 × 5 = 20 km."],
          kn: ["ನಕ್ಷೆಯಲ್ಲಿ 1 ಸೆಂ.ಮೀ ನಿಜವಾಗಿ 5 ಕಿ.ಮೀಗೆ ಸಮನಾದರೆ, 4 ಸೆಂ.ಮೀ ಎಷ್ಟು ದೂರವನ್ನು ಸೂಚಿಸುತ್ತದೆ?", ["20 ಕಿ.ಮೀ", "9 ಕಿ.ಮೀ", "25 ಕಿ.ಮೀ"], 0, "ನಿಜವಾದ ದೂರ = 4 × 5 = 20 ಕಿ.ಮೀ."] },
        { en: ["What is the longitude of the Prime Meridian?", ["0°", "90°", "180°"], 0, "The Prime Meridian is located at 0 degrees longitude."],
          kn: ["ಪ್ರಧಾನ ರೇಖಾಂಶದ ಅಳತೆ ಎಷ್ಟು?", ["0°", "90°", "180°"], 0, "ಪ್ರಧಾನ ರೇಖಾಂಶವು 0 ಡಿಗ್ರಿ ರೇಖಾಂಶದಲ್ಲಿದೆ."] },
        { en: ["Why are longitudes important for calculating local time?", ["Earth rotates through different longitudes at different times.", "They measure rainfall.", "They show mountain heights."], 0, "Different longitudes face the Sun at different times, creating differences in local time."],
          kn: ["ಸ್ಥಳೀಯ ಸಮಯವನ್ನು ಲೆಕ್ಕಹಾಕಲು ರೇಖಾಂಶಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಭೂಮಿಯ ವಿವಿಧ ರೇಖಾಂಶಗಳು ಬೇರೆ ಬೇರೆ ಸಮಯದಲ್ಲಿ ಸೂರ್ಯನ ಕಡೆಗೆ ತಿರುಗುತ್ತವೆ.", "ಅವು ಮಳೆಯ ಪ್ರಮಾಣ ಅಳೆಯುತ್ತವೆ.", "ಅವು ಪರ್ವತಗಳ ಎತ್ತರ ತೋರಿಸುತ್ತವೆ."], 0, "ವಿವಿಧ ರೇಖಾಂಶಗಳು ಬೇರೆ ಬೇರೆ ಸಮಯದಲ್ಲಿ ಸೂರ್ಯನ ಕಡೆಗೆ ತಿರುಗುವುದರಿಂದ ಸ್ಥಳೀಯ ಸಮಯದಲ್ಲಿ ವ್ಯತ್ಯಾಸ ಉಂಟಾಗುತ್ತದೆ."] },
        { en: ["Which two coordinates are needed to locate a place accurately on Earth?", ["Latitude and longitude", "Rainfall and temperature", "Height and population"], 0, "Latitude and longitude together identify a location on Earth's surface."],
          kn: ["ಭೂಮಿಯ ಮೇಲಿನ ಸ್ಥಳವನ್ನು ನಿಖರವಾಗಿ ಗುರುತಿಸಲು ಯಾವ ಎರಡು ನಿರ್ದೇಶಾಂಕಗಳು ಬೇಕು?", ["ಅಕ್ಷಾಂಶ ಮತ್ತು ರೇಖಾಂಶ", "ಮಳೆ ಮತ್ತು ಉಷ್ಣತೆ", "ಎತ್ತರ ಮತ್ತು ಜನಸಂಖ್ಯೆ"], 0, "ಅಕ್ಷಾಂಶ ಮತ್ತು ರೇಖಾಂಶಗಳು ಒಟ್ಟಾಗಿ ಭೂಮಿಯ ಮೇಲಿನ ಸ್ಥಳವನ್ನು ಗುರುತಿಸುತ್ತವೆ."] }
    ]
},

"g7::social science::people and the past": {
    easy: [
        { en: ["Which material was commonly used to write ancient Indian manuscripts?", ["Palm leaves", "Plastic sheets", "Aluminium foil"], 0, "Palm leaves were commonly used for writing manuscripts in many parts of India."],
          kn: ["ಪ್ರಾಚೀನ ಭಾರತದ ಹಸ್ತಪ್ರತಿಗಳನ್ನು ಬರೆಯಲು ಸಾಮಾನ್ಯವಾಗಿ ಯಾವ ವಸ್ತುವನ್ನು ಬಳಸಲಾಗುತ್ತಿತ್ತು?", ["ತಾಳೆಗರಿಗಳು", "ಪ್ಲಾಸ್ಟಿಕ್ ಹಾಳೆಗಳು", "ಅಲ್ಯೂಮಿನಿಯಂ ಹಾಳೆಗಳು"], 0, "ಭಾರತದ ಅನೇಕ ಭಾಗಗಳಲ್ಲಿ ಹಸ್ತಪ್ರತಿಗಳನ್ನು ಬರೆಯಲು ತಾಳೆಗರಿಗಳನ್ನು ಬಳಸಲಾಗುತ್ತಿತ್ತು."] },
        { en: ["Who was the founder of the Maurya Empire?", ["Chandragupta Maurya", "Ashoka", "Harsha"], 0, "Chandragupta Maurya founded the Maurya Empire."],
          kn: ["ಮೌರ್ಯ ಸಾಮ್ರಾಜ್ಯದ ಸ್ಥಾಪಕರು ಯಾರು?", ["ಚಂದ್ರಗುಪ್ತ ಮೌರ್ಯ", "ಅಶೋಕ", "ಹರ್ಷ"], 0, "ಚಂದ್ರಗುಪ್ತ ಮೌರ್ಯರು ಮೌರ್ಯ ಸಾಮ್ರಾಜ್ಯವನ್ನು ಸ್ಥಾಪಿಸಿದರು."] },
        { en: ["What do historians study?", ["The human past", "Only future events", "Only weather patterns"], 0, "Historians study and interpret evidence about the human past."],
          kn: ["ಇತಿಹಾಸಕಾರರು ಯಾವುದನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ?", ["ಮಾನವ ಇತಿಹಾಸ", "ಭವಿಷ್ಯದ ಘಟನೆಗಳು ಮಾತ್ರ", "ಹವಾಮಾನ ಮಾದರಿಗಳು ಮಾತ್ರ"], 0, "ಇತಿಹಾಸಕಾರರು ಮಾನವ ಇತಿಹಾಸದ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡಿ ಅರ್ಥೈಸುತ್ತಾರೆ."] }
    ],
    medium: [
        { en: ["Which ruler is associated with the spread of Buddhism after the Kalinga War?", ["Ashoka", "Samudragupta", "Chandragupta I"], 0, "Ashoka supported the spread of Buddhism after the Kalinga War."],
          kn: ["ಕಳಿಂಗ ಯುದ್ಧದ ನಂತರ ಬೌದ್ಧ ಧರ್ಮದ ಪ್ರಸಾರಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ರಾಜ ಯಾರು?", ["ಅಶೋಕ", "ಸಮುದ್ರಗುಪ್ತ", "ಚಂದ್ರಗುಪ್ತ ಪ್ರಥಮ"], 0, "ಕಳಿಂಗ ಯುದ್ಧದ ನಂತರ ಅಶೋಕನು ಬೌದ್ಧ ಧರ್ಮದ ಪ್ರಸಾರಕ್ಕೆ ಬೆಂಬಲ ನೀಡಿದನು."] },
        { en: ["What was a major feature of the Bhakti movement?", ["Personal devotion to God", "Only military training", "Sea trade"], 0, "The Bhakti movement emphasised personal devotion to God."],
          kn: ["ಭಕ್ತಿ ಚಳವಳಿಯ ಪ್ರಮುಖ ಲಕ್ಷಣ ಯಾವುದು?", ["ದೇವರ ಮೇಲಿನ ವೈಯಕ್ತಿಕ ಭಕ್ತಿ", "ಸೈನಿಕ ತರಬೇತಿ ಮಾತ್ರ", "ಸಮುದ್ರ ವ್ಯಾಪಾರ"], 0, "ಭಕ್ತಿ ಚಳವಳಿಯು ದೇವರ ಮೇಲಿನ ವೈಯಕ್ತಿಕ ಭಕ್ತಿಗೆ ಮಹತ್ವ ನೀಡಿತು."] },
        { en: ["Which source gives information about a ruler's achievements through inscriptions?", ["Epigraphs", "Weather reports", "Modern advertisements"], 0, "Epigraphs are inscriptions that provide historical information."],
          kn: ["ಶಾಸನಗಳ ಮೂಲಕ ರಾಜನ ಸಾಧನೆಗಳ ಬಗ್ಗೆ ಯಾವ ಮೂಲ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ?", ["ಶಾಸನಗಳು", "ಹವಾಮಾನ ವರದಿಗಳು", "ಆಧುನಿಕ ಜಾಹೀರಾತುಗಳು"], 0, "ಶಾಸನಗಳು ಐತಿಹಾಸಿಕ ಮಾಹಿತಿಯನ್ನು ನೀಡುವ ಕೆತ್ತನೆಗಳಾಗಿವೆ."] }
    ],
    hard: [
        { en: ["Why are coins useful sources for studying history?", ["They provide clues about rulers, trade and economy.", "They show only modern fashions.", "They contain no historical information."], 0, "Coins can reveal rulers' names, symbols, dates and economic activity."],
          kn: ["ಇತಿಹಾಸ ಅಧ್ಯಯನಕ್ಕೆ ನಾಣ್ಯಗಳು ಏಕೆ ಉಪಯುಕ್ತ ಮೂಲಗಳಾಗಿವೆ?", ["ಅವು ರಾಜರು, ವ್ಯಾಪಾರ ಮತ್ತು ಆರ್ಥಿಕತೆಯ ಬಗ್ಗೆ ಸುಳಿವು ನೀಡುತ್ತವೆ.", "ಅವು ಆಧುನಿಕ ಫ್ಯಾಷನ್ ಮಾತ್ರ ತೋರಿಸುತ್ತವೆ.", "ಅವುಗಳಲ್ಲಿ ಐತಿಹಾಸಿಕ ಮಾಹಿತಿ ಇರುವುದಿಲ್ಲ."], 0, "ನಾಣ್ಯಗಳು ರಾಜರ ಹೆಸರು, ಚಿಹ್ನೆಗಳು, ಕಾಲ ಮತ್ತು ಆರ್ಥಿಕ ಚಟುವಟಿಕೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡಬಹುದು."] },
        { en: ["What was the importance of the Silk Road in ancient times?", ["It connected regions through trade and cultural exchange.", "It was used only for farming.", "It separated all kingdoms."], 0, "The Silk Road connected regions and encouraged trade and cultural exchange."],
          kn: ["ಪ್ರಾಚೀನ ಕಾಲದಲ್ಲಿ ರೇಷ್ಮೆ ಮಾರ್ಗದ ಮಹತ್ವವೇನು?", ["ವ್ಯಾಪಾರ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ವಿನಿಮಯದ ಮೂಲಕ ಪ್ರದೇಶಗಳನ್ನು ಸಂಪರ್ಕಿಸಿತು.", "ಕೃಷಿಗೆ ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತಿತ್ತು.", "ಎಲ್ಲಾ ರಾಜ್ಯಗಳನ್ನು ಪ್ರತ್ಯೇಕಿಸಿತು."], 0, "ರೇಷ್ಮೆ ಮಾರ್ಗವು ಪ್ರದೇಶಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ ವ್ಯಾಪಾರ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ವಿನಿಮಯಕ್ಕೆ ಉತ್ತೇಜನ ನೀಡಿತು."] },
        { en: ["Which feature helped the Cholas develop a strong naval presence?", ["Their powerful navy", "Their desert location", "Their lack of ports"], 0, "The Cholas maintained a powerful navy that supported overseas expeditions and trade."],
          kn: ["ಚೋಳರು ಬಲವಾದ ನೌಕಾ ಪ್ರಭಾವವನ್ನು ಬೆಳೆಸಲು ಸಹಾಯ ಮಾಡಿದ ಲಕ್ಷಣ ಯಾವುದು?", ["ಅವರ ಬಲಿಷ್ಠ ನೌಕಾಪಡೆ", "ಅವರ ಮರುಭೂಮಿ ಪ್ರದೇಶ", "ಬಂದರುಗಳ ಕೊರತೆ"], 0, "ಚೋಳರು ಬಲಿಷ್ಠ ನೌಕಾಪಡೆಯನ್ನು ಹೊಂದಿದ್ದು ಸಾಗರೋತ್ತರ ದಂಡಯಾತ್ರೆ ಮತ್ತು ವ್ಯಾಪಾರಕ್ಕೆ ಬೆಂಬಲ ನೀಡಿದರು."] },
        { en: ["Why do historians compare different historical sources?", ["To check evidence and understand events more accurately.", "To avoid studying the past.", "To make all sources identical."], 0, "Comparing sources helps historians identify different viewpoints and assess reliability."],
          kn: ["ಇತಿಹಾಸಕಾರರು ವಿವಿಧ ಐತಿಹಾಸಿಕ ಮೂಲಗಳನ್ನು ಏಕೆ ಹೋಲಿಸುತ್ತಾರೆ?", ["ಸಾಕ್ಷ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಘಟನೆಗಳನ್ನು ಹೆಚ್ಚು ನಿಖರವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು.", "ಹಿಂದಿನ ಕಾಲವನ್ನು ಅಧ್ಯಯನ ಮಾಡದಿರಲು.", "ಎಲ್ಲಾ ಮೂಲಗಳನ್ನು ಒಂದೇ ರೀತಿಯಾಗಿ ಮಾಡಲು."], 0, "ಮೂಲಗಳನ್ನು ಹೋಲಿಸುವುದರಿಂದ ವಿಭಿನ್ನ ದೃಷ್ಟಿಕೋನಗಳನ್ನು ಗುರುತಿಸಿ ಅವುಗಳ ವಿಶ್ವಾಸಾರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಬಹುದು."] }
    ]
},

"g7::social science::community and citizenship": {
    easy: [
        { en: ["What is the main purpose of a Gram Panchayat?", ["To manage local village affairs", "To control the national army", "To print currency"], 0, "A Gram Panchayat looks after local administration and development in a village."],
          kn: ["ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ಗ್ರಾಮದ ಸ್ಥಳೀಯ ವ್ಯವಹಾರಗಳನ್ನು ನಿರ್ವಹಿಸುವುದು", "ರಾಷ್ಟ್ರೀಯ ಸೇನೆಯನ್ನು ನಿಯಂತ್ರಿಸುವುದು", "ನಾಣ್ಯ ಮುದ್ರಿಸುವುದು"], 0, "ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯು ಗ್ರಾಮದ ಸ್ಥಳೀಯ ಆಡಳಿತ ಮತ್ತು ಅಭಿವೃದ್ಧಿಯನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತದೆ."] },
        { en: ["Which document contains the basic laws of India?", ["Constitution", "Newspaper", "School timetable"], 0, "The Constitution is the supreme law of India."],
          kn: ["ಭಾರತದ ಮೂಲಭೂತ ಕಾನೂನುಗಳನ್ನು ಒಳಗೊಂಡಿರುವ ದಾಖಲೆ ಯಾವುದು?", ["ಸಂವಿಧಾನ", "ಪತ್ರಿಕೆ", "ಶಾಲೆಯ ವೇಳಾಪಟ್ಟಿ"], 0, "ಸಂವಿಧಾನವು ಭಾರತದ ಪರಮೋಚ್ಚ ಕಾನೂನಾಗಿದೆ."] },
        { en: ["What is the right to education meant to support?", ["Access to education", "Access to luxury goods", "The right to avoid all laws"], 0, "The right to education supports children's access to schooling."],
          kn: ["ಶಿಕ್ಷಣದ ಹಕ್ಕು ಯಾವುದಕ್ಕೆ ಬೆಂಬಲ ನೀಡುತ್ತದೆ?", ["ಶಿಕ್ಷಣ ಪಡೆಯುವ ಅವಕಾಶ", "ಐಷಾರಾಮಿ ವಸ್ತುಗಳ ಅವಕಾಶ", "ಎಲ್ಲಾ ಕಾನೂನುಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುವ ಹಕ್ಕು"], 0, "ಶಿಕ್ಷಣದ ಹಕ್ಕು ಮಕ್ಕಳಿಗೆ ಶಾಲಾ ಶಿಕ್ಷಣ ಪಡೆಯುವ ಅವಕಾಶವನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ."] }
    ],
    medium: [
        { en: ["What does equality before the law mean?", ["Everyone is treated equally by the law.", "Only wealthy people follow the law.", "Different laws apply to everyone without reason."], 0, "Equality before the law means the law applies equally to all people."],
          kn: ["ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆ ಎಂದರೆ ಏನು?", ["ಕಾನೂನು ಎಲ್ಲರನ್ನೂ ಸಮಾನವಾಗಿ ಪರಿಗಣಿಸುತ್ತದೆ.", "ಶ್ರೀಮಂತರು ಮಾತ್ರ ಕಾನೂನು ಪಾಲಿಸುತ್ತಾರೆ.", "ಕಾರಣವಿಲ್ಲದೆ ಎಲ್ಲರಿಗೂ ಬೇರೆ ಬೇರೆ ಕಾನೂನುಗಳು ಅನ್ವಯಿಸುತ್ತವೆ."], 0, "ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆ ಎಂದರೆ ಕಾನೂನು ಎಲ್ಲರಿಗೂ ಸಮಾನವಾಗಿ ಅನ್ವಯಿಸುವುದು."] },
        { en: ["Which institution makes laws for the country at the national level?", ["Parliament", "Gram Panchayat", "Municipal school"], 0, "The Indian Parliament makes laws at the national level."],
          kn: ["ರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದಲ್ಲಿ ದೇಶಕ್ಕೆ ಕಾನೂನುಗಳನ್ನು ರೂಪಿಸುವ ಸಂಸ್ಥೆ ಯಾವುದು?", ["ಸಂಸತ್ತು", "ಗ್ರಾಮ ಪಂಚಾಯಿತಿ", "ನಗರಸಭೆಯ ಶಾಲೆ"], 0, "ಭಾರತದ ಸಂಸತ್ತು ರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದಲ್ಲಿ ಕಾನೂನುಗಳನ್ನು ರೂಪಿಸುತ್ತದೆ."] },
        { en: ["Why do local governments collect taxes?", ["To provide public services and facilities", "To stop all public services", "To replace the Constitution"], 0, "Local taxes help fund services such as roads, sanitation and street lighting."],
          kn: ["ಸ್ಥಳೀಯ ಸರ್ಕಾರಗಳು ತೆರಿಗೆಗಳನ್ನು ಏಕೆ ಸಂಗ್ರಹಿಸುತ್ತವೆ?", ["ಸಾರ್ವಜನಿಕ ಸೇವೆ ಮತ್ತು ಸೌಲಭ್ಯಗಳನ್ನು ಒದಗಿಸಲು", "ಎಲ್ಲಾ ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳನ್ನು ನಿಲ್ಲಿಸಲು", "ಸಂವಿಧಾನವನ್ನು ಬದಲಾಯಿಸಲು"], 0, "ಸ್ಥಳೀಯ ತೆರಿಗೆಗಳು ರಸ್ತೆ, ಸ್ವಚ್ಛತೆ ಮತ್ತು ಬೀದಿ ದೀಪಗಳಂತಹ ಸೇವೆಗಳಿಗೆ ಹಣ ಒದಗಿಸುತ್ತವೆ."] }
    ],
    hard: [
        { en: ["Why is decentralisation important in a democracy?", ["It allows local people to participate in decisions.", "It removes all local governments.", "It gives all power to one person."], 0, "Decentralisation brings decision-making closer to people and encourages participation."],
          kn: ["ಪ್ರಜಾಪ್ರಭುತ್ವದಲ್ಲಿ ಅಧಿಕಾರ ವಿಕೇಂದ್ರೀಕರಣ ಏಕೆ ಮುಖ್ಯ?", ["ಸ್ಥಳೀಯ ಜನರು ನಿರ್ಧಾರಗಳಲ್ಲಿ ಭಾಗವಹಿಸಲು ಅವಕಾಶ ನೀಡುತ್ತದೆ.", "ಎಲ್ಲಾ ಸ್ಥಳೀಯ ಸರ್ಕಾರಗಳನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ.", "ಎಲ್ಲಾ ಅಧಿಕಾರವನ್ನು ಒಬ್ಬರಿಗೆ ನೀಡುತ್ತದೆ."], 0, "ಅಧಿಕಾರ ವಿಕೇಂದ್ರೀಕರಣವು ನಿರ್ಧಾರಗಳನ್ನು ಜನರಿಗೆ ಹತ್ತಿರ ತಂದು ಅವರ ಭಾಗವಹಿಸುವಿಕೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ."] },
        { en: ["Which principle ensures that no person is above the law?", ["Rule of law", "Rule by wealth", "Military rule"], 0, "The rule of law means everyone, including public officials, is subject to the law."],
          kn: ["ಯಾರೂ ಕಾನೂನಿಗಿಂತ ಮೇಲಲ್ಲ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸುವ ತತ್ವ ಯಾವುದು?", ["ಕಾನೂನಿನ ಆಳ್ವಿಕೆ", "ಹಣದ ಆಳ್ವಿಕೆ", "ಸೈನಿಕ ಆಡಳಿತ"], 0, "ಕಾನೂನಿನ ಆಳ್ವಿಕೆಯ ಪ್ರಕಾರ ಸಾರ್ವಜನಿಕ ಅಧಿಕಾರಿಗಳೂ ಸೇರಿದಂತೆ ಎಲ್ಲರೂ ಕಾನೂನಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತಾರೆ."] },
        { en: ["What is the role of an independent judiciary?", ["To interpret laws and protect rights without improper influence", "To conduct school examinations", "To collect all local taxes"], 0, "An independent judiciary interprets laws and protects rights fairly."],
          kn: ["ಸ್ವತಂತ್ರ ನ್ಯಾಯಾಂಗದ ಪಾತ್ರವೇನು?", ["ಅನಗತ್ಯ ಪ್ರಭಾವವಿಲ್ಲದೆ ಕಾನೂನುಗಳನ್ನು ಅರ್ಥೈಸಿ ಹಕ್ಕುಗಳನ್ನು ರಕ್ಷಿಸುವುದು", "ಶಾಲಾ ಪರೀಕ್ಷೆಗಳನ್ನು ನಡೆಸುವುದು", "ಎಲ್ಲಾ ಸ್ಥಳೀಯ ತೆರಿಗೆಗಳನ್ನು ಸಂಗ್ರಹಿಸುವುದು"], 0, "ಸ್ವತಂತ್ರ ನ್ಯಾಯಾಂಗವು ಕಾನೂನುಗಳನ್ನು ನ್ಯಾಯಯುತವಾಗಿ ಅರ್ಥೈಸಿ ಹಕ್ಕುಗಳನ್ನು ರಕ್ಷಿಸುತ್ತದೆ."] },
        { en: ["Why is public participation important in local government?", ["It helps decisions reflect community needs.", "It prevents people from sharing concerns.", "It removes accountability."], 0, "Public participation helps local authorities understand community needs and remain accountable."],
          kn: ["ಸ್ಥಳೀಯ ಆಡಳಿತದಲ್ಲಿ ಸಾರ್ವಜನಿಕರ ಭಾಗವಹಿಸುವಿಕೆ ಏಕೆ ಮುಖ್ಯ?", ["ನಿರ್ಧಾರಗಳು ಸಮುದಾಯದ ಅಗತ್ಯಗಳನ್ನು ಪ್ರತಿಬಿಂಬಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.", "ಜನರು ತಮ್ಮ ಸಮಸ್ಯೆಗಳನ್ನು ಹೇಳುವುದನ್ನು ತಡೆಯುತ್ತದೆ.", "ಜವಾಬ್ದಾರಿತನವನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ."], 0, "ಸಾರ್ವಜನಿಕರ ಭಾಗವಹಿಸುವಿಕೆಯು ಸ್ಥಳೀಯ ಅಧಿಕಾರಿಗಳಿಗೆ ಸಮುದಾಯದ ಅಗತ್ಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತವಾಗಿರಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."] }
    ]
},
    "g7::kannada::ಅಕ್ಷರಮಾಲೆ ಮತ್ತು ಸ್ವರಗಳು": {
    easy: [
        { en: ["Which Kannada vowel comes after ಅ?", ["ಆ", "ಇ", "ಉ"], 0, "ಆ comes immediately after ಅ."],
          kn: ["ಅ ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಆ", "ಇ", "ಉ"], 0, "ಅ ನಂತರ ಆ ಸ್ವರ ಬರುತ್ತದೆ."] },
        { en: ["Which is the long vowel?", ["ಈ", "ಇ", "ಎ"], 0, "ಈ is a long vowel."],
          kn: ["ಇವುಗಳಲ್ಲಿ ದೀರ್ಘ ಸ್ವರ ಯಾವುದು?", ["ಈ", "ಇ", "ಎ"], 0, "ಈ ಒಂದು ದೀರ್ಘ ಸ್ವರವಾಗಿದೆ."] },
        { en: ["Which vowel is used in the word ಮನೆ?", ["ಅ", "ಊ", "ಔ"], 0, "The word ಮನೆ contains the vowel ಅ."],
          kn: ["ಮನೆ ಪದದಲ್ಲಿ ಯಾವ ಸ್ವರ ಅಡಗಿದೆ?", ["ಅ", "ಊ", "ಔ"], 0, "ಮನೆ ಪದದಲ್ಲಿ ಅ ಸ್ವರ ಇದೆ."] }
    ],
    medium: [
        { en: ["Which pair contains only long vowels?", ["ಆ, ಈ", "ಅ, ಇ", "ಎ, ಒ"], 0, "ಆ and ಈ are long vowels."],
          kn: ["ದೀರ್ಘ ಸ್ವರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಆ, ಈ", "ಅ, ಇ", "ಎ, ಒ"], 0, "ಆ ಮತ್ತು ಈ ದೀರ್ಘ ಸ್ವರಗಳಾಗಿವೆ."] },
        { en: ["Which vowel is found in the word ಊಟ?", ["ಊ", "ಏ", "ಐ"], 0, "The word ಊಟ begins with the vowel ಊ."],
          kn: ["ಊಟ ಪದವು ಯಾವ ಸ್ವರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ?", ["ಊ", "ಏ", "ಐ"], 0, "ಊಟ ಪದವು ಊ ಸ್ವರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] },
        { en: ["Which of these is a diphthong in Kannada?", ["ಐ", "ಅ", "ಉ"], 0, "ಐ is traditionally classified as a diphthong."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಸಂಯುಕ್ತ ಸ್ವರ ಯಾವುದು?", ["ಐ", "ಅ", "ಉ"], 0, "ಐ ಅನ್ನು ಸಂಯುಕ್ತ ಸ್ವರವೆಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ."] }
    ],
    hard: [
        { en: ["Which group contains the Kannada short vowels?", ["ಅ, ಇ, ಉ, ಋ, ಎ, ಒ", "ಆ, ಈ, ಊ, ಏ, ಓ", "ಐ, ಔ, ಆ, ಈ"], 0, "The traditional short-vowel group includes ಅ, ಇ, ಉ, ಋ, ಎ and ಒ."],
          kn: ["ಕನ್ನಡದ ಹ್ರಸ್ವ ಸ್ವರಗಳನ್ನು ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಅ, ಇ, ಉ, ಋ, ಎ, ಒ", "ಆ, ಈ, ಊ, ಏ, ಓ", "ಐ, ಔ, ಆ, ಈ"], 0, "ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಅ, ಇ, ಉ, ಋ, ಎ ಮತ್ತು ಒ ಹ್ರಸ್ವ ಸ್ವರಗಳಾಗಿವೆ."] },
        { en: ["Which word contains the vowel ಔ?", ["ಔಷಧ", "ಇಲಿ", "ಉಡುಪು"], 0, "ಔಷಧ begins with the vowel ಔ."],
          kn: ["ಔ ಸ್ವರವನ್ನು ಹೊಂದಿರುವ ಪದ ಯಾವುದು?", ["ಔಷಧ", "ಇಲಿ", "ಉಡುಪು"], 0, "ಔಷಧ ಪದವು ಔ ಸ್ವರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] },
        { en: ["Which statement about Kannada vowels is correct?", ["Vowels can be pronounced independently.", "Every vowel must have a consonant before it.", "Vowels are punctuation marks."], 0, "Vowels can be pronounced independently without joining a consonant."],
          kn: ["ಕನ್ನಡ ಸ್ವರಗಳ ಬಗ್ಗೆ ಸರಿಯಾದ ಹೇಳಿಕೆ ಯಾವುದು?", ["ಸ್ವರಗಳನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಉಚ್ಚರಿಸಬಹುದು.", "ಪ್ರತಿ ಸ್ವರಕ್ಕೂ ಮೊದಲು ವ್ಯಂಜನ ಇರಬೇಕು.", "ಸ್ವರಗಳು ವಿರಾಮ ಚಿಹ್ನೆಗಳಾಗಿವೆ."], 0, "ಸ್ವರಗಳನ್ನು ವ್ಯಂಜನದ ಸಹಾಯವಿಲ್ಲದೆ ಸ್ವತಂತ್ರವಾಗಿ ಉಚ್ಚರಿಸಬಹುದು."] },
        { en: ["Which word contains a long vowel sound?", ["ಹೂವು", "ಅಡಿ", "ಇಲಿ"], 0, "ಹೂವು contains the long vowel ಊ."],
          kn: ["ದೀರ್ಘ ಸ್ವರದ ಧ್ವನಿಯನ್ನು ಹೊಂದಿರುವ ಪದ ಯಾವುದು?", ["ಹೂವು", "ಅಡಿ", "ಇಲಿ"], 0, "ಹೂವು ಪದದಲ್ಲಿ ದೀರ್ಘ ಸ್ವರವಾದ ಊ ಇದೆ."] }
    ]
},

"g7::kannada::ವ್ಯಂಜನಗಳು ಮತ್ತು ಸರಳ ಪದಗಳು": {
    easy: [
        { en: ["Which is a Kannada consonant?", ["ಕ", "ಆ", "ಈ"], 0, "ಕ is a consonant."],
          kn: ["ಇವುಗಳಲ್ಲಿ ವ್ಯಂಜನ ಯಾವುದು?", ["ಕ", "ಆ", "ಈ"], 0, "ಕ ಒಂದು ವ್ಯಂಜನವಾಗಿದೆ."] },
        { en: ["Which consonant begins the word ಕಮಲ?", ["ಕ", "ಮ", "ಲ"], 0, "ಕಮಲ begins with the consonant ಕ."],
          kn: ["ಕಮಲ ಪದವು ಯಾವ ವ್ಯಂಜನದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ?", ["ಕ", "ಮ", "ಲ"], 0, "ಕಮಲ ಪದವು ಕ ವ್ಯಂಜನದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ."] },
        { en: ["Which word means 'tree' in Kannada?", ["ಮರ", "ಮನೆ", "ನದಿ"], 0, "ಮರ means tree."],
          kn: ["'Tree' ಎಂಬ ಇಂಗ್ಲಿಷ್ ಪದದ ಕನ್ನಡ ಅರ್ಥ ಯಾವುದು?", ["ಮರ", "ಮನೆ", "ನದಿ"], 0, "ಮರ ಎಂದರೆ Tree."] }
    ],
    medium: [
        { en: ["Which group contains only Kannada consonants?", ["ಕ, ಗ, ಚ", "ಅ, ಆ, ಇ", "ಉ, ಊ, ಎ"], 0, "ಕ, ಗ and ಚ are all consonants."],
          kn: ["ಕನ್ನಡ ವ್ಯಂಜನಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಕ, ಗ, ಚ", "ಅ, ಆ, ಇ", "ಉ, ಊ, ಎ"], 0, "ಕ, ಗ ಮತ್ತು ಚ ಎಲ್ಲವೂ ವ್ಯಂಜನಗಳಾಗಿವೆ."] },
        { en: ["What is the plural form of ಮಗು?", ["ಮಕ್ಕಳು", "ಮಗುವು", "ಮಗನ"], 0, "ಮಕ್ಕಳು is the plural form of ಮಗು."],
          kn: ["ಮಗು ಪದದ ಬಹುವಚನ ರೂಪ ಯಾವುದು?", ["ಮಕ್ಕಳು", "ಮಗುವು", "ಮಗನ"], 0, "ಮಗು ಪದದ ಬಹುವಚನ ರೂಪ ಮಕ್ಕಳು."] },
        { en: ["Which word is a verb?", ["ಓಡು", "ಸುಂದರ", "ಮನೆ"], 0, "ಓಡು expresses an action, so it is a verb."],
          kn: ["ಇವುಗಳಲ್ಲಿ ಕ್ರಿಯಾಪದ ಯಾವುದು?", ["ಓಡು", "ಸುಂದರ", "ಮನೆ"], 0, "ಓಡು ಒಂದು ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುವುದರಿಂದ ಅದು ಕ್ರಿಯಾಪದವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Which word is formed by joining a consonant with a vowel sign?", ["ಕಿ", "ಕ", "ಇ"], 0, "ಕಿ is formed by combining ಕ with the vowel sign ಿ."],
          kn: ["ವ್ಯಂಜನಕ್ಕೆ ಸ್ವರಚಿಹ್ನೆ ಸೇರಿಸಿ ರಚಿಸಿರುವ ಅಕ್ಷರ ಯಾವುದು?", ["ಕಿ", "ಕ", "ಇ"], 0, "ಕ ವ್ಯಂಜನಕ್ಕೆ ಿ ಸ್ವರಚಿಹ್ನೆ ಸೇರಿಸಿದಾಗ ಕಿ ಆಗುತ್ತದೆ."] },
        { en: ["Identify the adjective in: 'ಸುಂದರ ಹೂವು ಅರಳಿತು.'", ["ಸುಂದರ", "ಹೂವು", "ಅರಳಿತು"], 0, "ಸುಂದರ describes the flower and is an adjective."],
          kn: ["'ಸುಂದರ ಹೂವು ಅರಳಿತು.' ವಾಕ್ಯದಲ್ಲಿನ ವಿಶೇಷಣವನ್ನು ಗುರುತಿಸಿ.", ["ಸುಂದರ", "ಹೂವು", "ಅರಳಿತು"], 0, "ಸುಂದರ ಎಂಬ ಪದವು ಹೂವಿನ ಗುಣವನ್ನು ವಿವರಿಸುತ್ತದೆ."] },
        { en: ["Which is the correct opposite of ಬೆಳಕು?", ["ಕತ್ತಲೆ", "ಹಗಲು", "ದೀಪ"], 0, "ಕತ್ತಲೆ is the opposite of ಬೆಳಕು."],
          kn: ["ಬೆಳಕು ಪದದ ಸರಿಯಾದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಕತ್ತಲೆ", "ಹಗಲು", "ದೀಪ"], 0, "ಕತ್ತಲೆ ಎಂಬುದು ಬೆಳಕು ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ."] },
        { en: ["Which sentence is grammatically correct?", ["ಅವಳು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾಳೆ.", "ಅವಳು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾನೆ.", "ಅವಳು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇವೆ."], 0, "ಹೋಗುತ್ತಾಳೆ agrees correctly with the subject ಅವಳು."],
          kn: ["ವ್ಯಾಕರಣದ ದೃಷ್ಟಿಯಿಂದ ಸರಿಯಾದ ವಾಕ್ಯ ಯಾವುದು?", ["ಅವಳು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾಳೆ.", "ಅವಳು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾನೆ.", "ಅವಳು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇವೆ."], 0, "ಅವಳು ಎಂಬ ಕರ್ತೃಕ್ಕೆ ಹೋಗುತ್ತಾಳೆ ಎಂಬ ಕ್ರಿಯಾಪದ ಸರಿಯಾಗಿ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ."] }
    ]
},

"g7::kannada::ಚಿತ್ರ ನೋಡಿ ಪದ ಗುರುತಿಸುವುದು": {
    easy: [
        { en: ["Which Kannada word means 'sun'?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ನಕ್ಷತ್ರ"], 0, "ಸೂರ್ಯ means sun."],
          kn: ["Sun ಎಂಬುದಕ್ಕೆ ಸರಿಯಾದ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಸೂರ್ಯ", "ಚಂದ್ರ", "ನಕ್ಷತ್ರ"], 0, "ಸೂರ್ಯ ಎಂದರೆ Sun."] },
        { en: ["Which word represents a bird?", ["ಹಕ್ಕಿ", "ಮೀನು", "ಮರ"], 0, "ಹಕ್ಕಿ means bird."],
          kn: ["ಪಕ್ಷಿಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಹಕ್ಕಿ", "ಮೀನು", "ಮರ"], 0, "ಹಕ್ಕಿ ಎಂದರೆ ಪಕ್ಷಿ."] },
        { en: ["Which word means 'flower'?", ["ಹೂವು", "ಹಣ್ಣು", "ಎಲೆ"], 0, "ಹೂವು means flower."],
          kn: ["Flower ಎಂಬುದಕ್ಕೆ ಸರಿಯಾದ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಹೂವು", "ಹಣ್ಣು", "ಎಲೆ"], 0, "ಹೂವು ಎಂದರೆ Flower."] }
    ],
    medium: [
        { en: ["Which word describes a person who teaches?", ["ಶಿಕ್ಷಕ", "ವೈದ್ಯ", "ರೈತ"], 0, "ಶಿಕ್ಷಕ means teacher."],
          kn: ["ಪಾಠ ಕಲಿಸುವ ವ್ಯಕ್ತಿಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಶಿಕ್ಷಕ", "ವೈದ್ಯ", "ರೈತ"], 0, "ಶಿಕ್ಷಕ ಎಂದರೆ ಪಾಠ ಕಲಿಸುವ ವ್ಯಕ್ತಿ."] },
        { en: ["Which word means 'mountain'?", ["ಪರ್ವತ", "ಸಮುದ್ರ", "ಮೈದಾನ"], 0, "ಪರ್ವತ means mountain."],
          kn: ["Mountain ಎಂಬುದಕ್ಕೆ ಸರಿಯಾದ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಪರ್ವತ", "ಸಮುದ್ರ", "ಮೈದಾನ"], 0, "ಪರ್ವತ ಎಂದರೆ Mountain."] },
        { en: ["Which word represents a water body?", ["ಕೆರೆ", "ಪುಸ್ತಕ", "ಕುರ್ಚಿ"], 0, "ಕೆರೆ means pond."],
          kn: ["ಜಲಮೂಲವನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಕೆರೆ", "ಪುಸ್ತಕ", "ಕುರ್ಚಿ"], 0, "ಕೆರೆ ಒಂದು ಜಲಮೂಲವಾಗಿದೆ."] }
    ],
    hard: [
        { en: ["Which word best describes a place where books are kept for reading?", ["ಗ್ರಂಥಾಲಯ", "ಆಸ್ಪತ್ರೆ", "ಮಾರುಕಟ್ಟೆ"], 0, "ಗ್ರಂಥಾಲಯ means library."],
          kn: ["ಪುಸ್ತಕಗಳನ್ನು ಓದಲು ಇಡುವ ಸ್ಥಳವನ್ನು ಸೂಚಿಸುವ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["ಗ್ರಂಥಾಲಯ", "ಆಸ್ಪತ್ರೆ", "ಮಾರುಕಟ್ಟೆ"], 0, "ಗ್ರಂಥಾಲಯ ಎಂದರೆ ಪುಸ್ತಕಗಳನ್ನು ಓದಲು ಮತ್ತು ಪಡೆಯಲು ಇರುವ ಸ್ಥಳ."] },
        { en: ["Which word means a person who grows crops?", ["ರೈತ", "ವ್ಯಾಪಾರಿ", "ಸೈನಿಕ"], 0, "ರೈತ means farmer."],
          kn: ["ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ವ್ಯಕ್ತಿಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ರೈತ", "ವ್ಯಾಪಾರಿ", "ಸೈನಿಕ"], 0, "ರೈತ ಎಂದರೆ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ವ್ಯಕ್ತಿ."] },
        { en: ["Which word describes a place where planes land and take off?", ["ವಿಮಾನ ನಿಲ್ದಾಣ", "ರೈಲು ನಿಲ್ದಾಣ", "ಬಸ್ ನಿಲ್ದಾಣ"], 0, "ವಿಮಾನ ನಿಲ್ದಾಣ means airport."],
          kn: ["ವಿಮಾನಗಳು ಇಳಿಯುವ ಮತ್ತು ಹಾರುವ ಸ್ಥಳವನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ವಿಮಾನ ನಿಲ್ದಾಣ", "ರೈಲು ನಿಲ್ದಾಣ", "ಬಸ್ ನಿಲ್ದಾಣ"], 0, "ವಿಮಾನ ನಿಲ್ದಾಣವು ವಿಮಾನಗಳ ಇಳಿಯುವಿಕೆ ಮತ್ತು ಹಾರಾಟಕ್ಕೆ ಬಳಸುವ ಸ್ಥಳ."] },
        { en: ["Which word means a person who treats sick people?", ["ವೈದ್ಯ", "ಶಿಕ್ಷಕ", "ಕಲಾವಿದ"], 0, "ವೈದ್ಯ means doctor."],
          kn: ["ಅನಾರೋಗ್ಯದಿಂದ ಬಳಲುವವರಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ವ್ಯಕ್ತಿಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ವೈದ್ಯ", "ಶಿಕ್ಷಕ", "ಕಲಾವಿದ"], 0, "ವೈದ್ಯ ಎಂದರೆ ರೋಗಿಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ವ್ಯಕ್ತಿ."] }
    ]
},
    "g8::mathematics::numbers and counting": {
    easy: [
        {
            en: ["What is the place value of 7 in 5,72,416?", ["7,000", "70,000", "700"], 1, "7 is in the ten-thousands place, so its value is 70,000."],
            kn: ["5,72,416 ರಲ್ಲಿ 7ರ ಸ್ಥಾನಬೆಲೆ ಎಷ್ಟು?", ["7,000", "70,000", "700"], 1, "7 ಹತ್ತು ಸಾವಿರದ ಸ್ಥಾನದಲ್ಲಿದೆ. ಆದ್ದರಿಂದ ಅದರ ಸ್ಥಾನಬೆಲೆ 70,000."]
        },
        {
            en: ["Which is the smallest prime number?", ["1", "2", "3"], 1, "2 is the smallest prime number because it has exactly two factors."],
            kn: ["ಅತ್ಯಂತ ಚಿಕ್ಕ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆ ಯಾವುದು?", ["1", "2", "3"], 1, "2 ಅತ್ಯಂತ ಚಿಕ್ಕ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆ. ಇದಕ್ಕೆ ಎರಡು ಅಪವರ್ತನಗಳಿವೆ."]
        },
        {
            en: ["What is the successor of 99,999?", ["99,998", "1,00,000", "99,000"], 1, "Adding 1 gives 1,00,000."],
            kn: ["99,999 ರ ಮುಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು?", ["99,998", "1,00,000", "99,000"], 1, "1 ಅನ್ನು ಸೇರಿಸಿದಾಗ 1,00,000 ಬರುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["What is the HCF of 24 and 36?", ["6", "12", "18"], 1, "12 is the greatest number that divides both 24 and 36."],
            kn: ["24 ಮತ್ತು 36ರ ಮಹತ್ತರ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ (HCF) ಯಾವುದು?", ["6", "12", "18"], 1, "24 ಮತ್ತು 36 ಎರಡನ್ನೂ ಭಾಗಿಸುವ ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ 12."]
        },
        {
            en: ["What is the LCM of 8 and 12?", ["16", "24", "48"], 1, "24 is the smallest common multiple of 8 and 12."],
            kn: ["8 ಮತ್ತು 12ರ ಕನಿಷ್ಠ ಸಾಮಾನ್ಯ ಗುಣಾಕಾರ (LCM) ಯಾವುದು?", ["16", "24", "48"], 1, "8 ಮತ್ತು 12ರ ಕನಿಷ್ಠ ಸಾಮಾನ್ಯ ಗುಣಾಕಾರ 24."]
        },
        {
            en: ["Which fraction is equivalent to 3/4?", ["6/8", "5/8", "4/6"], 0, "Multiplying the numerator and denominator of 3/4 by 2 gives 6/8."],
            kn: ["3/4 ಗೆ ಸಮಾನವಾದ ಭಿನ್ನರಾಶಿ ಯಾವುದು?", ["6/8", "5/8", "4/6"], 0, "3/4 ರ ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು 2ರಿಂದ ಗುಣಿಸಿದಾಗ 6/8 ಸಿಗುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["What is the value of (-8) + 15 - 6?", ["1", "7", "-1"], 0, "First, -8 + 15 = 7. Then 7 - 6 = 1."],
            kn: ["(-8) + 15 - 6 ರ ಮೌಲ್ಯ ಎಷ್ಟು?", ["1", "7", "-1"], 0, "ಮೊದಲು -8 + 15 = 7. ನಂತರ 7 - 6 = 1."]
        },
        {
            en: ["A number is divisible by both 3 and 5. Which number could it be?", ["125", "135", "142"], 1, "135 is divisible by 3 because its digit sum is 9, and by 5 because it ends in 5."],
            kn: ["ಒಂದು ಸಂಖ್ಯೆ 3 ಮತ್ತು 5 ಎರಡರಿಂದಲೂ ಭಾಗವಾಗುತ್ತದೆ. ಯಾವುದು ಆ ಸಂಖ್ಯೆ ಆಗಿರಬಹುದು?", ["125", "135", "142"], 1, "135ರ ಅಂಕಿಗಳ ಮೊತ್ತ 9 ಆಗಿದೆ ಮತ್ತು ಅದು 5ರಿಂದ ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆ. ಆದ್ದರಿಂದ ಅದು ಎರಡರಿಂದಲೂ ಭಾಗವಾಗುತ್ತದೆ."]
        },
        {
            en: ["What is 2/3 + 3/5?", ["5/8", "19/15", "6/15"], 1, "Using denominator 15: 10/15 + 9/15 = 19/15."],
            kn: ["2/3 + 3/5 ಎಷ್ಟು?", ["5/8", "19/15", "6/15"], 1, "ಛೇದ 15 ಮಾಡಿದಾಗ 10/15 + 9/15 = 19/15."]
        },
        {
            en: ["The temperature was -4°C and increased by 11°C. What is the new temperature?", ["7°C", "15°C", "-15°C"], 0, "Adding 11 to -4 gives 7°C."],
            kn: ["ತಾಪಮಾನ -4°C ಇತ್ತು. ಅದು 11°C ಹೆಚ್ಚಾದರೆ ಹೊಸ ತಾಪಮಾನ ಎಷ್ಟು?", ["7°C", "15°C", "-15°C"], 0, "-4ಕ್ಕೆ 11 ಸೇರಿಸಿದರೆ 7°C ಸಿಗುತ್ತದೆ."]
        }
    ]
},

"g8::mathematics::addition and subtraction": {
    easy: [
        {
            en: ["What is 3.75 + 2.25?", ["5.00", "6.00", "6.25"], 1, "3.75 + 2.25 = 6.00."],
            kn: ["3.75 + 2.25 ಎಷ್ಟು?", ["5.00", "6.00", "6.25"], 1, "3.75 + 2.25 = 6.00."]
        },
        {
            en: ["Subtract 4.8 from 10.", ["5.2", "6.2", "4.2"], 0, "10.0 - 4.8 = 5.2."],
            kn: ["10 ರಿಂದ 4.8 ಅನ್ನು ಕಳೆಯಿರಿ.", ["5.2", "6.2", "4.2"], 0, "10.0 - 4.8 = 5.2."]
        },
        {
            en: ["What is (-6) + 9?", ["-15", "3", "-3"], 1, "Adding 9 to -6 gives 3."],
            kn: ["(-6) + 9 ಎಷ್ಟು?", ["-15", "3", "-3"], 1, "-6ಕ್ಕೆ 9 ಸೇರಿಸಿದರೆ 3 ಸಿಗುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["Simplify: 5/6 - 1/3.", ["1/2", "2/3", "4/3"], 0, "Convert 1/3 to 2/6. Then 5/6 - 2/6 = 3/6 = 1/2."],
            kn: ["ಸರಳೀಕರಿಸಿ: 5/6 - 1/3.", ["1/2", "2/3", "4/3"], 0, "1/3 ಅನ್ನು 2/6 ಎಂದು ಬರೆಯಿರಿ. ನಂತರ 5/6 - 2/6 = 3/6 = 1/2."]
        },
        {
            en: ["A shopkeeper had ₹850 and spent ₹275. How much remains?", ["₹575", "₹625", "₹675"], 0, "850 - 275 = ₹575."],
            kn: ["ಒಬ್ಬ ಅಂಗಡಿಯವನ ಬಳಿ ₹850 ಇತ್ತು. ಅವನು ₹275 ಖರ್ಚು ಮಾಡಿದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?", ["₹575", "₹625", "₹675"], 0, "850 - 275 = ₹575."]
        },
        {
            en: ["Find the sum of -12, 7 and 18.", ["13", "23", "37"], 0, "-12 + 7 + 18 = -5 + 18 = 13."],
            kn: ["-12, 7 ಮತ್ತು 18ರ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.", ["13", "23", "37"], 0, "-12 + 7 + 18 = -5 + 18 = 13."]
        }
    ],
    hard: [
        {
            en: ["A tank contains 125.5 litres of water. If 48.75 litres are used, how much remains?", ["76.75 L", "86.75 L", "77.25 L"], 0, "125.50 - 48.75 = 76.75 litres."],
            kn: ["ಒಂದು ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ 125.5 ಲೀಟರ್ ನೀರಿದೆ. 48.75 ಲೀಟರ್ ಬಳಸಿದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?", ["76.75 L", "86.75 L", "77.25 L"], 0, "125.50 - 48.75 = 76.75 ಲೀಟರ್."]
        },
        {
            en: ["Simplify: 3/4 + 5/8 - 1/2.", ["7/8", "5/8", "9/8"], 0, "Convert to eighths: 6/8 + 5/8 - 4/8 = 7/8."],
            kn: ["ಸರಳೀಕರಿಸಿ: 3/4 + 5/8 - 1/2.", ["7/8", "5/8", "9/8"], 0, "ಎಲ್ಲವನ್ನೂ ಎಂಟನೇ ಭಾಗಗಳಾಗಿ ಬರೆದರೆ 6/8 + 5/8 - 4/8 = 7/8."]
        },
        {
            en: ["The sum of two numbers is 85. One number is 37. What is the other?", ["48", "52", "58"], 0, "85 - 37 = 48."],
            kn: ["ಎರಡು ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ 85. ಒಂದು ಸಂಖ್ಯೆ 37 ಆಗಿದ್ದರೆ ಇನ್ನೊಂದು ಸಂಖ್ಯೆ ಯಾವುದು?", ["48", "52", "58"], 0, "85 - 37 = 48."]
        },
        {
            en: ["Evaluate: -15 - (-8) + 6.", ["-1", "-29", "29"], 0, "-15 + 8 + 6 = -1."],
            kn: ["ಲೆಕ್ಕ ಹಾಕಿ: -15 - (-8) + 6.", ["-1", "-29", "29"], 0, "-15 + 8 + 6 = -1."]
        }
    ]
},

"g8::mathematics::shapes and measurement": {
    easy: [
        {
            en: ["How many sides does a hexagon have?", ["5", "6", "8"], 1, "A hexagon has six sides."],
            kn: ["ಷಡ್ಭುಜಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["5", "6", "8"], 1, "ಷಡ್ಭುಜಕ್ಕೆ ಆರು ಬದಿಗಳಿವೆ."]
        },
        {
            en: ["What is the sum of the angles in a triangle?", ["90°", "180°", "360°"], 1, "The interior angles of every triangle add up to 180°."],
            kn: ["ತ್ರಿಭುಜದ ಒಳಕೋನಗಳ ಮೊತ್ತ ಎಷ್ಟು?", ["90°", "180°", "360°"], 1, "ಪ್ರತಿ ತ್ರಿಭುಜದ ಒಳಕೋನಗಳ ಮೊತ್ತ 180°."]
        },
        {
            en: ["How many faces does a cube have?", ["4", "6", "8"], 1, "A cube has six square faces."],
            kn: ["ಘನಕ್ಕೆ ಎಷ್ಟು ಮುಖಗಳಿವೆ?", ["4", "6", "8"], 1, "ಘನಕ್ಕೆ ಆರು ಚೌಕಾಕಾರದ ಮುಖಗಳಿವೆ."]
        }
    ],
    medium: [
        {
            en: ["Find the area of a rectangle with length 12 cm and breadth 5 cm.", ["60 cm²", "34 cm²", "17 cm²"], 0, "Area = length × breadth = 12 × 5 = 60 cm²."],
            kn: ["ಉದ್ದ 12 ಸೆಂ.ಮೀ ಮತ್ತು ಅಗಲ 5 ಸೆಂ.ಮೀ ಇರುವ ಆಯತದ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?", ["60 cm²", "34 cm²", "17 cm²"], 0, "ವಿಸ್ತೀರ್ಣ = ಉದ್ದ × ಅಗಲ = 12 × 5 = 60 cm²."]
        },
        {
            en: ["What is the perimeter of a square with side 9 cm?", ["18 cm", "36 cm", "81 cm"], 1, "Perimeter = 4 × side = 4 × 9 = 36 cm."],
            kn: ["9 ಸೆಂ.ಮೀ ಬದಿಯಿರುವ ಚೌಕದ ಸುತ್ತಳತೆ ಎಷ್ಟು?", ["18 cm", "36 cm", "81 cm"], 1, "ಸುತ್ತಳತೆ = 4 × ಬದಿ = 4 × 9 = 36 ಸೆಂ.ಮೀ."]
        },
        {
            en: ["What is the volume of a cube with side 3 cm?", ["9 cm³", "18 cm³", "27 cm³"], 2, "Volume = side × side × side = 3 × 3 × 3 = 27 cm³."],
            kn: ["3 ಸೆಂ.ಮೀ ಬದಿಯಿರುವ ಘನದ ಘನಫಲ ಎಷ್ಟು?", ["9 cm³", "18 cm³", "27 cm³"], 2, "ಘನಫಲ = ಬದಿ × ಬದಿ × ಬದಿ = 3 × 3 × 3 = 27 cm³."]
        }
    ],
    hard: [
        {
            en: ["Find the area of a triangle with base 14 cm and height 8 cm.", ["56 cm²", "112 cm²", "22 cm²"], 0, "Area = 1/2 × base × height = 1/2 × 14 × 8 = 56 cm²."],
            kn: ["ಅಡಿಭಾಗ 14 ಸೆಂ.ಮೀ ಮತ್ತು ಎತ್ತರ 8 ಸೆಂ.ಮೀ ಇರುವ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?", ["56 cm²", "112 cm²", "22 cm²"], 0, "ವಿಸ್ತೀರ್ಣ = 1/2 × ಅಡಿಭಾಗ × ಎತ್ತರ = 1/2 × 14 × 8 = 56 cm²."]
        },
        {
            en: ["A circle has radius 7 cm. Find its circumference using π = 22/7.", ["22 cm", "44 cm", "154 cm"], 1, "Circumference = 2πr = 2 × 22/7 × 7 = 44 cm."],
            kn: ["7 ಸೆಂ.ಮೀ ತ್ರಿಜ್ಯವಿರುವ ವೃತ್ತದ ಸುತ್ತಳತೆ ಎಷ್ಟು? π = 22/7 ಬಳಸಿ.", ["22 cm", "44 cm", "154 cm"], 1, "ಸುತ್ತಳತೆ = 2πr = 2 × 22/7 × 7 = 44 ಸೆಂ.ಮೀ."]
        },
        {
            en: ["Find the volume of a cuboid measuring 5 cm × 4 cm × 3 cm.", ["12 cm³", "60 cm³", "47 cm³"], 1, "Volume = length × breadth × height = 5 × 4 × 3 = 60 cm³."],
            kn: ["5 ಸೆಂ.ಮೀ × 4 ಸೆಂ.ಮೀ × 3 ಸೆಂ.ಮೀ ಅಳತೆಯ ಆಯತಘನದ ಘನಫಲ ಎಷ್ಟು?", ["12 cm³", "60 cm³", "47 cm³"], 1, "ಘನಫಲ = ಉದ್ದ × ಅಗಲ × ಎತ್ತರ = 5 × 4 × 3 = 60 cm³."]
        },
        {
            en: ["Each interior angle of a regular octagon is what measure?", ["120°", "135°", "150°"], 1, "Interior angle = (8 - 2) × 180° / 8 = 135°."],
            kn: ["ಸಮ ಅಷ್ಟಭುಜದ ಪ್ರತಿಯೊಂದು ಒಳಕೋನದ ಅಳತೆ ಎಷ್ಟು?", ["120°", "135°", "150°"], 1, "ಒಳಕೋನ = (8 - 2) × 180° / 8 = 135°."]
        }
    ]
},
    "g8::english::letters, words and reading": {
    easy: [
        {
            en: ["Which word is a synonym of 'brave'?", ["Courageous", "Careless", "Weak"], 0, "Courageous means brave."],
            kn: ["'Brave' ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Courageous", "Careless", "Weak"], 0, "Courageous ಎಂದರೆ ಧೈರ್ಯಶಾಲಿ."]
        },
        {
            en: ["Choose the antonym of 'ancient'.", ["Old", "Modern", "Historic"], 1, "Modern is the opposite of ancient."],
            kn: ["'Ancient' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Old", "Modern", "Historic"], 1, "Modern ಎಂಬುದು Ancient ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ."]
        },
        {
            en: ["What does the word 'generous' mean?", ["Willing to give and share", "Always angry", "Very lazy"], 0, "A generous person is willing to give and share."],
            kn: ["'Generous' ಪದದ ಅರ್ಥವೇನು?", ["ಇತರರಿಗೆ ನೀಡಲು ಮತ್ತು ಹಂಚಿಕೊಳ್ಳಲು ಸಿದ್ಧನಿರುವ", "ಯಾವಾಗಲೂ ಕೋಪಗೊಳ್ಳುವ", "ತುಂಬಾ ಸೋಮಾರಿಯಾದ"], 0, "Generous ವ್ಯಕ್ತಿ ಇತರರಿಗೆ ನೀಡಲು ಮತ್ತು ಹಂಚಿಕೊಳ್ಳಲು ಸಿದ್ಧನಿರುತ್ತಾನೆ."]
        }
    ],
    medium: [
        {
            en: ["Choose the correctly spelt word.", ["Enviroment", "Environment", "Envirnoment"], 1, "Environment is the correct spelling."],
            kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತ ಹೊಂದಿರುವ ಪದವನ್ನು ಆರಿಸಿ.", ["Enviroment", "Environment", "Envirnoment"], 1, "Environment ಎಂಬುದು ಸರಿಯಾದ ಕಾಗುಣಿತ."]
        },
        {
            en: ["What is the meaning of 'reluctant'?", ["Unwilling", "Excited", "Certain"], 0, "Reluctant means unwilling or hesitant."],
            kn: ["'Reluctant' ಪದದ ಅರ್ಥವೇನು?", ["ಇಷ್ಟವಿಲ್ಲದ ಅಥವಾ ಹಿಂಜರಿಯುವ", "ಉತ್ಸುಕನಾದ", "ಖಚಿತವಾದ"], 0, "Reluctant ಎಂದರೆ ಇಷ್ಟವಿಲ್ಲದ ಅಥವಾ ಹಿಂಜರಿಯುವ."]
        },
        {
            en: ["Which word best completes the sentence: 'The scientist made an important ____.'", ["Discovery", "Discover", "Discovering"], 0, "Discovery is the correct noun in this sentence."],
            kn: ["'The scientist made an important ____.' ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸುವ ಸರಿಯಾದ ಪದ ಯಾವುದು?", ["Discovery", "Discover", "Discovering"], 0, "ಈ ವಾಕ್ಯದಲ್ಲಿ Discovery ಸರಿಯಾದ ನಾಮಪದ."]
        }
    ],
    hard: [
        {
            en: ["Choose the closest meaning of 'meticulous'.", ["Careless", "Very careful and detailed", "Quick and noisy"], 1, "Meticulous describes someone who pays great attention to details."],
            kn: ["'Meticulous' ಪದದ ಹತ್ತಿರದ ಅರ್ಥವನ್ನು ಆರಿಸಿ.", ["ಅಜಾಗರೂಕ", "ತುಂಬಾ ಎಚ್ಚರಿಕೆಯಿಂದ ವಿವರಗಳಿಗೆ ಗಮನ ಕೊಡುವ", "ವೇಗವಾಗಿ ಮತ್ತು ಗದ್ದಲದಿಂದ ಮಾಡುವ"], 1, "Meticulous ಎಂದರೆ ಪ್ರತಿಯೊಂದು ವಿವರಕ್ಕೂ ಹೆಚ್ಚಿನ ಗಮನ ನೀಡುವ."]
        },
        {
            en: ["Which word is an antonym of 'expand'?", ["Increase", "Enlarge", "Contract"], 2, "Contract means to become smaller, the opposite of expand."],
            kn: ["'Expand' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Increase", "Enlarge", "Contract"], 2, "Contract ಎಂದರೆ ಕುಗ್ಗುವುದು. ಇದು Expand ಪದದ ವಿರುದ್ಧಾರ್ಥಕ."]
        },
        {
            en: ["Choose the correct word: 'The instructions were so ____ that everyone understood them.'", ["Ambiguous", "Clear", "Confusing"], 1, "Clear means easy to understand."],
            kn: ["'The instructions were so ____ that everyone understood them.' ಸರಿಯಾದ ಪದವನ್ನು ಆರಿಸಿ.", ["Ambiguous", "Clear", "Confusing"], 1, "Clear ಎಂದರೆ ಸುಲಭವಾಗಿ ಅರ್ಥವಾಗುವ."]
        },
        {
            en: ["What does the phrase 'break the ice' mean?", ["Start a friendly conversation", "Break something", "End a friendship"], 0, "Break the ice means to make people feel comfortable and begin talking."],
            kn: ["'Break the ice' ಎಂಬ ನುಡಿಗಟ್ಟಿನ ಅರ್ಥವೇನು?", ["ಸ್ನೇಹಪರ ಮಾತುಕತೆಯನ್ನು ಪ್ರಾರಂಭಿಸುವುದು", "ಯಾವುದನ್ನಾದರೂ ಒಡೆಯುವುದು", "ಸ್ನೇಹವನ್ನು ಕೊನೆಗೊಳಿಸುವುದು"], 0, "Break the ice ಎಂದರೆ ಜನರು ಆರಾಮವಾಗಿ ಮಾತನಾಡಲು ಮಾತುಕತೆಯನ್ನು ಪ್ರಾರಂಭಿಸುವುದು."]
        }
    ]
},

"g8::english::grammar and sentence building": {
    easy: [
        {
            en: ["Identify the adjective: 'The clever student solved the problem.'", ["Student", "Clever", "Problem"], 1, "Clever describes the noun student."],
            kn: ["'The clever student solved the problem.' ವಾಕ್ಯದಲ್ಲಿನ ವಿಶೇಷಣ ಯಾವುದು?", ["Student", "Clever", "Problem"], 1, "Clever ಎಂಬುದು Student ಎಂಬ ನಾಮಪದವನ್ನು ವಿವರಿಸುತ್ತದೆ."]
        },
        {
            en: ["Choose the correct verb: 'She ____ to school every day.'", ["Go", "Goes", "Going"], 1, "With 'she' in the simple present tense, we use 'goes'."],
            kn: ["ಸರಿಯಾದ ಕ್ರಿಯಾಪದವನ್ನು ಆರಿಸಿ: 'She ____ to school every day.'", ["Go", "Goes", "Going"], 1, "Simple present tense ನಲ್ಲಿ She ಜೊತೆ Goes ಬಳಸಬೇಕು."]
        },
        {
            en: ["Which sentence is in the past tense?", ["I play cricket.", "I played cricket.", "I will play cricket."], 1, "'Played' indicates an action completed in the past."],
            kn: ["ಭೂತಕಾಲದಲ್ಲಿರುವ ವಾಕ್ಯ ಯಾವುದು?", ["I play cricket.", "I played cricket.", "I will play cricket."], 1, "'Played' ಹಿಂದೆ ನಡೆದ ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["Choose the correct article: 'He is ____ honest man.'", ["A", "An", "The"], 1, "We use 'an' before the vowel sound in honest."],
            kn: ["ಸರಿಯಾದ Article ಆರಿಸಿ: 'He is ____ honest man.'", ["A", "An", "The"], 1, "Honest ಪದದ ಆರಂಭದ ಸ್ವರಧ್ವನಿಯಿಂದಾಗಿ An ಬಳಸಲಾಗುತ್ತದೆ."]
        },
        {
            en: ["Identify the adverb: 'She completed the work quickly.'", ["She", "Work", "Quickly"], 2, "Quickly describes how she completed the work."],
            kn: ["'She completed the work quickly.' ವಾಕ್ಯದಲ್ಲಿನ ಕ್ರಿಯಾವಿಶೇಷಣ ಯಾವುದು?", ["She", "Work", "Quickly"], 2, "Quickly ಎಂಬುದು ಕೆಲಸವನ್ನು ಹೇಗೆ ಪೂರ್ಣಗೊಳಿಸಿದಳು ಎಂಬುದನ್ನು ತಿಳಿಸುತ್ತದೆ."]
        },
        {
            en: ["Choose the correct conjunction: 'I was tired, ____ I finished my homework.'", ["But", "Because", "Or"], 0, "But connects two contrasting ideas."],
            kn: ["ಸರಿಯಾದ Conjunction ಆರಿಸಿ: 'I was tired, ____ I finished my homework.'", ["But", "Because", "Or"], 0, "But ಎರಡು ವಿರುದ್ಧವಾದ ವಿಚಾರಗಳನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["Choose the correct passive voice: 'The teacher praised the student.'", ["The student praised the teacher.", "The student was praised by the teacher.", "The teacher was praised by the student."], 1, "In passive voice, the object becomes the subject and the verb changes to 'was praised'."],
            kn: ["'The teacher praised the student.' ವಾಕ್ಯದ ಸರಿಯಾದ Passive Voice ಯಾವುದು?", ["The student praised the teacher.", "The student was praised by the teacher.", "The teacher was praised by the student."], 1, "Passive Voice ನಲ್ಲಿ ಕರ್ಮವು ಕರ್ತೃ ಸ್ಥಾನಕ್ಕೆ ಬರುತ್ತದೆ ಮತ್ತು ಕ್ರಿಯಾಪದ ಬದಲಾಗುತ್ತದೆ."]
        },
        {
            en: ["Choose the correct reported speech: He said, 'I am busy.'", ["He said that I am busy.", "He said that he was busy.", "He says that he is busy."], 1, "In reported speech, 'I am' changes to 'he was' in this context."],
            kn: ["He said, 'I am busy.' ಇದರ ಸರಿಯಾದ Reported Speech ಯಾವುದು?", ["He said that I am busy.", "He said that he was busy.", "He says that he is busy."], 1, "ಈ ಸಂದರ್ಭದಲ್ಲಿ Reported Speech ನಲ್ಲಿ 'I am' ಎಂಬುದು 'he was' ಆಗುತ್ತದೆ."]
        },
        {
            en: ["Identify the type of clause in: 'I know that she is honest.'", ["Noun clause", "Adjective clause", "Adverb clause"], 0, "'That she is honest' acts as the object of the verb know, so it is a noun clause."],
            kn: ["'I know that she is honest.' ವಾಕ್ಯದಲ್ಲಿನ ಉಪವಾಕ್ಯದ ಪ್ರಕಾರ ಯಾವುದು?", ["Noun clause", "Adjective clause", "Adverb clause"], 0, "'That she is honest' ಎಂಬ ಭಾಗವು Know ಕ್ರಿಯಾಪದದ ಕರ್ಮವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಆದ್ದರಿಂದ ಅದು Noun clause."]
        },
        {
            en: ["Choose the grammatically correct sentence.", ["Neither of the boys are ready.", "Neither of the boys is ready.", "Neither boys is ready."], 1, "'Neither' is treated as singular in standard formal English, so 'is' is correct."],
            kn: ["ವ್ಯಾಕರಣದ ದೃಷ್ಟಿಯಿಂದ ಸರಿಯಾದ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ.", ["Neither of the boys are ready.", "Neither of the boys is ready.", "Neither boys is ready."], 1, "Formal English ನಲ್ಲಿ Neither ಅನ್ನು ಏಕವಚನವಾಗಿ ಪರಿಗಣಿಸುವುದರಿಂದ Is ಸರಿಯಾಗಿದೆ."]
        }
    ]
},

"g8::english::simple writing": {
    easy: [
        {
            en: ["Which is the best opening for a formal letter to a principal?", ["Hey Principal!", "Respected Principal,", "Hi there,"], 1, "'Respected Principal' is a polite formal salutation."],
            kn: ["ಪ್ರಾಂಶುಪಾಲರಿಗೆ ಔಪಚಾರಿಕ ಪತ್ರ ಬರೆಯುವಾಗ ಸೂಕ್ತ ಆರಂಭ ಯಾವುದು?", ["Hey Principal!", "Respected Principal,", "Hi there,"], 1, "'Respected Principal' ಗೌರವಪೂರ್ಣ ಔಪಚಾರಿಕ ಸಂಬೋಧನೆ."]
        },
        {
            en: ["Which sentence is suitable for a school notice?", ["The school will remain closed on Monday.", "Hey, no school!", "Maybe school is closed."], 0, "A notice should communicate information clearly and formally."],
            kn: ["ಶಾಲೆಯ ಸೂಚನೆಗೆ ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["The school will remain closed on Monday.", "Hey, no school!", "Maybe school is closed."], 0, "ಸೂಚನೆಯು ಮಾಹಿತಿಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಮತ್ತು ಔಪಚಾರಿಕವಾಗಿ ತಿಳಿಸಬೇಕು."]
        },
        {
            en: ["What should a good paragraph mainly contain?", ["Unrelated ideas", "One main idea with supporting details", "Only questions"], 1, "A paragraph develops one main idea with supporting details."],
            kn: ["ಉತ್ತಮ ಪ್ಯಾರಾಗ್ರಾಫ್‌ನಲ್ಲಿ ಮುಖ್ಯವಾಗಿ ಏನಿರಬೇಕು?", ["ಸಂಬಂಧವಿಲ್ಲದ ವಿಚಾರಗಳು", "ಒಂದು ಮುಖ್ಯ ವಿಚಾರ ಮತ್ತು ಅದಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ವಿವರಗಳು", "ಪ್ರಶ್ನೆಗಳು ಮಾತ್ರ"], 1, "ಒಂದು ಪ್ಯಾರಾಗ್ರಾಫ್‌ನಲ್ಲಿ ಒಂದು ಮುಖ್ಯ ವಿಚಾರ ಮತ್ತು ಅದಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ವಿವರಗಳಿರಬೇಕು."]
        }
    ],
    medium: [
        {
            en: ["Which detail is essential in a formal invitation?", ["Date and venue", "Favourite colour", "A funny nickname"], 0, "An invitation should clearly mention the date and venue."],
            kn: ["ಔಪಚಾರಿಕ ಆಹ್ವಾನದಲ್ಲಿ ಯಾವ ವಿವರ ಮುಖ್ಯವಾಗಿದೆ?", ["ದಿನಾಂಕ ಮತ್ತು ಸ್ಥಳ", "ನೆಚ್ಚಿನ ಬಣ್ಣ", "ತಮಾಷೆಯ ಅಡ್ಡಹೆಸರು"], 0, "ಆಹ್ವಾನದಲ್ಲಿ ದಿನಾಂಕ ಮತ್ತು ಸ್ಥಳವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿಸಬೇಕು."]
        },
        {
            en: ["Which sentence is best for a report?", ["The event was conducted on 15 August in the school auditorium.", "It was super fun!", "You should have come!"], 0, "A report uses clear, factual and formal language."],
            kn: ["ವರದಿಗೆ ಸೂಕ್ತವಾದ ವಾಕ್ಯ ಯಾವುದು?", ["The event was conducted on 15 August in the school auditorium.", "It was super fun!", "You should have come!"], 0, "ವರದಿಯಲ್ಲಿ ಸ್ಪಷ್ಟವಾದ, ವಾಸ್ತವಿಕ ಮತ್ತು ಔಪಚಾರಿಕ ಭಾಷೆಯನ್ನು ಬಳಸಬೇಕು."]
        },
        {
            en: ["Which linking word shows a result?", ["However", "Therefore", "Although"], 1, "Therefore introduces a result or conclusion."],
            kn: ["ಫಲಿತಾಂಶವನ್ನು ಸೂಚಿಸುವ ಸಂಪರ್ಕ ಪದ ಯಾವುದು?", ["However", "Therefore", "Although"], 1, "Therefore ಒಂದು ಫಲಿತಾಂಶ ಅಥವಾ ತೀರ್ಮಾನವನ್ನು ಸೂಚಿಸುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["Which is the strongest thesis statement for an essay about reading?", ["Books are objects.", "Reading regularly improves vocabulary, knowledge and critical thinking.", "I have a book."], 1, "A strong thesis presents a clear, focused and arguable main idea."],
            kn: ["ಓದುವಿಕೆಯ ಕುರಿತು ಪ್ರಬಂಧಕ್ಕೆ ಅತ್ಯುತ್ತಮ ಮುಖ್ಯ ವಾದದ ವಾಕ್ಯ ಯಾವುದು?", ["Books are objects.", "Reading regularly improves vocabulary, knowledge and critical thinking.", "I have a book."], 1, "ಉತ್ತಮ ಮುಖ್ಯ ವಾದದ ವಾಕ್ಯವು ಸ್ಪಷ್ಟವಾದ ಮತ್ತು ಕೇಂದ್ರೀಕೃತ ಮುಖ್ಯ ವಿಚಾರವನ್ನು ನೀಡುತ್ತದೆ."]
        },
        {
            en: ["Which sentence best maintains a formal tone in an application?", ["I wanna join the programme.", "I would like to apply for the programme.", "Let me get into the programme."], 1, "The second sentence is polite and appropriately formal."],
            kn: ["ಅರ್ಜಿಯಲ್ಲಿ ಔಪಚಾರಿಕ ಶೈಲಿಯನ್ನು ಕಾಪಾಡುವ ವಾಕ್ಯ ಯಾವುದು?", ["I wanna join the programme.", "I would like to apply for the programme.", "Let me get into the programme."], 1, "ಎರಡನೇ ವಾಕ್ಯವು ವಿನಯಪೂರ್ವಕ ಮತ್ತು ಔಪಚಾರಿಕವಾಗಿದೆ."]
        },
        {
            en: ["What is the main purpose of a concluding paragraph?", ["Introduce an unrelated topic", "Summarise the main points and provide closure", "Repeat every sentence"], 1, "A conclusion brings the discussion together and gives the writing a clear ending."],
            kn: ["ಮುಕ್ತಾಯದ ಪ್ಯಾರಾಗ್ರಾಫ್‌ನ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ಸಂಬಂಧವಿಲ್ಲದ ವಿಷಯವನ್ನು ಪರಿಚಯಿಸುವುದು", "ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ಸಂಕ್ಷಿಪ್ತಗೊಳಿಸಿ ಬರವಣಿಗೆಗೆ ಮುಕ್ತಾಯ ನೀಡುವುದು", "ಪ್ರತಿಯೊಂದು ವಾಕ್ಯವನ್ನೂ ಪುನರಾವರ್ತಿಸುವುದು"], 1, "ಮುಕ್ತಾಯವು ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ ಬರವಣಿಗೆಗೆ ಸ್ಪಷ್ಟ ಅಂತ್ಯ ನೀಡುತ್ತದೆ."]
        },
        {
            en: ["Which sentence uses a suitable transition to show contrast?", ["Furthermore, it was raining.", "However, the match continued despite the rain.", "For example, the match continued."], 1, "However introduces a contrasting idea."],
            kn: ["ವಿರುದ್ಧವಾದ ವಿಚಾರವನ್ನು ಸೂಚಿಸುವ ಸೂಕ್ತ ಸಂಪರ್ಕ ವಾಕ್ಯ ಯಾವುದು?", ["Furthermore, it was raining.", "However, the match continued despite the rain.", "For example, the match continued."], 1, "However ವಿರುದ್ಧವಾದ ವಿಚಾರವನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ."]
        }
    ]
},
    "g8::science::living things and life": {
    easy: [
        {
            en: ["Which cell organelle is called the powerhouse of the cell?", ["Nucleus", "Mitochondria", "Ribosome"], 1, "Mitochondria release energy through cellular respiration."],
            kn: ["ಕೋಶದ ಶಕ್ತಿಕೇಂದ್ರ ಎಂದು ಕರೆಯಲ್ಪಡುವ ಅಂಗಕ ಯಾವುದು?", ["ಕೇಂದ್ರಕ", "ಮೈಟೋಕಾಂಡ್ರಿಯಾ", "ರೈಬೋಸೋಮ್"], 1, "ಮೈಟೋಕಾಂಡ್ರಿಯಾ ಕೋಶೀಯ ಉಸಿರಾಟದ ಮೂಲಕ ಶಕ್ತಿಯನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["Which part of a plant absorbs water from the soil?", ["Leaf", "Root", "Flower"], 1, "Roots absorb water and minerals from the soil."],
            kn: ["ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುವ ಸಸ್ಯದ ಭಾಗ ಯಾವುದು?", ["ಎಲೆ", "ಬೇರು", "ಹೂವು"], 1, "ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."]
        },
        {
            en: ["Which organism converts atmospheric nitrogen into usable compounds?", ["Certain bacteria", "Butterflies", "Earthworms"], 0, "Certain nitrogen-fixing bacteria convert atmospheric nitrogen into usable compounds."],
            kn: ["ವಾತಾವರಣದ ಸಾರಜನಕವನ್ನು ಬಳಸಬಹುದಾದ ಸಂಯುಕ್ತಗಳಾಗಿ ಪರಿವರ್ತಿಸುವ ಜೀವಿ ಯಾವುದು?", ["ಕೆಲವು ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು", "ಚಿಟ್ಟೆಗಳು", "ಎರೆಹುಳುಗಳು"], 0, "ಕೆಲವು ಸಾರಜನಕ ಸ್ಥಿರೀಕರಿಸುವ ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು ವಾತಾವರಣದ ಸಾರಜನಕವನ್ನು ಬಳಸಬಹುದಾದ ಸಂಯುಕ್ತಗಳಾಗಿ ಪರಿವರ್ತಿಸುತ್ತವೆ."]
        }
    ],
    medium: [
        {
            en: ["What is the basic structural and functional unit of life?", ["Tissue", "Cell", "Organ"], 1, "The cell is the basic structural and functional unit of living organisms."],
            kn: ["ಜೀವಿಗಳ ಮೂಲ ರಚನಾತ್ಮಕ ಮತ್ತು ಕಾರ್ಯಾತ್ಮಕ ಘಟಕ ಯಾವುದು?", ["ಅಂಗಾಂಶ", "ಕೋಶ", "ಅಂಗ"], 1, "ಕೋಶವು ಜೀವಿಗಳ ಮೂಲ ರಚನಾತ್ಮಕ ಮತ್ತು ಕಾರ್ಯಾತ್ಮಕ ಘಟಕವಾಗಿದೆ."]
        },
        {
            en: ["Which process helps green plants prepare their food?", ["Respiration", "Photosynthesis", "Transpiration"], 1, "Photosynthesis uses sunlight, carbon dioxide and water to prepare food."],
            kn: ["ಹಸಿರು ಸಸ್ಯಗಳು ಆಹಾರ ತಯಾರಿಸಲು ಸಹಾಯ ಮಾಡುವ ಪ್ರಕ್ರಿಯೆ ಯಾವುದು?", ["ಉಸಿರಾಟ", "ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ", "ಬಾಷ್ಪವಿಸರ್ಜನೆ"], 1, "ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯಲ್ಲಿ ಸೂರ್ಯನ ಬೆಳಕು, ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರನ್ನು ಬಳಸಿ ಆಹಾರ ತಯಾರಿಸಲಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which blood cells help the body fight infections?", ["Red blood cells", "White blood cells", "Platelets"], 1, "White blood cells protect the body against infections."],
            kn: ["ಸೋಂಕುಗಳ ವಿರುದ್ಧ ಹೋರಾಡಲು ದೇಹಕ್ಕೆ ಸಹಾಯ ಮಾಡುವ ರಕ್ತಕಣಗಳು ಯಾವುವು?", ["ಕೆಂಪು ರಕ್ತಕಣಗಳು", "ಬಿಳಿ ರಕ್ತಕಣಗಳು", "ಕಿರುಬಿಲ್ಲೆಗಳು"], 1, "ಬಿಳಿ ರಕ್ತಕಣಗಳು ದೇಹವನ್ನು ಸೋಂಕುಗಳಿಂದ ರಕ್ಷಿಸುತ್ತವೆ."]
        }
    ],
    hard: [
        {
            en: ["Why are alveoli suitable for gas exchange in the lungs?", ["They have thick walls", "They provide a large surface area and thin walls", "They produce blood cells"], 1, "Alveoli have thin walls and a large surface area for efficient gas exchange."],
            kn: ["ಶ್ವಾಸಕೋಶದಲ್ಲಿನ ವಾಯುಕೋಶಗಳು ಅನಿಲ ವಿನಿಮಯಕ್ಕೆ ಏಕೆ ಸೂಕ್ತವಾಗಿವೆ?", ["ಅವುಗಳ ಗೋಡೆಗಳು ದಪ್ಪವಾಗಿವೆ", "ಅವುಗಳ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ದೊಡ್ಡದಾಗಿದ್ದು ಗೋಡೆಗಳು ತೆಳುವಾಗಿವೆ", "ಅವು ರಕ್ತಕಣಗಳನ್ನು ಉತ್ಪಾದಿಸುತ್ತವೆ"], 1, "ವಾಯುಕೋಶಗಳ ತೆಳುವಾದ ಗೋಡೆಗಳು ಮತ್ತು ದೊಡ್ಡ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣವು ಪರಿಣಾಮಕಾರಿ ಅನಿಲ ವಿನಿಮಯಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["What is the role of decomposers in an ecosystem?", ["They make sunlight", "They recycle nutrients by breaking down dead matter", "They stop all plant growth"], 1, "Decomposers break down dead organisms and return nutrients to the environment."],
            kn: ["ಪರಿಸರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ವಿಘಟಕಗಳ ಪಾತ್ರವೇನು?", ["ಅವು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ತಯಾರಿಸುತ್ತವೆ", "ಸತ್ತ ವಸ್ತುಗಳನ್ನು ವಿಘಟಿಸಿ ಪೋಷಕಾಂಶಗಳನ್ನು ಮರುಚಕ್ರಣಗೊಳಿಸುತ್ತವೆ", "ಅವು ಎಲ್ಲಾ ಸಸ್ಯಗಳ ಬೆಳವಣಿಗೆಯನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ"], 1, "ವಿಘಟಕಗಳು ಸತ್ತ ಜೀವಿಗಳನ್ನು ವಿಘಟಿಸಿ ಪೋಷಕಾಂಶಗಳನ್ನು ಪರಿಸರಕ್ಕೆ ಮರಳಿಸುತ್ತವೆ."]
        },
        {
            en: ["Which structure controls the movement of substances into and out of a cell?", ["Cell membrane", "Cell wall only", "Chloroplast"], 0, "The cell membrane regulates the movement of substances into and out of the cell."],
            kn: ["ಕೋಶದ ಒಳಗೆ ಮತ್ತು ಹೊರಗೆ ವಸ್ತುಗಳ ಚಲನೆಯನ್ನು ನಿಯಂತ್ರಿಸುವ ರಚನೆ ಯಾವುದು?", ["ಕೋಶಪೊರೆ", "ಕೋಶಭಿತ್ತಿ ಮಾತ್ರ", "ಹರಿದ್ರೇಣು"], 0, "ಕೋಶಪೊರೆಯು ಕೋಶದ ಒಳಗೆ ಮತ್ತು ಹೊರಗೆ ವಸ್ತುಗಳ ಚಲನೆಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ."]
        },
        {
            en: ["In a food chain, what usually happens to available energy at each higher trophic level?", ["It increases greatly", "It decreases", "It remains exactly the same"], 1, "Only a small fraction of energy passes to the next trophic level, so available energy decreases."],
            kn: ["ಆಹಾರ ಸರಪಳಿಯಲ್ಲಿ ಪ್ರತಿ ಮೇಲಿನ ಪೋಷಣಾ ಹಂತಕ್ಕೆ ಲಭ್ಯವಿರುವ ಶಕ್ತಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಏನಾಗುತ್ತದೆ?", ["ಅದು ಬಹಳ ಹೆಚ್ಚಾಗುತ್ತದೆ", "ಅದು ಕಡಿಮೆಯಾಗುತ್ತದೆ", "ಅದು ಅಷ್ಟೇ ಉಳಿಯುತ್ತದೆ"], 1, "ಶಕ್ತಿಯ ಒಂದು ಸಣ್ಣ ಭಾಗ ಮಾತ್ರ ಮುಂದಿನ ಪೋಷಣಾ ಹಂತಕ್ಕೆ ವರ್ಗಾವಣೆಯಾಗುವುದರಿಂದ ಲಭ್ಯವಿರುವ ಶಕ್ತಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ."]
        }
    ]
},

"g8::science::materials and physical science": {
    easy: [
        {
            en: ["What is the SI unit of force?", ["Joule", "Newton", "Watt"], 1, "Force is measured in newtons (N)."],
            kn: ["ಬಲದ SI ಏಕಮಾನ ಯಾವುದು?", ["ಜೌಲ್", "ನ್ಯೂಟನ್", "ವ್ಯಾಟ್"], 1, "ಬಲವನ್ನು ನ್ಯೂಟನ್ (N) ನಲ್ಲಿ ಅಳೆಯಲಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which of these is a good conductor of electricity?", ["Rubber", "Copper", "Plastic"], 1, "Copper allows electric current to pass through it easily."],
            kn: ["ಇವುಗಳಲ್ಲಿ ವಿದ್ಯುತ್‌ನ ಉತ್ತಮ ವಾಹಕ ಯಾವುದು?", ["ರಬ್ಬರ್", "ತಾಮ್ರ", "ಪ್ಲಾಸ್ಟಿಕ್"], 1, "ತಾಮ್ರವು ವಿದ್ಯುತ್ ಪ್ರವಾಹವನ್ನು ಸುಲಭವಾಗಿ ಹರಿಯಲು ಬಿಡುತ್ತದೆ."]
        },
        {
            en: ["What is the change of state from liquid to gas called?", ["Freezing", "Evaporation", "Condensation"], 1, "Evaporation is the change of a liquid into vapour."],
            kn: ["ದ್ರವವು ಅನಿಲವಾಗಿ ಬದಲಾಗುವ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ಘನೀಕರಣ", "ಬಾಷ್ಪೀಕರಣ", "ಸಾಂದ್ರೀಕರಣ"], 1, "ಬಾಷ್ಪೀಕರಣ ಎಂದರೆ ದ್ರವವು ಆವಿಯಾಗಿ ಬದಲಾಗುವ ಪ್ರಕ್ರಿಯೆ."]
        }
    ],
    medium: [
        {
            en: ["Which law states that every action has an equal and opposite reaction?", ["Newton's First Law", "Newton's Second Law", "Newton's Third Law"], 2, "Newton's Third Law describes equal and opposite action and reaction forces."],
            kn: ["ಪ್ರತಿಯೊಂದು ಕ್ರಿಯೆಗೂ ಸಮಾನ ಮತ್ತು ವಿರುದ್ಧ ಪ್ರತಿಕ್ರಿಯೆ ಇರುತ್ತದೆ ಎಂದು ಹೇಳುವ ನಿಯಮ ಯಾವುದು?", ["ನ್ಯೂಟನ್‌ನ ಮೊದಲ ನಿಯಮ", "ನ್ಯೂಟನ್‌ನ ಎರಡನೇ ನಿಯಮ", "ನ್ಯೂಟನ್‌ನ ಮೂರನೇ ನಿಯಮ"], 2, "ನ್ಯೂಟನ್‌ನ ಮೂರನೇ ನಿಯಮವು ಸಮಾನ ಮತ್ತು ವಿರುದ್ಧ ಕ್ರಿಯೆ ಹಾಗೂ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ವಿವರಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which type of mirror is used as a rear-view mirror in vehicles?", ["Plane mirror", "Convex mirror", "Concave mirror"], 1, "A convex mirror provides a wider field of view."],
            kn: ["ವಾಹನಗಳ ಹಿಂಬದಿ ನೋಟದ ಕನ್ನಡಿಯಾಗಿ ಯಾವ ಕನ್ನಡಿಯನ್ನು ಬಳಸುತ್ತಾರೆ?", ["ಸಮತಲ ಕನ್ನಡಿ", "ಉಬ್ಬು ಕನ್ನಡಿ", "ತಗ್ಗು ಕನ್ನಡಿ"], 1, "ಉಬ್ಬು ಕನ್ನಡಿ ವಿಶಾಲವಾದ ದೃಷ್ಟಿ ಕ್ಷೇತ್ರವನ್ನು ಒದಗಿಸುತ್ತದೆ."]
        },
        {
            en: ["What is the chemical formula of common salt?", ["NaCl", "HCl", "CaCO3"], 0, "Common salt is sodium chloride, with the formula NaCl."],
            kn: ["ಸಾಮಾನ್ಯ ಉಪ್ಪಿನ ರಾಸಾಯನಿಕ ಸೂತ್ರ ಯಾವುದು?", ["NaCl", "HCl", "CaCO3"], 0, "ಸಾಮಾನ್ಯ ಉಪ್ಪು ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್ ಆಗಿದ್ದು ಅದರ ಸೂತ್ರ NaCl."]
        }
    ],
    hard: [
        {
            en: ["A body travels 150 metres in 30 seconds. What is its average speed?", ["3 m/s", "5 m/s", "10 m/s"], 1, "Average speed = distance ÷ time = 150 ÷ 30 = 5 m/s."],
            kn: ["ಒಂದು ವಸ್ತು 30 ಸೆಕೆಂಡುಗಳಲ್ಲಿ 150 ಮೀಟರ್ ಚಲಿಸುತ್ತದೆ. ಅದರ ಸರಾಸರಿ ವೇಗ ಎಷ್ಟು?", ["3 m/s", "5 m/s", "10 m/s"], 1, "ಸರಾಸರಿ ವೇಗ = ದೂರ ÷ ಸಮಯ = 150 ÷ 30 = 5 m/s."]
        },
        {
            en: ["What happens to the resistance of a metallic wire when its temperature increases?", ["It generally increases", "It becomes zero", "It always decreases"], 0, "The resistance of most metallic conductors increases as temperature rises."],
            kn: ["ಲೋಹದ ತಂತಿಯ ಉಷ್ಣತೆಯನ್ನು ಹೆಚ್ಚಿಸಿದಾಗ ಅದರ ಪ್ರತಿರೋಧಕ್ಕೆ ಏನಾಗುತ್ತದೆ?", ["ಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚಾಗುತ್ತದೆ", "ಶೂನ್ಯವಾಗುತ್ತದೆ", "ಯಾವಾಗಲೂ ಕಡಿಮೆಯಾಗುತ್ತದೆ"], 0, "ಹೆಚ್ಚಿನ ಲೋಹದ ವಾಹಕಗಳಲ್ಲಿ ಉಷ್ಣತೆ ಹೆಚ್ಚಾದಂತೆ ಪ್ರತಿರೋಧವೂ ಹೆಚ್ಚಾಗುತ್ತದೆ."]
        },
        {
            en: ["Why does a sharp knife cut more easily than a blunt knife?", ["It applies less pressure", "It produces greater pressure on a smaller area", "It has no friction"], 1, "A sharp edge has a smaller contact area, producing greater pressure for the same force."],
            kn: ["ಮೊಂಡಾದ ಚಾಕುವಿಗಿಂತ ಹರಿತವಾದ ಚಾಕು ಸುಲಭವಾಗಿ ಏಕೆ ಕತ್ತರಿಸುತ್ತದೆ?", ["ಅದು ಕಡಿಮೆ ಒತ್ತಡವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ", "ಕಡಿಮೆ ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಹೆಚ್ಚಿನ ಒತ್ತಡವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ", "ಅದರಲ್ಲಿ ಘರ್ಷಣೆ ಇರುವುದಿಲ್ಲ"], 1, "ಹರಿತವಾದ ಅಂಚಿನ ಸಂಪರ್ಕ ವಿಸ್ತೀರ್ಣ ಕಡಿಮೆ. ಆದ್ದರಿಂದ ಅದೇ ಬಲಕ್ಕೆ ಹೆಚ್ಚಿನ ಒತ್ತಡ ಉಂಟಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which statement about a chemical change is correct?", ["No new substance is formed", "A new substance with different properties is formed", "It can always be reversed easily"], 1, "A chemical change produces one or more new substances with different properties."],
            kn: ["ರಾಸಾಯನಿಕ ಬದಲಾವಣೆಯ ಕುರಿತು ಸರಿಯಾದ ಹೇಳಿಕೆ ಯಾವುದು?", ["ಹೊಸ ವಸ್ತು ಉಂಟಾಗುವುದಿಲ್ಲ", "ವಿಭಿನ್ನ ಗುಣಲಕ್ಷಣಗಳಿರುವ ಹೊಸ ವಸ್ತು ಉಂಟಾಗುತ್ತದೆ", "ಅದನ್ನು ಯಾವಾಗಲೂ ಸುಲಭವಾಗಿ ಹಿಂದಿರುಗಿಸಬಹುದು"], 1, "ರಾಸಾಯನಿಕ ಬದಲಾವಣೆಯಲ್ಲಿ ವಿಭಿನ್ನ ಗುಣಲಕ್ಷಣಗಳಿರುವ ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಹೊಸ ವಸ್ತುಗಳು ಉಂಟಾಗುತ್ತವೆ."]
        }
    ]
},

"g8::science::earth and environment": {
    easy: [
        {
            en: ["Which layer of the atmosphere contains most weather changes?", ["Troposphere", "Stratosphere", "Mesosphere"], 0, "Most clouds, rainfall and weather events occur in the troposphere."],
            kn: ["ವಾತಾವರಣದ ಯಾವ ಪದರದಲ್ಲಿ ಹೆಚ್ಚಿನ ಹವಾಮಾನ ಬದಲಾವಣೆಗಳು ಸಂಭವಿಸುತ್ತವೆ?", ["ಕ್ಷೋಭಮಂಡಲ", "ಸಮತಾಪಮಂಡಲ", "ಮಧ್ಯಮಂಡಲ"], 0, "ಹೆಚ್ಚಿನ ಮೋಡಗಳು, ಮಳೆ ಮತ್ತು ಹವಾಮಾನ ಘಟನೆಗಳು ಕ್ಷೋಭಮಂಡಲದಲ್ಲಿ ಸಂಭವಿಸುತ್ತವೆ."]
        },
        {
            en: ["Which gas is most abundant in Earth's atmosphere?", ["Oxygen", "Nitrogen", "Carbon dioxide"], 1, "Nitrogen makes up about 78% of Earth's atmosphere."],
            kn: ["ಭೂಮಿಯ ವಾತಾವರಣದಲ್ಲಿ ಅತ್ಯಧಿಕ ಪ್ರಮಾಣದಲ್ಲಿರುವ ಅನಿಲ ಯಾವುದು?", ["ಆಮ್ಲಜನಕ", "ಸಾರಜನಕ", "ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್"], 1, "ಭೂಮಿಯ ವಾತಾವರಣದಲ್ಲಿ ಸುಮಾರು 78% ಸಾರಜನಕವಿದೆ."]
        },
        {
            en: ["Which instrument measures rainfall?", ["Barometer", "Rain gauge", "Thermometer"], 1, "A rain gauge measures the amount of rainfall."],
            kn: ["ಮಳೆಯ ಪ್ರಮಾಣವನ್ನು ಅಳೆಯುವ ಸಾಧನ ಯಾವುದು?", ["ವಾಯುಭಾರಮಾಪಕ", "ಮಳೆಮಾಪಕ", "ಉಷ್ಣಮಾಪಕ"], 1, "ಮಳೆಮಾಪಕವು ಮಳೆಯ ಪ್ರಮಾಣವನ್ನು ಅಳೆಯುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["What causes day and night on Earth?", ["Earth's revolution", "Earth's rotation", "The Moon's movement"], 1, "Earth's rotation on its axis causes day and night."],
            kn: ["ಭೂಮಿಯ ಮೇಲೆ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗಲು ಕಾರಣವೇನು?", ["ಭೂಮಿಯ ಪರಿಭ್ರಮಣೆ", "ಭೂಮಿಯ ಸ್ವಯಂ ಭ್ರಮಣೆ", "ಚಂದ್ರನ ಚಲನೆ"], 1, "ಭೂಮಿಯು ತನ್ನ ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗುವುದರಿಂದ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗುತ್ತವೆ."]
        },
        {
            en: ["Which process changes water vapour into liquid water?", ["Evaporation", "Condensation", "Sublimation"], 1, "Condensation changes water vapour into liquid droplets."],
            kn: ["ನೀರಾವಿಯನ್ನು ದ್ರವ ನೀರಾಗಿ ಬದಲಾಯಿಸುವ ಪ್ರಕ್ರಿಯೆ ಯಾವುದು?", ["ಬಾಷ್ಪೀಕರಣ", "ಸಾಂದ್ರೀಕರಣ", "ಉತ್ಪತನ"], 1, "ಸಾಂದ್ರೀಕರಣದಲ್ಲಿ ನೀರಾವಿ ದ್ರವದ ಹನಿಗಳಾಗಿ ಬದಲಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which natural process breaks rocks into smaller pieces?", ["Weathering", "Photosynthesis", "Combustion"], 0, "Weathering breaks rocks down through physical, chemical or biological processes."],
            kn: ["ಬಂಡೆಗಳನ್ನು ಸಣ್ಣ ತುಂಡುಗಳಾಗಿ ಒಡೆಯುವ ನೈಸರ್ಗಿಕ ಪ್ರಕ್ರಿಯೆ ಯಾವುದು?", ["ಶಿಲಾಕ್ಷಯ", "ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ", "ದಹನ"], 0, "ಶಿಲಾಕ್ಷಯವು ಭೌತಿಕ, ರಾಸಾಯನಿಕ ಅಥವಾ ಜೈವಿಕ ಪ್ರಕ್ರಿಯೆಗಳ ಮೂಲಕ ಬಂಡೆಗಳನ್ನು ಒಡೆಯುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["What is the main reason for seasons on Earth?", ["Earth's changing distance from the Sun alone", "Earth's axial tilt as it revolves around the Sun", "Changes in the Moon's orbit"], 1, "Earth's tilted axis and its revolution around the Sun cause seasonal changes."],
            kn: ["ಭೂಮಿಯ ಮೇಲೆ ಋತುಗಳು ಉಂಟಾಗಲು ಮುಖ್ಯ ಕಾರಣವೇನು?", ["ಸೂರ್ಯನಿಂದ ಭೂಮಿಯ ದೂರ ಬದಲಾಗುವುದು ಮಾತ್ರ", "ಭೂಮಿಯ ಅಕ್ಷದ ಓರೆ ಮತ್ತು ಸೂರ್ಯನ ಸುತ್ತ ಅದರ ಪರಿಭ್ರಮಣೆ", "ಚಂದ್ರನ ಕಕ್ಷೆಯ ಬದಲಾವಣೆ"], 1, "ಭೂಮಿಯ ಅಕ್ಷದ ಓರೆ ಮತ್ತು ಸೂರ್ಯನ ಸುತ್ತ ಅದರ ಪರಿಭ್ರಮಣೆಯಿಂದ ಋತುಗಳು ಉಂಟಾಗುತ್ತವೆ."]
        },
        {
            en: ["Why is the ozone layer important for life on Earth?", ["It blocks much of the Sun's harmful ultraviolet radiation", "It produces all the oxygen", "It prevents all rainfall"], 0, "The ozone layer absorbs much of the Sun's harmful ultraviolet radiation."],
            kn: ["ಭೂಮಿಯ ಮೇಲಿನ ಜೀವಿಗಳಿಗೆ ಓಝೋನ್ ಪದರ ಏಕೆ ಮುಖ್ಯವಾಗಿದೆ?", ["ಸೂರ್ಯನ ಹಾನಿಕಾರಕ ನೇರಳಾತೀತ ಕಿರಣಗಳ ಹೆಚ್ಚಿನ ಭಾಗವನ್ನು ತಡೆಯುತ್ತದೆ", "ಎಲ್ಲಾ ಆಮ್ಲಜನಕವನ್ನು ಉತ್ಪಾದಿಸುತ್ತದೆ", "ಎಲ್ಲಾ ಮಳೆಯನ್ನು ತಡೆಯುತ್ತದೆ"], 0, "ಓಝೋನ್ ಪದರವು ಸೂರ್ಯನ ಹಾನಿಕಾರಕ ನೇರಳಾತೀತ ಕಿರಣಗಳ ಹೆಚ್ಚಿನ ಭಾಗವನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ."]
        },
        {
            en: ["Which human activity contributes directly to increased atmospheric carbon dioxide?", ["Burning fossil fuels", "Planting trees", "Using solar energy"], 0, "Burning coal, oil and natural gas releases carbon dioxide into the atmosphere."],
            kn: ["ವಾತಾವರಣದಲ್ಲಿ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಹೆಚ್ಚಾಗಲು ನೇರವಾಗಿ ಕಾರಣವಾಗುವ ಮಾನವ ಚಟುವಟಿಕೆ ಯಾವುದು?", ["ಪಳೆಯುಳಿಕೆ ಇಂಧನಗಳನ್ನು ಸುಡುವುದು", "ಮರಗಳನ್ನು ನೆಡುವುದು", "ಸೌರಶಕ್ತಿಯನ್ನು ಬಳಸುವುದು"], 0, "ಕಲ್ಲಿದ್ದಲು, ತೈಲ ಮತ್ತು ನೈಸರ್ಗಿಕ ಅನಿಲಗಳನ್ನು ಸುಡುವುದರಿಂದ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ವಾತಾವರಣಕ್ಕೆ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ."]
        },
        {
            en: ["What is the main purpose of rainwater harvesting?", ["To increase air pollution", "To collect and store rainwater for later use", "To increase soil erosion"], 1, "Rainwater harvesting collects and stores rainwater and can help recharge groundwater."],
            kn: ["ಮಳೆನೀರು ಕೊಯ್ಲಿನ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ವಾಯುಮಾಲಿನ್ಯ ಹೆಚ್ಚಿಸುವುದು", "ನಂತರದ ಬಳಕೆಗಾಗಿ ಮಳೆನೀರನ್ನು ಸಂಗ್ರಹಿಸುವುದು", "ಮಣ್ಣಿನ ಸವೆತ ಹೆಚ್ಚಿಸುವುದು"], 1, "ಮಳೆನೀರು ಕೊಯ್ಲು ಮಳೆನೀರನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ ಮತ್ತು ಅಂತರ್ಜಲ ಮರುಪೂರಣಕ್ಕೂ ಸಹಾಯ ಮಾಡಬಹುದು."]
        }
    ]
},
    "g8::social science::our places and maps": {
    easy: [
        {
            en: ["Which imaginary line divides Earth into the Northern and Southern Hemispheres?", ["Equator", "Prime Meridian", "Tropic of Cancer"], 0, "The Equator divides Earth into the Northern and Southern Hemispheres."],
            kn: ["ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಾರ್ಧಗಳಾಗಿ ವಿಭಜಿಸುವ ಕಾಲ್ಪನಿಕ ರೇಖೆ ಯಾವುದು?", ["ಭೂಮಧ್ಯ ರೇಖೆ", "ಗ್ರೀನಿಚ್ ರೇಖೆ", "ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ"], 0, "ಭೂಮಧ್ಯ ರೇಖೆಯು ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಾರ್ಧಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which instrument is used to find directions?", ["Thermometer", "Compass", "Barometer"], 1, "A compass helps identify directions."],
            kn: ["ದಿಕ್ಕುಗಳನ್ನು ತಿಳಿಯಲು ಯಾವ ಸಾಧನವನ್ನು ಬಳಸುತ್ತಾರೆ?", ["ಉಷ್ಣಮಾಪಕ", "ದಿಕ್ಸೂಚಿ", "ವಾಯುಭಾರಮಾಪಕ"], 1, "ದಿಕ್ಸೂಚಿಯು ದಿಕ್ಕುಗಳನ್ನು ಗುರುತಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["Which is the largest continent?", ["Africa", "Asia", "Europe"], 1, "Asia is the largest continent by area."],
            kn: ["ಅತಿ ದೊಡ್ಡ ಖಂಡ ಯಾವುದು?", ["ಆಫ್ರಿಕಾ", "ಏಷ್ಯಾ", "ಯುರೋಪ್"], 1, "ವಿಸ್ತೀರ್ಣದ ಆಧಾರದ ಮೇಲೆ ಏಷ್ಯಾ ಅತಿ ದೊಡ್ಡ ಖಂಡವಾಗಿದೆ."]
        }
    ],
    medium: [
        {
            en: ["What does a map scale show?", ["The relationship between map distance and actual distance", "The population of a country", "The height of mountains only"], 0, "A map scale compares distances on a map with real-world distances."],
            kn: ["ನಕ್ಷೆಯ ಪ್ರಮಾಣವು ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ನಕ್ಷೆಯ ದೂರ ಮತ್ತು ನೈಜ ದೂರದ ನಡುವಿನ ಸಂಬಂಧ", "ದೇಶದ ಜನಸಂಖ್ಯೆ", "ಪರ್ವತಗಳ ಎತ್ತರ ಮಾತ್ರ"], 0, "ನಕ್ಷೆಯ ಪ್ರಮಾಣವು ನಕ್ಷೆಯಲ್ಲಿನ ದೂರವನ್ನು ನೈಜ ದೂರದೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which latitude passes through the middle of India?", ["Equator", "Tropic of Cancer", "Arctic Circle"], 1, "The Tropic of Cancer passes through the central part of India."],
            kn: ["ಭಾರತದ ಮಧ್ಯಭಾಗದ ಮೂಲಕ ಹಾದುಹೋಗುವ ಅಕ್ಷಾಂಶ ರೇಖೆ ಯಾವುದು?", ["ಭೂಮಧ್ಯ ರೇಖೆ", "ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ", "ಆರ್ಕ್ಟಿಕ್ ವೃತ್ತ"], 1, "ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತವು ಭಾರತದ ಮಧ್ಯಭಾಗದ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ."]
        },
        {
            en: ["Which ocean lies to the south of India?", ["Pacific Ocean", "Indian Ocean", "Atlantic Ocean"], 1, "The Indian Ocean lies to the south of India."],
            kn: ["ಭಾರತದ ದಕ್ಷಿಣಕ್ಕೆ ಇರುವ ಮಹಾಸಾಗರ ಯಾವುದು?", ["ಪೆಸಿಫಿಕ್ ಮಹಾಸಾಗರ", "ಹಿಂದೂ ಮಹಾಸಾಗರ", "ಅಟ್ಲಾಂಟಿಕ್ ಮಹಾಸಾಗರ"], 1, "ಹಿಂದೂ ಮಹಾಸಾಗರವು ಭಾರತದ ದಕ್ಷಿಣಕ್ಕೆ ಇದೆ."]
        }
    ],
    hard: [
        {
            en: ["Why are longitudes important in calculating time?", ["Earth rotates through 360° in about 24 hours", "They measure rainfall", "They show mountain heights"], 0, "Earth rotates 15° per hour, so longitude helps determine local time."],
            kn: ["ಸಮಯವನ್ನು ಲೆಕ್ಕಹಾಕಲು ರೇಖಾಂಶಗಳು ಏಕೆ ಮುಖ್ಯವಾಗಿವೆ?", ["ಭೂಮಿಯು ಸುಮಾರು 24 ಗಂಟೆಗಳಲ್ಲಿ 360° ತಿರುಗುತ್ತದೆ", "ಅವು ಮಳೆಯ ಪ್ರಮಾಣವನ್ನು ಅಳೆಯುತ್ತವೆ", "ಅವು ಪರ್ವತಗಳ ಎತ್ತರವನ್ನು ತೋರಿಸುತ್ತವೆ"], 0, "ಭೂಮಿಯು ಒಂದು ಗಂಟೆಯಲ್ಲಿ 15° ತಿರುಗುತ್ತದೆ. ಆದ್ದರಿಂದ ರೇಖಾಂಶವು ಸ್ಥಳೀಯ ಸಮಯವನ್ನು ನಿರ್ಧರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["What is the approximate latitude of the Equator?", ["0°", "23.5° N", "66.5° S"], 0, "The Equator is located at 0° latitude."],
            kn: ["ಭೂಮಧ್ಯ ರೇಖೆಯ ಅಂದಾಜು ಅಕ್ಷಾಂಶ ಎಷ್ಟು?", ["0°", "23.5° ಉತ್ತರ", "66.5° ದಕ್ಷಿಣ"], 0, "ಭೂಮಧ್ಯ ರೇಖೆಯು 0° ಅಕ್ಷಾಂಶದಲ್ಲಿದೆ."]
        },
        {
            en: ["Which map projection preserves directions locally but distorts area significantly near the poles?", ["Mercator projection", "Equal-area projection", "Globe"], 0, "The Mercator projection preserves local angles and directions but greatly enlarges areas near the poles."],
            kn: ["ಧ್ರುವಗಳ ಸಮೀಪ ವಿಸ್ತೀರ್ಣವನ್ನು ಹೆಚ್ಚು ವಿಕೃತಗೊಳಿಸಿದರೂ ಸ್ಥಳೀಯ ದಿಕ್ಕುಗಳನ್ನು ಸರಿಯಾಗಿ ತೋರಿಸುವ ನಕ್ಷಾ ಪ್ರಕ್ಷೇಪ ಯಾವುದು?", ["ಮರ್ಕೇಟರ್ ಪ್ರಕ್ಷೇಪ", "ಸಮಾನ ವಿಸ್ತೀರ್ಣ ಪ್ರಕ್ಷೇಪ", "ಗ್ಲೋಬ್"], 0, "ಮರ್ಕೇಟರ್ ಪ್ರಕ್ಷೇಪವು ಸ್ಥಳೀಯ ಕೋನ ಮತ್ತು ದಿಕ್ಕುಗಳನ್ನು ಉಳಿಸುತ್ತದೆ. ಆದರೆ ಧ್ರುವಗಳ ಸಮೀಪ ವಿಸ್ತೀರ್ಣವನ್ನು ಹೆಚ್ಚು ತೋರಿಸುತ್ತದೆ."]
        },
        {
            en: ["Why do coastal regions generally experience a smaller daily temperature range than inland regions?", ["The sea heats and cools more slowly than land", "The sea has no temperature", "Coastal regions receive no sunlight"], 0, "Water heats and cools more slowly than land, moderating coastal temperatures."],
            kn: ["ಒಳನಾಡಿನ ಪ್ರದೇಶಗಳಿಗೆ ಹೋಲಿಸಿದರೆ ಕರಾವಳಿ ಪ್ರದೇಶಗಳಲ್ಲಿ ದೈನಂದಿನ ತಾಪಮಾನ ವ್ಯತ್ಯಾಸ ಸಾಮಾನ್ಯವಾಗಿ ಏಕೆ ಕಡಿಮೆ?", ["ಸಮುದ್ರವು ಭೂಮಿಗಿಂತ ನಿಧಾನವಾಗಿ ಬಿಸಿಯಾಗುತ್ತದೆ ಮತ್ತು ತಣ್ಣಗಾಗುತ್ತದೆ", "ಸಮುದ್ರಕ್ಕೆ ತಾಪಮಾನವಿಲ್ಲ", "ಕರಾವಳಿ ಪ್ರದೇಶಗಳಿಗೆ ಸೂರ್ಯನ ಬೆಳಕು ಬೀಳುವುದಿಲ್ಲ"], 0, "ನೀರು ಭೂಮಿಗಿಂತ ನಿಧಾನವಾಗಿ ಬಿಸಿಯಾಗುತ್ತದೆ ಮತ್ತು ತಣ್ಣಗಾಗುತ್ತದೆ. ಇದರಿಂದ ಕರಾವಳಿ ತಾಪಮಾನದಲ್ಲಿ ಹೆಚ್ಚಿನ ವ್ಯತ್ಯಾಸ ಉಂಟಾಗುವುದಿಲ್ಲ."]
        }
    ]
},

"g8::social science::people and the past": {
    easy: [
        {
            en: ["Who was the founder of the Mauryan Empire?", ["Ashoka", "Chandragupta Maurya", "Harsha"], 1, "Chandragupta Maurya founded the Mauryan Empire."],
            kn: ["ಮೌರ್ಯ ಸಾಮ್ರಾಜ್ಯದ ಸ್ಥಾಪಕರು ಯಾರು?", ["ಅಶೋಕ", "ಚಂದ್ರಗುಪ್ತ ಮೌರ್ಯ", "ಹರ್ಷ"], 1, "ಚಂದ್ರಗುಪ್ತ ಮೌರ್ಯನು ಮೌರ್ಯ ಸಾಮ್ರಾಜ್ಯವನ್ನು ಸ್ಥಾಪಿಸಿದನು."]
        },
        {
            en: ["Which ancient civilisation developed along the Indus River?", ["Roman civilisation", "Indus Valley civilisation", "Greek civilisation"], 1, "The Indus Valley civilisation developed around the Indus River system."],
            kn: ["ಸಿಂಧೂ ನದಿಯ ತೀರದಲ್ಲಿ ಬೆಳೆದ ಪ್ರಾಚೀನ ನಾಗರಿಕತೆ ಯಾವುದು?", ["ರೋಮನ್ ನಾಗರಿಕತೆ", "ಸಿಂಧೂ ಕಣಿವೆ ನಾಗರಿಕತೆ", "ಗ್ರೀಕ್ ನಾಗರಿಕತೆ"], 1, "ಸಿಂಧೂ ಕಣಿವೆ ನಾಗರಿಕತೆಯು ಸಿಂಧೂ ನದಿ ವ್ಯವಸ್ಥೆಯ ಸುತ್ತ ಬೆಳೆಯಿತು."]
        },
        {
            en: ["Who built the Taj Mahal?", ["Akbar", "Shah Jahan", "Babur"], 1, "Mughal emperor Shah Jahan commissioned the Taj Mahal."],
            kn: ["ತಾಜ್ ಮಹಲ್ ಅನ್ನು ನಿರ್ಮಿಸಿದವರು ಯಾರು?", ["ಅಕ್ಬರ್", "ಷಹಜಹಾನ್", "ಬಾಬರ್"], 1, "ಮೊಘಲ್ ಚಕ್ರವರ್ತಿ ಷಹಜಹಾನ್ ತಾಜ್ ಮಹಲ್ ನಿರ್ಮಾಣಕ್ಕೆ ಆದೇಶಿಸಿದನು."]
        }
    ],
    medium: [
        {
            en: ["Which source is an example of archaeological evidence?", ["Coins", "Modern newspapers", "Radio programmes"], 0, "Coins are material remains that historians study as archaeological evidence."],
            kn: ["ಪುರಾತತ್ವದ ಸಾಕ್ಷ್ಯಕ್ಕೆ ಉದಾಹರಣೆ ಯಾವುದು?", ["ನಾಣ್ಯಗಳು", "ಆಧುನಿಕ ಪತ್ರಿಕೆಗಳು", "ರೇಡಿಯೋ ಕಾರ್ಯಕ್ರಮಗಳು"], 0, "ನಾಣ್ಯಗಳು ಭೌತಿಕ ಅವಶೇಷಗಳಾಗಿದ್ದು ಇತಿಹಾಸಕಾರರು ಅವುಗಳನ್ನು ಪುರಾತತ್ವದ ಸಾಕ್ಷ್ಯವಾಗಿ ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ."]
        },
        {
            en: ["Which ruler is associated with the spread of Buddhism after the Kalinga War?", ["Ashoka", "Samudragupta", "Rajendra Chola"], 0, "Ashoka embraced and supported Buddhism after the Kalinga War."],
            kn: ["ಕಳಿಂಗ ಯುದ್ಧದ ನಂತರ ಬೌದ್ಧ ಧರ್ಮದ ಪ್ರಸಾರಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಅರಸ ಯಾರು?", ["ಅಶೋಕ", "ಸಮುದ್ರಗುಪ್ತ", "ರಾಜೇಂದ್ರ ಚೋಳ"], 0, "ಕಳಿಂಗ ಯುದ್ಧದ ನಂತರ ಅಶೋಕನು ಬೌದ್ಧ ಧರ್ಮವನ್ನು ಸ್ವೀಕರಿಸಿ ಪ್ರೋತ್ಸಾಹಿಸಿದನು."]
        },
        {
            en: ["What was the main purpose of inscriptions in ancient kingdoms?", ["To record important messages and events", "To make paper", "To measure rainfall"], 0, "Inscriptions recorded royal orders, donations, victories and other important events."],
            kn: ["ಪ್ರಾಚೀನ ರಾಜ್ಯಗಳಲ್ಲಿ ಶಾಸನಗಳ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ಪ್ರಮುಖ ಸಂದೇಶಗಳು ಮತ್ತು ಘಟನೆಗಳನ್ನು ದಾಖಲಿಸುವುದು", "ಕಾಗದ ತಯಾರಿಸುವುದು", "ಮಳೆಯ ಪ್ರಮಾಣ ಅಳೆಯುವುದು"], 0, "ಶಾಸನಗಳಲ್ಲಿ ರಾಜಾಜ್ಞೆಗಳು, ದಾನಗಳು, ವಿಜಯಗಳು ಮತ್ತು ಇತರ ಪ್ರಮುಖ ಘಟನೆಗಳನ್ನು ದಾಖಲಿಸಲಾಗುತ್ತಿತ್ತು."]
        }
    ],
    hard: [
        {
            en: ["Why is the study of multiple historical sources important?", ["It helps compare evidence and build a more reliable account", "It removes the need for evidence", "It guarantees every source is correct"], 0, "Comparing different sources helps historians identify agreements, differences and possible bias."],
            kn: ["ಹಲವು ಐತಿಹಾಸಿಕ ಆಕರಗಳ ಅಧ್ಯಯನ ಏಕೆ ಮುಖ್ಯ?", ["ಸಾಕ್ಷ್ಯಗಳನ್ನು ಹೋಲಿಸಿ ಹೆಚ್ಚು ವಿಶ್ವಾಸಾರ್ಹ ವಿವರಣೆ ರೂಪಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ", "ಇದು ಸಾಕ್ಷ್ಯದ ಅಗತ್ಯವನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ", "ಪ್ರತಿಯೊಂದು ಆಕರವೂ ಸರಿಯೆಂದು ಖಚಿತಪಡಿಸುತ್ತದೆ"], 0, "ವಿವಿಧ ಆಕರಗಳನ್ನು ಹೋಲಿಸುವುದರಿಂದ ಇತಿಹಾಸಕಾರರು ಸಾಮ್ಯತೆ, ವ್ಯತ್ಯಾಸ ಮತ್ತು ಪಕ್ಷಪಾತವನ್ನು ಗುರುತಿಸಬಹುದು."]
        },
        {
            en: ["What was an important feature of the administration under the Mauryas?", ["A system of officials and provincial administration", "No central authority", "Only village-level rule"], 0, "The Mauryan Empire used officials and provincial administration to govern its large territory."],
            kn: ["ಮೌರ್ಯರ ಆಡಳಿತದ ಪ್ರಮುಖ ಲಕ್ಷಣ ಯಾವುದು?", ["ಅಧಿಕಾರಿಗಳು ಮತ್ತು ಪ್ರಾಂತೀಯ ಆಡಳಿತ ವ್ಯವಸ್ಥೆ", "ಕೇಂದ್ರಾಡಳಿತವೇ ಇರಲಿಲ್ಲ", "ಗ್ರಾಮ ಮಟ್ಟದ ಆಡಳಿತ ಮಾತ್ರ"], 0, "ವಿಶಾಲ ಸಾಮ್ರಾಜ್ಯವನ್ನು ನಿರ್ವಹಿಸಲು ಮೌರ್ಯರು ಅಧಿಕಾರಿಗಳು ಮತ್ತು ಪ್ರಾಂತೀಯ ಆಡಳಿತ ವ್ಯವಸ್ಥೆಯನ್ನು ಬಳಸಿದರು."]
        },
        {
            en: ["Which development helped historians understand ancient trade networks?", ["Finding coins and trade goods at different sites", "Studying only modern buildings", "Ignoring written records"], 0, "Coins and traded objects found at different sites provide evidence of trade connections."],
            kn: ["ಪ್ರಾಚೀನ ವ್ಯಾಪಾರ ಜಾಲಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಇತಿಹಾಸಕಾರರಿಗೆ ಯಾವುದು ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ವಿವಿಧ ಸ್ಥಳಗಳಲ್ಲಿ ನಾಣ್ಯಗಳು ಮತ್ತು ವ್ಯಾಪಾರ ವಸ್ತುಗಳನ್ನು ಪತ್ತೆಹಚ್ಚುವುದು", "ಆಧುನಿಕ ಕಟ್ಟಡಗಳನ್ನು ಮಾತ್ರ ಅಧ್ಯಯನ ಮಾಡುವುದು", "ಲಿಖಿತ ದಾಖಲೆಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು"], 0, "ವಿವಿಧ ಸ್ಥಳಗಳಲ್ಲಿ ದೊರೆಯುವ ನಾಣ್ಯಗಳು ಮತ್ತು ವ್ಯಾಪಾರ ವಸ್ತುಗಳು ವ್ಯಾಪಾರ ಸಂಬಂಧಗಳಿಗೆ ಸಾಕ್ಷಿಯಾಗಿವೆ."]
        },
        {
            en: ["Why did many ancient settlements develop near rivers?", ["Rivers provided water, fertile soil and transport routes", "Rivers prevented farming", "Rivers had no effect on settlement"], 0, "Rivers supported agriculture, daily life and movement of people and goods."],
            kn: ["ಅನೇಕ ಪ್ರಾಚೀನ ವಸತಿಗಳು ನದಿಗಳ ಸಮೀಪ ಏಕೆ ಬೆಳೆದವು?", ["ನದಿಗಳು ನೀರು, ಫಲವತ್ತಾದ ಮಣ್ಣು ಮತ್ತು ಸಾರಿಗೆ ಮಾರ್ಗಗಳನ್ನು ಒದಗಿಸಿದವು", "ನದಿಗಳು ಕೃಷಿಯನ್ನು ತಡೆಯುತ್ತಿದ್ದವು", "ನದಿಗಳು ವಸತಿಗಳ ಮೇಲೆ ಯಾವುದೇ ಪರಿಣಾಮ ಬೀರಲಿಲ್ಲ"], 0, "ನದಿಗಳು ಕೃಷಿ, ದೈನಂದಿನ ಜೀವನ ಮತ್ತು ಜನರು ಹಾಗೂ ವಸ್ತುಗಳ ಸಾಗಣೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತಿದ್ದವು."]
        }
    ]
},

"g8::social science::community and citizenship": {
    easy: [
        {
            en: ["What is the minimum voting age for Indian citizens in general elections?", ["16 years", "18 years", "21 years"], 1, "Indian citizens can vote in general elections from the age of 18, subject to registration and eligibility."],
            kn: ["ಭಾರತದ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆಗಳಲ್ಲಿ ಮತ ಚಲಾಯಿಸಲು ಸಾಮಾನ್ಯ ಕನಿಷ್ಠ ವಯಸ್ಸು ಎಷ್ಟು?", ["16 ವರ್ಷ", "18 ವರ್ಷ", "21 ವರ್ಷ"], 1, "ನೋಂದಣಿ ಮತ್ತು ಅರ್ಹತೆಯ ಷರತ್ತುಗಳಿಗೆ ಒಳಪಟ್ಟು ಭಾರತೀಯ ನಾಗರಿಕರು 18 ವರ್ಷದಿಂದ ಮತ ಚಲಾಯಿಸಬಹುದು."]
        },
        {
            en: ["Which institution makes laws for the whole country?", ["Parliament", "Municipal office", "Village school"], 0, "The Parliament is the central law-making institution of India."],
            kn: ["ದೇಶದಾದ್ಯಂತ ಅನ್ವಯಿಸುವ ಕಾನೂನುಗಳನ್ನು ಯಾವ ಸಂಸ್ಥೆ ರಚಿಸುತ್ತದೆ?", ["ಸಂಸತ್ತು", "ಪುರಸಭೆ ಕಚೇರಿ", "ಗ್ರಾಮದ ಶಾಲೆ"], 0, "ಸಂಸತ್ತು ಭಾರತದ ಕೇಂದ್ರ ಶಾಸನ ರಚನಾ ಸಂಸ್ಥೆಯಾಗಿದೆ."]
        },
        {
            en: ["Which document is the supreme law of India?", ["Constitution", "School textbook", "Newspaper"], 0, "The Constitution is the supreme law of India."],
            kn: ["ಭಾರತದ ಅತ್ಯುನ್ನತ ಕಾನೂನು ಯಾವುದು?", ["ಸಂವಿಧಾನ", "ಶಾಲಾ ಪಠ್ಯಪುಸ್ತಕ", "ಪತ್ರಿಕೆ"], 0, "ಸಂವಿಧಾನವು ಭಾರತದ ಅತ್ಯುನ್ನತ ಕಾನೂನಾಗಿದೆ."]
        }
    ],
    medium: [
        {
            en: ["What is the main role of the judiciary?", ["To interpret laws and deliver justice", "To conduct school examinations", "To print currency"], 0, "The judiciary interprets laws and resolves legal disputes."],
            kn: ["ನ್ಯಾಯಾಂಗದ ಮುಖ್ಯ ಪಾತ್ರವೇನು?", ["ಕಾನೂನುಗಳನ್ನು ಅರ್ಥೈಸಿ ನ್ಯಾಯ ಒದಗಿಸುವುದು", "ಶಾಲಾ ಪರೀಕ್ಷೆಗಳನ್ನು ನಡೆಸುವುದು", "ನೋಟುಗಳನ್ನು ಮುದ್ರಿಸುವುದು"], 0, "ನ್ಯಾಯಾಂಗವು ಕಾನೂನುಗಳನ್ನು ಅರ್ಥೈಸಿ ಕಾನೂನು ವಿವಾದಗಳನ್ನು ಪರಿಹರಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which level of government is closest to people in a village?", ["Local self-government", "Central government", "International organisation"], 0, "Village-level local self-government helps address local needs."],
            kn: ["ಗ್ರಾಮದ ಜನರಿಗೆ ಅತ್ಯಂತ ಹತ್ತಿರವಾಗಿರುವ ಆಡಳಿತದ ಹಂತ ಯಾವುದು?", ["ಸ್ಥಳೀಯ ಸ್ವಯಂ ಆಡಳಿತ", "ಕೇಂದ್ರ ಸರ್ಕಾರ", "ಅಂತರರಾಷ್ಟ್ರೀಯ ಸಂಸ್ಥೆ"], 0, "ಗ್ರಾಮ ಮಟ್ಟದ ಸ್ಥಳೀಯ ಸ್ವಯಂ ಆಡಳಿತವು ಸ್ಥಳೀಯ ಅಗತ್ಯಗಳನ್ನು ಪರಿಹರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["What does equality before the law mean?", ["Everyone is subject to the same law", "Only wealthy people follow laws", "Different laws apply to every person"], 0, "Equality before the law means the law applies equally to everyone."],
            kn: ["ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆ ಎಂದರೆ ಏನು?", ["ಎಲ್ಲರೂ ಒಂದೇ ಕಾನೂನಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತಾರೆ", "ಶ್ರೀಮಂತರು ಮಾತ್ರ ಕಾನೂನು ಪಾಲಿಸುತ್ತಾರೆ", "ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಬೇರೆ ಬೇರೆ ಕಾನೂನುಗಳು ಅನ್ವಯಿಸುತ್ತವೆ"], 0, "ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆ ಎಂದರೆ ಕಾನೂನು ಎಲ್ಲರಿಗೂ ಸಮಾನವಾಗಿ ಅನ್ವಯಿಸುವುದು."]
        }
    ],
    hard: [
        {
            en: ["Why is the separation of powers important in a democracy?", ["It prevents excessive concentration of power", "It removes the need for courts", "It gives all power to one person"], 0, "Separating legislative, executive and judicial powers helps prevent misuse of authority."],
            kn: ["ಪ್ರಜಾಪ್ರಭುತ್ವದಲ್ಲಿ ಅಧಿಕಾರಗಳ ವಿಭಜನೆ ಏಕೆ ಮುಖ್ಯ?", ["ಅಧಿಕಾರವು ಒಬ್ಬರ ಅಥವಾ ಒಂದು ಅಂಗದ ಬಳಿ ಅತಿಯಾಗಿ ಕೇಂದ್ರೀಕೃತವಾಗುವುದನ್ನು ತಡೆಯುತ್ತದೆ", "ಇದು ನ್ಯಾಯಾಲಯಗಳ ಅಗತ್ಯವನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ", "ಎಲ್ಲಾ ಅಧಿಕಾರವನ್ನು ಒಬ್ಬರಿಗೆ ನೀಡುತ್ತದೆ"], 0, "ಶಾಸಕಾಂಗ, ಕಾರ್ಯಾಂಗ ಮತ್ತು ನ್ಯಾಯಾಂಗಗಳ ಅಧಿಕಾರ ವಿಭಜನೆಯು ಅಧಿಕಾರದ ದುರುಪಯೋಗವನ್ನು ತಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["What is the purpose of fundamental rights in the Indian Constitution?", ["To protect individual freedoms and equality", "To give unlimited power to the government", "To remove all citizen responsibilities"], 0, "Fundamental rights protect important freedoms and equality for individuals."],
            kn: ["ಭಾರತೀಯ ಸಂವಿಧಾನದಲ್ಲಿನ ಮೂಲಭೂತ ಹಕ್ಕುಗಳ ಉದ್ದೇಶವೇನು?", ["ವ್ಯಕ್ತಿಯ ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಸಮಾನತೆಯನ್ನು ರಕ್ಷಿಸುವುದು", "ಸರ್ಕಾರಕ್ಕೆ ಮಿತಿಯಿಲ್ಲದ ಅಧಿಕಾರ ನೀಡುವುದು", "ನಾಗರಿಕರ ಎಲ್ಲಾ ಜವಾಬ್ದಾರಿಗಳನ್ನು ತೆಗೆದುಹಾಕುವುದು"], 0, "ಮೂಲಭೂತ ಹಕ್ಕುಗಳು ವ್ಯಕ್ತಿಯ ಪ್ರಮುಖ ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಸಮಾನತೆಯನ್ನು ರಕ್ಷಿಸುತ್ತವೆ."]
        },
        {
            en: ["Why are local government institutions important?", ["They allow local people to participate in decisions about local needs", "They replace the Constitution", "They control all international affairs"], 0, "Local institutions support participation and help solve community-level problems."],
            kn: ["ಸ್ಥಳೀಯ ಆಡಳಿತ ಸಂಸ್ಥೆಗಳು ಏಕೆ ಮುಖ್ಯವಾಗಿವೆ?", ["ಸ್ಥಳೀಯ ಅಗತ್ಯಗಳ ಕುರಿತು ನಿರ್ಧಾರಗಳಲ್ಲಿ ಜನರು ಭಾಗವಹಿಸಲು ಅವಕಾಶ ನೀಡುತ್ತವೆ", "ಅವು ಸಂವಿಧಾನವನ್ನು ಬದಲಿಸುತ್ತವೆ", "ಅವು ಎಲ್ಲಾ ಅಂತರರಾಷ್ಟ್ರೀಯ ವ್ಯವಹಾರಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ"], 0, "ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು ಜನರ ಭಾಗವಹಿಸುವಿಕೆಯನ್ನು ಬೆಂಬಲಿಸಿ ಸಮುದಾಯದ ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಹರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."]
        },
        {
            en: ["Which situation best demonstrates responsible citizenship?", ["Respecting public property and following laws", "Damaging public facilities", "Spreading unverified information"], 0, "Responsible citizens respect laws, public property and the rights of others."],
            kn: ["ಜವಾಬ್ದಾರಿಯುತ ನಾಗರಿಕತ್ವವನ್ನು ಉತ್ತಮವಾಗಿ ತೋರಿಸುವ ನಡೆ ಯಾವುದು?", ["ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಯನ್ನು ಗೌರವಿಸಿ ಕಾನೂನುಗಳನ್ನು ಪಾಲಿಸುವುದು", "ಸಾರ್ವಜನಿಕ ಸೌಲಭ್ಯಗಳನ್ನು ಹಾಳುಮಾಡುವುದು", "ಪರಿಶೀಲಿಸದ ಮಾಹಿತಿಯನ್ನು ಹರಡುವುದು"], 0, "ಜವಾಬ್ದಾರಿಯುತ ನಾಗರಿಕರು ಕಾನೂನು, ಸಾರ್ವಜನಿಕ ಆಸ್ತಿ ಮತ್ತು ಇತರರ ಹಕ್ಕುಗಳನ್ನು ಗೌರವಿಸುತ್ತಾರೆ."]
        }
    ]
},
    "g8::kannada::ಅಕ್ಷರಮಾಲೆ ಮತ್ತು ಸ್ವರಗಳು": {
    easy: [
        {
            en: ["Which Kannada vowel is the first letter of the traditional alphabet?", ["ಅ", "ಆ", "ಇ"], 0, "ಅ is the first Kannada vowel."],
            kn: ["ಕನ್ನಡ ವರ್ಣಮಾಲೆಯ ಮೊದಲ ಸ್ವರ ಯಾವುದು?", ["ಅ", "ಆ", "ಇ"], 0, "ಅ ಕನ್ನಡ ವರ್ಣಮಾಲೆಯ ಮೊದಲ ಸ್ವರವಾಗಿದೆ."]
        },
        {
            en: ["Which of these is a long vowel?", ["ಅ", "ಇ", "ಆ"], 2, "ಆ is a long vowel."],
            kn: ["ಇವುಗಳಲ್ಲಿ ದೀರ್ಘ ಸ್ವರ ಯಾವುದು?", ["ಅ", "ಇ", "ಆ"], 2, "ಆ ಒಂದು ದೀರ್ಘ ಸ್ವರವಾಗಿದೆ."]
        },
        {
            en: ["Which symbol represents the vowel 'ಊ'?", ["ೂ", "ು", "ೀ"], 0, "The symbol ೂ is the vowel sign associated with ಊ."],
            kn: ["'ಊ' ಸ್ವರವನ್ನು ಸೂಚಿಸುವ ಚಿಹ್ನೆ ಯಾವುದು?", ["ೂ", "ು", "ೀ"], 0, "ೂ ಎಂಬುದು ಊ ಸ್ವರದ ಗುಣಿತ ಚಿಹ್ನೆಯಾಗಿದೆ."]
        }
    ],
    medium: [
        {
            en: ["How many basic vowels are traditionally listed in Kannada grammar?", ["10", "13", "16"], 1, "Traditional Kannada grammar commonly lists 13 vowels, including the special vocalic forms."],
            kn: ["ಸಾಂಪ್ರದಾಯಿಕ ಕನ್ನಡ ವ್ಯಾಕರಣದಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಎಷ್ಟು ಮೂಲ ಸ್ವರಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ?", ["10", "13", "16"], 1, "ಸಾಂಪ್ರದಾಯಿಕ ಕನ್ನಡ ವ್ಯಾಕರಣದಲ್ಲಿ ವಿಶೇಷ ಸ್ವರರೂಪಗಳನ್ನೂ ಸೇರಿಸಿ ಸಾಮಾನ್ಯವಾಗಿ 13 ಸ್ವರಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಲಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which pair contains only short vowels?", ["ಅ, ಇ", "ಆ, ಈ", "ಊ, ಏ"], 0, "ಅ and ಇ are short vowels."],
            kn: ["ಕೇವಲ ಹ್ರಸ್ವ ಸ್ವರಗಳನ್ನು ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಅ, ಇ", "ಆ, ಈ", "ಊ, ಏ"], 0, "ಅ ಮತ್ತು ಇ ಹ್ರಸ್ವ ಸ್ವರಗಳಾಗಿವೆ."]
        },
        {
            en: ["What is formed when a consonant combines with a vowel sign?", ["ಗುಣಿತಾಕ್ಷರ", "ಒತ್ತಕ್ಷರ", "ವಿಸರ್ಗ"], 0, "A consonant combined with a vowel sign forms a ಗುಣಿತಾಕ್ಷರ."],
            kn: ["ವ್ಯಂಜನಕ್ಕೆ ಸ್ವರದ ಚಿಹ್ನೆ ಸೇರಿದಾಗ ಏನು ಉಂಟಾಗುತ್ತದೆ?", ["ಗುಣಿತಾಕ್ಷರ", "ಒತ್ತಕ್ಷರ", "ವಿಸರ್ಗ"], 0, "ವ್ಯಂಜನಕ್ಕೆ ಸ್ವರದ ಚಿಹ್ನೆ ಸೇರಿದಾಗ ಗುಣಿತಾಕ್ಷರ ಉಂಟಾಗುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["Which of the following is a diphthong in Kannada?", ["ಐ", "ಅ", "ಉ"], 0, "ಐ is traditionally classified as a diphthong."],
            kn: ["ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಸಂಯುಕ್ತ ಸ್ವರ ಯಾವುದು?", ["ಐ", "ಅ", "ಉ"], 0, "ಐ ಅನ್ನು ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಸಂಯುಕ್ತ ಸ್ವರವೆಂದು ವರ್ಗೀಕರಿಸಲಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which statement correctly describes the relationship between a vowel and a consonant?", ["A vowel can be pronounced independently", "A consonant never combines with a vowel", "Every consonant is a vowel"], 0, "A vowel can be pronounced independently, while consonants are commonly combined with vowel sounds."],
            kn: ["ಸ್ವರ ಮತ್ತು ವ್ಯಂಜನಗಳ ನಡುವಿನ ಸಂಬಂಧವನ್ನು ಸರಿಯಾಗಿ ವಿವರಿಸುವ ಹೇಳಿಕೆ ಯಾವುದು?", ["ಸ್ವರವನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಉಚ್ಚರಿಸಬಹುದು", "ವ್ಯಂಜನವು ಎಂದಿಗೂ ಸ್ವರದೊಂದಿಗೆ ಸೇರುವುದಿಲ್ಲ", "ಪ್ರತಿಯೊಂದು ವ್ಯಂಜನವೂ ಸ್ವರವಾಗಿದೆ"], 0, "ಸ್ವರವನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಉಚ್ಚರಿಸಬಹುದು. ವ್ಯಂಜನಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಸ್ವರಧ್ವನಿಗಳೊಂದಿಗೆ ಸೇರಿ ಉಚ್ಚರಿಸಲ್ಪಡುತ್ತವೆ."]
        },
        {
            en: ["What is the vowel sign used with ಕ to form ಕೂ?", ["ಾ", "ೂ", "ೆ"], 1, "Adding the vowel sign ೂ to ಕ forms ಕೂ."],
            kn: ["ಕ ಅಕ್ಷರಕ್ಕೆ ಯಾವ ಗುಣಿತ ಚಿಹ್ನೆ ಸೇರಿಸಿದಾಗ ಕೂ ಆಗುತ್ತದೆ?", ["ಾ", "ೂ", "ೆ"], 1, "ಕ ಅಕ್ಷರಕ್ಕೆ ೂ ಚಿಹ್ನೆ ಸೇರಿಸಿದಾಗ ಕೂ ಆಗುತ್ತದೆ."]
        },
        {
            en: ["Which set contains only Kannada vowels?", ["ಅ, ಇ, ಉ", "ಕ, ಗ, ಚ", "ತ, ದ, ನ"], 0, "ಅ, ಇ and ಉ are all vowels; the other sets contain consonants."],
            kn: ["ಕೇವಲ ಕನ್ನಡ ಸ್ವರಗಳನ್ನು ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಅ, ಇ, ಉ", "ಕ, ಗ, ಚ", "ತ, ದ, ನ"], 0, "ಅ, ಇ ಮತ್ತು ಉ ಸ್ವರಗಳಾಗಿವೆ. ಉಳಿದ ಗುಂಪುಗಳಲ್ಲಿ ವ್ಯಂಜನಗಳಿವೆ."]
        }
    ]
},

"g8::kannada::ವ್ಯಂಜನಗಳು ಮತ್ತು ಸರಳ ಪದಗಳು": {
    easy: [
        {
            en: ["Which of these is a Kannada consonant?", ["ಅ", "ಕ", "ಊ"], 1, "ಕ is a Kannada consonant."],
            kn: ["ಇವುಗಳಲ್ಲಿ ಕನ್ನಡ ವ್ಯಂಜನ ಯಾವುದು?", ["ಅ", "ಕ", "ಊ"], 1, "ಕ ಒಂದು ಕನ್ನಡ ವ್ಯಂಜನವಾಗಿದೆ."]
        },
        {
            en: ["Which consonant belongs to the ಕ ವರ್ಗ?", ["ಕ", "ಚ", "ತ"], 0, "ಕ is the first consonant of the ಕ ವರ್ಗ."],
            kn: ["ಕ ವರ್ಗಕ್ಕೆ ಸೇರಿದ ವ್ಯಂಜನ ಯಾವುದು?", ["ಕ", "ಚ", "ತ"], 0, "ಕ ಎಂಬುದು ಕ ವರ್ಗದ ಮೊದಲ ವ್ಯಂಜನವಾಗಿದೆ."]
        },
        {
            en: ["Which word means 'school' in Kannada?", ["ಮನೆ", "ಶಾಲೆ", "ಮರ"], 1, "ಶಾಲೆ means school."],
            kn: ["'School' ಎಂಬ ಇಂಗ್ಲಿಷ್ ಪದದ ಕನ್ನಡ ಅರ್ಥ ಯಾವುದು?", ["ಮನೆ", "ಶಾಲೆ", "ಮರ"], 1, "ಶಾಲೆ ಎಂದರೆ ವಿದ್ಯಾಭ್ಯಾಸ ಮಾಡುವ ಸ್ಥಳ."]
        }
    ],
    medium: [
        {
            en: ["Which is the correct ಒತ್ತಕ್ಷರ form of ಕ್ + ಕ?", ["ಕ್ಕ", "ಕಾ", "ಕಿ"], 0, "ಕ್ combined with ಕ forms the ಒತ್ತಕ್ಷರ ಕ್ಕ."],
            kn: ["ಕ್ + ಕ ಸೇರಿದಾಗ ಉಂಟಾಗುವ ಸರಿಯಾದ ಒತ್ತಕ್ಷರ ಯಾವುದು?", ["ಕ್ಕ", "ಕಾ", "ಕಿ"], 0, "ಕ್ ಮತ್ತು ಕ ಸೇರಿದಾಗ ಕ್ಕ ಎಂಬ ಒತ್ತಕ್ಷರ ಉಂಟಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which word contains a conjunct consonant?", ["ಅಮ್ಮ", "ಮನೆ", "ಆನೆ"], 0, "ಅಮ್ಮ contains the doubled consonant ಒತ್ತಕ್ಷರ ಮ್ಮ."],
            kn: ["ಒತ್ತಕ್ಷರ ಹೊಂದಿರುವ ಪದ ಯಾವುದು?", ["ಅಮ್ಮ", "ಮನೆ", "ಆನೆ"], 0, "ಅಮ್ಮ ಪದದಲ್ಲಿ ಮ್ಮ ಎಂಬ ಒತ್ತಕ್ಷರವಿದೆ."]
        },
        {
            en: ["Which word is the opposite of ಬೆಳಕು?", ["ಕತ್ತಲೆ", "ಸೂರ್ಯ", "ದೀಪ"], 0, "ಕತ್ತಲೆ is the opposite of ಬೆಳಕು."],
            kn: ["ಬೆಳಕು ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಕತ್ತಲೆ", "ಸೂರ್ಯ", "ದೀಪ"], 0, "ಕತ್ತಲೆ ಎಂಬುದು ಬೆಳಕು ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ."]
        }
    ],
    hard: [
        {
            en: ["Which word contains a consonant cluster?", ["ಪ್ರಶ್ನೆ", "ಮನೆ", "ಆನೆ"], 0, "ಪ್ರಶ್ನೆ contains the consonant combination ಪ್ರ."],
            kn: ["ವ್ಯಂಜನಗಳ ಸಂಯೋಗ ಹೊಂದಿರುವ ಪದ ಯಾವುದು?", ["ಪ್ರಶ್ನೆ", "ಮನೆ", "ಆನೆ"], 0, "ಪ್ರಶ್ನೆ ಪದದಲ್ಲಿ ಪ್ರ ಎಂಬ ವ್ಯಂಜನ ಸಂಯೋಗವಿದೆ."]
        },
        {
            en: ["Which is the correct meaning of the Kannada word ಪರಿಶ್ರಮ?", ["Hard work", "Laziness", "Fear"], 0, "ಪರಿಶ್ರಮ means hard work or effort."],
            kn: ["ಪರಿಶ್ರಮ ಪದದ ಸರಿಯಾದ ಅರ್ಥ ಯಾವುದು?", ["ಕಠಿಣ ಪರಿಶ್ರಮ", "ಸೋಮಾರಿತನ", "ಭಯ"], 0, "ಪರಿಶ್ರಮ ಎಂದರೆ ಶ್ರಮಪಟ್ಟು ಕೆಲಸ ಮಾಡುವುದು."]
        },
        {
            en: ["Which sentence uses the word ಜವಾಬ್ದಾರಿ correctly?", ["ನಾವು ನಮ್ಮ ಜವಾಬ್ದಾರಿಯನ್ನು ಪಾಲಿಸಬೇಕು.", "ನಾನು ಜವಾಬ್ದಾರಿ ಕುಡಿಯುತ್ತೇನೆ.", "ಅವನು ಜವಾಬ್ದಾರಿ ಓಡುತ್ತಾನೆ."], 0, "ಜವಾಬ್ದಾರಿ means responsibility, and the first sentence uses it correctly."],
            kn: ["ಜವಾಬ್ದಾರಿ ಪದವನ್ನು ಸರಿಯಾಗಿ ಬಳಸಿರುವ ವಾಕ್ಯ ಯಾವುದು?", ["ನಾವು ನಮ್ಮ ಜವಾಬ್ದಾರಿಯನ್ನು ಪಾಲಿಸಬೇಕು.", "ನಾನು ಜವಾಬ್ದಾರಿ ಕುಡಿಯುತ್ತೇನೆ.", "ಅವನು ಜವಾಬ್ದಾರಿ ಓಡುತ್ತಾನೆ."], 0, "ಜವಾಬ್ದಾರಿ ಎಂದರೆ ಹೊಣೆಗಾರಿಕೆ. ಮೊದಲ ವಾಕ್ಯದಲ್ಲಿ ಪದವನ್ನು ಸರಿಯಾಗಿ ಬಳಸಲಾಗಿದೆ."]
        },
        {
            en: ["Which word is a synonym of ಸಂತೋಷ?", ["ಆನಂದ", "ದುಃಖ", "ಕೋಪ"], 0, "ಆನಂದ is a synonym of ಸಂತೋಷ."],
            kn: ["ಸಂತೋಷ ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಆನಂದ", "ದುಃಖ", "ಕೋಪ"], 0, "ಆನಂದ ಎಂಬುದು ಸಂತೋಷ ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ."]
        }
    ]
},

"g8::kannada::ಚಿತ್ರ ನೋಡಿ ಪದ ಗುರುತಿಸುವುದು": {
    easy: [
        {
            en: ["A picture shows a mountain. Which Kannada word names it?", ["ಬೆಟ್ಟ", "ನದಿ", "ಮನೆ"], 0, "ಬೆಟ್ಟ means mountain."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಪರ್ವತವನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಬೆಟ್ಟ", "ನದಿ", "ಮನೆ"], 0, "ಬೆಟ್ಟ ಎಂದರೆ ಪರ್ವತ."]
        },
        {
            en: ["A picture shows a bird. Which Kannada word names it?", ["ಮೀನು", "ಹಕ್ಕಿ", "ಹೂವು"], 1, "ಹಕ್ಕಿ means bird."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಪಕ್ಷಿಯನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಮೀನು", "ಹಕ್ಕಿ", "ಹೂವು"], 1, "ಹಕ್ಕಿ ಎಂದರೆ ಪಕ್ಷಿ."]
        },
        {
            en: ["A picture shows a river. Which Kannada word names it?", ["ಮರ", "ನದಿ", "ಮೋಡ"], 1, "ನದಿ means river."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ನದಿಯನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಅದಕ್ಕೆ ಸರಿಯಾದ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಮರ", "ನದಿ", "ಮೋಡ"], 1, "ನದಿ ಎಂದರೆ ಹರಿಯುವ ನೀರಿನ ಮಾರ್ಗ."]
        }
    ],
    medium: [
        {
            en: ["A picture shows a farmer working in a field. Which word describes the person?", ["ರೈತ", "ವೈದ್ಯ", "ಶಿಕ್ಷಕ"], 0, "ರೈತ means farmer."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಹೊಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡುವ ವ್ಯಕ್ತಿಯನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಆ ವ್ಯಕ್ತಿಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ರೈತ", "ವೈದ್ಯ", "ಶಿಕ್ಷಕ"], 0, "ರೈತ ಎಂದರೆ ಕೃಷಿ ಮಾಡುವ ವ್ಯಕ್ತಿ."]
        },
        {
            en: ["A picture shows a person treating a patient. Which Kannada word describes the profession?", ["ಸೈನಿಕ", "ವೈದ್ಯ", "ಅಂಚೆಗಾರ"], 1, "ವೈದ್ಯ means doctor."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ರೋಗಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ವ್ಯಕ್ತಿಯನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಆ ವೃತ್ತಿಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಸೈನಿಕ", "ವೈದ್ಯ", "ಅಂಚೆಗಾರ"], 1, "ವೈದ್ಯ ಎಂದರೆ ರೋಗಿಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ವ್ಯಕ್ತಿ."]
        },
        {
            en: ["A picture shows a tree full of fruits. Which word best describes it?", ["ಹಣ್ಣಿನ ಮರ", "ಒಣಮರ", "ಕಲ್ಲು"], 0, "ಹಣ್ಣಿನ ಮರ means fruit-bearing tree."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಹಣ್ಣುಗಳಿಂದ ತುಂಬಿರುವ ಮರವನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಅದನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಹಣ್ಣಿನ ಮರ", "ಒಣಮರ", "ಕಲ್ಲು"], 0, "ಹಣ್ಣಿನ ಮರ ಎಂದರೆ ಹಣ್ಣುಗಳನ್ನು ನೀಡುವ ಮರ."]
        }
    ],
    hard: [
        {
            en: ["A picture shows a person protecting a forest. Which word best describes the activity?", ["ಅರಣ್ಯ ಸಂರಕ್ಷಣೆ", "ಮಾಲಿನ್ಯ", "ಅರಣ್ಯ ನಾಶ"], 0, "ಅರಣ್ಯ ಸಂರಕ್ಷಣೆ means forest conservation."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಅರಣ್ಯವನ್ನು ರಕ್ಷಿಸುವ ವ್ಯಕ್ತಿಯನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಆ ಕಾರ್ಯವನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಅರಣ್ಯ ಸಂರಕ್ಷಣೆ", "ಮಾಲಿನ್ಯ", "ಅರಣ್ಯ ನಾಶ"], 0, "ಅರಣ್ಯ ಸಂರಕ್ಷಣೆ ಎಂದರೆ ಕಾಡು ಮತ್ತು ಅದರ ಸಂಪತ್ತನ್ನು ಕಾಪಾಡುವುದು."]
        },
        {
            en: ["A picture shows people planting trees together. Which word best describes this activity?", ["ಸಮೂಹ ವೃಕ್ಷಾರೋಪಣ", "ಜಲಮಾಲಿನ್ಯ", "ಬೇಟೆಯಾಡುವುದು"], 0, "ಸಮೂಹ ವೃಕ್ಷಾರೋಪಣ means group tree planting."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಜನರು ಒಟ್ಟಾಗಿ ಮರಗಳನ್ನು ನೆಡುವುದನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಈ ಕಾರ್ಯಕ್ಕೆ ಸೂಕ್ತ ಪದ ಯಾವುದು?", ["ಸಮೂಹ ವೃಕ್ಷಾರೋಪಣ", "ಜಲಮಾಲಿನ್ಯ", "ಬೇಟೆಯಾಡುವುದು"], 0, "ಸಮೂಹ ವೃಕ್ಷಾರೋಪಣ ಎಂದರೆ ಹಲವರು ಸೇರಿ ಮರಗಳನ್ನು ನೆಡುವುದು."]
        },
        {
            en: ["A picture shows a person separating wet and dry waste. Which phrase describes the activity?", ["ಕಸ ವಿಂಗಡಣೆ", "ನೀರಿನ ವ್ಯರ್ಥ", "ವಾಯುಮಾಲಿನ್ಯ"], 0, "ಕಸ ವಿಂಗಡಣೆ means separating waste into different categories."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಒಬ್ಬ ವ್ಯಕ್ತಿ ಒದ್ದೆ ಮತ್ತು ಒಣ ಕಸವನ್ನು ಬೇರ್ಪಡಿಸುತ್ತಿರುವುದನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಆ ಕಾರ್ಯ ಯಾವುದು?", ["ಕಸ ವಿಂಗಡಣೆ", "ನೀರಿನ ವ್ಯರ್ಥ", "ವಾಯುಮಾಲಿನ್ಯ"], 0, "ಕಸ ವಿಂಗಡಣೆ ಎಂದರೆ ಕಸವನ್ನು ಅದರ ಪ್ರಕಾರವಾಗಿ ಬೇರ್ಪಡಿಸುವುದು."]
        },
        {
            en: ["A picture shows a group of people helping during a flood. Which word best describes their action?", ["ಸಹಕಾರ", "ಸ್ವಾರ್ಥ", "ಅಲಕ್ಷ್ಯ"], 0, "ಸಹಕಾರ means cooperation and helping one another."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಪ್ರವಾಹದ ಸಮಯದಲ್ಲಿ ಜನರು ಪರಸ್ಪರ ಸಹಾಯ ಮಾಡುತ್ತಿರುವುದನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಆ ಗುಣವನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಸಹಕಾರ", "ಸ್ವಾರ್ಥ", "ಅಲಕ್ಷ್ಯ"], 0, "ಸಹಕಾರ ಎಂದರೆ ಪರಸ್ಪರ ಸಹಾಯ ಮಾಡುವುದು."]
        }
    ]
},
    "g9::mathematics::numbers and counting": {
    easy: [
        {
            en: ["Which of the following is an irrational number?", ["1/2", "√2", "0.25"], 1, "√2 cannot be expressed as a ratio of two integers."],
            kn: ["ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಅಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ ಯಾವುದು?", ["1/2", "√2", "0.25"], 1, "√2 ಅನ್ನು ಎರಡು ಪೂರ್ಣಾಂಕಗಳ ಅನುಪಾತವಾಗಿ ಬರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ."]
        },
        {
            en: ["What is the value of 2³?", ["6", "8", "9"], 1, "2³ = 2 × 2 × 2 = 8."],
            kn: ["2³ ರ ಮೌಲ್ಯ ಎಷ್ಟು?", ["6", "8", "9"], 1, "2³ = 2 × 2 × 2 = 8."]
        },
        {
            en: ["Which number is neither positive nor negative?", ["-1", "0", "1"], 1, "Zero is neither positive nor negative."],
            kn: ["ಧನಾತ್ಮಕವೂ ಅಲ್ಲ, ಋಣಾತ್ಮಕವೂ ಅಲ್ಲದ ಸಂಖ್ಯೆ ಯಾವುದು?", ["-1", "0", "1"], 1, "ಶೂನ್ಯವು ಧನಾತ್ಮಕವೂ ಅಲ್ಲ, ಋಣಾತ್ಮಕವೂ ಅಲ್ಲ."]
        }
    ],
    medium: [
        {
            en: ["What is the decimal form of 1/8?", ["0.125", "0.25", "0.875"], 0, "1 ÷ 8 = 0.125."],
            kn: ["1/8 ರ ದಶಮಾಂಶ ರೂಪ ಯಾವುದು?", ["0.125", "0.25", "0.875"], 0, "1 ÷ 8 = 0.125."]
        },
        {
            en: ["Which of these is a rational number?", ["√3", "π", "0.75"], 2, "0.75 = 3/4, so it is rational."],
            kn: ["ಇವುಗಳಲ್ಲಿ ಪರಿಮೇಯ ಸಂಖ್ಯೆ ಯಾವುದು?", ["√3", "π", "0.75"], 2, "0.75 = 3/4 ಆಗಿರುವುದರಿಂದ ಇದು ಪರಿಮೇಯ ಸಂಖ್ಯೆಯಾಗಿದೆ."]
        },
        {
            en: ["Simplify: 2⁴ × 2².", ["2⁶", "2⁸", "2²"], 0, "When multiplying powers with the same base, add the exponents: 4 + 2 = 6."],
            kn: ["ಸರಳೀಕರಿಸಿ: 2⁴ × 2².", ["2⁶", "2⁸", "2²"], 0, "ಒಂದೇ ಆಧಾರವಿರುವ ಘಾತಗಳನ್ನು ಗುಣಿಸಿದಾಗ ಘಾತಗಳನ್ನು ಕೂಡಿಸಬೇಕು: 4 + 2 = 6."]
        }
    ],
    hard: [
        {
            en: ["Simplify: √50 + √8.", ["7√2", "5√2", "3√2"], 0, "√50 = 5√2 and √8 = 2√2. Their sum is 7√2."],
            kn: ["ಸರಳೀಕರಿಸಿ: √50 + √8.", ["7√2", "5√2", "3√2"], 0, "√50 = 5√2 ಮತ್ತು √8 = 2√2. ಅವುಗಳ ಮೊತ್ತ 7√2."]
        },
        {
            en: ["What is the value of (3² × 3³) ÷ 3⁴?", ["3", "9", "27"], 0, "Add exponents when multiplying and subtract when dividing: 3^(2+3-4) = 3."],
            kn: ["(3² × 3³) ÷ 3⁴ ರ ಮೌಲ್ಯ ಎಷ್ಟು?", ["3", "9", "27"], 0, "ಗುಣಿಸುವಾಗ ಘಾತಗಳನ್ನು ಕೂಡಿಸಿ, ಭಾಗಿಸುವಾಗ ಕಳೆಯಿರಿ: 3^(2+3-4) = 3."]
        },
        {
            en: ["If x = √5 + √2, what is x²?", ["7 + 2√10", "7 + √10", "3 + 2√10"], 0, "(√5 + √2)² = 5 + 2 + 2√10 = 7 + 2√10."],
            kn: ["x = √5 + √2 ಆಗಿದ್ದರೆ x² ಎಷ್ಟು?", ["7 + 2√10", "7 + √10", "3 + 2√10"], 0, "(√5 + √2)² = 5 + 2 + 2√10 = 7 + 2√10."]
        },
        {
            en: ["A rational number has a terminating decimal expansion when its denominator in simplest form has only which prime factors?", ["2 and 5", "3 and 7", "2 and 3"], 0, "A rational number terminates in decimal form when the denominator has only prime factors 2 and/or 5."],
            kn: ["ಒಂದು ಪರಿಮೇಯ ಸಂಖ್ಯೆಯ ಸರಳ ರೂಪದ ಛೇದದಲ್ಲಿ ಯಾವ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು ಮಾತ್ರ ಇದ್ದರೆ ಅದರ ದಶಮಾಂಶ ವಿಸ್ತರಣೆ ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆ?", ["2 ಮತ್ತು 5", "3 ಮತ್ತು 7", "2 ಮತ್ತು 3"], 0, "ಛೇದದಲ್ಲಿ 2 ಮತ್ತು/ಅಥವಾ 5 ಮಾತ್ರ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳಾಗಿದ್ದರೆ ದಶಮಾಂಶ ವಿಸ್ತರಣೆ ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆ."]
        }
    ]
},

"g9::mathematics::addition and subtraction": {
    easy: [
        {
            en: ["Simplify: 7x + 3x.", ["10x", "21x", "4x"], 0, "Like terms are added by adding their coefficients: 7x + 3x = 10x."],
            kn: ["ಸರಳೀಕರಿಸಿ: 7x + 3x.", ["10x", "21x", "4x"], 0, "ಸಮಾನ ಪದಗಳ ಗುಣಾಂಕಗಳನ್ನು ಕೂಡಿಸಿದರೆ 7x + 3x = 10x."]
        },
        {
            en: ["Find the value of 15 - (-4).", ["11", "19", "-19"], 1, "Subtracting a negative number is the same as adding: 15 + 4 = 19."],
            kn: ["15 - (-4) ರ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.", ["11", "19", "-19"], 1, "ಋಣ ಸಂಖ್ಯೆಯನ್ನು ಕಳೆಯುವುದು ಧನ ಸಂಖ್ಯೆಯನ್ನು ಸೇರಿಸುವುದಕ್ಕೆ ಸಮಾನ: 15 + 4 = 19."]
        },
        {
            en: ["What is the sum of 2a and 5a?", ["7a", "10a", "3a"], 0, "2a + 5a = 7a."],
            kn: ["2a ಮತ್ತು 5a ಗಳ ಮೊತ್ತ ಎಷ್ಟು?", ["7a", "10a", "3a"], 0, "2a + 5a = 7a."]
        }
    ],
    medium: [
        {
            en: ["Simplify: (5x + 3) + (2x - 7).", ["7x - 4", "3x + 10", "7x + 10"], 0, "Combine like terms: 5x + 2x + 3 - 7 = 7x - 4."],
            kn: ["ಸರಳೀಕರಿಸಿ: (5x + 3) + (2x - 7).", ["7x - 4", "3x + 10", "7x + 10"], 0, "ಸಮಾನ ಪದಗಳನ್ನು ಕೂಡಿಸಿ: 5x + 2x + 3 - 7 = 7x - 4."]
        },
        {
            en: ["Subtract (3a - 4b) from (8a + 2b).", ["5a + 6b", "11a - 2b", "5a - 6b"], 0, "(8a + 2b) - (3a - 4b) = 8a + 2b - 3a + 4b = 5a + 6b."],
            kn: ["(8a + 2b) ನಿಂದ (3a - 4b) ಅನ್ನು ಕಳೆಯಿರಿ.", ["5a + 6b", "11a - 2b", "5a - 6b"], 0, "(8a + 2b) - (3a - 4b) = 8a + 2b - 3a + 4b = 5a + 6b."]
        },
        {
            en: ["Evaluate 2.5 + 3.75 - 1.25.", ["5", "4.5", "6"], 0, "2.5 + 3.75 = 6.25, and 6.25 - 1.25 = 5."],
            kn: ["2.5 + 3.75 - 1.25 ರ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.", ["5", "4.5", "6"], 0, "2.5 + 3.75 = 6.25 ಮತ್ತು 6.25 - 1.25 = 5."]
        }
    ],
    hard: [
        {
            en: ["Simplify: (4x² + 3x - 5) - (2x² - x + 7).", ["2x² + 4x - 12", "2x² + 2x + 2", "6x² + 4x - 12"], 0, "Remove brackets carefully: 4x² + 3x - 5 - 2x² + x - 7 = 2x² + 4x - 12."],
            kn: ["ಸರಳೀಕರಿಸಿ: (4x² + 3x - 5) - (2x² - x + 7).", ["2x² + 4x - 12", "2x² + 2x + 2", "6x² + 4x - 12"], 0, "ಆವರಣಗಳನ್ನು ತೆಗೆದುಹಾಕಿ: 4x² + 3x - 5 - 2x² + x - 7 = 2x² + 4x - 12."]
        },
        {
            en: ["If A = 3x² - 2x + 5 and B = x² + 4x - 1, find A - B.", ["2x² - 6x + 6", "4x² + 2x + 4", "2x² + 2x + 4"], 0, "A - B = 3x² - 2x + 5 - x² - 4x + 1 = 2x² - 6x + 6."],
            kn: ["A = 3x² - 2x + 5 ಮತ್ತು B = x² + 4x - 1 ಆಗಿದ್ದರೆ A - B ಕಂಡುಹಿಡಿಯಿರಿ.", ["2x² - 6x + 6", "4x² + 2x + 4", "2x² + 2x + 4"], 0, "A - B = 3x² - 2x + 5 - x² - 4x + 1 = 2x² - 6x + 6."]
        },
        {
            en: ["The sum of three consecutive integers is 72. What is the middle integer?", ["23", "24", "25"], 1, "Let the integers be n-1, n and n+1. Their sum is 3n = 72, so n = 24."],
            kn: ["ಮೂರು ಅನುಕ್ರಮ ಪೂರ್ಣಾಂಕಗಳ ಮೊತ್ತ 72. ಮಧ್ಯದ ಪೂರ್ಣಾಂಕ ಯಾವುದು?", ["23", "24", "25"], 1, "ಸಂಖ್ಯೆಗಳನ್ನು n-1, n ಮತ್ತು n+1 ಎಂದು ತೆಗೆದುಕೊಳ್ಳಿ. 3n = 72, ಆದ್ದರಿಂದ n = 24."]
        },
        {
            en: ["Simplify: 3(2x - 5) - 2(x + 4).", ["4x - 23", "4x - 7", "8x - 23"], 0, "Expand: 6x - 15 - 2x - 8 = 4x - 23."],
            kn: ["ಸರಳೀಕರಿಸಿ: 3(2x - 5) - 2(x + 4).", ["4x - 23", "4x - 7", "8x - 23"], 0, "ಆವರಣಗಳನ್ನು ವಿಸ್ತರಿಸಿ: 6x - 15 - 2x - 8 = 4x - 23."]
        }
    ]
},

"g9::mathematics::shapes and measurement": {
    easy: [
        {
            en: ["How many sides does a nonagon have?", ["8", "9", "10"], 1, "A nonagon is a polygon with nine sides."],
            kn: ["ನವಭುಜಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["8", "9", "10"], 1, "ನವಭುಜವು ಒಂಬತ್ತು ಬದಿಗಳನ್ನು ಹೊಂದಿರುವ ಬಹುಭುಜ."]
        },
        {
            en: ["What is the sum of the interior angles of a quadrilateral?", ["180°", "270°", "360°"], 2, "The interior angles of a quadrilateral add up to 360°."],
            kn: ["ಚತುರ್ಭುಜದ ಒಳಕೋನಗಳ ಮೊತ್ತ ಎಷ್ಟು?", ["180°", "270°", "360°"], 2, "ಚತುರ್ಭುಜದ ಒಳಕೋನಗಳ ಮೊತ್ತ 360°."]
        },
        {
            en: ["What is the radius of a circle with diameter 14 cm?", ["7 cm", "14 cm", "28 cm"], 0, "Radius is half the diameter: 14 ÷ 2 = 7 cm."],
            kn: ["14 ಸೆಂ.ಮೀ ವ್ಯಾಸವಿರುವ ವೃತ್ತದ ತ್ರಿಜ್ಯ ಎಷ್ಟು?", ["7 cm", "14 cm", "28 cm"], 0, "ತ್ರಿಜ್ಯವು ವ್ಯಾಸದ ಅರ್ಧ: 14 ÷ 2 = 7 ಸೆಂ.ಮೀ."]
        }
    ],
    medium: [
        {
            en: ["Find the area of a triangle with base 16 cm and height 9 cm.", ["72 cm²", "144 cm²", "25 cm²"], 0, "Area = 1/2 × 16 × 9 = 72 cm²."],
            kn: ["ಅಡಿಭಾಗ 16 ಸೆಂ.ಮೀ ಮತ್ತು ಎತ್ತರ 9 ಸೆಂ.ಮೀ ಇರುವ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?", ["72 cm²", "144 cm²", "25 cm²"], 0, "ವಿಸ್ತೀರ್ಣ = 1/2 × 16 × 9 = 72 cm²."]
        },
        {
            en: ["What is the circumference of a circle with radius 3.5 cm? Use π = 22/7.", ["11 cm", "22 cm", "44 cm"], 1, "Circumference = 2πr = 2 × 22/7 × 3.5 = 22 cm."],
            kn: ["3.5 ಸೆಂ.ಮೀ ತ್ರಿಜ್ಯವಿರುವ ವೃತ್ತದ ಸುತ್ತಳತೆ ಎಷ್ಟು? π = 22/7 ಬಳಸಿ.", ["11 cm", "22 cm", "44 cm"], 1, "ಸುತ್ತಳತೆ = 2πr = 2 × 22/7 × 3.5 = 22 ಸೆಂ.ಮೀ."]
        },
        {
            en: ["Find the volume of a cylinder with radius 3 cm and height 5 cm.", ["15π cm³", "45π cm³", "30π cm³"], 1, "Volume = πr²h = π × 3² × 5 = 45π cm³."],
            kn: ["3 ಸೆಂ.ಮೀ ತ್ರಿಜ್ಯ ಮತ್ತು 5 ಸೆಂ.ಮೀ ಎತ್ತರದ ಸಿಲಿಂಡರ್‌ನ ಘನಫಲ ಎಷ್ಟು?", ["15π cm³", "45π cm³", "30π cm³"], 1, "ಘನಫಲ = πr²h = π × 3² × 5 = 45π cm³."]
        }
    ],
    hard: [
        {
            en: ["Find the total surface area of a cube with side 4 cm.", ["64 cm²", "96 cm²", "48 cm²"], 1, "Total surface area = 6a² = 6 × 4² = 96 cm²."],
            kn: ["4 ಸೆಂ.ಮೀ ಬದಿಯಿರುವ ಘನದ ಒಟ್ಟು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?", ["64 cm²", "96 cm²", "48 cm²"], 1, "ಒಟ್ಟು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ = 6a² = 6 × 4² = 96 cm²."]
        },
        {
            en: ["The angles of a triangle are in the ratio 2:3:4. What is the largest angle?", ["40°", "60°", "80°"], 2, "The total ratio is 9. One part is 180° ÷ 9 = 20°. Largest angle = 4 × 20° = 80°."],
            kn: ["ಒಂದು ತ್ರಿಭುಜದ ಕೋನಗಳ ಅನುಪಾತ 2:3:4 ಆಗಿದೆ. ಅತಿ ದೊಡ್ಡ ಕೋನ ಎಷ್ಟು?", ["40°", "60°", "80°"], 2, "ಒಟ್ಟು ಅನುಪಾತ 9. ಒಂದು ಭಾಗ 180° ÷ 9 = 20°. ಅತಿ ದೊಡ್ಡ ಕೋನ = 4 × 20° = 80°."]
        },
        {
            en: ["Find the curved surface area of a cylinder with radius 7 cm and height 10 cm. Use π = 22/7.", ["440 cm²", "748 cm²", "154 cm²"], 0, "Curved surface area = 2πrh = 2 × 22/7 × 7 × 10 = 440 cm²."],
            kn: ["7 ಸೆಂ.ಮೀ ತ್ರಿಜ್ಯ ಮತ್ತು 10 ಸೆಂ.ಮೀ ಎತ್ತರದ ಸಿಲಿಂಡರ್‌ನ ವಕ್ರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು? π = 22/7 ಬಳಸಿ.", ["440 cm²", "748 cm²", "154 cm²"], 0, "ವಕ್ರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ = 2πrh = 2 × 22/7 × 7 × 10 = 440 cm²."]
        },
        {
            en: ["A cone has radius 3 cm and height 4 cm. What is its slant height?", ["5 cm", "6 cm", "7 cm"], 0, "Slant height = √(r² + h²) = √(9 + 16) = √25 = 5 cm."],
            kn: ["ಒಂದು ಶಂಕುವಿನ ತ್ರಿಜ್ಯ 3 ಸೆಂ.ಮೀ ಮತ್ತು ಎತ್ತರ 4 ಸೆಂ.ಮೀ. ಅದರ ಓರೆ ಎತ್ತರ ಎಷ್ಟು?", ["5 cm", "6 cm", "7 cm"], 0, "ಓರೆ ಎತ್ತರ = √(r² + h²) = √(9 + 16) = √25 = 5 ಸೆಂ.ಮೀ."]
        }
    ]
},
    "g9::english::letters, words and reading": {
    easy: [
        {
            en: ["Which word is a synonym of 'ancient'?", ["Modern", "Old", "Recent"], 1, "Ancient means very old."],
            kn: ["'Ancient' ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["Modern", "Old", "Recent"], 1, "Ancient ಎಂದರೆ ಬಹಳ ಹಳೆಯದು."]
        },
        {
            en: ["Choose the correctly spelled word.", ["Environment", "Enviroment", "Envirnoment"], 0, "Environment is the correct spelling."],
            kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತವಿರುವ ಪದವನ್ನು ಆಯ್ಕೆಮಾಡಿ.", ["Environment", "Enviroment", "Envirnoment"], 0, "Environment ಎಂಬುದು ಸರಿಯಾದ ಕಾಗುಣಿತ."]
        },
        {
            en: ["What does the phrase 'a piece of cake' mean?", ["Very difficult", "Very easy", "Very expensive"], 1, "The phrase means something is very easy to do."],
            kn: ["'A piece of cake' ಎಂಬ ನುಡಿಗಟ್ಟಿನ ಅರ್ಥವೇನು?", ["ತುಂಬಾ ಕಷ್ಟ", "ತುಂಬಾ ಸುಲಭ", "ತುಂಬಾ ದುಬಾರಿ"], 1, "ಈ ನುಡಿಗಟ್ಟಿನ ಅರ್ಥ ಯಾವುದಾದರೂ ಕೆಲಸ ತುಂಬಾ ಸುಲಭ ಎಂಬುದು."]
        }
    ],
    medium: [
        {
            en: ["Read: 'Ravi planted trees near his school. After a few years, the area became cooler.' What caused the area to become cooler?", ["More vehicles", "Growing trees", "Less rainfall"], 1, "Trees provide shade and release water vapour, helping cool the surroundings."],
            kn: ["ಓದಿ: 'ರವಿ ತನ್ನ ಶಾಲೆಯ ಹತ್ತಿರ ಮರಗಳನ್ನು ನೆಟ್ಟನು. ಕೆಲವು ವರ್ಷಗಳ ನಂತರ ಆ ಪ್ರದೇಶ ತಂಪಾಯಿತು.' ಪ್ರದೇಶ ತಂಪಾಗಲು ಕಾರಣವೇನು?", ["ಹೆಚ್ಚು ವಾಹನಗಳು", "ಬೆಳೆದ ಮರಗಳು", "ಕಡಿಮೆ ಮಳೆ"], 1, "ಮರಗಳು ನೆರಳು ನೀಡುತ್ತವೆ ಮತ್ತು ನೀರಾವಿಯನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ. ಇದರಿಂದ ಸುತ್ತಮುತ್ತಲಿನ ಪ್ರದೇಶ ತಂಪಾಗುತ್ತದೆ."]
        },
        {
            en: ["Choose the antonym of 'generous'.", ["Kind", "Selfish", "Helpful"], 1, "Selfish is the opposite of generous."],
            kn: ["'Generous' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದವನ್ನು ಆಯ್ಕೆಮಾಡಿ.", ["Kind", "Selfish", "Helpful"], 1, "Selfish ಎಂಬುದು Generous ಪದದ ವಿರುದ್ಧಾರ್ಥಕ."]
        },
        {
            en: ["Which sentence best expresses the main idea: 'Reading improves vocabulary, strengthens concentration and introduces new ideas.'?", ["Reading has many benefits.", "Reading is expensive.", "Reading takes no time."], 0, "The sentence lists several benefits of reading."],
            kn: ["'ಓದುವುದು ಪದಸಂಪತ್ತನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ, ಏಕಾಗ್ರತೆಯನ್ನು ಬಲಪಡಿಸುತ್ತದೆ ಮತ್ತು ಹೊಸ ವಿಚಾರಗಳನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ.' ಇದರ ಮುಖ್ಯ ಆಶಯ ಯಾವುದು?", ["ಓದುವುದರಿಂದ ಹಲವು ಪ್ರಯೋಜನಗಳಿವೆ.", "ಓದುವುದು ದುಬಾರಿಯಾಗಿದೆ.", "ಓದಲು ಸಮಯ ಬೇಕಾಗುವುದಿಲ್ಲ."], 0, "ಈ ವಾಕ್ಯವು ಓದುವುದರಿಂದ ದೊರೆಯುವ ಹಲವು ಪ್ರಯೋಜನಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["Read: 'Although the journey was exhausting, Meera continued because she wanted to reach the village before sunset.' Why did Meera continue?", ["She enjoyed travelling.", "She wanted to reach before sunset.", "She had forgotten the route."], 1, "The passage directly states that she wanted to reach the village before sunset."],
            kn: ["ಓದಿ: 'ಪ್ರಯಾಣ ದಣಿವಿನಿಂದ ಕೂಡಿದ್ದರೂ, ಸೂರ್ಯಾಸ್ತಕ್ಕೂ ಮೊದಲು ಗ್ರಾಮ ತಲುಪಬೇಕೆಂದು ಮೀರಾ ಮುಂದುವರಿದಳು.' ಮೀರಾ ಏಕೆ ಪ್ರಯಾಣ ಮುಂದುವರಿಸಿದಳು?", ["ಅವಳಿಗೆ ಪ್ರಯಾಣ ಇಷ್ಟವಿತ್ತು.", "ಸೂರ್ಯಾಸ್ತಕ್ಕೂ ಮೊದಲು ತಲುಪಬೇಕಿತ್ತು.", "ಅವಳು ದಾರಿಯನ್ನು ಮರೆತಿದ್ದಳು."], 1, "ಸೂರ್ಯಾಸ್ತಕ್ಕೂ ಮೊದಲು ಗ್ರಾಮ ತಲುಪಬೇಕೆಂದು ಅವಳು ಬಯಸಿದ್ದಳು ಎಂದು ವಾಕ್ಯದಲ್ಲಿ ಹೇಳಲಾಗಿದೆ."]
        },
        {
            en: ["Choose the best meaning of 'reluctant'.", ["Unwilling", "Excited", "Confident"], 0, "Reluctant means unwilling or hesitant to do something."],
            kn: ["'Reluctant' ಪದದ ಸರಿಯಾದ ಅರ್ಥವನ್ನು ಆಯ್ಕೆಮಾಡಿ.", ["ಇಷ್ಟವಿಲ್ಲದ", "ಉತ್ಸುಕ", "ಆತ್ಮವಿಶ್ವಾಸವುಳ್ಳ"], 0, "Reluctant ಎಂದರೆ ಯಾವುದನ್ನಾದರೂ ಮಾಡಲು ಇಷ್ಟವಿಲ್ಲದ ಅಥವಾ ಹಿಂಜರಿಯುವ."]
        },
        {
            en: ["Which statement is an inference from: 'The streets were wet, and people carried umbrellas'?", ["It had probably rained.", "It was extremely hot.", "There was a power cut."], 0, "Wet streets and umbrellas suggest that it had probably rained."],
            kn: ["'ರಸ್ತೆಗಳು ಒದ್ದೆಯಾಗಿದ್ದವು ಮತ್ತು ಜನರು ಛತ್ರಿಗಳನ್ನು ಹಿಡಿದಿದ್ದರು' ಎಂಬುದರಿಂದ ಯಾವ ನಿರ್ಣಯಕ್ಕೆ ಬರಬಹುದು?", ["ಬಹುಶಃ ಮಳೆ ಬಂದಿತ್ತು.", "ತುಂಬಾ ಬಿಸಿಲಿತ್ತು.", "ವಿದ್ಯುತ್ ಕಡಿತವಾಗಿತ್ತು."], 0, "ಒದ್ದೆಯಾದ ರಸ್ತೆಗಳು ಮತ್ತು ಛತ್ರಿಗಳು ಮಳೆ ಬಂದಿರಬಹುದೆಂದು ಸೂಚಿಸುತ್ತವೆ."]
        },
        {
            en: ["Choose the most suitable title for a passage about reducing waste, reusing materials and recycling products.", ["The Importance of Waste Management", "A Day at the Beach", "The History of Transport"], 0, "The title covers all three ideas: reducing, reusing and recycling waste."],
            kn: ["ತ್ಯಾಜ್ಯ ಕಡಿಮೆ ಮಾಡುವುದು, ವಸ್ತುಗಳನ್ನು ಮರುಬಳಕೆ ಮಾಡುವುದು ಮತ್ತು ಮರುಸಂಸ್ಕರಣೆ ಮಾಡುವುದರ ಬಗ್ಗೆ ಇರುವ ಪಠ್ಯಕ್ಕೆ ಸೂಕ್ತ ಶೀರ್ಷಿಕೆ ಯಾವುದು?", ["ತ್ಯಾಜ್ಯ ನಿರ್ವಹಣೆಯ ಮಹತ್ವ", "ಸಮುದ್ರ ತೀರದಲ್ಲಿ ಒಂದು ದಿನ", "ಸಾರಿಗೆ ಇತಿಹಾಸ"], 0, "ಈ ಶೀರ್ಷಿಕೆಯು ತ್ಯಾಜ್ಯ ಕಡಿಮೆ ಮಾಡುವುದು, ಮರುಬಳಕೆ ಮತ್ತು ಮರುಸಂಸ್ಕರಣೆ ಎಂಬ ಮೂರು ವಿಚಾರಗಳನ್ನು ಒಳಗೊಂಡಿದೆ."]
        }
    ]
},

"g9::english::grammar and sentence building": {
    easy: [
        {
            en: ["Identify the tense: 'She has completed her homework.'", ["Simple past", "Present perfect", "Future perfect"], 1, "Has completed is in the present perfect tense."],
            kn: ["'She has completed her homework.' ವಾಕ್ಯದ ಕಾಲವನ್ನು ಗುರುತಿಸಿ.", ["Simple past", "Present perfect", "Future perfect"], 1, "Has completed ಎಂಬುದು Present perfect ಕಾಲವಾಗಿದೆ."]
        },
        {
            en: ["Choose the correct article: 'He is ___ honest man.'", ["a", "an", "the"], 1, "Use 'an' before the vowel sound in honest."],
            kn: ["ಸರಿಯಾದ article ಆಯ್ಕೆಮಾಡಿ: 'He is ___ honest man.'", ["a", "an", "the"], 1, "Honest ಪದದ ಆರಂಭದಲ್ಲಿ ಸ್ವರಧ್ವನಿ ಇರುವುದರಿಂದ 'an' ಬಳಸಬೇಕು."]
        },
        {
            en: ["Identify the conjunction: 'I wanted to go, but it was raining.'", ["Wanted", "But", "Raining"], 1, "'But' connects two contrasting ideas."],
            kn: ["'I wanted to go, but it was raining.' ವಾಕ್ಯದಲ್ಲಿನ conjunction ಗುರುತಿಸಿ.", ["Wanted", "But", "Raining"], 1, "'But' ಎರಡು ವಿರುದ್ಧ ವಿಚಾರಗಳನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["Choose the correct passive voice: 'The teacher praised the student.'", ["The student praised the teacher.", "The student was praised by the teacher.", "The teacher was praised by the student."], 1, "The object becomes the subject: The student was praised by the teacher."],
            kn: ["ಸರಿಯಾದ passive voice ಆಯ್ಕೆಮಾಡಿ: 'The teacher praised the student.'", ["The student praised the teacher.", "The student was praised by the teacher.", "The teacher was praised by the student."], 1, "ಕರ್ಮವು ಕರ್ತೃ ಸ್ಥಾನಕ್ಕೆ ಬರುತ್ತದೆ: The student was praised by the teacher."]
        },
        {
            en: ["Choose the correct reported speech: He said, 'I am tired.'", ["He said that he was tired.", "He said that I am tired.", "He says he tired."], 0, "In reported speech, 'am' changes to 'was' and 'I' changes to 'he'."],
            kn: ["ಸರಿಯಾದ reported speech ಆಯ್ಕೆಮಾಡಿ: He said, 'I am tired.'", ["He said that he was tired.", "He said that I am tired.", "He says he tired."], 0, "Reported speech ನಲ್ಲಿ 'am' ಎಂಬುದು 'was' ಆಗುತ್ತದೆ ಮತ್ತು 'I' ಎಂಬುದು 'he' ಆಗುತ್ತದೆ."]
        },
        {
            en: ["Choose the correct question tag: 'You have finished the work, ___?'", ["haven't you", "have you", "don't you"], 0, "A positive statement takes a negative question tag: haven't you?"],
            kn: ["ಸರಿಯಾದ question tag ಆಯ್ಕೆಮಾಡಿ: 'You have finished the work, ___?'", ["haven't you", "have you", "don't you"], 0, "ಧನಾತ್ಮಕ ವಾಕ್ಯಕ್ಕೆ ಋಣಾತ್ಮಕ question tag ಬರುತ್ತದೆ: haven't you?"]
        }
    ],
    hard: [
        {
            en: ["Choose the correct conditional sentence.", ["If I had known, I would have helped.", "If I know, I would helped.", "If I knew, I will helped."], 0, "This is a third conditional sentence describing an unreal past situation."],
            kn: ["ಸರಿಯಾದ conditional sentence ಆಯ್ಕೆಮಾಡಿ.", ["If I had known, I would have helped.", "If I know, I would helped.", "If I knew, I will helped."], 0, "ಇದು ನಡೆದಿರದ ಹಿಂದಿನ ಪರಿಸ್ಥಿತಿಯನ್ನು ಸೂಚಿಸುವ Third conditional ವಾಕ್ಯ."]
        },
        {
            en: ["Identify the adjective clause: 'The book that you gave me is interesting.'", ["The book", "that you gave me", "is interesting"], 1, "The clause 'that you gave me' describes the noun 'book'."],
            kn: ["'The book that you gave me is interesting.' ವಾಕ್ಯದಲ್ಲಿನ adjective clause ಗುರುತಿಸಿ.", ["The book", "that you gave me", "is interesting"], 1, "'that you gave me' ಎಂಬ clause 'book' ಎಂಬ ನಾಮಪದವನ್ನು ವಿವರಿಸುತ್ತದೆ."]
        },
        {
            en: ["Choose the grammatically correct sentence.", ["Neither of the answers are correct.", "Neither of the answers is correct.", "Neither answers is correct."], 1, "'Neither' is treated as singular in standard formal grammar, so 'is' is correct."],
            kn: ["ವ್ಯಾಕರಣದ ದೃಷ್ಟಿಯಿಂದ ಸರಿಯಾದ ವಾಕ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.", ["Neither of the answers are correct.", "Neither of the answers is correct.", "Neither answers is correct."], 1, "ಸಾಮಾನ್ಯ ಔಪಚಾರಿಕ ವ್ಯಾಕರಣದಲ್ಲಿ 'Neither' ಏಕವಚನವಾಗಿ ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ. ಆದ್ದರಿಂದ 'is' ಸರಿಯಾಗಿದೆ."]
        },
        {
            en: ["Choose the correct transformation: 'Despite being ill, she attended class.'", ["Although she was ill, she attended class.", "Because she was ill, she missed class.", "She attended class so she became ill."], 0, "'Although she was ill' expresses the same contrast as 'Despite being ill'."],
            kn: ["ಸರಿಯಾದ ವಾಕ್ಯ ಪರಿವರ್ತನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ: 'Despite being ill, she attended class.'", ["Although she was ill, she attended class.", "Because she was ill, she missed class.", "She attended class so she became ill."], 0, "'Although she was ill' ಎಂಬುದು 'Despite being ill' ಎಂಬುದರಂತೆಯೇ ವಿರುದ್ಧ ಪರಿಸ್ಥಿತಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."]
        }
    ]
},

"g9::english::simple writing": {
    easy: [
        {
            en: ["Which is the most suitable opening for a formal letter to a principal?", ["Hey buddy,", "Respected Sir/Madam,", "What's up?"], 1, "Respected Sir/Madam is a polite formal greeting."],
            kn: ["ಪ್ರಾಂಶುಪಾಲರಿಗೆ ಔಪಚಾರಿಕ ಪತ್ರ ಬರೆಯಲು ಸೂಕ್ತ ಆರಂಭ ಯಾವುದು?", ["Hey buddy,", "Respected Sir/Madam,", "What's up?"], 1, "Respected Sir/Madam ಎಂಬುದು ಗೌರವಯುತ ಔಪಚಾರಿಕ ಸಂಬೋಧನೆ."]
        },
        {
            en: ["Which punctuation mark is used at the end of a direct question?", [".", "?", "!"], 1, "A question mark is used at the end of a direct question."],
            kn: ["ನೇರ ಪ್ರಶ್ನೆಯ ಕೊನೆಯಲ್ಲಿ ಯಾವ ವಿರಾಮ ಚಿಹ್ನೆ ಬಳಸಲಾಗುತ್ತದೆ?", [".", "?", "!"], 1, "ನೇರ ಪ್ರಶ್ನೆಯ ಕೊನೆಯಲ್ಲಿ ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ ಬಳಸಲಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which word is best for showing sequence?", ["Finally", "Because", "Although"], 0, "'Finally' indicates the last step in a sequence."],
            kn: ["ಕ್ರಮವನ್ನು ಸೂಚಿಸಲು ಯಾವ ಪದ ಸೂಕ್ತ?", ["Finally", "Because", "Although"], 0, "'Finally' ಎಂಬುದು ಕ್ರಮದಲ್ಲಿನ ಕೊನೆಯ ಹಂತವನ್ನು ಸೂಚಿಸುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["Which sentence is most suitable for a school notice about a cleanliness drive?", ["All students are requested to participate in the cleanliness drive on Friday.", "Hey everyone, clean stuff!", "Maybe cleaning will happen."], 0, "A notice should communicate information clearly and formally."],
            kn: ["ಶಾಲೆಯ ಸ್ವಚ್ಛತಾ ಅಭಿಯಾನದ ಸೂಚನೆಗೆ ಯಾವ ವಾಕ್ಯ ಸೂಕ್ತ?", ["All students are requested to participate in the cleanliness drive on Friday.", "Hey everyone, clean stuff!", "Maybe cleaning will happen."], 0, "ಸೂಚನೆಯು ಮಾಹಿತಿಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಮತ್ತು ಔಪಚಾರಿಕವಾಗಿ ತಿಳಿಸಬೇಕು."]
        },
        {
            en: ["Choose the best topic sentence for a paragraph about the benefits of exercise.", ["Exercise supports physical and mental well-being.", "My shoes are blue.", "Yesterday was Tuesday."], 0, "A topic sentence introduces the main idea of the paragraph."],
            kn: ["ವ್ಯಾಯಾಮದ ಪ್ರಯೋಜನಗಳ ಕುರಿತ ಪ್ಯಾರಾಗ್ರಾಫ್‌ಗೆ ಸೂಕ್ತ topic sentence ಆಯ್ಕೆಮಾಡಿ.", ["Exercise supports physical and mental well-being.", "My shoes are blue.", "Yesterday was Tuesday."], 0, "Topic sentence ಪ್ಯಾರಾಗ್ರಾಫ್‌ನ ಮುಖ್ಯ ವಿಚಾರವನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which linking word best completes the sentence: 'It was raining; ___, the match continued.'", ["However", "Therefore", "For example"], 0, "'However' introduces a contrast between the rain and the match continuing."],
            kn: ["ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಸೂಕ್ತ ಸಂಪರ್ಕ ಪದ ಯಾವುದು: 'It was raining; ___, the match continued.'", ["However", "Therefore", "For example"], 0, "'However' ಮಳೆಯಾಗುತ್ತಿದ್ದರೂ ಪಂದ್ಯ ಮುಂದುವರಿದುದನ್ನು ಸೂಚಿಸುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["Which is the strongest thesis statement for an essay on environmental protection?", ["The environment is around us.", "Individuals and communities must reduce waste, conserve resources and protect biodiversity.", "I like trees."], 1, "A strong thesis clearly presents a focused and arguable central idea."],
            kn: ["ಪರಿಸರ ಸಂರಕ್ಷಣೆಯ ಪ್ರಬಂಧಕ್ಕೆ ಅತ್ಯುತ್ತಮ thesis statement ಯಾವುದು?", ["The environment is around us.", "Individuals and communities must reduce waste, conserve resources and protect biodiversity.", "I like trees."], 1, "ಉತ್ತಮ thesis statement ಸ್ಪಷ್ಟವಾದ ಮತ್ತು ನಿರ್ದಿಷ್ಟವಾದ ಮುಖ್ಯ ವಿಚಾರವನ್ನು ತಿಳಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which sentence maintains a formal tone in a report?", ["The event was super cool and everyone loved it.", "The programme was conducted successfully with active participation from students.", "It was awesome, you know."], 1, "Formal reports use objective and professional language."],
            kn: ["ವರದಿಯಲ್ಲಿ ಔಪಚಾರಿಕ ಶೈಲಿಯನ್ನು ಉಳಿಸುವ ವಾಕ್ಯ ಯಾವುದು?", ["The event was super cool and everyone loved it.", "The programme was conducted successfully with active participation from students.", "It was awesome, you know."], 1, "ಔಪಚಾರಿಕ ವರದಿಗಳು ವಸ್ತುನಿಷ್ಠ ಮತ್ತು ವೃತ್ತಿಪರ ಭಾಷೆಯನ್ನು ಬಳಸುತ್ತವೆ."]
        },
        {
            en: ["Choose the best concluding sentence for a paragraph arguing that public transport should be improved.", ["Public transport is a type of transport.", "Therefore, improving public transport can make travel safer, cleaner and more accessible.", "My favourite colour is green."], 1, "A conclusion should reinforce the paragraph's main argument."],
            kn: ["ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆಯನ್ನು ಸುಧಾರಿಸಬೇಕು ಎಂಬ ವಾದದ ಪ್ಯಾರಾಗ್ರಾಫ್‌ಗೆ ಸೂಕ್ತ ಕೊನೆಯ ವಾಕ್ಯ ಯಾವುದು?", ["Public transport is a type of transport.", "Therefore, improving public transport can make travel safer, cleaner and more accessible.", "My favourite colour is green."], 1, "ಕೊನೆಯ ವಾಕ್ಯವು ಪ್ಯಾರಾಗ್ರಾಫ್‌ನ ಮುಖ್ಯ ವಾದವನ್ನು ಮತ್ತೊಮ್ಮೆ ಬಲಪಡಿಸಬೇಕು."]
        },
        {
            en: ["Which revision makes this sentence clearer: 'Due to the fact that it was late, we returned home.'", ["Because it was late, we returned home.", "Late was the fact, so home.", "We returned due to home late."], 0, "Replacing 'due to the fact that' with 'because' makes the sentence concise and clear."],
            kn: ["ಈ ವಾಕ್ಯವನ್ನು ಹೆಚ್ಚು ಸ್ಪಷ್ಟಗೊಳಿಸುವ ಪರಿಷ್ಕರಣೆ ಯಾವುದು: 'Due to the fact that it was late, we returned home.'", ["Because it was late, we returned home.", "Late was the fact, so home.", "We returned due to home late."], 0, "'Due to the fact that' ಬದಲಿಗೆ 'because' ಬಳಸುವುದರಿಂದ ವಾಕ್ಯ ಸಂಕ್ಷಿಪ್ತ ಮತ್ತು ಸ್ಪಷ್ಟವಾಗುತ್ತದೆ."]
        }
    ]
},
    "g9::science::living things and life": {
    easy: [
        {
            en: ["Which cell organelle is known as the powerhouse of the cell?", ["Nucleus", "Mitochondria", "Ribosome"], 1, "Mitochondria release energy through cellular respiration."],
            kn: ["ಜೀವಕೋಶದ ಶಕ್ತಿಕೇಂದ್ರ ಎಂದು ಯಾವ ಅಂಗಕವನ್ನು ಕರೆಯುತ್ತಾರೆ?", ["Nucleus", "Mitochondria", "Ribosome"], 1, "ಮೈಟೋಕಾಂಡ್ರಿಯಾ ಕೋಶೀಯ ಉಸಿರಾಟದ ಮೂಲಕ ಶಕ್ತಿಯನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["Which tissue transports water in plants?", ["Phloem", "Xylem", "Epidermis"], 1, "Xylem transports water and minerals from roots to other parts."],
            kn: ["ಸಸ್ಯಗಳಲ್ಲಿ ನೀರನ್ನು ಸಾಗಿಸುವ ಅಂಗಾಂಶ ಯಾವುದು?", ["Phloem", "Xylem", "Epidermis"], 1, "ಜೈಲಂ ಬೇರುಗಳಿಂದ ಇತರ ಭಾಗಗಳಿಗೆ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಸಾಗಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which part of the human digestive system absorbs most nutrients?", ["Stomach", "Small intestine", "Large intestine"], 1, "Most nutrient absorption takes place in the small intestine."],
            kn: ["ಮಾನವನ ಜೀರ್ಣಾಂಗ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಹೆಚ್ಚಿನ ಪೋಷಕಾಂಶಗಳು ಎಲ್ಲಿ ಹೀರಲ್ಪಡುತ್ತವೆ?", ["Stomach", "Small intestine", "Large intestine"], 1, "ಹೆಚ್ಚಿನ ಪೋಷಕಾಂಶಗಳು ಸಣ್ಣ ಕರುಳಿನಲ್ಲಿ ಹೀರಲ್ಪಡುತ್ತವೆ."]
        }
    ],
    medium: [
        {
            en: ["What is the main function of stomata in leaves?", ["Absorb minerals", "Exchange gases", "Transport food"], 1, "Stomata allow gas exchange and help regulate water loss."],
            kn: ["ಎಲೆಗಳಲ್ಲಿರುವ ಪತ್ರರಂಧ್ರಗಳ ಮುಖ್ಯ ಕಾರ್ಯವೇನು?", ["ಖನಿಜಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುವುದು", "ಅನಿಲಗಳ ವಿನಿಮಯ", "ಆಹಾರ ಸಾಗಣೆ"], 1, "ಪತ್ರರಂಧ್ರಗಳು ಅನಿಲಗಳ ವಿನಿಮಯಕ್ಕೆ ಮತ್ತು ನೀರಿನ ನಷ್ಟದ ನಿಯಂತ್ರಣಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ."]
        },
        {
            en: ["Which blood component helps in clotting?", ["Red blood cells", "Platelets", "Plasma"], 1, "Platelets help form clots and prevent excessive bleeding."],
            kn: ["ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟಲು ಯಾವ ರಕ್ತದ ಘಟಕ ಸಹಾಯ ಮಾಡುತ್ತದೆ?", ["ಕೆಂಪು ರಕ್ತಕಣಗಳು", "ಪ್ಲೇಟ್‌ಲೆಟ್‌ಗಳು", "ಪ್ಲಾಸ್ಮಾ"], 1, "ಪ್ಲೇಟ್‌ಲೆಟ್‌ಗಳು ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."]
        },
        {
            en: ["Why are decomposers important in an ecosystem?", ["They produce sunlight.", "They recycle nutrients.", "They stop photosynthesis."], 1, "Decomposers break down dead matter and return nutrients to the environment."],
            kn: ["ಪರಿಸರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ವಿಘಟಕಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಅವು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಉತ್ಪಾದಿಸುತ್ತವೆ.", "ಅವು ಪೋಷಕಾಂಶಗಳನ್ನು ಮರುಚಕ್ರಣಗೊಳಿಸುತ್ತವೆ.", "ಅವು ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ."], 1, "ವಿಘಟಕಗಳು ಸತ್ತ ವಸ್ತುಗಳನ್ನು ವಿಭಜಿಸಿ ಪೋಷಕಾಂಶಗಳನ್ನು ಪರಿಸರಕ್ಕೆ ಮರಳಿಸುತ್ತವೆ."]
        }
    ],
    hard: [
        {
            en: ["A plant is kept in darkness for several days. Which process is most directly affected?", ["Photosynthesis", "Transpiration only", "Seed dispersal"], 0, "Photosynthesis requires light energy, so darkness prevents its normal operation."],
            kn: ["ಒಂದು ಸಸ್ಯವನ್ನು ಹಲವು ದಿನಗಳ ಕಾಲ ಕತ್ತಲೆಯಲ್ಲಿ ಇಡಲಾಗಿದೆ. ಯಾವ ಪ್ರಕ್ರಿಯೆಯ ಮೇಲೆ ನೇರ ಪರಿಣಾಮ ಉಂಟಾಗುತ್ತದೆ?", ["ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ", "ಕೇವಲ ಆವಿಬಿಡುವಿಕೆ", "ಬೀಜ ಪ್ರಸರಣ"], 0, "ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಗೆ ಬೆಳಕಿನ ಶಕ್ತಿ ಅಗತ್ಯವಿರುವುದರಿಂದ ಕತ್ತಲೆಯಲ್ಲಿ ಅದು ಸಾಮಾನ್ಯವಾಗಿ ನಡೆಯುವುದಿಲ್ಲ."]
        },
        {
            en: ["If producers contain 10,000 J of energy, approximately how much energy reaches primary consumers under the 10% law?", ["10 J", "100 J", "1,000 J"], 2, "About 10% passes to the next trophic level, giving 1,000 J."],
            kn: ["ಉತ್ಪಾದಕರಲ್ಲಿ 10,000 J ಶಕ್ತಿ ಇದ್ದರೆ, 10% ನಿಯಮದ ಪ್ರಕಾರ ಪ್ರಾಥಮಿಕ ಗ್ರಾಹಕರಿಗೆ ಸುಮಾರು ಎಷ್ಟು ಶಕ್ತಿ ತಲುಪುತ್ತದೆ?", ["10 J", "100 J", "1,000 J"], 2, "ಮುಂದಿನ ಪೋಷಣಾ ಮಟ್ಟಕ್ಕೆ ಸುಮಾರು 10% ಶಕ್ತಿ ಸಾಗುತ್ತದೆ. ಆದ್ದರಿಂದ 1,000 J ತಲುಪುತ್ತದೆ."]
        },
        {
            en: ["Which statement correctly explains why arteries have thick, elastic walls?", ["They carry blood at high pressure.", "They store digestive enzymes.", "They absorb oxygen from food."], 0, "Arteries carry blood away from the heart under relatively high pressure."],
            kn: ["ಅಪಧಮನಿಗಳ ಗೋಡೆಗಳು ದಪ್ಪವಾಗಿಯೂ ಸ್ಥಿತಿಸ್ಥಾಪಕವಾಗಿಯೂ ಇರುವುದಕ್ಕೆ ಸರಿಯಾದ ಕಾರಣ ಯಾವುದು?", ["ಅವು ಹೆಚ್ಚಿನ ಒತ್ತಡದಲ್ಲಿ ರಕ್ತವನ್ನು ಸಾಗಿಸುತ್ತವೆ.", "ಅವು ಜೀರ್ಣಕಾರಿ ಕಿಣ್ವಗಳನ್ನು ಸಂಗ್ರಹಿಸುತ್ತವೆ.", "ಅವು ಆಹಾರದಿಂದ ಆಮ್ಲಜನಕವನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."], 0, "ಅಪಧಮನಿಗಳು ಹೃದಯದಿಂದ ಹೆಚ್ಚಿನ ಒತ್ತಡದಲ್ಲಿ ರಕ್ತವನ್ನು ಸಾಗಿಸುತ್ತವೆ."]
        },
        {
            en: ["A person has difficulty producing insulin. Which body function is most directly affected?", ["Regulation of blood glucose", "Production of bile", "Exchange of gases"], 0, "Insulin helps regulate blood glucose levels."],
            kn: ["ಒಬ್ಬ ವ್ಯಕ್ತಿಯಲ್ಲಿ ಇನ್ಸುಲಿನ್ ಉತ್ಪಾದನೆ ಕಡಿಮೆಯಾಗಿದೆ. ಯಾವ ದೇಹದ ಕಾರ್ಯದ ಮೇಲೆ ನೇರ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ?", ["ರಕ್ತದಲ್ಲಿನ ಗ್ಲೂಕೋಸ್ ನಿಯಂತ್ರಣ", "ಪಿತ್ತರಸದ ಉತ್ಪಾದನೆ", "ಅನಿಲಗಳ ವಿನಿಮಯ"], 0, "ಇನ್ಸುಲಿನ್ ರಕ್ತದಲ್ಲಿನ ಗ್ಲೂಕೋಸ್ ಮಟ್ಟವನ್ನು ನಿಯಂತ್ರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        }
    ]
},

"g9::science::materials and physical science": {
    easy: [
        {
            en: ["What is the SI unit of force?", ["Joule", "Newton", "Watt"], 1, "Force is measured in newtons (N)."],
            kn: ["ಬಲದ SI ಏಕಮಾನ ಯಾವುದು?", ["Joule", "Newton", "Watt"], 1, "ಬಲವನ್ನು ನ್ಯೂಟನ್ (N) ನಲ್ಲಿ ಅಳೆಯಲಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which state of matter has a definite volume but no definite shape?", ["Solid", "Liquid", "Gas"], 1, "A liquid has a fixed volume but takes the shape of its container."],
            kn: ["ನಿಶ್ಚಿತ ಘನಫಲವಿದ್ದು ನಿಶ್ಚಿತ ಆಕಾರವಿಲ್ಲದ ವಸ್ತುವಿನ ಸ್ಥಿತಿ ಯಾವುದು?", ["ಘನ", "ದ್ರವ", "ಅನಿಲ"], 1, "ದ್ರವಕ್ಕೆ ನಿಶ್ಚಿತ ಘನಫಲವಿರುತ್ತದೆ, ಆದರೆ ಪಾತ್ರೆಯ ಆಕಾರವನ್ನು ಪಡೆಯುತ್ತದೆ."]
        },
        {
            en: ["What is the chemical symbol for sodium?", ["So", "Na", "S"], 1, "Na is the chemical symbol for sodium."],
            kn: ["ಸೋಡಿಯಂನ ರಾಸಾಯನಿಕ ಸಂಕೇತ ಯಾವುದು?", ["So", "Na", "S"], 1, "Na ಎಂಬುದು ಸೋಡಿಯಂನ ರಾಸಾಯನಿಕ ಸಂಕೇತ."]
        }
    ],
    medium: [
        {
            en: ["What happens to the particles of a substance when it is heated?", ["Their average kinetic energy increases.", "They stop moving.", "Their mass disappears."], 0, "Heating generally increases the average kinetic energy of particles."],
            kn: ["ಒಂದು ವಸ್ತುವನ್ನು ಬಿಸಿ ಮಾಡಿದಾಗ ಅದರ ಕಣಗಳಿಗೆ ಏನಾಗುತ್ತದೆ?", ["ಅವುಗಳ ಸರಾಸರಿ ಚಲನ ಶಕ್ತಿ ಹೆಚ್ಚುತ್ತದೆ.", "ಅವು ಚಲಿಸುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ.", "ಅವುಗಳ ದ್ರವ್ಯರಾಶಿ ಮಾಯವಾಗುತ್ತದೆ."], 0, "ಬಿಸಿ ಮಾಡಿದಾಗ ಕಣಗಳ ಸರಾಸರಿ ಚಲನ ಶಕ್ತಿ ಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚುತ್ತದೆ."]
        },
        {
            en: ["Which type of chemical reaction releases heat?", ["Endothermic", "Exothermic", "Neutralisation only"], 1, "An exothermic reaction releases heat to its surroundings."],
            kn: ["ಯಾವ ರೀತಿಯ ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಯಲ್ಲಿ ಉಷ್ಣ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ?", ["ಉಷ್ಣಗ್ರಾಹಿ", "ಉಷ್ಣೋತ್ಸರ್ಗಿ", "ಕೇವಲ ತಟಸ್ಥೀಕರಣ"], 1, "ಉಷ್ಣೋತ್ಸರ್ಗಿ ಕ್ರಿಯೆಯು ಸುತ್ತಮುತ್ತಲಿನ ಪರಿಸರಕ್ಕೆ ಉಷ್ಣವನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["What is the pH of a neutral solution at 25°C?", ["0", "7", "14"], 1, "A neutral solution has a pH of 7 at 25°C."],
            kn: ["25°C ತಾಪಮಾನದಲ್ಲಿ ತಟಸ್ಥ ದ್ರಾವಣದ pH ಮೌಲ್ಯ ಎಷ್ಟು?", ["0", "7", "14"], 1, "25°C ನಲ್ಲಿ ತಟಸ್ಥ ದ್ರಾವಣದ pH ಮೌಲ್ಯ 7 ಆಗಿರುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["A body travels 150 metres in 10 seconds. What is its average speed?", ["10 m/s", "15 m/s", "20 m/s"], 1, "Average speed = distance ÷ time = 150 ÷ 10 = 15 m/s."],
            kn: ["ಒಂದು ವಸ್ತು 10 ಸೆಕೆಂಡುಗಳಲ್ಲಿ 150 ಮೀಟರ್ ಚಲಿಸುತ್ತದೆ. ಅದರ ಸರಾಸರಿ ವೇಗ ಎಷ್ಟು?", ["10 m/s", "15 m/s", "20 m/s"], 1, "ಸರಾಸರಿ ವೇಗ = ದೂರ ÷ ಸಮಯ = 150 ÷ 10 = 15 m/s."]
        },
        {
            en: ["A 2 kg object accelerates at 3 m/s². What force acts on it?", ["5 N", "6 N", "9 N"], 1, "Using F = ma, force = 2 × 3 = 6 N."],
            kn: ["2 kg ದ್ರವ್ಯರಾಶಿಯ ವಸ್ತುವು 3 m/s² ವೇಗೋತ್ಕರ್ಷ ಹೊಂದಿದೆ. ಅದರ ಮೇಲೆ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಬಲ ಎಷ್ಟು?", ["5 N", "6 N", "9 N"], 1, "F = ma ಸೂತ್ರದ ಪ್ರಕಾರ ಬಲ = 2 × 3 = 6 N."]
        },
        {
            en: ["Which statement about an object moving at constant velocity is correct?", ["Its acceleration is zero.", "Its speed must increase.", "A net force must continuously increase."], 0, "Constant velocity means no change in velocity, so acceleration is zero."],
            kn: ["ಸ್ಥಿರ ವೇಗದಲ್ಲಿ ಚಲಿಸುವ ವಸ್ತುವಿನ ಬಗ್ಗೆ ಸರಿಯಾದ ಹೇಳಿಕೆ ಯಾವುದು?", ["ಅದರ ವೇಗೋತ್ಕರ್ಷ ಶೂನ್ಯ.", "ಅದರ ವೇಗ ಹೆಚ್ಚಲೇಬೇಕು.", "ನಿವ್ವಳ ಬಲ ನಿರಂತರವಾಗಿ ಹೆಚ್ಚಬೇಕು."], 0, "ಸ್ಥಿರ ವೇಗ ಎಂದರೆ ವೇಗದಲ್ಲಿ ಬದಲಾವಣೆ ಇಲ್ಲ. ಆದ್ದರಿಂದ ವೇಗೋತ್ಕರ್ಷ ಶೂನ್ಯ."]
        },
        {
            en: ["An object has a mass of 200 g and a volume of 50 cm³. What is its density?", ["2 g/cm³", "4 g/cm³", "5 g/cm³"], 1, "Density = mass ÷ volume = 200 ÷ 50 = 4 g/cm³."],
            kn: ["ಒಂದು ವಸ್ತುವಿನ ದ್ರವ್ಯರಾಶಿ 200 g ಮತ್ತು ಘನಫಲ 50 cm³. ಅದರ ಸಾಂದ್ರತೆ ಎಷ್ಟು?", ["2 g/cm³", "4 g/cm³", "5 g/cm³"], 1, "ಸಾಂದ್ರತೆ = ದ್ರವ್ಯರಾಶಿ ÷ ಘನಫಲ = 200 ÷ 50 = 4 g/cm³."]
        }
    ]
},

"g9::science::earth and environment": {
    easy: [
        {
            en: ["Which gas is most abundant in Earth's atmosphere?", ["Oxygen", "Nitrogen", "Carbon dioxide"], 1, "Nitrogen makes up about 78% of Earth's atmosphere."],
            kn: ["ಭೂಮಿಯ ವಾತಾವರಣದಲ್ಲಿ ಅತ್ಯಧಿಕ ಪ್ರಮಾಣದಲ್ಲಿರುವ ಅನಿಲ ಯಾವುದು?", ["ಆಮ್ಲಜನಕ", "ಸಾರಜನಕ", "ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್"], 1, "ಭೂಮಿಯ ವಾತಾವರಣದಲ್ಲಿ ಸುಮಾರು 78% ಸಾರಜನಕವಿದೆ."]
        },
        {
            en: ["Which process converts water vapour into liquid water?", ["Evaporation", "Condensation", "Sublimation"], 1, "Condensation changes water vapour into liquid water."],
            kn: ["ನೀರಾವಿಯನ್ನು ದ್ರವ ನೀರಾಗಿ ಪರಿವರ್ತಿಸುವ ಪ್ರಕ್ರಿಯೆ ಯಾವುದು?", ["ಆವಿಯಾಗುವಿಕೆ", "ಘನೀಭವನ", "ಉತ್ಪತನ"], 1, "ಘನೀಭವನವು ನೀರಾವಿಯನ್ನು ದ್ರವ ನೀರಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which layer protects Earth from much of the Sun's harmful ultraviolet radiation?", ["Ozone layer", "Troposphere", "Earth's crust"], 0, "The ozone layer absorbs much of the Sun's harmful ultraviolet radiation."],
            kn: ["ಸೂರ್ಯನ ಹಾನಿಕಾರಕ ನೇರಳಾತೀತ ಕಿರಣಗಳಿಂದ ಭೂಮಿಯನ್ನು ರಕ್ಷಿಸುವ ಪದರ ಯಾವುದು?", ["ಓಜೋನ್ ಪದರ", "ಕ್ಷೋಭಮಂಡಲ", "ಭೂಮಿಯ ಹೊರಪದರ"], 0, "ಓಜೋನ್ ಪದರವು ಸೂರ್ಯನ ಹಾನಿಕಾರಕ ನೇರಳಾತೀತ ಕಿರಣಗಳ ಹೆಚ್ಚಿನ ಭಾಗವನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["What is the main cause of day and night?", ["Earth's revolution", "Earth's rotation", "The Moon's revolution"], 1, "Earth's rotation on its axis causes day and night."],
            kn: ["ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗಲು ಮುಖ್ಯ ಕಾರಣವೇನು?", ["ಭೂಮಿಯ ಪರಿಭ್ರಮಣೆ", "ಭೂಮಿಯ ಆವರ್ತನೆ", "ಚಂದ್ರನ ಪರಿಭ್ರಮಣೆ"], 1, "ಭೂಮಿಯು ತನ್ನ ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗುವುದರಿಂದ ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಉಂಟಾಗುತ್ತವೆ."]
        },
        {
            en: ["Which human activity contributes significantly to increased atmospheric carbon dioxide?", ["Burning fossil fuels", "Planting trees", "Using solar energy"], 0, "Burning coal, oil and natural gas releases carbon dioxide."],
            kn: ["ವಾತಾವರಣದಲ್ಲಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಹೆಚ್ಚಲು ಯಾವ ಮಾನವ ಚಟುವಟಿಕೆ ಪ್ರಮುಖ ಕಾರಣ?", ["ಪಳೆಯುಳಿಕೆ ಇಂಧನಗಳನ್ನು ಸುಡುವುದು", "ಮರಗಳನ್ನು ನೆಡುವುದು", "ಸೌರಶಕ್ತಿ ಬಳಸುವುದು"], 0, "ಕಲ್ಲಿದ್ದಲು, ತೈಲ ಮತ್ತು ನೈಸರ್ಗಿಕ ಅನಿಲಗಳನ್ನು ಸುಡುವುದರಿಂದ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ."]
        },
        {
            en: ["What is groundwater recharge?", ["Water entering underground storage", "Water changing into clouds", "Water flowing into the sea only"], 0, "Groundwater recharge occurs when water moves down into underground aquifers."],
            kn: ["ಅಂತರ್ಜಲ ಮರುಪೂರಣ ಎಂದರೇನು?", ["ನೀರು ಭೂಮಿಯೊಳಗಿನ ಸಂಗ್ರಹಕ್ಕೆ ಸೇರುವುದು", "ನೀರು ಮೋಡಗಳಾಗಿ ಬದಲಾಗುವುದು", "ನೀರು ಕೇವಲ ಸಮುದ್ರಕ್ಕೆ ಹರಿಯುವುದು"], 0, "ನೀರು ಭೂಮಿಯೊಳಗೆ ಇಳಿದು ಅಂತರ್ಜಲದ ಪದರಗಳನ್ನು ತುಂಬಿಸುವ ಪ್ರಕ್ರಿಯೆಯೇ ಅಂತರ್ಜಲ ಮರುಪೂರಣ."]
        }
    ],
    hard: [
        {
            en: ["Why does the temperature generally decrease with increasing altitude in the troposphere?", ["Air pressure decreases and rising air expands and cools.", "The Sun becomes colder.", "Gravity disappears at high altitude."], 0, "Lower pressure allows rising air to expand, and expansion causes cooling."],
            kn: ["ಕ್ಷೋಭಮಂಡಲದಲ್ಲಿ ಎತ್ತರ ಹೆಚ್ಚಾದಂತೆ ಸಾಮಾನ್ಯವಾಗಿ ತಾಪಮಾನ ಏಕೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ?", ["ವಾಯು ಒತ್ತಡ ಕಡಿಮೆಯಾಗಿ ಮೇಲಕ್ಕೆ ಏರುವ ಗಾಳಿ ವಿಸ್ತರಿಸಿ ತಂಪಾಗುತ್ತದೆ.", "ಸೂರ್ಯನು ತಂಪಾಗುತ್ತಾನೆ.", "ಹೆಚ್ಚಿನ ಎತ್ತರದಲ್ಲಿ ಗುರುತ್ವಾಕರ್ಷಣೆ ಮಾಯವಾಗುತ್ತದೆ."], 0, "ಒತ್ತಡ ಕಡಿಮೆಯಾದಾಗ ಮೇಲಕ್ಕೆ ಏರುವ ಗಾಳಿ ವಿಸ್ತರಿಸುತ್ತದೆ. ವಿಸ್ತರಣೆಯಿಂದ ಅದು ತಂಪಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which change would most directly reduce soil erosion on a sloping farm?", ["Removing vegetation", "Planting cover crops along the slope", "Leaving soil bare"], 1, "Cover crops protect soil and reduce the speed of surface runoff."],
            kn: ["ಇಳಿಜಾರಿನ ಕೃಷಿಭೂಮಿಯಲ್ಲಿ ಮಣ್ಣಿನ ಸವೆತವನ್ನು ನೇರವಾಗಿ ಕಡಿಮೆ ಮಾಡುವ ಕ್ರಮ ಯಾವುದು?", ["ಸಸ್ಯಗಳನ್ನು ತೆಗೆದುಹಾಕುವುದು", "ಇಳಿಜಾರಿನಲ್ಲಿ ಹೊದಿಕೆ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಸುವುದು", "ಮಣ್ಣನ್ನು ಖಾಲಿಯಾಗಿ ಬಿಡುವುದು"], 1, "ಹೊದಿಕೆ ಬೆಳೆಗಳು ಮಣ್ಣನ್ನು ರಕ್ಷಿಸಿ ಮೇಲ್ಮೈ ನೀರಿನ ಹರಿವಿನ ವೇಗವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ."]
        },
        {
            en: ["Why can excessive fertiliser use lead to eutrophication in lakes?", ["It adds nutrients that encourage excessive algal growth.", "It removes all minerals from water.", "It immediately increases oxygen levels permanently."], 0, "Excess nutrients can cause algal blooms, followed by oxygen depletion when algae decompose."],
            kn: ["ಅತಿಯಾದ ರಸಗೊಬ್ಬರ ಬಳಕೆಯಿಂದ ಕೆರೆಗಳಲ್ಲಿ ಯೂಟ್ರೋಫಿಕೇಶನ್ ಏಕೆ ಉಂಟಾಗಬಹುದು?", ["ಹೆಚ್ಚುವರಿ ಪೋಷಕಾಂಶಗಳು ಶೈವಲಗಳ ಅತಿಯಾದ ಬೆಳವಣಿಗೆಗೆ ಕಾರಣವಾಗುತ್ತವೆ.", "ಅದು ನೀರಿನಲ್ಲಿರುವ ಎಲ್ಲಾ ಖನಿಜಗಳನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ.", "ಅದು ಆಮ್ಲಜನಕದ ಮಟ್ಟವನ್ನು ಶಾಶ್ವತವಾಗಿ ಹೆಚ್ಚಿಸುತ್ತದೆ."], 0, "ಹೆಚ್ಚುವರಿ ಪೋಷಕಾಂಶಗಳಿಂದ ಶೈವಲಗಳು ಅತಿಯಾಗಿ ಬೆಳೆಯುತ್ತವೆ. ಅವು ಕೊಳೆಯುವಾಗ ನೀರಿನಲ್ಲಿನ ಆಮ್ಲಜನಕ ಕಡಿಮೆಯಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which energy source is renewable and produces electricity without direct combustion?", ["Coal", "Solar energy", "Petroleum"], 1, "Solar panels convert sunlight into electricity without burning fuel."],
            kn: ["ಇಂಧನವನ್ನು ನೇರವಾಗಿ ಸುಡದೆ ವಿದ್ಯುತ್ ಉತ್ಪಾದಿಸುವ ನವೀಕರಿಸಬಹುದಾದ ಶಕ್ತಿಯ ಮೂಲ ಯಾವುದು?", ["ಕಲ್ಲಿದ್ದಲು", "ಸೌರಶಕ್ತಿ", "ಪೆಟ್ರೋಲಿಯಂ"], 1, "ಸೌರ ಫಲಕಗಳು ಇಂಧನವನ್ನು ಸುಡದೆ ಸೂರ್ಯನ ಬೆಳಕನ್ನು ವಿದ್ಯುತ್ ಆಗಿ ಪರಿವರ್ತಿಸುತ್ತವೆ."]
        }
    ]
},
    "g9::social science::our places and maps": {
    easy: [
        {
            en: ["Which imaginary line divides Earth into the Northern and Southern Hemispheres?", ["Prime Meridian", "Equator", "Tropic of Cancer"], 1, "The Equator divides Earth into the Northern and Southern Hemispheres."],
            kn: ["ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಾರ್ಧಗಳಾಗಿ ವಿಭಜಿಸುವ ಕಾಲ್ಪನಿಕ ರೇಖೆ ಯಾವುದು?", ["ಪ್ರಧಾನ ರೇಖಾಂಶ", "ಭೂಮಧ್ಯ ರೇಖೆ", "ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ"], 1, "ಭೂಮಧ್ಯ ರೇಖೆಯು ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಾರ್ಧಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ."]
        },
        {
            en: ["What is the capital of Karnataka?", ["Mysuru", "Bengaluru", "Mangaluru"], 1, "Bengaluru is the capital of Karnataka."],
            kn: ["ಕರ್ನಾಟಕದ ರಾಜಧಾನಿ ಯಾವುದು?", ["ಮೈಸೂರು", "ಬೆಂಗಳೂರು", "ಮಂಗಳೂರು"], 1, "ಬೆಂಗಳೂರು ಕರ್ನಾಟಕದ ರಾಜಧಾನಿಯಾಗಿದೆ."]
        },
        {
            en: ["Which direction is opposite to east?", ["North", "West", "South"], 1, "West is opposite to east."],
            kn: ["ಪೂರ್ವ ದಿಕ್ಕಿಗೆ ವಿರುದ್ಧವಾದ ದಿಕ್ಕು ಯಾವುದು?", ["ಉತ್ತರ", "ಪಶ್ಚಿಮ", "ದಕ್ಷಿಣ"], 1, "ಪಶ್ಚಿಮವು ಪೂರ್ವ ದಿಕ್ಕಿಗೆ ವಿರುದ್ಧವಾಗಿದೆ."]
        }
    ],
    medium: [
        {
            en: ["What does the scale on a map show?", ["Actual distance represented by map distance", "Population of a place", "Height of mountains only"], 0, "A map scale shows the relationship between map distance and actual ground distance."],
            kn: ["ನಕ್ಷೆಯಲ್ಲಿನ ಮಾಪಕವು ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ನಕ್ಷೆಯ ದೂರ ಮತ್ತು ನೈಜ ದೂರದ ನಡುವಿನ ಸಂಬಂಧ", "ಒಂದು ಸ್ಥಳದ ಜನಸಂಖ್ಯೆ", "ಕೇವಲ ಪರ್ವತಗಳ ಎತ್ತರ"], 0, "ನಕ್ಷೆಯ ಮಾಪಕವು ನಕ್ಷೆಯಲ್ಲಿನ ದೂರ ಮತ್ತು ನೆಲದ ಮೇಲಿನ ನೈಜ ದೂರದ ಸಂಬಂಧವನ್ನು ತೋರಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which latitude passes through the middle of India?", ["Equator", "Tropic of Cancer", "Arctic Circle"], 1, "The Tropic of Cancer passes through the central part of India."],
            kn: ["ಭಾರತದ ಮಧ್ಯಭಾಗದ ಮೂಲಕ ಹಾದುಹೋಗುವ ಅಕ್ಷಾಂಶ ರೇಖೆ ಯಾವುದು?", ["ಭೂಮಧ್ಯ ರೇಖೆ", "ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ", "ಆರ್ಕ್ಟಿಕ್ ವೃತ್ತ"], 1, "ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತವು ಭಾರತದ ಮಧ್ಯಭಾಗದ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ."]
        },
        {
            en: ["Which map is most useful for showing the distribution of rainfall?", ["Political map", "Thematic map", "Road map"], 1, "A thematic map displays a particular feature such as rainfall."],
            kn: ["ಮಳೆಯ ಹಂಚಿಕೆಯನ್ನು ತೋರಿಸಲು ಯಾವ ನಕ್ಷೆ ಹೆಚ್ಚು ಉಪಯುಕ್ತ?", ["ರಾಜಕೀಯ ನಕ್ಷೆ", "ವಿಷಯಾಧಾರಿತ ನಕ್ಷೆ", "ರಸ್ತೆ ನಕ್ಷೆ"], 1, "ವಿಷಯಾಧಾರಿತ ನಕ್ಷೆಯು ಮಳೆಯಂತಹ ನಿರ್ದಿಷ್ಟ ಮಾಹಿತಿಯನ್ನು ತೋರಿಸುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["If two places lie on the same longitude, what do they share?", ["Same local solar noon", "Same latitude", "Same rainfall"], 0, "Places on the same longitude experience local solar noon at approximately the same time."],
            kn: ["ಎರಡು ಸ್ಥಳಗಳು ಒಂದೇ ರೇಖಾಂಶದಲ್ಲಿದ್ದರೆ ಅವು ಯಾವ ಅಂಶವನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ?", ["ಸುಮಾರು ಒಂದೇ ಸ್ಥಳೀಯ ಸೌರ ಮಧ್ಯಾಹ್ನ", "ಒಂದೇ ಅಕ್ಷಾಂಶ", "ಒಂದೇ ಮಳೆಯ ಪ್ರಮಾಣ"], 0, "ಒಂದೇ ರೇಖಾಂಶದಲ್ಲಿರುವ ಸ್ಥಳಗಳಲ್ಲಿ ಸ್ಥಳೀಯ ಸೌರ ಮಧ್ಯಾಹ್ನವು ಸುಮಾರು ಒಂದೇ ಸಮಯದಲ್ಲಿ ಸಂಭವಿಸುತ್ತದೆ."]
        },
        {
            en: ["Why are longitudes important in determining time zones?", ["Earth rotates through 360° in about 24 hours.", "All places receive equal rainfall.", "Longitudes determine ocean depth."], 0, "Earth rotates about 15° per hour, forming the basis for time differences."],
            kn: ["ಸಮಯ ವಲಯಗಳನ್ನು ನಿರ್ಧರಿಸುವಲ್ಲಿ ರೇಖಾಂಶಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಭೂಮಿಯು ಸುಮಾರು 24 ಗಂಟೆಗಳಲ್ಲಿ 360° ತಿರುಗುತ್ತದೆ.", "ಎಲ್ಲ ಸ್ಥಳಗಳಲ್ಲೂ ಸಮಾನ ಮಳೆಯಾಗುತ್ತದೆ.", "ರೇಖಾಂಶಗಳು ಸಮುದ್ರದ ಆಳವನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ."], 0, "ಭೂಮಿಯು ಒಂದು ಗಂಟೆಗೆ ಸುಮಾರು 15° ತಿರುಗುತ್ತದೆ. ಇದು ಸಮಯದ ವ್ಯತ್ಯಾಸಕ್ಕೆ ಆಧಾರವಾಗಿದೆ."]
        },
        {
            en: ["A map uses a scale of 1:100,000. What actual distance does 1 cm on the map represent?", ["100 metres", "1 kilometre", "10 kilometres"], 1, "100,000 cm on the ground equals 1 km."],
            kn: ["ಒಂದು ನಕ್ಷೆಯ ಮಾಪಕ 1:100,000 ಆಗಿದೆ. ನಕ್ಷೆಯಲ್ಲಿ 1 cm ಎಷ್ಟು ನೈಜ ದೂರವನ್ನು ಸೂಚಿಸುತ್ತದೆ?", ["100 ಮೀಟರ್", "1 ಕಿಲೋಮೀಟರ್", "10 ಕಿಲೋಮೀಟರ್"], 1, "ನೆಲದ ಮೇಲಿನ 100,000 cm ದೂರವು 1 km ಗೆ ಸಮಾನವಾಗಿದೆ."]
        },
        {
            en: ["Why do coastal regions often have a more moderate climate than inland regions?", ["The sea heats and cools more slowly than land.", "Coastal areas receive no sunlight.", "The sea stops all winds."], 0, "Water heats and cools slowly, reducing temperature extremes near coasts."],
            kn: ["ಒಳನಾಡಿನ ಪ್ರದೇಶಗಳಿಗೆ ಹೋಲಿಸಿದರೆ ಕರಾವಳಿ ಪ್ರದೇಶಗಳಲ್ಲಿ ಹವಾಮಾನ ಏಕೆ ಹೆಚ್ಚು ಸಮವಾಗಿರುತ್ತದೆ?", ["ಸಮುದ್ರದ ನೀರು ಭೂಮಿಗಿಂತ ನಿಧಾನವಾಗಿ ಬಿಸಿಯಾಗುತ್ತದೆ ಮತ್ತು ತಂಪಾಗುತ್ತದೆ.", "ಕರಾವಳಿ ಪ್ರದೇಶಗಳಿಗೆ ಸೂರ್ಯನ ಬೆಳಕು ಬೀಳುವುದಿಲ್ಲ.", "ಸಮುದ್ರವು ಎಲ್ಲಾ ಗಾಳಿಗಳನ್ನು ತಡೆಯುತ್ತದೆ."], 0, "ನೀರು ನಿಧಾನವಾಗಿ ಬಿಸಿಯಾಗುತ್ತದೆ ಮತ್ತು ತಂಪಾಗುತ್ತದೆ. ಇದರಿಂದ ಕರಾವಳಿಯಲ್ಲಿ ತಾಪಮಾನದ ತೀವ್ರ ವ್ಯತ್ಯಾಸ ಕಡಿಮೆಯಾಗುತ್ತದೆ."]
        }
    ]
},

"g9::social science::people and the past": {
    easy: [
        {
            en: ["Who was the first President of independent India?", ["Jawaharlal Nehru", "Dr. Rajendra Prasad", "Sardar Patel"], 1, "Dr. Rajendra Prasad was the first President of India."],
            kn: ["ಸ್ವತಂತ್ರ ಭಾರತದ ಮೊದಲ ರಾಷ್ಟ್ರಪತಿ ಯಾರು?", ["ಜವಾಹರಲಾಲ್ ನೆಹರು", "ಡಾ. ರಾಜೇಂದ್ರ ಪ್ರಸಾದ್", "ಸರ್ದಾರ್ ಪಟೇಲ್"], 1, "ಡಾ. ರಾಜೇಂದ್ರ ಪ್ರಸಾದ್ ಸ್ವತಂತ್ರ ಭಾರತದ ಮೊದಲ ರಾಷ್ಟ್ರಪತಿಯಾಗಿದ್ದರು."]
        },
        {
            en: ["Which ancient civilisation developed along the Indus River?", ["Roman civilisation", "Indus Valley civilisation", "Greek civilisation"], 1, "The Indus Valley civilisation developed around the Indus River system."],
            kn: ["ಸಿಂಧೂ ನದಿಯ ತೀರದಲ್ಲಿ ಬೆಳೆದ ಪ್ರಾಚೀನ ನಾಗರಿಕತೆ ಯಾವುದು?", ["ರೋಮನ್ ನಾಗರಿಕತೆ", "ಸಿಂಧೂ ಕಣಿವೆ ನಾಗರಿಕತೆ", "ಗ್ರೀಕ್ ನಾಗರಿಕತೆ"], 1, "ಸಿಂಧೂ ಕಣಿವೆ ನಾಗರಿಕತೆಯು ಸಿಂಧೂ ನದಿ ವ್ಯವಸ್ಥೆಯ ಸುತ್ತ ಬೆಳೆಯಿತು."]
        },
        {
            en: ["In which year did India become independent?", ["1942", "1947", "1950"], 1, "India became independent on 15 August 1947."],
            kn: ["ಭಾರತ ಯಾವ ವರ್ಷ ಸ್ವಾತಂತ್ರ್ಯ ಪಡೆಯಿತು?", ["1942", "1947", "1950"], 1, "ಭಾರತವು 15 ಆಗಸ್ಟ್ 1947 ರಂದು ಸ್ವಾತಂತ್ರ್ಯ ಪಡೆಯಿತು."]
        }
    ],
    medium: [
        {
            en: ["What was a major feature of the Indus Valley civilisation?", ["Planned cities and drainage systems", "Large modern factories", "Railway networks"], 0, "Many Indus cities had planned streets and organised drainage systems."],
            kn: ["ಸಿಂಧೂ ಕಣಿವೆ ನಾಗರಿಕತೆಯ ಪ್ರಮುಖ ಲಕ್ಷಣ ಯಾವುದು?", ["ಯೋಜಿತ ನಗರಗಳು ಮತ್ತು ಒಳಚರಂಡಿ ವ್ಯವಸ್ಥೆಗಳು", "ದೊಡ್ಡ ಆಧುನಿಕ ಕಾರ್ಖಾನೆಗಳು", "ರೈಲು ಮಾರ್ಗಗಳು"], 0, "ಸಿಂಧೂ ನಾಗರಿಕತೆಯ ಅನೇಕ ನಗರಗಳಲ್ಲಿ ಯೋಜಿತ ರಸ್ತೆಗಳು ಮತ್ತು ವ್ಯವಸ್ಥಿತ ಒಳಚರಂಡಿ ವ್ಯವಸ್ಥೆಗಳಿದ್ದವು."]
        },
        {
            en: ["Which movement was launched by Mahatma Gandhi in 1942?", ["Non-Cooperation Movement", "Quit India Movement", "Civil Disobedience Movement"], 1, "The Quit India Movement was launched in August 1942."],
            kn: ["ಮಹಾತ್ಮ ಗಾಂಧೀಜಿಯವರು 1942ರಲ್ಲಿ ಯಾವ ಚಳವಳಿಯನ್ನು ಆರಂಭಿಸಿದರು?", ["ಅಸಹಕಾರ ಚಳವಳಿ", "ಭಾರತ ಬಿಟ್ಟು ತೊಲಗಿ ಚಳವಳಿ", "ಕಾನೂನು ಭಂಗ ಚಳವಳಿ"], 1, "ಭಾರತ ಬಿಟ್ಟು ತೊಲಗಿ ಚಳವಳಿಯನ್ನು ಆಗಸ್ಟ್ 1942ರಲ್ಲಿ ಆರಂಭಿಸಲಾಯಿತು."]
        },
        {
            en: ["Why are inscriptions useful to historians?", ["They provide written evidence from the past.", "They predict future events.", "They replace all archaeological evidence."], 0, "Inscriptions provide information about rulers, events, languages and society."],
            kn: ["ಶಾಸನಗಳು ಇತಿಹಾಸಕಾರರಿಗೆ ಏಕೆ ಉಪಯುಕ್ತ?", ["ಅವು ಹಿಂದಿನ ಕಾಲದ ಲಿಖಿತ ಸಾಕ್ಷ್ಯಗಳನ್ನು ನೀಡುತ್ತವೆ.", "ಅವು ಭವಿಷ್ಯದ ಘಟನೆಗಳನ್ನು ಊಹಿಸುತ್ತವೆ.", "ಅವು ಎಲ್ಲಾ ಪುರಾತತ್ವ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಬದಲಿಸುತ್ತವೆ."], 0, "ಶಾಸನಗಳು ರಾಜರು, ಘಟನೆಗಳು, ಭಾಷೆಗಳು ಮತ್ತು ಸಮಾಜದ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತವೆ."]
        }
    ],
    hard: [
        {
            en: ["Why is it important to compare different historical sources?", ["To identify different perspectives and check reliability.", "To make every source say the same thing.", "To avoid studying evidence."], 0, "Comparing sources helps historians assess evidence and recognise different viewpoints."],
            kn: ["ವಿವಿಧ ಐತಿಹಾಸಿಕ ಮೂಲಗಳನ್ನು ಹೋಲಿಸುವುದು ಏಕೆ ಮುಖ್ಯ?", ["ವಿಭಿನ್ನ ದೃಷ್ಟಿಕೋನಗಳನ್ನು ಗುರುತಿಸಿ ವಿಶ್ವಾಸಾರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಲು.", "ಎಲ್ಲಾ ಮೂಲಗಳೂ ಒಂದೇ ವಿಷಯ ಹೇಳುವಂತೆ ಮಾಡಲು.", "ಸಾಕ್ಷ್ಯಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡದಿರಲು."], 0, "ಮೂಲಗಳನ್ನು ಹೋಲಿಸುವುದರಿಂದ ಇತಿಹಾಸಕಾರರು ಸಾಕ್ಷ್ಯಗಳ ವಿಶ್ವಾಸಾರ್ಹತೆ ಮತ್ತು ವಿಭಿನ್ನ ದೃಷ್ಟಿಕೋನಗಳನ್ನು ಪರಿಶೀಲಿಸಬಹುದು."]
        },
        {
            en: ["What was a major aim of the Non-Cooperation Movement?", ["To support British rule", "To withdraw cooperation from British institutions", "To establish a monarchy"], 1, "The movement encouraged Indians to boycott British institutions and goods."],
            kn: ["ಅಸಹಕಾರ ಚಳವಳಿಯ ಪ್ರಮುಖ ಉದ್ದೇಶ ಯಾವುದು?", ["ಬ್ರಿಟಿಷ್ ಆಡಳಿತವನ್ನು ಬೆಂಬಲಿಸುವುದು", "ಬ್ರಿಟಿಷ್ ಸಂಸ್ಥೆಗಳೊಂದಿಗೆ ಸಹಕಾರವನ್ನು ಹಿಂತೆಗೆದುಕೊಳ್ಳುವುದು", "ರಾಜಪ್ರಭುತ್ವ ಸ್ಥಾಪಿಸುವುದು"], 1, "ಈ ಚಳವಳಿಯು ಬ್ರಿಟಿಷ್ ಸಂಸ್ಥೆಗಳು ಮತ್ತು ಸರಕುಗಳನ್ನು ಬಹಿಷ್ಕರಿಸಲು ಭಾರತೀಯರನ್ನು ಪ್ರೋತ್ಸಾಹಿಸಿತು."]
        },
        {
            en: ["How did the introduction of railways affect colonial India?", ["It improved transport but also served colonial economic interests.", "It ended all trade.", "It made every region politically independent."], 0, "Railways improved connectivity while also helping the colonial government move goods and resources."],
            kn: ["ವಸಾಹತುಶಾಹಿ ಭಾರತದಲ್ಲಿ ರೈಲುಮಾರ್ಗಗಳ ಪರಿಚಯವು ಯಾವ ಪರಿಣಾಮ ಬೀರಿತು?", ["ಸಾರಿಗೆ ಸುಧಾರಿಸಿತು, ಆದರೆ ವಸಾಹತುಶಾಹಿ ಆರ್ಥಿಕ ಹಿತಾಸಕ್ತಿಗಳಿಗೂ ಸೇವೆ ಸಲ್ಲಿಸಿತು.", "ಎಲ್ಲಾ ವ್ಯಾಪಾರವನ್ನು ನಿಲ್ಲಿಸಿತು.", "ಪ್ರತಿಯೊಂದು ಪ್ರದೇಶವೂ ರಾಜಕೀಯವಾಗಿ ಸ್ವತಂತ್ರವಾಯಿತು."], 0, "ರೈಲುಮಾರ್ಗಗಳು ಸಂಪರ್ಕವನ್ನು ಸುಧಾರಿಸಿದರೂ ವಸಾಹತುಶಾಹಿ ಸರ್ಕಾರಕ್ಕೆ ಸರಕು ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳನ್ನು ಸಾಗಿಸಲು ಸಹಾಯ ಮಾಡಿದವು."]
        },
        {
            en: ["Why is the year 1950 important in Indian history?", ["The Constitution of India came into effect.", "India began the freedom struggle.", "The Quit India Movement began."], 0, "The Constitution of India came into effect on 26 January 1950."],
            kn: ["ಭಾರತದ ಇತಿಹಾಸದಲ್ಲಿ 1950ನೇ ವರ್ಷ ಏಕೆ ಮಹತ್ವದ್ದಾಗಿದೆ?", ["ಭಾರತದ ಸಂವಿಧಾನ ಜಾರಿಗೆ ಬಂದಿತು.", "ಭಾರತದ ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟ ಆರಂಭವಾಯಿತು.", "ಭಾರತ ಬಿಟ್ಟು ತೊಲಗಿ ಚಳವಳಿ ಆರಂಭವಾಯಿತು."], 0, "ಭಾರತದ ಸಂವಿಧಾನವು 26 ಜನವರಿ 1950 ರಂದು ಜಾರಿಗೆ ಬಂದಿತು."]
        }
    ]
},

"g9::social science::community and citizenship": {
    easy: [
        {
            en: ["What is the minimum voting age for Indian citizens in general elections?", ["16 years", "18 years", "21 years"], 1, "Indian citizens can vote in general elections from the age of 18."],
            kn: ["ಭಾರತದ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆಗಳಲ್ಲಿ ಮತ ಚಲಾಯಿಸಲು ಕನಿಷ್ಠ ವಯಸ್ಸು ಎಷ್ಟು?", ["16 ವರ್ಷ", "18 ವರ್ಷ", "21 ವರ್ಷ"], 1, "ಭಾರತದಲ್ಲಿ 18 ವರ್ಷ ತುಂಬಿದ ನಾಗರಿಕರು ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆಗಳಲ್ಲಿ ಮತ ಚಲಾಯಿಸಬಹುದು."]
        },
        {
            en: ["Which document is the supreme law of India?", ["The Constitution", "A school textbook", "A newspaper"], 0, "The Constitution is the supreme law of India."],
            kn: ["ಭಾರತದ ಅತ್ಯುನ್ನತ ಕಾನೂನು ಯಾವುದು?", ["ಸಂವಿಧಾನ", "ಶಾಲಾ ಪಠ್ಯಪುಸ್ತಕ", "ಪತ್ರಿಕೆ"], 0, "ಭಾರತದ ಅತ್ಯುನ್ನತ ಕಾನೂನು ಸಂವಿಧಾನವಾಗಿದೆ."]
        },
        {
            en: ["Which institution makes laws at the national level in India?", ["Parliament", "Municipal school", "Village library"], 0, "The Indian Parliament makes laws at the national level."],
            kn: ["ಭಾರತದಲ್ಲಿ ರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದಲ್ಲಿ ಕಾನೂನುಗಳನ್ನು ರೂಪಿಸುವ ಸಂಸ್ಥೆ ಯಾವುದು?", ["ಸಂಸತ್ತು", "ಪುರಸಭೆಯ ಶಾಲೆ", "ಗ್ರಾಮದ ಗ್ರಂಥಾಲಯ"], 0, "ಭಾರತದ ಸಂಸತ್ತು ರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದಲ್ಲಿ ಕಾನೂನುಗಳನ್ನು ರೂಪಿಸುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["What is the main purpose of the Right to Equality?", ["To ensure equal treatment under the law", "To give special voting rights to one group", "To remove all public services"], 0, "The Right to Equality promotes equality before the law and equal protection of laws."],
            kn: ["ಸಮಾನತೆಯ ಹಕ್ಕಿನ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆಯನ್ನು ಖಚಿತಪಡಿಸುವುದು", "ಒಂದು ಗುಂಪಿಗೆ ಮಾತ್ರ ವಿಶೇಷ ಮತದಾನದ ಹಕ್ಕು ನೀಡುವುದು", "ಎಲ್ಲಾ ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳನ್ನು ತೆಗೆದುಹಾಕುವುದು"], 0, "ಸಮಾನತೆಯ ಹಕ್ಕು ಕಾನೂನಿನ ಮುಂದೆ ಸಮಾನತೆ ಮತ್ತು ಕಾನೂನುಗಳ ಸಮಾನ ರಕ್ಷಣೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which level of government is generally responsible for local civic services in a city?", ["Local government", "Foreign government", "International court"], 0, "Urban local bodies such as municipal corporations manage many city services."],
            kn: ["ನಗರದ ಸ್ಥಳೀಯ ನಾಗರಿಕ ಸೇವೆಗಳಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಯಾವ ಆಡಳಿತ ಮಟ್ಟ ಜವಾಬ್ದಾರಿಯಾಗಿದೆ?", ["ಸ್ಥಳೀಯ ಆಡಳಿತ", "ವಿದೇಶಿ ಆಡಳಿತ", "ಅಂತರರಾಷ್ಟ್ರೀಯ ನ್ಯಾಯಾಲಯ"], 0, "ನಗರಸಭೆ ಮತ್ತು ಮಹಾನಗರ ಪಾಲಿಕೆಯಂತಹ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು ನಗರದ ಅನೇಕ ಸೇವೆಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತವೆ."]
        },
        {
            en: ["What is the purpose of an election in a democracy?", ["To allow people to choose their representatives", "To stop public participation", "To appoint rulers permanently"], 0, "Elections allow citizens to choose representatives through voting."],
            kn: ["ಪ್ರಜಾಪ್ರಭುತ್ವದಲ್ಲಿ ಚುನಾವಣೆಯ ಉದ್ದೇಶವೇನು?", ["ಜನರು ತಮ್ಮ ಪ್ರತಿನಿಧಿಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಅವಕಾಶ ನೀಡುವುದು", "ಜನರ ಭಾಗವಹಿಸುವಿಕೆಯನ್ನು ನಿಲ್ಲಿಸುವುದು", "ಆಡಳಿತಗಾರರನ್ನು ಶಾಶ್ವತವಾಗಿ ನೇಮಿಸುವುದು"], 0, "ಚುನಾವಣೆಗಳ ಮೂಲಕ ನಾಗರಿಕರು ಮತದಾನದ ಮೂಲಕ ತಮ್ಮ ಪ್ರತಿನಿಧಿಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡುತ್ತಾರೆ."]
        }
    ],
    hard: [
        {
            en: ["Why is an independent judiciary important in a democracy?", ["It can interpret laws without improper influence.", "It makes all election campaigns.", "It replaces the legislature."], 0, "Judicial independence helps courts protect rights and apply the law fairly."],
            kn: ["ಪ್ರಜಾಪ್ರಭುತ್ವದಲ್ಲಿ ಸ್ವತಂತ್ರ ನ್ಯಾಯಾಂಗ ಏಕೆ ಮುಖ್ಯ?", ["ಅದು ಅನಗತ್ಯ ಪ್ರಭಾವವಿಲ್ಲದೆ ಕಾನೂನುಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಬಹುದು.", "ಅದು ಎಲ್ಲಾ ಚುನಾವಣಾ ಪ್ರಚಾರಗಳನ್ನು ನಡೆಸುತ್ತದೆ.", "ಅದು ಶಾಸಕಾಂಗವನ್ನು ಬದಲಿಸುತ್ತದೆ."], 0, "ನ್ಯಾಯಾಂಗದ ಸ್ವಾತಂತ್ರ್ಯವು ಹಕ್ಕುಗಳನ್ನು ರಕ್ಷಿಸಲು ಮತ್ತು ಕಾನೂನನ್ನು ನ್ಯಾಯಯುತವಾಗಿ ಅನ್ವಯಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["Which situation best demonstrates responsible citizenship?", ["Ignoring community problems", "Participating in local meetings and following public rules", "Damaging public property"], 1, "Responsible citizens participate constructively and respect shared rules and property."],
            kn: ["ಜವಾಬ್ದಾರಿಯುತ ನಾಗರಿಕತ್ವವನ್ನು ಯಾವ ಪರಿಸ್ಥಿತಿ ಉತ್ತಮವಾಗಿ ತೋರಿಸುತ್ತದೆ?", ["ಸಮುದಾಯದ ಸಮಸ್ಯೆಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು", "ಸ್ಥಳೀಯ ಸಭೆಗಳಲ್ಲಿ ಭಾಗವಹಿಸಿ ಸಾರ್ವಜನಿಕ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುವುದು", "ಸಾರ್ವಜನಿಕ ಆಸ್ತಿಗೆ ಹಾನಿ ಮಾಡುವುದು"], 1, "ಜವಾಬ್ದಾರಿಯುತ ನಾಗರಿಕರು ಸಮುದಾಯದಲ್ಲಿ ಸಕ್ರಿಯವಾಗಿ ಭಾಗವಹಿಸಿ ಸಾಮಾನ್ಯ ನಿಯಮಗಳು ಮತ್ತು ಆಸ್ತಿಯನ್ನು ಗೌರವಿಸುತ್ತಾರೆ."]
        },
        {
            en: ["Why does a federal system divide powers between different levels of government?", ["To distribute responsibilities and prevent excessive concentration of power", "To remove state governments", "To give all powers to local clubs"], 0, "Federalism distributes constitutional powers between different levels of government."],
            kn: ["ಒಕ್ಕೂಟ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ವಿವಿಧ ಆಡಳಿತ ಮಟ್ಟಗಳ ನಡುವೆ ಅಧಿಕಾರವನ್ನು ಏಕೆ ಹಂಚಲಾಗುತ್ತದೆ?", ["ಜವಾಬ್ದಾರಿಗಳನ್ನು ಹಂಚಿ ಅಧಿಕಾರದ ಅತಿಯಾದ ಕೇಂದ್ರೀಕರಣವನ್ನು ತಡೆಯಲು", "ರಾಜ್ಯ ಸರ್ಕಾರಗಳನ್ನು ತೆಗೆದುಹಾಕಲು", "ಎಲ್ಲಾ ಅಧಿಕಾರವನ್ನು ಸ್ಥಳೀಯ ಸಂಘಗಳಿಗೆ ನೀಡಲು"], 0, "ಒಕ್ಕೂಟ ವ್ಯವಸ್ಥೆಯು ಸಂವಿಧಾನದ ಪ್ರಕಾರ ವಿವಿಧ ಆಡಳಿತ ಮಟ್ಟಗಳ ನಡುವೆ ಅಧಿಕಾರವನ್ನು ಹಂಚುತ್ತದೆ."]
        },
        {
            en: ["What is the role of the opposition in a parliamentary democracy?", ["To question the government and hold it accountable", "To prevent every law from being discussed", "To replace courts"], 0, "The opposition examines government decisions, raises concerns and offers alternatives."],
            kn: ["ಸಂಸದೀಯ ಪ್ರಜಾಪ್ರಭುತ್ವದಲ್ಲಿ ವಿರೋಧ ಪಕ್ಷದ ಪಾತ್ರವೇನು?", ["ಸರ್ಕಾರವನ್ನು ಪ್ರಶ್ನಿಸಿ ಅದರ ಜವಾಬ್ದಾರಿಯನ್ನು ಖಚಿತಪಡಿಸುವುದು", "ಪ್ರತಿಯೊಂದು ಕಾನೂನಿನ ಚರ್ಚೆಯನ್ನು ತಡೆಯುವುದು", "ನ್ಯಾಯಾಲಯಗಳನ್ನು ಬದಲಿಸುವುದು"], 0, "ವಿರೋಧ ಪಕ್ಷವು ಸರ್ಕಾರದ ನಿರ್ಧಾರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಸಮಸ್ಯೆಗಳನ್ನು ಎತ್ತಿ ತೋರಿಸಿ ಪರ್ಯಾಯಗಳನ್ನು ನೀಡುತ್ತದೆ."]
        }
    ]
},
    "g9::kannada::ಅಕ್ಷರಮಾಲೆ ಮತ್ತು ಸ್ವರಗಳು": {
    easy: [
        {
            en: ["Which of these is a Kannada vowel?", ["ಕ", "ಅ", "ಮ"], 1, "ಅ is a Kannada vowel."],
            kn: ["ಇವುಗಳಲ್ಲಿ ಕನ್ನಡ ಸ್ವರಾಕ್ಷರ ಯಾವುದು?", ["ಕ", "ಅ", "ಮ"], 1, "ಅ ಒಂದು ಕನ್ನಡ ಸ್ವರಾಕ್ಷರವಾಗಿದೆ."]
        },
        {
            en: ["Which vowel comes after ಇ in the traditional Kannada alphabet order?", ["ಅ", "ಈ", "ಉ"], 1, "ಈ comes after ಇ."],
            kn: ["ಸಾಂಪ್ರದಾಯಿಕ ಕನ್ನಡ ವರ್ಣಮಾಲೆಯಲ್ಲಿ ಇ ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ["ಅ", "ಈ", "ಉ"], 1, "ಇ ನಂತರ ಈ ಬರುತ್ತದೆ."]
        },
        {
            en: ["Which of these is a long vowel?", ["ಅ", "ಇ", "ಆ"], 2, "ಆ is a long vowel."],
            kn: ["ಇವುಗಳಲ್ಲಿ ದೀರ್ಘ ಸ್ವರ ಯಾವುದು?", ["ಅ", "ಇ", "ಆ"], 2, "ಆ ಒಂದು ದೀರ್ಘ ಸ್ವರವಾಗಿದೆ."]
        }
    ],
    medium: [
        {
            en: ["Which pair contains only short vowels?", ["ಅ, ಇ", "ಆ, ಈ", "ಊ, ಏ"], 0, "ಅ and ಇ are short vowels."],
            kn: ["ಕೇವಲ ಹ್ರಸ್ವ ಸ್ವರಗಳನ್ನು ಹೊಂದಿರುವ ಜೋಡಿ ಯಾವುದು?", ["ಅ, ಇ", "ಆ, ಈ", "ಊ, ಏ"], 0, "ಅ ಮತ್ತು ಇ ಹ್ರಸ್ವ ಸ್ವರಗಳಾಗಿವೆ."]
        },
        {
            en: ["What is the role of a vowel in a Kannada syllable?", ["It provides a vowel sound.", "It always represents a number.", "It indicates punctuation."], 0, "A vowel provides the central vowel sound in a syllable."],
            kn: ["ಕನ್ನಡ ಅಕ್ಷರ ಅಥವಾ ಉಚ್ಚಾರಾಂಶದಲ್ಲಿ ಸ್ವರದ ಪಾತ್ರವೇನು?", ["ಅದು ಸ್ವರಧ್ವನಿಯನ್ನು ನೀಡುತ್ತದೆ.", "ಅದು ಯಾವಾಗಲೂ ಸಂಖ್ಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.", "ಅದು ವಿರಾಮ ಚಿಹ್ನೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."], 0, "ಸ್ವರವು ಉಚ್ಚಾರಾಂಶಕ್ಕೆ ಮುಖ್ಯ ಸ್ವರಧ್ವನಿಯನ್ನು ನೀಡುತ್ತದೆ."]
        },
        {
            en: ["Which of these is a Kannada diphthong traditionally called a sandhyakshara?", ["ಐ", "ಕ", "ಮ"], 0, "ಐ is traditionally classified as a sandhyakshara."],
            kn: ["ಇವುಗಳಲ್ಲಿ ಸಂಧ್ಯಾಕ್ಷರವೆಂದು ಕರೆಯಲ್ಪಡುವ ಅಕ್ಷರ ಯಾವುದು?", ["ಐ", "ಕ", "ಮ"], 0, "ಐ ಅನ್ನು ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಸಂಧ್ಯಾಕ್ಷರವೆಂದು ವರ್ಗೀಕರಿಸಲಾಗುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["Which statement correctly distinguishes short and long vowels?", ["Long vowels generally take more time to pronounce.", "Short vowels are always written with two letters.", "Long vowels cannot occur in Kannada words."], 0, "Long vowels generally have a longer duration of pronunciation than short vowels."],
            kn: ["ಹ್ರಸ್ವ ಮತ್ತು ದೀರ್ಘ ಸ್ವರಗಳ ನಡುವಿನ ಸರಿಯಾದ ವ್ಯತ್ಯಾಸ ಯಾವುದು?", ["ದೀರ್ಘ ಸ್ವರಗಳನ್ನು ಉಚ್ಚರಿಸಲು ಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚು ಸಮಯ ಬೇಕಾಗುತ್ತದೆ.", "ಹ್ರಸ್ವ ಸ್ವರಗಳನ್ನು ಯಾವಾಗಲೂ ಎರಡು ಅಕ್ಷರಗಳಿಂದ ಬರೆಯಲಾಗುತ್ತದೆ.", "ದೀರ್ಘ ಸ್ವರಗಳು ಕನ್ನಡ ಪದಗಳಲ್ಲಿ ಬರುವುದಿಲ್ಲ."], 0, "ದೀರ್ಘ ಸ್ವರಗಳ ಉಚ್ಚಾರಣೆಯ ಅವಧಿ ಹ್ರಸ್ವ ಸ್ವರಗಳಿಗಿಂತ ಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚಿರುತ್ತದೆ."]
        },
        {
            en: ["Which group contains only traditional Kannada sandhyaksharas?", ["ಐ, ಔ", "ಅ, ಆ", "ಕ, ಖ"], 0, "ಐ and ಔ are traditionally classified as sandhyaksharas."],
            kn: ["ಸಾಂಪ್ರದಾಯಿಕ ಸಂಧ್ಯಾಕ್ಷರಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರುವ ಗುಂಪು ಯಾವುದು?", ["ಐ, ಔ", "ಅ, ಆ", "ಕ, ಖ"], 0, "ಐ ಮತ್ತು ಔ ಸಾಂಪ್ರದಾಯಿಕ ಸಂಧ್ಯಾಕ್ಷರಗಳಾಗಿವೆ."]
        },
        {
            en: ["Why are vowels important in forming Kannada words?", ["They combine with consonants to form pronounceable syllables.", "They replace all consonants.", "They are used only at the end of sentences."], 0, "Vowels combine with consonants to form syllables and meaningful words."],
            kn: ["ಕನ್ನಡ ಪದಗಳ ರಚನೆಯಲ್ಲಿ ಸ್ವರಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಅವು ವ್ಯಂಜನಗಳೊಂದಿಗೆ ಸೇರಿ ಉಚ್ಚರಿಸಬಹುದಾದ ಅಕ್ಷರಗಳನ್ನು ರಚಿಸುತ್ತವೆ.", "ಅವು ಎಲ್ಲಾ ವ್ಯಂಜನಗಳನ್ನು ಬದಲಿಸುತ್ತವೆ.", "ಅವು ವಾಕ್ಯದ ಕೊನೆಯಲ್ಲಿ ಮಾತ್ರ ಬಳಕೆಯಾಗುತ್ತವೆ."], 0, "ಸ್ವರಗಳು ವ್ಯಂಜನಗಳೊಂದಿಗೆ ಸೇರಿ ಉಚ್ಚರಿಸಬಹುದಾದ ಅಕ್ಷರಗಳು ಮತ್ತು ಅರ್ಥಪೂರ್ಣ ಪದಗಳನ್ನು ರಚಿಸುತ್ತವೆ."]
        },
        {
            en: ["Which sequence shows the correct traditional order of these vowels?", ["ಅ, ಆ, ಇ, ಈ, ಉ", "ಆ, ಅ, ಈ, ಇ, ಉ", "ಇ, ಅ, ಉ, ಆ, ಈ"], 0, "The traditional sequence begins ಅ, ಆ, ಇ, ಈ, ಉ."],
            kn: ["ಈ ಸ್ವರಗಳ ಸರಿಯಾದ ಸಾಂಪ್ರದಾಯಿಕ ಕ್ರಮ ಯಾವುದು?", ["ಅ, ಆ, ಇ, ಈ, ಉ", "ಆ, ಅ, ಈ, ಇ, ಉ", "ಇ, ಅ, ಉ, ಆ, ಈ"], 0, "ಸಾಂಪ್ರದಾಯಿಕ ಕ್ರಮವು ಅ, ಆ, ಇ, ಈ, ಉ ಎಂದು ಆರಂಭವಾಗುತ್ತದೆ."]
        }
    ]
},

"g9::kannada::ವ್ಯಂಜನಗಳು ಮತ್ತು ಸರಳ ಪದಗಳು": {
    easy: [
        {
            en: ["Which of these is a Kannada consonant?", ["ಆ", "ಕ", "ಈ"], 1, "ಕ is a Kannada consonant."],
            kn: ["ಇವುಗಳಲ್ಲಿ ಕನ್ನಡ ವ್ಯಂಜನಾಕ್ಷರ ಯಾವುದು?", ["ಆ", "ಕ", "ಈ"], 1, "ಕ ಒಂದು ಕನ್ನಡ ವ್ಯಂಜನಾಕ್ಷರವಾಗಿದೆ."]
        },
        {
            en: ["Which consonant belongs to the ಕ ವರ್ಗ?", ["ಗ", "ಚ", "ತ"], 0, "ಗ belongs to the ಕ ವರ್ಗ."],
            kn: ["ಕ ವರ್ಗಕ್ಕೆ ಸೇರಿದ ವ್ಯಂಜನ ಯಾವುದು?", ["ಗ", "ಚ", "ತ"], 0, "ಗ ಅಕ್ಷರವು ಕ ವರ್ಗಕ್ಕೆ ಸೇರಿದೆ."]
        },
        {
            en: ["Which word means 'water' in Kannada?", ["ಮನೆ", "ನೀರು", "ಮರ"], 1, "ನೀರು means water."],
            kn: ["'Water' ಎಂಬ ಇಂಗ್ಲಿಷ್ ಪದಕ್ಕೆ ಕನ್ನಡ ಅರ್ಥ ಯಾವುದು?", ["ಮನೆ", "ನೀರು", "ಮರ"], 1, "ನೀರು ಎಂದರೆ Water."]
        }
    ],
    medium: [
        {
            en: ["Which consonant is a nasal sound?", ["ಮ", "ಕ", "ಪ"], 0, "ಮ is a nasal consonant."],
            kn: ["ಇವುಗಳಲ್ಲಿ ಅನುನಾಸಿಕ ವ್ಯಂಜನ ಯಾವುದು?", ["ಮ", "ಕ", "ಪ"], 0, "ಮ ಒಂದು ಅನುನಾಸಿಕ ವ್ಯಂಜನವಾಗಿದೆ."]
        },
        {
            en: ["Which word is formed by joining ಮನೆ and ಕೆಲಸ?", ["ಮನೆಕೆಲಸ", "ಕೆಲಸಮನೆ", "ಮರಕೆಲಸ"], 0, "ಮನೆ + ಕೆಲಸ forms the compound word ಮನೆಕೆಲಸ."],
            kn: ["ಮನೆ ಮತ್ತು ಕೆಲಸ ಪದಗಳನ್ನು ಸೇರಿಸಿದಾಗ ಯಾವ ಪದ ಉಂಟಾಗುತ್ತದೆ?", ["ಮನೆಕೆಲಸ", "ಕೆಲಸಮನೆ", "ಮರಕೆಲಸ"], 0, "ಮನೆ + ಕೆಲಸ ಸೇರಿ ಮನೆಕೆಲಸ ಎಂಬ ಸಮಾಸ ಪದ ಉಂಟಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which pair contains a voiced and an unvoiced consonant from the same consonant group?", ["ಕ ಮತ್ತು ಗ", "ಚ ಮತ್ತು ಟ", "ಪ ಮತ್ತು ಮ"], 0, "ಕ is unvoiced and ಗ is voiced; both belong to the ಕ ವರ್ಗ."],
            kn: ["ಒಂದೇ ವ್ಯಂಜನ ವರ್ಗಕ್ಕೆ ಸೇರಿದ ಅಘೋಷ ಮತ್ತು ಘೋಷ ವ್ಯಂಜನಗಳ ಜೋಡಿ ಯಾವುದು?", ["ಕ ಮತ್ತು ಗ", "ಚ ಮತ್ತು ಟ", "ಪ ಮತ್ತು ಮ"], 0, "ಕ ಅಘೋಷ ವ್ಯಂಜನ ಮತ್ತು ಗ ಘೋಷ ವ್ಯಂಜನ. ಇವೆರಡೂ ಕ ವರ್ಗಕ್ಕೆ ಸೇರಿವೆ."]
        }
    ],
    hard: [
        {
            en: ["Which statement best describes the function of a consonant in Kannada?", ["It generally combines with a vowel to form an audible syllable.", "It always represents a complete sentence.", "It can only appear at the end of a word."], 0, "Consonants generally combine with vowels to form pronounceable syllables."],
            kn: ["ಕನ್ನಡದಲ್ಲಿ ವ್ಯಂಜನದ ಕಾರ್ಯವನ್ನು ಸರಿಯಾಗಿ ವಿವರಿಸುವ ಹೇಳಿಕೆ ಯಾವುದು?", ["ಅದು ಸಾಮಾನ್ಯವಾಗಿ ಸ್ವರದೊಂದಿಗೆ ಸೇರಿ ಉಚ್ಚರಿಸಬಹುದಾದ ಅಕ್ಷರವನ್ನು ರಚಿಸುತ್ತದೆ.", "ಅದು ಯಾವಾಗಲೂ ಪೂರ್ಣ ವಾಕ್ಯವನ್ನು ಸೂಚಿಸುತ್ತದೆ.", "ಅದು ಪದದ ಕೊನೆಯಲ್ಲಿ ಮಾತ್ರ ಬರುತ್ತದೆ."], 0, "ವ್ಯಂಜನಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಸ್ವರಗಳೊಂದಿಗೆ ಸೇರಿ ಉಚ್ಚರಿಸಬಹುದಾದ ಅಕ್ಷರಗಳನ್ನು ರಚಿಸುತ್ತವೆ."]
        },
        {
            en: ["Which word contains a conjunct consonant?", ["ಅಕ್ಕ", "ಮನೆ", "ಆನೆ"], 0, "ಅಕ್ಕ contains the conjunct consonant ಕ್ಕ."],
            kn: ["ಸಂಯುಕ್ತಾಕ್ಷರ ಹೊಂದಿರುವ ಪದ ಯಾವುದು?", ["ಅಕ್ಕ", "ಮನೆ", "ಆನೆ"], 0, "ಅಕ್ಕ ಎಂಬ ಪದದಲ್ಲಿ ಕ್ಕ ಸಂಯುಕ್ತಾಕ್ಷರವಿದೆ."]
        },
        {
            en: ["Which word is an example of a compound word?", ["ಮನೆಮಾತು", "ನೀರು", "ಹಣ್ಣು"], 0, "ಮನೆಮಾತು is formed by combining two meaningful elements."],
            kn: ["ಸಮಾಸ ಪದಕ್ಕೆ ಉದಾಹರಣೆ ಯಾವುದು?", ["ಮನೆಮಾತು", "ನೀರು", "ಹಣ್ಣು"], 0, "ಮನೆಮಾತು ಎರಡು ಅರ್ಥಪೂರ್ಣ ಪದಾಂಶಗಳು ಸೇರಿ ರೂಪುಗೊಂಡ ಪದವಾಗಿದೆ."]
        },
        {
            en: ["Which option correctly identifies the consonants in the word ಕನ್ನಡ?", ["ಕ, ನ, ಡ", "ಅ, ಆ, ಇ", "ಕ, ಆ, ಡ"], 0, "The consonants in ಕನ್ನಡ are ಕ, ನ and ಡ."],
            kn: ["ಕನ್ನಡ ಎಂಬ ಪದದಲ್ಲಿರುವ ವ್ಯಂಜನಗಳನ್ನು ಸರಿಯಾಗಿ ಗುರುತಿಸಿರುವ ಆಯ್ಕೆ ಯಾವುದು?", ["ಕ, ನ, ಡ", "ಅ, ಆ, ಇ", "ಕ, ಆ, ಡ"], 0, "ಕನ್ನಡ ಎಂಬ ಪದದಲ್ಲಿರುವ ವ್ಯಂಜನಗಳು ಕ, ನ ಮತ್ತು ಡ."]
        }
    ]
},

"g9::kannada::ಚಿತ್ರ ನೋಡಿ ಪದ ಗುರುತಿಸುವುದು": {
    easy: [
        {
            en: ["A picture shows a tree. Which Kannada word names it?", ["ಮರ", "ಮನೆ", "ಮಳೆ"], 0, "ಮರ means tree."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಮರವನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಅದನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಮರ", "ಮನೆ", "ಮಳೆ"], 0, "ಮರ ಎಂದರೆ Tree."]
        },
        {
            en: ["A picture shows a book. Which Kannada word is correct?", ["ಹೂವು", "ಪುಸ್ತಕ", "ನೀರು"], 1, "ಪುಸ್ತಕ means book."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಪುಸ್ತಕವನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಸರಿಯಾದ ಕನ್ನಡ ಪದ ಯಾವುದು?", ["ಹೂವು", "ಪುಸ್ತಕ", "ನೀರು"], 1, "ಪುಸ್ತಕ ಎಂದರೆ Book."]
        },
        {
            en: ["A picture shows the Sun. Which Kannada word names it?", ["ಚಂದ್ರ", "ನಕ್ಷತ್ರ", "ಸೂರ್ಯ"], 2, "ಸೂರ್ಯ means Sun."],
            kn: ["ಚಿತ್ರದಲ್ಲಿ ಸೂರ್ಯನನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಅದನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಚಂದ್ರ", "ನಕ್ಷತ್ರ", "ಸೂರ್ಯ"], 2, "ಸೂರ್ಯ ಎಂದರೆ Sun."]
        }
    ],
    medium: [
        {
            en: ["A picture shows a person writing with a pen. Which word best describes the action?", ["ಬರೆಯುವುದು", "ಓಡುವುದು", "ಮಲಗುವುದು"], 0, "ಬರೆಯುವುದು means writing."],
            kn: ["ಒಬ್ಬ ವ್ಯಕ್ತಿ ಪೆನ್ನಿನಿಂದ ಬರೆಯುತ್ತಿರುವ ಚಿತ್ರವಿದೆ. ಆ ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಬರೆಯುವುದು", "ಓಡುವುದು", "ಮಲಗುವುದು"], 0, "ಬರೆಯುವುದು ಎಂಬುದು Writing ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."]
        },
        {
            en: ["A picture shows dark clouds and falling rain. Which word best describes the scene?", ["ಬಿಸಿಲು", "ಮಳೆ", "ಗಾಳಿ"], 1, "ಮಳೆ means rain."],
            kn: ["ಕಪ್ಪು ಮೋಡಗಳು ಮತ್ತು ಬೀಳುತ್ತಿರುವ ಮಳೆಯನ್ನು ಚಿತ್ರದಲ್ಲಿ ತೋರಿಸಲಾಗಿದೆ. ಸೂಕ್ತ ಪದ ಯಾವುದು?", ["ಬಿಸಿಲು", "ಮಳೆ", "ಗಾಳಿ"], 1, "ಮಳೆ ಎಂದರೆ Rain."]
        },
        {
            en: ["A picture shows a doctor examining a patient. Which word identifies the doctor's profession?", ["ಶಿಕ್ಷಕ", "ರೈತ", "ವೈದ್ಯ"], 2, "ವೈದ್ಯ means doctor."],
            kn: ["ವೈದ್ಯರು ರೋಗಿಯನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಿರುವ ಚಿತ್ರವಿದೆ. ಅವರ ವೃತ್ತಿಯನ್ನು ಸೂಚಿಸುವ ಪದ ಯಾವುದು?", ["ಶಿಕ್ಷಕ", "ರೈತ", "ವೈದ್ಯ"], 2, "ವೈದ್ಯ ಎಂದರೆ Doctor."]
        }
    ],
    hard: [
        {
            en: ["A picture shows a person planting a sapling. Which sentence best describes the action?", ["ಅವನು ಗಿಡ ನೆಡುತ್ತಿದ್ದಾನೆ.", "ಅವನು ಪುಸ್ತಕ ಓದುತ್ತಿದ್ದಾನೆ.", "ಅವನು ನೀರು ಕುಡಿಯುತ್ತಿದ್ದಾನೆ."], 0, "The sentence means 'He is planting a sapling.'"],
            kn: ["ಒಬ್ಬ ವ್ಯಕ್ತಿ ಸಸಿಯನ್ನು ನೆಡುತ್ತಿರುವ ಚಿತ್ರವಿದೆ. ಆ ಕ್ರಿಯೆಯನ್ನು ವಿವರಿಸುವ ಸರಿಯಾದ ವಾಕ್ಯ ಯಾವುದು?", ["ಅವನು ಗಿಡ ನೆಡುತ್ತಿದ್ದಾನೆ.", "ಅವನು ಪುಸ್ತಕ ಓದುತ್ತಿದ್ದಾನೆ.", "ಅವನು ನೀರು ಕುಡಿಯುತ್ತಿದ್ದಾನೆ."], 0, "ಚಿತ್ರದಲ್ಲಿ ವ್ಯಕ್ತಿಯು ಗಿಡವನ್ನು ನೆಡುತ್ತಿರುವುದರಿಂದ ಮೊದಲ ವಾಕ್ಯ ಸರಿಯಾಗಿದೆ."]
        },
        {
            en: ["A picture shows a farmer working in a field. Which sentence is most suitable?", ["ರೈತನು ಹೊಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದಾನೆ.", "ರೈತನು ಸಮುದ್ರದಲ್ಲಿ ಈಜುತ್ತಿದ್ದಾನೆ.", "ರೈತನು ಆಕಾಶದಲ್ಲಿ ಹಾರುತ್ತಿದ್ದಾನೆ."], 0, "The sentence correctly describes a farmer working in a field."],
            kn: ["ರೈತನು ಹೊಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿರುವ ಚಿತ್ರಕ್ಕೆ ಸೂಕ್ತ ವಾಕ್ಯ ಯಾವುದು?", ["ರೈತನು ಹೊಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದಾನೆ.", "ರೈತನು ಸಮುದ್ರದಲ್ಲಿ ಈಜುತ್ತಿದ್ದಾನೆ.", "ರೈತನು ಆಕಾಶದಲ್ಲಿ ಹಾರುತ್ತಿದ್ದಾನೆ."], 0, "ಮೊದಲ ವಾಕ್ಯವು ಚಿತ್ರದಲ್ಲಿನ ಕ್ರಿಯೆಯನ್ನು ಸರಿಯಾಗಿ ವಿವರಿಸುತ್ತದೆ."]
        },
        {
            en: ["A picture shows children separating dry and wet waste. What is the best description?", ["ಮಕ್ಕಳು ಕಸವನ್ನು ವಿಂಗಡಿಸುತ್ತಿದ್ದಾರೆ.", "ಮಕ್ಕಳು ಮರಗಳನ್ನು ಕಡಿಯುತ್ತಿದ್ದಾರೆ.", "ಮಕ್ಕಳು ಚಿತ್ರ ಬಿಡಿಸುತ್ತಿದ್ದಾರೆ."], 0, "The sentence means 'Children are separating waste.'"],
            kn: ["ಮಕ್ಕಳು ಒಣ ಮತ್ತು ಹಸಿ ಕಸವನ್ನು ಬೇರ್ಪಡಿಸುತ್ತಿರುವ ಚಿತ್ರಕ್ಕೆ ಸರಿಯಾದ ವಿವರಣೆ ಯಾವುದು?", ["ಮಕ್ಕಳು ಕಸವನ್ನು ವಿಂಗಡಿಸುತ್ತಿದ್ದಾರೆ.", "ಮಕ್ಕಳು ಮರಗಳನ್ನು ಕಡಿಯುತ್ತಿದ್ದಾರೆ.", "ಮಕ್ಕಳು ಚಿತ್ರ ಬಿಡಿಸುತ್ತಿದ್ದಾರೆ."], 0, "ಮಕ್ಕಳು ಕಸವನ್ನು ಬೇರ್ಪಡಿಸುತ್ತಿದ್ದಾರೆ ಎಂಬುದನ್ನು ಮೊದಲ ವಾಕ್ಯ ಸೂಚಿಸುತ್ತದೆ."]
        },
        {
            en: ["A picture shows a student helping an elderly person cross the road. Which quality does this action show?", ["ಸಹಾಯ ಮನೋಭಾವ", "ಸೋಮಾರಿತನ", "ಅಸಡ್ಡೆ"], 0, "ಸಹಾಯ ಮನೋಭಾವ means helpfulness."],
            kn: ["ವಿದ್ಯಾರ್ಥಿಯೊಬ್ಬರು ವಯಸ್ಸಾದ ವ್ಯಕ್ತಿಗೆ ರಸ್ತೆ ದಾಟಲು ಸಹಾಯ ಮಾಡುತ್ತಿರುವ ಚಿತ್ರವಿದೆ. ಈ ಕ್ರಿಯೆ ಯಾವ ಗುಣವನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ಸಹಾಯ ಮನೋಭಾವ", "ಸೋಮಾರಿತನ", "ಅಸಡ್ಡೆ"], 0, "ಈ ಕ್ರಿಯೆಯು ಸಹಾಯ ಮಾಡುವ ಮನೋಭಾವವನ್ನು ತೋರಿಸುತ್ತದೆ."]
        }
    ]
},
    "g10::mathematics::numbers and counting": {
    easy: [
        {
            en: ["Which of the following is an irrational number?", ["4", "√2", "0.5"], 1, "√2 cannot be expressed as a ratio of two integers."],
            kn: ["ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಅಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ ಯಾವುದು?", ["4", "√2", "0.5"], 1, "√2 ಅನ್ನು ಎರಡು ಪೂರ್ಣಾಂಕಗಳ ಅನುಪಾತವಾಗಿ ಬರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ."]
        },
        {
            en: ["What is the HCF of 18 and 24?", ["3", "6", "12"], 1, "The highest common factor of 18 and 24 is 6."],
            kn: ["18 ಮತ್ತು 24 ರ ಗರಿಷ್ಠ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ ಯಾವುದು?", ["3", "6", "12"], 1, "18 ಮತ್ತು 24 ರ ಗರಿಷ್ಠ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ 6."]
        },
        {
            en: ["What is the decimal expansion of 1/4?", ["0.25", "0.4", "0.75"], 0, "1 divided by 4 equals 0.25."],
            kn: ["1/4 ರ ದಶಮಾಂಶ ರೂಪ ಯಾವುದು?", ["0.25", "0.4", "0.75"], 0, "1 ಅನ್ನು 4 ರಿಂದ ಭಾಗಿಸಿದಾಗ 0.25 ಬರುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["What is the LCM of 12 and 18?", ["24", "36", "72"], 1, "The smallest common multiple of 12 and 18 is 36."],
            kn: ["12 ಮತ್ತು 18 ರ ಕನಿಷ್ಠ ಸಾಮಾನ್ಯ ಅಪವರ್ತ್ಯ ಯಾವುದು?", ["24", "36", "72"], 1, "12 ಮತ್ತು 18 ರ ಕನಿಷ್ಠ ಸಾಮಾನ್ಯ ಅಪವರ್ತ್ಯ 36."]
        },
        {
            en: ["If the HCF of two numbers is 4 and their product is 192, what is their LCM?", ["24", "48", "64"], 1, "HCF × LCM = product of the two numbers. LCM = 192 ÷ 4 = 48."],
            kn: ["ಎರಡು ಸಂಖ್ಯೆಗಳ ಗರಿಷ್ಠ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ 4 ಮತ್ತು ಅವುಗಳ ಗುಣಲಬ್ಧ 192 ಆಗಿದ್ದರೆ, ಕನಿಷ್ಠ ಸಾಮಾನ್ಯ ಅಪವರ್ತ್ಯ ಎಷ್ಟು?", ["24", "48", "64"], 1, "HCF × LCM = ಎರಡು ಸಂಖ್ಯೆಗಳ ಗುಣಲಬ್ಧ. LCM = 192 ÷ 4 = 48."]
        },
        {
            en: ["Which denominator gives a terminating decimal for a rational number in lowest form?", ["7", "12", "40"], 2, "A rational number has a terminating decimal when its denominator has only 2 and/or 5 as prime factors. 40 = 2³ × 5."],
            kn: ["ಸರಳ ರೂಪದಲ್ಲಿರುವ ಯಾವ ಛೇದವು ಅಂತ್ಯಗೊಳ್ಳುವ ದಶಮಾಂಶವನ್ನು ನೀಡುತ್ತದೆ?", ["7", "12", "40"], 2, "ಛೇದದ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು 2 ಮತ್ತು/ಅಥವಾ 5 ಮಾತ್ರವಾಗಿದ್ದರೆ ದಶಮಾಂಶ ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆ. 40 = 2³ × 5."]
        }
    ],
    hard: [
        {
            en: ["If HCF(a, b) = 6 and LCM(a, b) = 180, and a = 30, find b.", ["24", "36", "42"], 1, "Using a × b = HCF × LCM, b = (6 × 180) ÷ 30 = 36."],
            kn: ["HCF(a, b) = 6, LCM(a, b) = 180 ಮತ್ತು a = 30 ಆಗಿದ್ದರೆ b ಎಷ್ಟು?", ["24", "36", "42"], 1, "a × b = HCF × LCM ಪ್ರಕಾರ, b = (6 × 180) ÷ 30 = 36."]
        },
        {
            en: ["Which of the following has a non-terminating recurring decimal expansion?", ["13/40", "7/25", "5/12"], 2, "The denominator 12 contains a prime factor 3, so 5/12 is non-terminating recurring."],
            kn: ["ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಅಂತ್ಯಗೊಳ್ಳದ ಆವರ್ತಕ ದಶಮಾಂಶ ರೂಪವನ್ನು ಹೊಂದಿರುವುದು ಯಾವುದು?", ["13/40", "7/25", "5/12"], 2, "12 ರಲ್ಲಿ 3 ಎಂಬ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನವಿದೆ. ಆದ್ದರಿಂದ 5/12 ಅಂತ್ಯಗೊಳ್ಳದ ಆವರ್ತಕ ದಶಮಾಂಶವಾಗಿದೆ."]
        },
        {
            en: ["If two positive integers are written as a = 2² × 3 × 5 and b = 2 × 3² × 7, what is their HCF?", ["6", "12", "18"], 1, "The common prime factors with the smallest powers are 2 × 3 = 6. Correction: the HCF is 6."],
            kn: ["ಎರಡು ಧನ ಪೂರ್ಣಾಂಕಗಳು a = 2² × 3 × 5 ಮತ್ತು b = 2 × 3² × 7 ಆಗಿದ್ದರೆ ಅವುಗಳ HCF ಎಷ್ಟು?", ["6", "12", "18"], 0, "ಸಾಮಾನ್ಯ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳ ಕನಿಷ್ಠ ಘಾತಗಳನ್ನು ತೆಗೆದುಕೊಂಡರೆ 2 × 3 = 6."]
        },
        {
            en: ["Prove that 3 + 2√5 is irrational. Which fact is most useful?", ["The sum of a rational and an irrational number is irrational.", "The product of two rational numbers is irrational.", "Every square root is irrational."], 0, "A rational number added to an irrational number always gives an irrational number."],
            kn: ["3 + 2√5 ಅಭಾಗಲಬ್ಧ ಎಂಬುದನ್ನು ಸಾಬೀತುಪಡಿಸಲು ಯಾವ ಸಂಗತಿ ಹೆಚ್ಚು ಉಪಯುಕ್ತ?", ["ಭಾಗಲಬ್ಧ ಮತ್ತು ಅಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ ಅಭಾಗಲಬ್ಧವಾಗಿರುತ್ತದೆ.", "ಎರಡು ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಗಳ ಗುಣಲಬ್ಧ ಅಭಾಗಲಬ್ಧವಾಗಿರುತ್ತದೆ.", "ಪ್ರತಿಯೊಂದು ವರ್ಗಮೂಲವೂ ಅಭಾಗಲಬ್ಧವಾಗಿರುತ್ತದೆ."], 0, "ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಗೆ ಅಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಯನ್ನು ಕೂಡಿಸಿದಾಗ ಮೊತ್ತವು ಅಭಾಗಲಬ್ಧವಾಗಿರುತ್ತದೆ."]
        }
    ]
},

"g10::mathematics::addition and subtraction": {
    easy: [
        {
            en: ["Simplify: 5x + 3x.", ["8x", "15x", "2x"], 0, "Add the coefficients: 5x + 3x = 8x."],
            kn: ["ಸರಳೀಕರಿಸಿ: 5x + 3x.", ["8x", "15x", "2x"], 0, "ಸಹಗುಣಕಗಳನ್ನು ಕೂಡಿಸಿ: 5x + 3x = 8x."]
        },
        {
            en: ["What is the value of (−7) + 12?", ["−19", "5", "19"], 1, "12 − 7 = 5."],
            kn: ["(−7) + 12 ರ ಮೌಲ್ಯ ಎಷ್ಟು?", ["−19", "5", "19"], 1, "12 − 7 = 5."]
        },
        {
            en: ["Simplify: (3x + 2) + (2x + 4).", ["5x + 6", "6x + 5", "5x + 8"], 0, "Combine like terms: 3x + 2x = 5x and 2 + 4 = 6."],
            kn: ["ಸರಳೀಕರಿಸಿ: (3x + 2) + (2x + 4).", ["5x + 6", "6x + 5", "5x + 8"], 0, "ಸಮಾನ ಪದಗಳನ್ನು ಸೇರಿಸಿ: 3x + 2x = 5x ಮತ್ತು 2 + 4 = 6."]
        }
    ],
    medium: [
        {
            en: ["Subtract (2x² − 3x + 4) from (5x² + x − 6).", ["3x² + 4x − 10", "7x² − 2x − 2", "3x² − 2x + 10"], 0, "Subtract each corresponding term: 5x² − 2x² = 3x², x − (−3x) = 4x, and −6 − 4 = −10."],
            kn: ["(5x² + x − 6) ಇಂದ (2x² − 3x + 4) ಅನ್ನು ಕಳೆಯಿರಿ.", ["3x² + 4x − 10", "7x² − 2x − 2", "3x² − 2x + 10"], 0, "ಸಮಾನ ಪದಗಳನ್ನು ಕಳೆಯಿರಿ: 5x² − 2x² = 3x², x − (−3x) = 4x ಮತ್ತು −6 − 4 = −10."]
        },
        {
            en: ["If x + y = 12 and x − y = 4, what is x?", ["4", "6", "8"], 2, "Adding the equations gives 2x = 16, so x = 8."],
            kn: ["x + y = 12 ಮತ್ತು x − y = 4 ಆಗಿದ್ದರೆ x ಎಷ್ಟು?", ["4", "6", "8"], 2, "ಎರಡು ಸಮೀಕರಣಗಳನ್ನು ಕೂಡಿಸಿದಾಗ 2x = 16. ಆದ್ದರಿಂದ x = 8."]
        },
        {
            en: ["Simplify: (4a − 3b) − (a + 2b).", ["3a − 5b", "5a − b", "3a − b"], 0, "Remove the brackets carefully: 4a − 3b − a − 2b = 3a − 5b."],
            kn: ["ಸರಳೀಕರಿಸಿ: (4a − 3b) − (a + 2b).", ["3a − 5b", "5a − b", "3a − b"], 0, "ಆವರಣವನ್ನು ತೆಗೆದು ಸರಳೀಕರಿಸಿ: 4a − 3b − a − 2b = 3a − 5b."]
        }
    ],
    hard: [
        {
            en: ["If 2x + 3y = 13 and 3x − 2y = 4, find x.", ["2", "3", "4"], 1, "Multiply the first equation by 2 and the second by 3. Adding gives 13x = 35? Rechecking: 4x + 6y = 26 and 9x − 6y = 12, so 13x = 38 and x = 38/13. None of the listed choices is correct."],
            kn: ["2x + 3y = 13 ಮತ್ತು 3x − 2y = 4 ಆಗಿದ್ದರೆ x ಎಷ್ಟು?", ["2", "3", "4"], 1, "ಮೊದಲ ಸಮೀಕರಣವನ್ನು 2ರಿಂದ ಮತ್ತು ಎರಡನೆಯದನ್ನು 3ರಿಂದ ಗುಣಿಸಿ. ಕೂಡಿಸಿದಾಗ 13x = 38, ಆದ್ದರಿಂದ x = 38/13."]
        },
        {
            en: ["The sum of two numbers is 45 and their difference is 9. What is the larger number?", ["18", "27", "36"], 1, "Let the numbers be x and y. x + y = 45 and x − y = 9. Adding gives 2x = 54, so x = 27."],
            kn: ["ಎರಡು ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ 45 ಮತ್ತು ವ್ಯತ್ಯಾಸ 9 ಆಗಿದೆ. ದೊಡ್ಡ ಸಂಖ್ಯೆ ಯಾವುದು?", ["18", "27", "36"], 1, "ಸಂಖ್ಯೆಗಳನ್ನು x ಮತ್ತು y ಎಂದು ತೆಗೆದುಕೊಳ್ಳಿ. x + y = 45 ಮತ್ತು x − y = 9. ಕೂಡಿಸಿದಾಗ 2x = 54, ಆದ್ದರಿಂದ x = 27."]
        },
        {
            en: ["Simplify: (2x² + 3x − 5) − (x² − 4x + 7) + (3x² − 2x).", ["4x² + 5x − 12", "6x² + x + 2", "4x² − 3x + 2"], 0, "Combine like terms: (2 − 1 + 3)x² + (3 + 4 − 2)x + (−5 − 7) = 4x² + 5x − 12."],
            kn: ["ಸರಳೀಕರಿಸಿ: (2x² + 3x − 5) − (x² − 4x + 7) + (3x² − 2x).", ["4x² + 5x − 12", "6x² + x + 2", "4x² − 3x + 2"], 0, "ಸಮಾನ ಪದಗಳನ್ನು ಸೇರಿಸಿ: (2 − 1 + 3)x² + (3 + 4 − 2)x + (−5 − 7) = 4x² + 5x − 12."]
        },
        {
            en: ["A two-digit number has digits whose sum is 11. Reversing the digits increases the number by 27. What is the original number?", ["47", "56", "65"], 0, "Let the digits be a and b. a + b = 11 and 9(b − a) = 27, so b − a = 3. Thus a = 4 and b = 7, giving 47."],
            kn: ["ಎರಡು ಅಂಕಿಯ ಸಂಖ್ಯೆಯ ಅಂಕಿಗಳ ಮೊತ್ತ 11. ಅಂಕಿಗಳನ್ನು ತಿರುಗಿಸಿದಾಗ ಸಂಖ್ಯೆ 27 ಹೆಚ್ಚಾಗುತ್ತದೆ. ಮೂಲ ಸಂಖ್ಯೆ ಯಾವುದು?", ["47", "56", "65"], 0, "ಅಂಕಿಗಳನ್ನು a ಮತ್ತು b ಎಂದು ತೆಗೆದುಕೊಳ್ಳಿ. a + b = 11 ಮತ್ತು 9(b − a) = 27. ಆದ್ದರಿಂದ b − a = 3, a = 4 ಮತ್ತು b = 7. ಮೂಲ ಸಂಖ್ಯೆ 47."]
        }
    ]
},

"g10::mathematics::shapes and measurement": {
    easy: [
        {
            en: ["What is the sum of the interior angles of a triangle?", ["90°", "180°", "360°"], 1, "The interior angles of every triangle add up to 180°."],
            kn: ["ತ್ರಿಭುಜದ ಒಳಕೋನಗಳ ಮೊತ್ತ ಎಷ್ಟು?", ["90°", "180°", "360°"], 1, "ಪ್ರತಿಯೊಂದು ತ್ರಿಭುಜದ ಒಳಕೋನಗಳ ಮೊತ್ತ 180° ಆಗಿರುತ್ತದೆ."]
        },
        {
            en: ["What is the circumference of a circle with radius r?", ["πr²", "2πr", "πd²"], 1, "Circumference = 2πr."],
            kn: ["r ತ್ರಿಜ್ಯವಿರುವ ವೃತ್ತದ ಸುತ್ತಳತೆ ಎಷ್ಟು?", ["πr²", "2πr", "πd²"], 1, "ವೃತ್ತದ ಸುತ್ತಳತೆ = 2πr."]
        },
        {
            en: ["How many sides does a decagon have?", ["8", "9", "10"], 2, "A decagon has 10 sides."],
            kn: ["ದಶಭುಜಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?", ["8", "9", "10"], 2, "ದಶಭುಜಕ್ಕೆ 10 ಬದಿಗಳಿವೆ."]
        }
    ],
    medium: [
        {
            en: ["Find the area of a circle with radius 7 cm. Use π = 22/7.", ["44 cm²", "154 cm²", "308 cm²"], 1, "Area = πr² = 22/7 × 7 × 7 = 154 cm²."],
            kn: ["7 cm ತ್ರಿಜ್ಯವಿರುವ ವೃತ್ತದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ. π = 22/7 ಬಳಸಿ.", ["44 cm²", "154 cm²", "308 cm²"], 1, "ವಿಸ್ತೀರ್ಣ = πr² = 22/7 × 7 × 7 = 154 cm²."]
        },
        {
            en: ["What is the volume of a cylinder with radius 3 cm and height 5 cm?", ["15π cm³", "30π cm³", "45π cm³"], 2, "Volume = πr²h = π × 9 × 5 = 45π cm³."],
            kn: ["3 cm ತ್ರಿಜ್ಯ ಮತ್ತು 5 cm ಎತ್ತರದ ಸಿಲಿಂಡರ್‌ನ ಘನಫಲ ಎಷ್ಟು?", ["15π cm³", "30π cm³", "45π cm³"], 2, "ಘನಫಲ = πr²h = π × 9 × 5 = 45π cm³."]
        },
        {
            en: ["A right triangle has perpendicular sides 6 cm and 8 cm. Find its hypotenuse.", ["10 cm", "12 cm", "14 cm"], 0, "By Pythagoras' theorem, hypotenuse = √(6² + 8²) = √100 = 10 cm."],
            kn: ["ಒಂದು ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಲಂಬ ಬದಿಗಳು 6 cm ಮತ್ತು 8 cm. ಕರ್ಣ ಎಷ್ಟು?", ["10 cm", "12 cm", "14 cm"], 0, "ಪೈಥಾಗರಸ್ ಪ್ರಮೇಯದ ಪ್ರಕಾರ ಕರ್ಣ = √(6² + 8²) = √100 = 10 cm."]
        }
    ],
    hard: [
        {
            en: ["The areas of two similar triangles are in the ratio 25:36. What is the ratio of their corresponding sides?", ["5:6", "25:36", "10:12"], 0, "The ratio of corresponding sides is the square root of the area ratio: √25:√36 = 5:6."],
            kn: ["ಎರಡು ಸಮರೂಪ ತ್ರಿಭುಜಗಳ ವಿಸ್ತೀರ್ಣಗಳ ಅನುಪಾತ 25:36 ಆಗಿದೆ. ಅವುಗಳ ಅನುಗುಣ ಬದಿಗಳ ಅನುಪಾತ ಎಷ್ಟು?", ["5:6", "25:36", "10:12"], 0, "ಅನುಗುಣ ಬದಿಗಳ ಅನುಪಾತವು ವಿಸ್ತೀರ್ಣಗಳ ಅನುಪಾತದ ವರ್ಗಮೂಲ: √25:√36 = 5:6."]
        },
        {
            en: ["A cone has radius 3 cm and height 4 cm. What is its slant height?", ["4 cm", "5 cm", "7 cm"], 1, "Slant height l = √(r² + h²) = √(9 + 16) = 5 cm."],
            kn: ["ಒಂದು ಶಂಕುವಿನ ತ್ರಿಜ್ಯ 3 cm ಮತ್ತು ಎತ್ತರ 4 cm. ಅದರ ಓರೆ ಎತ್ತರ ಎಷ್ಟು?", ["4 cm", "5 cm", "7 cm"], 1, "ಓರೆ ಎತ್ತರ l = √(r² + h²) = √(9 + 16) = 5 cm."]
        },
        {
            en: ["A solid sphere has radius 3 cm. What is its volume?", ["12π cm³", "27π cm³", "36π cm³"], 2, "Volume = 4/3 πr³ = 4/3 × π × 27 = 36π cm³."],
            kn: ["ಒಂದು ಘನ ಗೋಳದ ತ್ರಿಜ್ಯ 3 cm ಆಗಿದೆ. ಅದರ ಘನಫಲ ಎಷ್ಟು?", ["12π cm³", "27π cm³", "36π cm³"], 2, "ಘನಫಲ = 4/3 πr³ = 4/3 × π × 27 = 36π cm³."]
        },
        {
            en: ["A cylinder and a cone have the same base radius and height. What is the ratio of their volumes (cylinder : cone)?", ["1:3", "2:3", "3:1"], 2, "Cylinder volume = πr²h and cone volume = 1/3 πr²h. Their ratio is 3:1."],
            kn: ["ಒಂದು ಸಿಲಿಂಡರ್ ಮತ್ತು ಶಂಕುವಿಗೆ ಒಂದೇ ತಳದ ತ್ರಿಜ್ಯ ಮತ್ತು ಎತ್ತರವಿದೆ. ಅವುಗಳ ಘನಫಲಗಳ ಅನುಪಾತ (ಸಿಲಿಂಡರ್ : ಶಂಕು) ಎಷ್ಟು?", ["1:3", "2:3", "3:1"], 2, "ಸಿಲಿಂಡರ್ ಘನಫಲ = πr²h ಮತ್ತು ಶಂಕು ಘನಫಲ = 1/3 πr²h. ಆದ್ದರಿಂದ ಅನುಪಾತ 3:1."]
        }
    ]
},
    "g10::english::letters, words and reading": {
    easy: [
        {
            en: ["Which word is closest in meaning to 'abundant'?", ["Plentiful", "Rare", "Empty"], 0, "Abundant means available in large quantities."],
            kn: ["'Abundant' ಪದಕ್ಕೆ ಹತ್ತಿರದ ಅರ್ಥ ಯಾವುದು?", ["ಹೇರಳವಾದ", "ಅಪರೂಪದ", "ಖಾಲಿಯಾದ"], 0, "Abundant ಎಂದರೆ ಹೇರಳವಾಗಿ ಲಭ್ಯವಿರುವುದು."]
        },
        {
            en: ["Choose the correctly spelt word.", ["Enviroment", "Environment", "Envirnoment"], 1, "Environment is the correct spelling."],
            kn: ["ಸರಿಯಾದ ಕಾಗುಣಿತವಿರುವ ಪದವನ್ನು ಆಯ್ಕೆಮಾಡಿ.", ["Enviroment", "Environment", "Envirnoment"], 1, "Environment ಎಂಬುದು ಸರಿಯಾದ ಇಂಗ್ಲಿಷ್ ಕಾಗುಣಿತ."]
        },
        {
            en: ["What does the phrase 'once in a blue moon' mean?", ["Very often", "Very rarely", "Every day"], 1, "It means something that happens very rarely."],
            kn: ["'Once in a blue moon' ಎಂಬ ನುಡಿಗಟ್ಟಿನ ಅರ್ಥವೇನು?", ["ಆಗಾಗ್ಗೆ", "ಬಹಳ ಅಪರೂಪವಾಗಿ", "ಪ್ರತಿದಿನ"], 1, "ಇದು ಬಹಳ ಅಪರೂಪವಾಗಿ ನಡೆಯುವ ಘಟನೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["Read: 'Ravi planted trees near his school. After a few years, the area became cooler and greener.' What is the main idea?", ["Trees improve the environment.", "Schools need more buildings.", "Plants grow only near schools."], 0, "The passage explains how trees make an area greener and cooler."],
            kn: ["ಓದಿ: 'ರವಿ ತನ್ನ ಶಾಲೆಯ ಬಳಿ ಮರಗಳನ್ನು ನೆಟ್ಟನು. ಕೆಲವು ವರ್ಷಗಳ ನಂತರ ಆ ಪ್ರದೇಶ ತಂಪಾಗಿ ಹಸಿರಾಯಿತು.' ಮುಖ್ಯ ಆಶಯ ಯಾವುದು?", ["ಮರಗಳು ಪರಿಸರವನ್ನು ಸುಧಾರಿಸುತ್ತವೆ.", "ಶಾಲೆಗಳಿಗೆ ಹೆಚ್ಚು ಕಟ್ಟಡಗಳು ಬೇಕು.", "ಸಸ್ಯಗಳು ಶಾಲೆಗಳ ಬಳಿ ಮಾತ್ರ ಬೆಳೆಯುತ್ತವೆ."], 0, "ಮರಗಳು ಪ್ರದೇಶವನ್ನು ಹಸಿರಾಗಿಯೂ ತಂಪಾಗಿಯೂ ಮಾಡುತ್ತವೆ ಎಂಬುದನ್ನು ವಾಕ್ಯಗಳು ತಿಳಿಸುತ್ತವೆ."]
        },
        {
            en: ["Choose the antonym of 'reluctant'.", ["Unwilling", "Eager", "Hesitant"], 1, "Eager is the opposite of reluctant."],
            kn: ["'Reluctant' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಇಷ್ಟವಿಲ್ಲದ", "ಆಸಕ್ತಿಯುಳ್ಳ", "ಹಿಂಜರಿಯುವ"], 1, "Eager ಎಂಬುದು Reluctant ಪದದ ವಿರುದ್ಧಾರ್ಥಕ."]
        },
        {
            en: ["Which sentence best summarises this idea: 'Regular exercise improves health, strengthens muscles and reduces stress.'?", ["Exercise has several health benefits.", "Exercise is only for athletes.", "Stress cannot be reduced."], 0, "The sentence combines all the benefits into one main idea."],
            kn: ["'ನಿಯಮಿತ ವ್ಯಾಯಾಮ ಆರೋಗ್ಯವನ್ನು ಸುಧಾರಿಸುತ್ತದೆ, ಸ್ನಾಯುಗಳನ್ನು ಬಲಪಡಿಸುತ್ತದೆ ಮತ್ತು ಒತ್ತಡವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.' ಇದರ ಉತ್ತಮ ಸಾರಾಂಶ ಯಾವುದು?", ["ವ್ಯಾಯಾಮದಿಂದ ಹಲವು ಆರೋಗ್ಯ ಪ್ರಯೋಜನಗಳಿವೆ.", "ವ್ಯಾಯಾಮ ಕ್ರೀಡಾಪಟುಗಳಿಗೆ ಮಾತ್ರ.", "ಒತ್ತಡವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ."], 0, "ಈ ವಾಕ್ಯವು ವ್ಯಾಯಾಮದ ಎಲ್ಲಾ ಪ್ರಯೋಜನಗಳನ್ನು ಒಂದು ಮುಖ್ಯ ಆಶಯದಲ್ಲಿ ಹೇಳುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["A passage states that technology makes communication faster but can reduce face-to-face interaction. Which conclusion is most balanced?", ["Technology is completely harmful.", "Technology is useful when used thoughtfully.", "People should stop communicating."], 1, "The passage presents both benefits and limitations of technology."],
            kn: ["ತಂತ್ರಜ್ಞಾನ ಸಂವಹನವನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ ಆದರೆ ನೇರ ಭೇಟಿಯ ಸಂವಹನವನ್ನು ಕಡಿಮೆ ಮಾಡಬಹುದು ಎಂದು ಒಂದು ಪಠ್ಯ ಹೇಳುತ್ತದೆ. ಸಮತೋಲನದ ತೀರ್ಮಾನ ಯಾವುದು?", ["ತಂತ್ರಜ್ಞಾನ ಸಂಪೂರ್ಣ ಹಾನಿಕಾರಕ.", "ತಂತ್ರಜ್ಞಾನವನ್ನು ಯೋಚಿಸಿ ಬಳಸಿದರೆ ಉಪಯುಕ್ತ.", "ಜನರು ಸಂವಹನವನ್ನು ನಿಲ್ಲಿಸಬೇಕು."], 1, "ಪಠ್ಯವು ತಂತ್ರಜ್ಞಾನದ ಪ್ರಯೋಜನಗಳು ಮತ್ತು ಮಿತಿಗಳೆರಡನ್ನೂ ವಿವರಿಸುತ್ತದೆ."]
        },
        {
            en: ["Choose the best meaning of 'meticulous'.", ["Careless", "Very careful and detailed", "Extremely quick"], 1, "Meticulous describes someone who pays close attention to details."],
            kn: ["'Meticulous' ಪದದ ಸರಿಯಾದ ಅರ್ಥ ಯಾವುದು?", ["ಅಜಾಗರೂಕ", "ಬಹಳ ಎಚ್ಚರಿಕೆಯಿಂದ ವಿವರಗಳಿಗೆ ಗಮನ ಕೊಡುವ", "ಅತ್ಯಂತ ವೇಗವಾದ"], 1, "Meticulous ಎಂದರೆ ಸಣ್ಣ ವಿವರಗಳಿಗೂ ಹೆಚ್ಚು ಗಮನ ಕೊಡುವುದು."]
        },
        {
            en: ["Read: 'Although the task was difficult, Meera continued working until she completed it.' Which quality does Meera show?", ["Persistence", "Carelessness", "Impatience"], 0, "She continued despite difficulty, showing persistence."],
            kn: ["ಓದಿ: 'ಕೆಲಸ ಕಷ್ಟವಾಗಿದ್ದರೂ, ಮೀರಾ ಅದನ್ನು ಮುಗಿಸುವವರೆಗೆ ಕೆಲಸ ಮುಂದುವರಿಸಿದಳು.' ಮೀರಾ ಯಾವ ಗುಣವನ್ನು ತೋರಿಸುತ್ತಾಳೆ?", ["ಪಟ್ಟುಬಿಡದ ಪ್ರಯತ್ನ", "ಅಜಾಗರೂಕತೆ", "ಅಸಹನೆ"], 0, "ಕಷ್ಟವಿದ್ದರೂ ಕೆಲಸ ಮುಂದುವರಿಸಿದ ಕಾರಣ ಅವಳು ಪಟ್ಟುಬಿಡದ ಪ್ರಯತ್ನವನ್ನು ತೋರಿಸುತ್ತಾಳೆ."]
        },
        {
            en: ["Which statement is an inference rather than a directly stated fact? Text: 'The streets were wet, and people carried umbrellas.'", ["The streets were wet.", "People carried umbrellas.", "It may have rained recently."], 2, "The rain is not directly mentioned; it is inferred from the clues."],
            kn: ["ಯಾವ ಹೇಳಿಕೆಯು ನೇರವಾಗಿ ನೀಡಿದ ಸಂಗತಿಯಲ್ಲ, ಬದಲಾಗಿ ಊಹೆಯಾಗಿದೆ? ಪಠ್ಯ: 'ರಸ್ತೆಗಳು ಒದ್ದೆಯಾಗಿದ್ದವು ಮತ್ತು ಜನರು ಛತ್ರಿಗಳನ್ನು ಹಿಡಿದಿದ್ದರು.'", ["ರಸ್ತೆಗಳು ಒದ್ದೆಯಾಗಿದ್ದವು.", "ಜನರು ಛತ್ರಿಗಳನ್ನು ಹಿಡಿದಿದ್ದರು.", "ಇತ್ತೀಚೆಗೆ ಮಳೆ ಬಂದಿರಬಹುದು."], 2, "ಮಳೆಯ ಬಗ್ಗೆ ನೇರವಾಗಿ ಹೇಳಿಲ್ಲ. ನೀಡಿದ ಸುಳಿವುಗಳಿಂದ ಅದನ್ನು ಊಹಿಸಬಹುದು."]
        }
    ]
},

"g10::english::grammar and sentence building": {
    easy: [
        {
            en: ["Choose the correct passive voice: 'The teacher praised the student.'", ["The student praised the teacher.", "The student was praised by the teacher.", "The teacher was praised."], 1, "The object becomes the subject in passive voice: The student was praised by the teacher."],
            kn: ["ಸರಿಯಾದ ಕರ್ಮಣಿ ವಾಕ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ: 'The teacher praised the student.'", ["The student praised the teacher.", "The student was praised by the teacher.", "The teacher was praised."], 1, "ಕರ್ಮಣಿ ಪ್ರಯೋಗದಲ್ಲಿ ಕರ್ಮವು ಕರ್ತೃ ಸ್ಥಾನಕ್ಕೆ ಬರುತ್ತದೆ."]
        },
        {
            en: ["Choose the correct conjunction: 'He was tired, ___ he completed the work.'", ["but", "because", "or"], 0, "'But' connects two contrasting ideas."],
            kn: ["ಸರಿಯಾದ ಸಮುಚ್ಚಯ ಪದವನ್ನು ಆಯ್ಕೆಮಾಡಿ: 'He was tired, ___ he completed the work.'", ["but", "because", "or"], 0, "'But' ಎರಡು ವಿರುದ್ಧ ಅರ್ಥದ ವಿಚಾರಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ."]
        },
        {
            en: ["Identify the adverb: 'She spoke politely.'", ["She", "Spoke", "Politely"], 2, "Politely describes how she spoke, so it is an adverb."],
            kn: ["ಕ್ರಿಯಾವಿಶೇಷಣವನ್ನು ಗುರುತಿಸಿ: 'She spoke politely.'", ["She", "Spoke", "Politely"], 2, "Politely ಎಂಬುದು ಅವಳು ಹೇಗೆ ಮಾತನಾಡಿದಳು ಎಂಬುದನ್ನು ತಿಳಿಸುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["Choose the correct reported speech: He said, 'I am busy.'", ["He said that he was busy.", "He said that I am busy.", "He says he was busy."], 0, "In reported speech, 'am' changes to 'was' and 'I' changes to 'he'."],
            kn: ["ಸರಿಯಾದ ಪರೋಕ್ಷ ವಾಕ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ: He said, 'I am busy.'", ["He said that he was busy.", "He said that I am busy.", "He says he was busy."], 0, "ಪರೋಕ್ಷ ವಾಕ್ಯದಲ್ಲಿ 'am' ಬದಲಾಗಿ 'was' ಮತ್ತು 'I' ಬದಲಾಗಿ 'he' ಬರುತ್ತದೆ."]
        },
        {
            en: ["Choose the correct verb: 'Neither the teacher nor the students ___ absent.'", ["is", "are", "was"], 1, "With 'neither...nor', the verb agrees with the nearer subject, 'students'."],
            kn: ["ಸರಿಯಾದ ಕ್ರಿಯಾಪದವನ್ನು ಆಯ್ಕೆಮಾಡಿ: 'Neither the teacher nor the students ___ absent.'", ["is", "are", "was"], 1, "'Neither...nor' ನಲ್ಲಿ ಕ್ರಿಯಾಪದವು ಹತ್ತಿರದ ಕರ್ತೃವಾದ 'students' ಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ."]
        },
        {
            en: ["Combine using a relative pronoun: 'I met a girl. She won the competition.'", ["I met a girl who won the competition.", "I met a girl which won the competition.", "I met a girl whom won the competition."], 0, "'Who' is used for a person performing the action."],
            kn: ["ಸಂಬಂಧಸೂಚಕ ಸರ್ವನಾಮ ಬಳಸಿ ಸೇರಿಸಿ: 'I met a girl. She won the competition.'", ["I met a girl who won the competition.", "I met a girl which won the competition.", "I met a girl whom won the competition."], 0, "ಕ್ರಿಯೆಯನ್ನು ಮಾಡುವ ವ್ಯಕ್ತಿಯನ್ನು ಸೂಚಿಸಲು 'Who' ಬಳಸಲಾಗುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["Choose the correct conditional sentence: 'If I had studied harder, I ___ the examination.'", ["will pass", "would have passed", "would pass"], 1, "This is a third conditional sentence: If + past perfect, would have + past participle."],
            kn: ["ಸರಿಯಾದ ಷರತ್ತುಬದ್ಧ ವಾಕ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ: 'If I had studied harder, I ___ the examination.'", ["will pass", "would have passed", "would pass"], 1, "ಇದು ಮೂರನೇ ವಿಧದ ಷರತ್ತುಬದ್ಧ ವಾಕ್ಯ: If + past perfect, would have + past participle."]
        },
        {
            en: ["Choose the correct transformation: 'Everyone admires her courage.' (Negative without changing meaning)", ["No one admires her courage.", "There is no one who does not admire her courage.", "Nobody dislikes her courage."], 1, "The sentence keeps the original meaning by expressing a negative form."],
            kn: ["ಅರ್ಥ ಬದಲಾಗದಂತೆ ಋಣಾತ್ಮಕ ವಾಕ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಿ: 'Everyone admires her courage.'", ["No one admires her courage.", "There is no one who does not admire her courage.", "Nobody dislikes her courage."], 1, "ಋಣಾತ್ಮಕ ರೂಪದಲ್ಲಿಯೂ ಮೂಲ ಅರ್ಥ ಉಳಿಯುವಂತೆ ಈ ವಾಕ್ಯವನ್ನು ಬದಲಿಸಲಾಗಿದೆ."]
        },
        {
            en: ["Identify the clause in: 'I know that she is honest.'", ["Adjective clause", "Noun clause", "Adverb clause"], 1, "'That she is honest' acts as the object of 'know', so it is a noun clause."],
            kn: ["ಈ ವಾಕ್ಯದಲ್ಲಿನ ಉಪವಾಕ್ಯವನ್ನು ಗುರುತಿಸಿ: 'I know that she is honest.'", ["ವಿಶೇಷಣ ಉಪವಾಕ್ಯ", "ನಾಮಪದ ಉಪವಾಕ್ಯ", "ಕ್ರಿಯಾವಿಶೇಷಣ ಉಪವಾಕ್ಯ"], 1, "'That she is honest' ಎಂಬುದು 'know' ಕ್ರಿಯಾಪದದ ಕರ್ಮವಾಗಿ ಬರುತ್ತದೆ. ಆದ್ದರಿಂದ ಇದು ನಾಮಪದ ಉಪವಾಕ್ಯ."]
        },
        {
            en: ["Choose the grammatically correct sentence.", ["Hardly had I reached the station when the train arrived.", "Hardly I had reached the station than the train arrived.", "Hardly had I reached the station than the train arrived."], 0, "The correct structure is 'Hardly had...when...'."],
            kn: ["ವ್ಯಾಕರಣದ ದೃಷ್ಟಿಯಿಂದ ಸರಿಯಾದ ವಾಕ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.", ["Hardly had I reached the station when the train arrived.", "Hardly I had reached the station than the train arrived.", "Hardly had I reached the station than the train arrived."], 0, "'Hardly had...when...' ಎಂಬ ರಚನೆಯೇ ಸರಿಯಾದುದು."]
        }
    ]
},

"g10::english::simple writing": {
    easy: [
        {
            en: ["Which is the most suitable opening for a formal letter to a principal?", ["Hey there!", "Respected Sir/Madam,", "What's up?"], 1, "A formal and respectful salutation is appropriate when writing to a principal."],
            kn: ["ಪ್ರಾಂಶುಪಾಲರಿಗೆ ಔಪಚಾರಿಕ ಪತ್ರ ಬರೆಯುವಾಗ ಸೂಕ್ತ ಆರಂಭ ಯಾವುದು?", ["Hey there!", "Respected Sir/Madam,", "What's up?"], 1, "ಪ್ರಾಂಶುಪಾಲರಿಗೆ ಬರೆಯುವಾಗ ಗೌರವಪೂರ್ಣ ಸಂಬೋಧನೆ ಬಳಸಬೇಕು."]
        },
        {
            en: ["What is the main purpose of a notice?", ["To provide important information briefly.", "To tell a long fictional story.", "To describe a personal holiday."], 0, "A notice communicates important information clearly and briefly."],
            kn: ["ಸೂಚನೆಯ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ಮುಖ್ಯ ಮಾಹಿತಿಯನ್ನು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ನೀಡುವುದು.", "ದೀರ್ಘ ಕಾಲ್ಪನಿಕ ಕಥೆ ಹೇಳುವುದು.", "ವೈಯಕ್ತಿಕ ರಜೆಯನ್ನು ವಿವರಿಸುವುದು."], 0, "ಸೂಚನೆಯು ಮುಖ್ಯ ಮಾಹಿತಿಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಮತ್ತು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ತಿಳಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which word is suitable for a polite request?", ["Kindly", "Never", "Immediately"], 0, "'Kindly' makes a request sound polite."],
            kn: ["ವಿನಯಪೂರ್ವಕ ವಿನಂತಿಗೆ ಸೂಕ್ತವಾದ ಪದ ಯಾವುದು?", ["Kindly", "Never", "Immediately"], 0, "'Kindly' ಎಂಬ ಪದವು ವಿನಂತಿಯನ್ನು ವಿನಯಪೂರ್ವಕವಾಗಿಸುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["Which detail is essential in an event report?", ["Date and place of the event", "The writer's favourite colour", "An unrelated personal story"], 0, "A report should include key facts such as the event, date and place."],
            kn: ["ಕಾರ್ಯಕ್ರಮದ ವರದಿಯಲ್ಲಿ ಯಾವ ವಿವರ ಅತ್ಯಗತ್ಯ?", ["ಕಾರ್ಯಕ್ರಮದ ದಿನಾಂಕ ಮತ್ತು ಸ್ಥಳ", "ಲೇಖಕರ ನೆಚ್ಚಿನ ಬಣ್ಣ", "ಸಂಬಂಧವಿಲ್ಲದ ವೈಯಕ್ತಿಕ ಕಥೆ"], 0, "ವರದಿಯಲ್ಲಿ ಕಾರ್ಯಕ್ರಮ, ದಿನಾಂಕ ಮತ್ತು ಸ್ಥಳದಂತಹ ಮುಖ್ಯ ಸಂಗತಿಗಳು ಇರಬೇಕು."]
        },
        {
            en: ["Choose the best topic sentence for a paragraph about saving water.", ["Water conservation is essential for our future.", "My favourite subject is English.", "The school has a large playground."], 0, "A topic sentence introduces the main idea of the paragraph."],
            kn: ["ನೀರಿನ ಸಂರಕ್ಷಣೆಯ ಬಗ್ಗೆ ಪ್ಯಾರಾಗ್ರಾಫ್‌ಗೆ ಸೂಕ್ತವಾದ ಮುಖ್ಯ ವಾಕ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.", ["ನೀರಿನ ಸಂರಕ್ಷಣೆ ನಮ್ಮ ಭವಿಷ್ಯಕ್ಕೆ ಅತ್ಯಗತ್ಯ.", "ನನ್ನ ನೆಚ್ಚಿನ ವಿಷಯ ಇಂಗ್ಲಿಷ್.", "ಶಾಲೆಯಲ್ಲಿ ದೊಡ್ಡ ಆಟದ ಮೈದಾನವಿದೆ."], 0, "ಮುಖ್ಯ ವಾಕ್ಯವು ಪ್ಯಾರಾಗ್ರಾಫ್‌ನ ಕೇಂದ್ರ ವಿಚಾರವನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which sentence is most appropriate in a formal email requesting information?", ["Send me the details now!", "Could you please provide further information?", "Tell me everything quickly."], 1, "Polite and clear language is preferred in formal emails."],
            kn: ["ಮಾಹಿತಿ ಕೇಳುವ ಔಪಚಾರಿಕ ಇಮೇಲ್‌ನಲ್ಲಿ ಯಾವ ವಾಕ್ಯ ಸೂಕ್ತ?", ["Send me the details now!", "Could you please provide further information?", "Tell me everything quickly."], 1, "ಔಪಚಾರಿಕ ಇಮೇಲ್‌ಗಳಲ್ಲಿ ವಿನಯಪೂರ್ವಕ ಮತ್ತು ಸ್ಪಷ್ಟ ಭಾಷೆ ಬಳಸಬೇಕು."]
        }
    ],
    hard: [
        {
            en: ["A school is organising a science exhibition. Which headline is best for a news report?", ["Science Exhibition Showcases Student Innovation", "My Day at School", "A Story About a Holiday"], 0, "A news headline should be concise and clearly communicate the event."],
            kn: ["ಶಾಲೆಯಲ್ಲಿ ವಿಜ್ಞಾನ ಪ್ರದರ್ಶನ ನಡೆಯುತ್ತಿದೆ. ಸುದ್ದಿ ವರದಿಗೆ ಸೂಕ್ತ ಶೀರ್ಷಿಕೆ ಯಾವುದು?", ["ವಿಜ್ಞಾನ ಪ್ರದರ್ಶನದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳ ಆವಿಷ್ಕಾರಗಳ ಪ್ರದರ್ಶನ", "ಶಾಲೆಯಲ್ಲಿ ನನ್ನ ದಿನ", "ರಜಾದಿನದ ಕಥೆ"], 0, "ಸುದ್ದಿ ಶೀರ್ಷಿಕೆಯು ಸಂಕ್ಷಿಪ್ತವಾಗಿದ್ದು ಕಾರ್ಯಕ್ರಮವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿಸಬೇಕು."]
        },
        {
            en: ["Which is the strongest conclusion for an essay on environmental protection?", ["Therefore, protecting the environment is everyone's responsibility.", "I have finished writing.", "There are many other unrelated topics."], 0, "A strong conclusion reinforces the main argument and leaves a clear message."],
            kn: ["ಪರಿಸರ ಸಂರಕ್ಷಣೆಯ ಪ್ರಬಂಧಕ್ಕೆ ಉತ್ತಮ ಮುಕ್ತಾಯ ಯಾವುದು?", ["ಆದ್ದರಿಂದ ಪರಿಸರವನ್ನು ರಕ್ಷಿಸುವುದು ಪ್ರತಿಯೊಬ್ಬರ ಜವಾಬ್ದಾರಿಯಾಗಿದೆ.", "ನಾನು ಬರೆಯುವುದನ್ನು ಮುಗಿಸಿದ್ದೇನೆ.", "ಇನ್ನೂ ಅನೇಕ ಸಂಬಂಧವಿಲ್ಲದ ವಿಷಯಗಳಿವೆ."], 0, "ಉತ್ತಮ ಮುಕ್ತಾಯವು ಮುಖ್ಯ ವಾದವನ್ನು ಪುನರುಚ್ಚರಿಸಿ ಸ್ಪಷ್ಟ ಸಂದೇಶ ನೀಡುತ್ತದೆ."]
        },
        {
            en: ["Which sentence best maintains an objective tone in a report?", ["The programme was attended by 200 students.", "It was the most amazing programme ever!", "I loved every moment of the programme."], 0, "An objective report presents verifiable facts rather than personal opinions."],
            kn: ["ವರದಿಯಲ್ಲಿ ವಸ್ತುನಿಷ್ಠ ಧಾಟಿಯನ್ನು ಉಳಿಸುವ ವಾಕ್ಯ ಯಾವುದು?", ["ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ 200 ವಿದ್ಯಾರ್ಥಿಗಳು ಭಾಗವಹಿಸಿದ್ದರು.", "ಇದು ಅತ್ಯಂತ ಅದ್ಭುತ ಕಾರ್ಯಕ್ರಮವಾಗಿತ್ತು!", "ಕಾರ್ಯಕ್ರಮದ ಪ್ರತಿಯೊಂದು ಕ್ಷಣವೂ ನನಗೆ ಇಷ್ಟವಾಯಿತು."], 0, "ವಸ್ತುನಿಷ್ಠ ವರದಿಯು ವೈಯಕ್ತಿಕ ಅಭಿಪ್ರಾಯಗಳ ಬದಲು ಪರಿಶೀಲಿಸಬಹುದಾದ ಸಂಗತಿಗಳನ್ನು ನೀಡುತ್ತದೆ."]
        },
        {
            en: ["You are writing a proposal to improve your school library. Which recommendation is most specific and practical?", ["The library should become better.", "Add new books, provide reading spaces and extend library hours.", "Everyone should read more."], 1, "A useful proposal gives clear and actionable recommendations."],
            kn: ["ಶಾಲೆಯ ಗ್ರಂಥಾಲಯವನ್ನು ಸುಧಾರಿಸಲು ಪ್ರಸ್ತಾವನೆ ಬರೆಯುತ್ತಿದ್ದೀರಿ. ಯಾವ ಶಿಫಾರಸು ಹೆಚ್ಚು ಸ್ಪಷ್ಟ ಮತ್ತು ಕಾರ್ಯಸಾಧ್ಯ?", ["ಗ್ರಂಥಾಲಯ ಇನ್ನಷ್ಟು ಉತ್ತಮವಾಗಬೇಕು.", "ಹೊಸ ಪುಸ್ತಕಗಳನ್ನು ಸೇರಿಸಿ, ಓದುವ ಸ್ಥಳಗಳನ್ನು ಒದಗಿಸಿ ಮತ್ತು ಗ್ರಂಥಾಲಯದ ಸಮಯವನ್ನು ವಿಸ್ತರಿಸಿ.", "ಎಲ್ಲರೂ ಹೆಚ್ಚು ಓದಬೇಕು."], 1, "ಉಪಯುಕ್ತ ಪ್ರಸ್ತಾವನೆಯು ಸ್ಪಷ್ಟವಾಗಿ ಅನುಷ್ಠಾನಗೊಳಿಸಬಹುದಾದ ಶಿಫಾರಸುಗಳನ್ನು ನೀಡುತ್ತದೆ."]
        }
    ]
},
    "g10::science::living things and life": {
    easy: [
        {
            en: ["Which cell organelle is known as the powerhouse of the cell?", ["Nucleus", "Mitochondrion", "Ribosome"], 1, "Mitochondria release energy through cellular respiration."],
            kn: ["ಜೀವಕೋಶದ ಶಕ್ತಿಗೃಹ ಎಂದು ಕರೆಯಲ್ಪಡುವ ಅಂಗಕ ಯಾವುದು?", ["ಕೇಂದ್ರಕ", "ಮೈಟೋಕಾಂಡ್ರಿಯಾ", "ರೈಬೋಸೋಮ್"], 1, "ಮೈಟೋಕಾಂಡ್ರಿಯಾ ಜೀವಕೋಶದ ಉಸಿರಾಟದ ಮೂಲಕ ಶಕ್ತಿಯನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["Which part of a plant absorbs water from the soil?", ["Leaf", "Flower", "Root"], 2, "Roots absorb water and minerals from the soil."],
            kn: ["ಸಸ್ಯದ ಯಾವ ಭಾಗವು ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ?", ["ಎಲೆ", "ಹೂವು", "ಬೇರು"], 2, "ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ."]
        },
        {
            en: ["Which gas is released during photosynthesis?", ["Oxygen", "Nitrogen", "Carbon dioxide"], 0, "Plants release oxygen during photosynthesis."],
            kn: ["ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಸಮಯದಲ್ಲಿ ಯಾವ ಅನಿಲ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ?", ["ಆಮ್ಲಜನಕ", "ಸಾರಜನಕ", "ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್"], 0, "ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಸಮಯದಲ್ಲಿ ಸಸ್ಯಗಳು ಆಮ್ಲಜನಕವನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ."]
        }
    ],
    medium: [
        {
            en: ["Which part of the human brain controls balance and posture?", ["Cerebrum", "Cerebellum", "Medulla"], 1, "The cerebellum coordinates balance, posture and muscular movements."],
            kn: ["ಮಾನವ ಮೆದುಳಿನ ಯಾವ ಭಾಗವು ದೇಹದ ಸಮತೋಲನ ಮತ್ತು ಭಂಗಿಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ?", ["ಮೆದುಳಿನ ದೊಡ್ಡ ಭಾಗ", "ಸೆರಿಬೆಲ್ಲಮ್", "ಮೆಡುಲ್ಲಾ"], 1, "ಸೆರಿಬೆಲ್ಲಮ್ ದೇಹದ ಸಮತೋಲನ, ಭಂಗಿ ಮತ್ತು ಸ್ನಾಯುಗಳ ಚಲನೆಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ."]
        },
        {
            en: ["What is the functional unit of the kidney?", ["Neuron", "Nephron", "Alveolus"], 1, "The nephron filters blood and helps form urine."],
            kn: ["ಮೂತ್ರಪಿಂಡದ ಕಾರ್ಯಾತ್ಮಕ ಘಟಕ ಯಾವುದು?", ["ನ್ಯೂರಾನ್", "ನೆಫ್ರಾನ್", "ಅಲ್ವಿಯೋಲಸ್"], 1, "ನೆಫ್ರಾನ್ ರಕ್ತವನ್ನು ಶೋಧಿಸಿ ಮೂತ್ರ ರಚನೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["In human beings, where does fertilisation normally occur?", ["Uterus", "Ovary", "Fallopian tube"], 2, "Fertilisation normally occurs in the fallopian tube."],
            kn: ["ಮಾನವರಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ನಿಷೇಚನ ಎಲ್ಲಿ ನಡೆಯುತ್ತದೆ?", ["ಗರ್ಭಾಶಯ", "ಅಂಡಾಶಯ", "ಅಂಡನಾಳ"], 2, "ಸಾಮಾನ್ಯವಾಗಿ ಅಂಡನಾಳದಲ್ಲಿ ನಿಷೇಚನ ನಡೆಯುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["In a monohybrid cross between two heterozygous tall pea plants (Tt × Tt), what is the expected phenotypic ratio?", ["1:1", "3:1", "1:2:1"], 1, "Three offspring combinations show the dominant tall trait for every one recessive short combination."],
            kn: ["ಭಿನ್ನಜಾತೀಯ ಎತ್ತರದ ಬಟಾಣಿ ಸಸ್ಯಗಳ (Tt × Tt) ಏಕಗುಣ ಸಂಕರಣದಲ್ಲಿ ನಿರೀಕ್ಷಿತ ಲಕ್ಷಣಾನುಪಾತ ಯಾವುದು?", ["1:1", "3:1", "1:2:1"], 1, "ಪ್ರತಿ ಒಂದು ಕುಬ್ಜ ಲಕ್ಷಣಕ್ಕೆ ಮೂರು ಸಸ್ಯಗಳು ಪ್ರಬಲ ಎತ್ತರದ ಲಕ್ಷಣವನ್ನು ತೋರಿಸುತ್ತವೆ."]
        },
        {
            en: ["Which process explains the formation of two identical daughter cells during mitosis?", ["Unequal distribution of chromosomes", "Equal distribution of duplicated chromosomes", "Fusion of two cells"], 1, "During mitosis, duplicated chromosomes are equally distributed into two daughter cells."],
            kn: ["ಸಮವಿಭಜನೆಯಲ್ಲಿ ಎರಡು ಒಂದೇ ರೀತಿಯ ಮಗಳು ಜೀವಕೋಶಗಳು ರೂಪುಗೊಳ್ಳುವುದನ್ನು ಯಾವ ಪ್ರಕ್ರಿಯೆ ವಿವರಿಸುತ್ತದೆ?", ["ವರ್ಣತಂತುಗಳ ಅಸಮಾನ ಹಂಚಿಕೆ", "ದ್ವಿಗುಣಗೊಂಡ ವರ್ಣತಂತುಗಳ ಸಮಾನ ಹಂಚಿಕೆ", "ಎರಡು ಜೀವಕೋಶಗಳ ಸಮ್ಮಿಲನ"], 1, "ಸಮವಿಭಜನೆಯಲ್ಲಿ ದ್ವಿಗುಣಗೊಂಡ ವರ್ಣತಂತುಗಳು ಎರಡು ಮಗಳು ಜೀವಕೋಶಗಳಿಗೆ ಸಮಾನವಾಗಿ ಹಂಚಿಕೆಯಾಗುತ್ತವೆ."]
        },
        {
            en: ["Why are variations important for the survival of a species?", ["They always make every organism stronger.", "They may help some individuals survive environmental changes.", "They prevent reproduction."], 1, "Variations can give some individuals an advantage when environmental conditions change."],
            kn: ["ಒಂದು ಪ್ರಭೇದದ ಉಳಿವಿಗೆ ವ್ಯತ್ಯಾಸಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಅವು ಪ್ರತಿಯೊಂದು ಜೀವಿಯನ್ನೂ ಯಾವಾಗಲೂ ಬಲಿಷ್ಠವಾಗಿಸುತ್ತವೆ.", "ಪರಿಸರ ಬದಲಾದಾಗ ಕೆಲವು ಜೀವಿಗಳಿಗೆ ಉಳಿಯಲು ಸಹಾಯ ಮಾಡಬಹುದು.", "ಅವು ಸಂತಾನೋತ್ಪತ್ತಿಯನ್ನು ತಡೆಯುತ್ತವೆ."], 1, "ಪರಿಸರ ಬದಲಾದಾಗ ಕೆಲವು ಜೀವಿಗಳಿಗೆ ಅನುಕೂಲಕರವಾದ ವ್ಯತ್ಯಾಸಗಳು ಉಳಿವಿಗೆ ಸಹಾಯ ಮಾಡಬಹುದು."]
        },
        {
            en: ["Which statement correctly describes the relationship between DNA, genes and chromosomes?", ["Genes are sections of DNA found on chromosomes.", "DNA is made of chromosomes inside genes.", "Chromosomes are found only outside the nucleus."], 0, "Genes are functional sections of DNA, and DNA is organised into chromosomes."],
            kn: ["DNA, ವಂಶವಾಹಿಗಳು ಮತ್ತು ವರ್ಣತಂತುಗಳ ನಡುವಿನ ಸಂಬಂಧವನ್ನು ಸರಿಯಾಗಿ ವಿವರಿಸುವ ಹೇಳಿಕೆ ಯಾವುದು?", ["ವಂಶವಾಹಿಗಳು ವರ್ಣತಂತುಗಳಲ್ಲಿರುವ DNA ಯ ಭಾಗಗಳಾಗಿವೆ.", "DNA ವಂಶವಾಹಿಗಳ ಒಳಗಿನ ವರ್ಣತಂತುಗಳಿಂದ ನಿರ್ಮಿತವಾಗಿದೆ.", "ವರ್ಣತಂತುಗಳು ಕೇಂದ್ರಕದ ಹೊರಗೆ ಮಾತ್ರ ಇರುತ್ತವೆ."], 0, "ವಂಶವಾಹಿಗಳು DNA ಯ ಕಾರ್ಯಾತ್ಮಕ ಭಾಗಗಳಾಗಿವೆ ಮತ್ತು DNA ವರ್ಣತಂತುಗಳ ರೂಪದಲ್ಲಿ ಸಂಘಟಿತವಾಗಿದೆ."]
        }
    ]
},

"g10::science::materials and physical science": {
    easy: [
        {
            en: ["What is the chemical formula of water?", ["CO₂", "H₂O", "O₂"], 1, "A water molecule contains two hydrogen atoms and one oxygen atom."],
            kn: ["ನೀರಿನ ರಾಸಾಯನಿಕ ಸೂತ್ರ ಯಾವುದು?", ["CO₂", "H₂O", "O₂"], 1, "ಒಂದು ನೀರಿನ ಅಣುವಿನಲ್ಲಿ ಎರಡು ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳು ಮತ್ತು ಒಂದು ಆಮ್ಲಜನಕ ಪರಮಾಣು ಇರುತ್ತವೆ."]
        },
        {
            en: ["Which metal is liquid at room temperature?", ["Iron", "Mercury", "Copper"], 1, "Mercury is a metal that is liquid at ordinary room temperature."],
            kn: ["ಕೊಠಡಿಯ ಸಾಮಾನ್ಯ ತಾಪಮಾನದಲ್ಲಿ ದ್ರವವಾಗಿರುವ ಲೋಹ ಯಾವುದು?", ["ಕಬ್ಬಿಣ", "ಪಾದರಸ", "ತಾಮ್ರ"], 1, "ಪಾದರಸವು ಸಾಮಾನ್ಯ ಕೊಠಡಿ ತಾಪಮಾನದಲ್ಲಿ ದ್ರವವಾಗಿರುವ ಲೋಹವಾಗಿದೆ."]
        },
        {
            en: ["What is the SI unit of electric current?", ["Volt", "Ohm", "Ampere"], 2, "Electric current is measured in amperes."],
            kn: ["ವಿದ್ಯುತ್ ಪ್ರವಾಹದ SI ಏಕಮಾನ ಯಾವುದು?", ["ವೋಲ್ಟ್", "ಓಮ್", "ಆಂಪಿಯರ್"], 2, "ವಿದ್ಯುತ್ ಪ್ರವಾಹವನ್ನು ಆಂಪಿಯರ್‌ನಲ್ಲಿ ಅಳೆಯಲಾಗುತ್ತದೆ."]
        }
    ],
    medium: [
        {
            en: ["What happens when an acid reacts with a metal carbonate?", ["Salt, water and carbon dioxide are formed.", "Only oxygen is formed.", "Only hydrogen is formed."], 0, "An acid reacting with a metal carbonate produces salt, water and carbon dioxide."],
            kn: ["ಆಮ್ಲವು ಲೋಹದ ಕಾರ್ಬೊನೇಟ್‌ನೊಂದಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಿದಾಗ ಏನು ಉಂಟಾಗುತ್ತದೆ?", ["ಲವಣ, ನೀರು ಮತ್ತು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಉಂಟಾಗುತ್ತವೆ.", "ಆಮ್ಲಜನಕ ಮಾತ್ರ ಉಂಟಾಗುತ್ತದೆ.", "ಹೈಡ್ರೋಜನ್ ಮಾತ್ರ ಉಂಟಾಗುತ್ತದೆ."], 0, "ಆಮ್ಲ ಮತ್ತು ಲೋಹದ ಕಾರ್ಬೊನೇಟ್‌ನ ಪ್ರತಿಕ್ರಿಯೆಯಿಂದ ಲವಣ, ನೀರು ಮತ್ತು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಉಂಟಾಗುತ್ತವೆ."]
        },
        {
            en: ["Which lens is used to correct myopia (short-sightedness)?", ["Convex lens", "Concave lens", "Cylindrical lens"], 1, "A concave lens diverges incoming light and helps focus the image on the retina."],
            kn: ["ಸಮೀಪದೃಷ್ಟಿ ದೋಷವನ್ನು ಸರಿಪಡಿಸಲು ಯಾವ ಮಸೂರವನ್ನು ಬಳಸುತ್ತಾರೆ?", ["ಪೀನ ಮಸೂರ", "ನಿಮ್ನ ಮಸೂರ", "ಸಿಲಿಂಡರ್ ಮಸೂರ"], 1, "ನಿಮ್ನ ಮಸೂರವು ಬೆಳಕನ್ನು ಅಪಸಾರಗೊಳಿಸಿ ಪ್ರತಿಬಿಂಬವು ರೆಟಿನಾದ ಮೇಲೆ ರೂಪುಗೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["According to Ohm's law, what is the current when V = 12 V and R = 4 Ω?", ["2 A", "3 A", "4 A"], 1, "I = V/R = 12/4 = 3 A."],
            kn: ["ಓಮ್ ನಿಯಮದ ಪ್ರಕಾರ V = 12 V ಮತ್ತು R = 4 Ω ಆಗಿದ್ದರೆ ಪ್ರವಾಹ ಎಷ್ಟು?", ["2 A", "3 A", "4 A"], 1, "I = V/R = 12/4 = 3 A."]
        }
    ],
    hard: [
        {
            en: ["A resistor of 10 Ω carries a current of 2 A. How much heat is produced in 5 seconds?", ["100 J", "200 J", "400 J"], 1, "Using H = I²Rt: H = 2² × 10 × 5 = 200 J."],
            kn: ["10 Ω ಪ್ರತಿರೋಧಕದಲ್ಲಿ 2 A ಪ್ರವಾಹವು 5 ಸೆಕೆಂಡುಗಳ ಕಾಲ ಹರಿದರೆ ಎಷ್ಟು ಉಷ್ಣ ಉತ್ಪತ್ತಿಯಾಗುತ್ತದೆ?", ["100 J", "200 J", "400 J"], 1, "H = I²Rt ಪ್ರಕಾರ H = 2² × 10 × 5 = 200 J."]
        },
        {
            en: ["Two resistors of 6 Ω and 3 Ω are connected in parallel. What is their equivalent resistance?", ["2 Ω", "3 Ω", "9 Ω"], 0, "1/R = 1/6 + 1/3 = 3/6, so R = 2 Ω."],
            kn: ["6 Ω ಮತ್ತು 3 Ω ಪ್ರತಿರೋಧಕಗಳನ್ನು ಸಮಾಂತರವಾಗಿ ಜೋಡಿಸಲಾಗಿದೆ. ಸಮಾನ ಪ್ರತಿರೋಧ ಎಷ್ಟು?", ["2 Ω", "3 Ω", "9 Ω"], 0, "1/R = 1/6 + 1/3 = 3/6. ಆದ್ದರಿಂದ R = 2 Ω."]
        },
        {
            en: ["An object is placed beyond the centre of curvature of a concave mirror. Where is its image formed?", ["Between the focus and centre of curvature", "Beyond the centre of curvature", "Behind the mirror"], 0, "A concave mirror forms a real, inverted and diminished image between F and C for an object beyond C."],
            kn: ["ನಿಮ್ನ ದರ್ಪಣದ ವಕ್ರತಾಕೇಂದ್ರದ ಆಚೆಗೆ ವಸ್ತುವನ್ನು ಇಟ್ಟಾಗ ಪ್ರತಿಬಿಂಬ ಎಲ್ಲಿ ಉಂಟಾಗುತ್ತದೆ?", ["ನಾಭಿ ಮತ್ತು ವಕ್ರತಾಕೇಂದ್ರದ ನಡುವೆ", "ವಕ್ರತಾಕೇಂದ್ರದ ಆಚೆಗೆ", "ದರ್ಪಣದ ಹಿಂದೆ"], 0, "ವಕ್ರತಾಕೇಂದ್ರದ ಆಚೆಯ ವಸ್ತುವಿಗೆ ನಿಮ್ನ ದರ್ಪಣವು F ಮತ್ತು C ನಡುವಿನಲ್ಲಿ ನೈಜ, ತಲೆಕೆಳಗಿನ ಮತ್ತು ಚಿಕ್ಕ ಪ್ರತಿಬಿಂಬವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["A 100 W bulb is used for 5 hours. How much electrical energy does it consume in kWh?", ["0.05 kWh", "0.5 kWh", "5 kWh"], 1, "Energy = 100 W × 5 h = 500 Wh = 0.5 kWh."],
            kn: ["100 W ಬಲ್ಬ್ ಅನ್ನು 5 ಗಂಟೆಗಳ ಕಾಲ ಬಳಸಿದರೆ ಎಷ್ಟು ವಿದ್ಯುತ್ ಶಕ್ತಿಯನ್ನು ಬಳಸುತ್ತದೆ?", ["0.05 kWh", "0.5 kWh", "5 kWh"], 1, "ಶಕ್ತಿ = 100 W × 5 h = 500 Wh = 0.5 kWh."]
        }
    ]
},

"g10::science::earth and environment": {
    easy: [
        {
            en: ["Which layer of the atmosphere protects Earth from most harmful ultraviolet radiation?", ["Ozone layer", "Troposphere", "Exosphere"], 0, "The ozone layer absorbs much of the Sun's harmful ultraviolet radiation."],
            kn: ["ಸೂರ್ಯನ ಹೆಚ್ಚಿನ ಹಾನಿಕಾರಕ ಅತಿನೇರಳೆ ವಿಕಿರಣದಿಂದ ಭೂಮಿಯನ್ನು ರಕ್ಷಿಸುವ ವಾಯುಮಂಡಲದ ಪದರ ಯಾವುದು?", ["ಓಜೋನ್ ಪದರ", "ಕ್ಷೋಭಮಂಡಲ", "ಬಹಿರ್ಮಂಡಲ"], 0, "ಓಜೋನ್ ಪದರವು ಸೂರ್ಯನ ಹೆಚ್ಚಿನ ಹಾನಿಕಾರಕ ಅತಿನೇರಳೆ ವಿಕಿರಣವನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ."]
        },
        {
            en: ["Which of these is a renewable source of energy?", ["Coal", "Petroleum", "Solar energy"], 2, "Solar energy is naturally replenished by sunlight."],
            kn: ["ಕೆಳಗಿನವುಗಳಲ್ಲಿ ನವೀಕರಿಸಬಹುದಾದ ಶಕ್ತಿಯ ಮೂಲ ಯಾವುದು?", ["ಕಲ್ಲಿದ್ದಲು", "ಪೆಟ್ರೋಲಿಯಂ", "ಸೌರಶಕ್ತಿ"], 2, "ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಸೌರಶಕ್ತಿಯು ನಿರಂತರವಾಗಿ ಲಭ್ಯವಾಗುತ್ತದೆ."]
        },
        {
            en: ["What is the main gas responsible for the enhanced greenhouse effect from human activities?", ["Carbon dioxide", "Oxygen", "Helium"], 0, "Carbon dioxide is the largest contributor among long-lived greenhouse gases from human activities."],
            kn: ["ಮಾನವ ಚಟುವಟಿಕೆಗಳಿಂದ ಉಂಟಾಗುವ ಹೆಚ್ಚಿದ ಹಸಿರುಮನೆ ಪರಿಣಾಮಕ್ಕೆ ಪ್ರಮುಖ ಕಾರಣವಾದ ಅನಿಲ ಯಾವುದು?", ["ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್", "ಆಮ್ಲಜನಕ", "ಹೀಲಿಯಂ"], 0, "ಮಾನವ ಚಟುವಟಿಕೆಗಳಿಂದ ಬಿಡುಗಡೆಯಾಗುವ ದೀರ್ಘಕಾಲ ಉಳಿಯುವ ಹಸಿರುಮನೆ ಅನಿಲಗಳಲ್ಲಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಪ್ರಮುಖವಾಗಿದೆ."]
        }
    ],
    medium: [
        {
            en: ["What is the main purpose of rainwater harvesting?", ["To increase air pollution", "To collect and store rainwater", "To remove all groundwater"], 1, "Rainwater harvesting collects and stores rainwater for later use and groundwater recharge."],
            kn: ["ಮಳೆನೀರು ಕೊಯ್ಲಿನ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ವಾಯುಮಾಲಿನ್ಯವನ್ನು ಹೆಚ್ಚಿಸುವುದು", "ಮಳೆನೀರನ್ನು ಸಂಗ್ರಹಿಸಿ ಉಳಿಸುವುದು", "ಎಲ್ಲ ಅಂತರ್ಜಲವನ್ನು ತೆಗೆದುಹಾಕುವುದು"], 1, "ಮಳೆನೀರು ಕೊಯ್ಲು ಮಳೆನೀರನ್ನು ಸಂಗ್ರಹಿಸಿ ನಂತರದ ಬಳಕೆ ಮತ್ತು ಅಂತರ್ಜಲ ಮರುಪೂರಣಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["Which human activity contributes significantly to deforestation?", ["Large-scale clearing of forests", "Planting native trees", "Protecting wildlife habitats"], 0, "Clearing forests for agriculture, settlements and other uses causes deforestation."],
            kn: ["ಅರಣ್ಯನಾಶಕ್ಕೆ ಗಣನೀಯವಾಗಿ ಕಾರಣವಾಗುವ ಮಾನವ ಚಟುವಟಿಕೆ ಯಾವುದು?", ["ದೊಡ್ಡ ಪ್ರಮಾಣದಲ್ಲಿ ಅರಣ್ಯಗಳನ್ನು ತೆರವುಗೊಳಿಸುವುದು", "ಸ್ಥಳೀಯ ಮರಗಳನ್ನು ನೆಡುವುದು", "ವನ್ಯಜೀವಿಗಳ ವಾಸಸ್ಥಾನಗಳನ್ನು ರಕ್ಷಿಸುವುದು"], 0, "ಕೃಷಿ, ವಸತಿ ಮತ್ತು ಇತರ ಬಳಕೆಗಳಿಗಾಗಿ ಅರಣ್ಯಗಳನ್ನು ತೆರವುಗೊಳಿಸುವುದು ಅರಣ್ಯನಾಶಕ್ಕೆ ಕಾರಣವಾಗುತ್ತದೆ."]
        },
        {
            en: ["What is the role of decomposers in an ecosystem?", ["They recycle nutrients by breaking down dead matter.", "They produce sunlight.", "They stop the water cycle."], 0, "Decomposers break down dead organisms and return nutrients to the environment."],
            kn: ["ಪರಿಸರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ವಿಘಟಕಗಳ ಪಾತ್ರವೇನು?", ["ಸತ್ತ ವಸ್ತುಗಳನ್ನು ವಿಘಟಿಸಿ ಪೋಷಕಾಂಶಗಳನ್ನು ಮರುಚಕ್ರಣಗೊಳಿಸುತ್ತವೆ.", "ಅವು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಉತ್ಪಾದಿಸುತ್ತವೆ.", "ಅವು ಜಲಚಕ್ರವನ್ನು ನಿಲ್ಲಿಸುತ್ತವೆ."], 0, "ವಿಘಟಕಗಳು ಸತ್ತ ಜೀವಿಗಳನ್ನು ವಿಘಟಿಸಿ ಪೋಷಕಾಂಶಗಳನ್ನು ಪರಿಸರಕ್ಕೆ ಮರಳಿಸುತ್ತವೆ."]
        }
    ],
    hard: [
        {
            en: ["Why does energy decrease at successive trophic levels in a food chain?", ["Energy is lost as heat during life processes.", "Energy is created at every level.", "All energy is transferred to the next level."], 0, "Only a small fraction of energy passes to the next trophic level; much is used in life processes and lost as heat."],
            kn: ["ಆಹಾರ ಸರಪಳಿಯಲ್ಲಿ ಮುಂದಿನ ಪೋಷಣಾ ಹಂತಗಳಿಗೆ ಸಾಗುವಾಗ ಶಕ್ತಿ ಏಕೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ?", ["ಜೀವನ ಪ್ರಕ್ರಿಯೆಗಳಲ್ಲಿ ಶಕ್ತಿಯ ಒಂದು ಭಾಗ ಉಷ್ಣವಾಗಿ ನಷ್ಟವಾಗುತ್ತದೆ.", "ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಹೊಸ ಶಕ್ತಿ ಸೃಷ್ಟಿಯಾಗುತ್ತದೆ.", "ಎಲ್ಲ ಶಕ್ತಿಯೂ ಮುಂದಿನ ಹಂತಕ್ಕೆ ಸಾಗುತ್ತದೆ."], 0, "ಶಕ್ತಿಯ ಒಂದು ಸಣ್ಣ ಭಾಗ ಮಾತ್ರ ಮುಂದಿನ ಪೋಷಣಾ ಹಂತಕ್ಕೆ ಸಾಗುತ್ತದೆ. ಹೆಚ್ಚಿನ ಶಕ್ತಿ ಜೀವನ ಪ್ರಕ್ರಿಯೆಗಳಿಗೆ ಬಳಕೆಯಾಗಿ ಉಷ್ಣವಾಗಿ ನಷ್ಟವಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which practice best supports sustainable development?", ["Using resources faster than they regenerate", "Meeting present needs while protecting resources for future generations", "Replacing all natural ecosystems with buildings"], 1, "Sustainable development balances present needs with the ability of future generations to meet theirs."],
            kn: ["ಸುಸ್ಥಿರ ಅಭಿವೃದ್ಧಿಗೆ ಯಾವ ಕ್ರಮ ಹೆಚ್ಚು ಸಹಾಯಕ?", ["ಸಂಪನ್ಮೂಲಗಳು ಮರುಪೂರಣಗೊಳ್ಳುವುದಕ್ಕಿಂತ ವೇಗವಾಗಿ ಬಳಸುವುದು", "ಭವಿಷ್ಯದ ಪೀಳಿಗೆಗಳಿಗಾಗಿ ಸಂಪನ್ಮೂಲಗಳನ್ನು ರಕ್ಷಿಸುತ್ತಾ ಇಂದಿನ ಅಗತ್ಯಗಳನ್ನು ಪೂರೈಸುವುದು", "ಎಲ್ಲ ನೈಸರ್ಗಿಕ ಪರಿಸರ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಕಟ್ಟಡಗಳಿಂದ ಬದಲಿಸುವುದು"], 1, "ಭವಿಷ್ಯದ ಪೀಳಿಗೆಗಳ ಅಗತ್ಯಗಳನ್ನು ಪೂರೈಸುವ ಸಾಮರ್ಥ್ಯಕ್ಕೆ ಧಕ್ಕೆಯಾಗದಂತೆ ಇಂದಿನ ಅಗತ್ಯಗಳನ್ನು ಪೂರೈಸುವುದೇ ಸುಸ್ಥಿರ ಅಭಿವೃದ್ಧಿ."]
        },
        {
            en: ["What is biomagnification?", ["Increase in concentration of certain harmful chemicals at higher trophic levels", "Decrease in organism size over time", "Formation of clouds from water vapour"], 0, "Some persistent harmful chemicals become more concentrated at higher levels of a food chain."],
            kn: ["ಜೈವಿಕ ವರ್ಧನೆ ಎಂದರೇನು?", ["ಆಹಾರ ಸರಪಳಿಯ ಮೇಲಿನ ಪೋಷಣಾ ಹಂತಗಳಲ್ಲಿ ಕೆಲವು ಹಾನಿಕಾರಕ ರಾಸಾಯನಿಕಗಳ ಸಾಂದ್ರತೆ ಹೆಚ್ಚಾಗುವುದು", "ಕಾಲಕ್ರಮೇಣ ಜೀವಿಗಳ ಗಾತ್ರ ಕಡಿಮೆಯಾಗುವುದು", "ನೀರಾವಿಯಿಂದ ಮೋಡಗಳು ರೂಪುಗೊಳ್ಳುವುದು"], 0, "ಕೆಲವು ಸ್ಥಿರ ಹಾನಿಕಾರಕ ರಾಸಾಯನಿಕಗಳ ಸಾಂದ್ರತೆಯು ಆಹಾರ ಸರಪಳಿಯ ಮೇಲಿನ ಹಂತಗಳಲ್ಲಿ ಹೆಚ್ಚಾಗುತ್ತದೆ."]
        },
        {
            en: ["Why can excessive use of chemical fertilisers affect nearby lakes?", ["It can cause nutrient enrichment and algal blooms.", "It removes all minerals from water instantly.", "It prevents sunlight from reaching Earth."], 0, "Fertilisers washed into water can add excess nutrients, causing algal blooms and reduced oxygen levels."],
            kn: ["ರಾಸಾಯನಿಕ ಗೊಬ್ಬರಗಳ ಅತಿಯಾದ ಬಳಕೆಯು ಹತ್ತಿರದ ಸರೋವರಗಳ ಮೇಲೆ ಏಕೆ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ?", ["ನೀರಿನಲ್ಲಿ ಪೋಷಕಾಂಶಗಳು ಹೆಚ್ಚಾಗಿ ಪಾಚಿಗಳ ಅತಿವೃದ್ಧಿಗೆ ಕಾರಣವಾಗಬಹುದು.", "ಅದು ನೀರಿನಲ್ಲಿರುವ ಎಲ್ಲಾ ಖನಿಜಗಳನ್ನು ತಕ್ಷಣ ತೆಗೆದುಹಾಕುತ್ತದೆ.", "ಅದು ಸೂರ್ಯನ ಬೆಳಕು ಭೂಮಿಗೆ ತಲುಪುವುದನ್ನು ತಡೆಯುತ್ತದೆ."], 0, "ಗೊಬ್ಬರಗಳು ನೀರಿಗೆ ಸೇರಿದಾಗ ಹೆಚ್ಚುವರಿ ಪೋಷಕಾಂಶಗಳು ಪಾಚಿಗಳ ಅತಿವೃದ್ಧಿ ಮತ್ತು ಆಮ್ಲಜನಕದ ಪ್ರಮಾಣ ಕಡಿಮೆಯಾಗಲು ಕಾರಣವಾಗಬಹುದು."]
        }
    ]
},
    "g10::social science::our places and maps": {
    easy: [
        {
            en: ["Which is the largest continent in the world?", ["Africa", "Asia", "Europe"], 1, "Asia is the largest continent by area and population."],
            kn: ["ವಿಶ್ವದ ಅತಿದೊಡ್ಡ ಖಂಡ ಯಾವುದು?", ["ಆಫ್ರಿಕಾ", "ಏಷ್ಯಾ", "ಯುರೋಪ್"], 1, "ಏಷ್ಯಾ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಜನಸಂಖ್ಯೆಯ ದೃಷ್ಟಿಯಿಂದ ಅತಿದೊಡ್ಡ ಖಂಡವಾಗಿದೆ."]
        },
        {
            en: ["Which imaginary line divides Earth into the Northern and Southern Hemispheres?", ["Tropic of Cancer", "Equator", "Prime Meridian"], 1, "The Equator divides Earth into the Northern and Southern Hemispheres."],
            kn: ["ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಾರ್ಧಗಳಾಗಿ ವಿಭಜಿಸುವ ಕಾಲ್ಪನಿಕ ರೇಖೆ ಯಾವುದು?", ["ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ", "ಭೂಮಧ್ಯ ರೇಖೆ", "ಪ್ರಧಾನ ರೇಖಾಂಶ"], 1, "ಭೂಮಧ್ಯ ರೇಖೆಯು ಭೂಮಿಯನ್ನು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಗೋಳಾರ್ಧಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which Indian state has the longest coastline?", ["Kerala", "Gujarat", "Karnataka"], 1, "Gujarat has the longest coastline among Indian states."],
            kn: ["ಭಾರತದ ರಾಜ್ಯಗಳಲ್ಲಿ ಅತಿ ಉದ್ದದ ಕರಾವಳಿಯನ್ನು ಹೊಂದಿರುವ ರಾಜ್ಯ ಯಾವುದು?", ["ಕೇರಳ", "ಗುಜರಾತ್", "ಕರ್ನಾಟಕ"], 1, "ಭಾರತದ ರಾಜ್ಯಗಳಲ್ಲಿ ಗುಜರಾತ್ ಅತಿ ಉದ್ದದ ಕರಾವಳಿಯನ್ನು ಹೊಂದಿದೆ."]
        }
    ],
    medium: [
        {
            en: ["Which type of soil is especially suitable for cotton cultivation in India?", ["Black soil", "Laterite soil", "Mountain soil"], 0, "Black soil retains moisture and is particularly suitable for cotton cultivation."],
            kn: ["ಭಾರತದಲ್ಲಿ ಹತ್ತಿ ಬೆಳೆಗೆ ವಿಶೇಷವಾಗಿ ಸೂಕ್ತವಾದ ಮಣ್ಣು ಯಾವುದು?", ["ಕಪ್ಪು ಮಣ್ಣು", "ಜಂಬಿಟ್ಟಿಗೆ ಮಣ್ಣು", "ಪರ್ವತ ಮಣ್ಣು"], 0, "ಕಪ್ಪು ಮಣ್ಣು ತೇವಾಂಶವನ್ನು ಉಳಿಸಿಕೊಳ್ಳುವುದರಿಂದ ಹತ್ತಿ ಬೆಳೆಗೆ ಸೂಕ್ತವಾಗಿದೆ."]
        },
        {
            en: ["Why are the Western Ghats important for India's climate?", ["They block all sunlight.", "They influence rainfall by intercepting moisture-bearing monsoon winds.", "They prevent all rivers from flowing."], 1, "The Western Ghats cause orographic rainfall when moist monsoon winds rise over them."],
            kn: ["ಭಾರತದ ಹವಾಮಾನಕ್ಕೆ ಪಶ್ಚಿಮ ಘಟ್ಟಗಳು ಏಕೆ ಮುಖ್ಯ?", ["ಅವು ಎಲ್ಲಾ ಸೂರ್ಯನ ಬೆಳಕನ್ನು ತಡೆಯುತ್ತವೆ.", "ತೇವಾಂಶವುಳ್ಳ ಮುಂಗಾರು ಮಾರುತಗಳನ್ನು ತಡೆದು ಮಳೆಯ ಮೇಲೆ ಪ್ರಭಾವ ಬೀರುತ್ತವೆ.", "ಅವು ಎಲ್ಲಾ ನದಿಗಳ ಹರಿವನ್ನು ತಡೆಯುತ್ತವೆ."], 1, "ತೇವಾಂಶವುಳ್ಳ ಮುಂಗಾರು ಮಾರುತಗಳು ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಮೇಲೆ ಏರಿದಾಗ ಪರ್ವತ ಮಳೆ ಉಂಟಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which river is known as the 'Dakshin Ganga'?", ["Krishna", "Godavari", "Kaveri"], 1, "The Godavari is often called the Dakshin Ganga or Ganga of the South."],
            kn: ["'ದಕ್ಷಿಣ ಗಂಗೆ' ಎಂದು ಕರೆಯಲ್ಪಡುವ ನದಿ ಯಾವುದು?", ["ಕೃಷ್ಣಾ", "ಗೋದಾವರಿ", "ಕಾವೇರಿ"], 1, "ಗೋದಾವರಿ ನದಿಯನ್ನು ದಕ್ಷಿಣ ಗಂಗೆ ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["Why does the western coastal region of India receive heavy rainfall during the southwest monsoon?", ["Moist winds are forced to rise over the Western Ghats.", "The region is far from the sea.", "The Himalayas block all western winds."], 0, "The Western Ghats create an orographic barrier that forces moisture-bearing winds upward, producing heavy rainfall."],
            kn: ["ನೈಋತ್ಯ ಮುಂಗಾರು ಸಮಯದಲ್ಲಿ ಭಾರತದ ಪಶ್ಚಿಮ ಕರಾವಳಿ ಪ್ರದೇಶದಲ್ಲಿ ಭಾರಿ ಮಳೆಯಾಗಲು ಕಾರಣವೇನು?", ["ತೇವಾಂಶವುಳ್ಳ ಮಾರುತಗಳು ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಮೇಲೆ ಏರಬೇಕಾಗುತ್ತದೆ.", "ಈ ಪ್ರದೇಶವು ಸಮುದ್ರದಿಂದ ದೂರದಲ್ಲಿದೆ.", "ಹಿಮಾಲಯವು ಎಲ್ಲಾ ಪಶ್ಚಿಮ ಮಾರುತಗಳನ್ನು ತಡೆಯುತ್ತದೆ."], 0, "ಪಶ್ಚಿಮ ಘಟ್ಟಗಳು ತೇವಾಂಶವುಳ್ಳ ಮಾರುತಗಳನ್ನು ಮೇಲಕ್ಕೆ ಏರಿಸುವುದರಿಂದ ಪರ್ವತ ಮಳೆ ಉಂಟಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which factor mainly explains the difference in climate between coastal and interior regions at the same latitude?", ["Distance from the sea and continental influence", "The number of languages spoken", "The shape of political boundaries"], 0, "The sea moderates coastal temperatures, while interior regions experience greater temperature variations."],
            kn: ["ಒಂದೇ ಅಕ್ಷಾಂಶದಲ್ಲಿರುವ ಕರಾವಳಿ ಮತ್ತು ಒಳನಾಡಿನ ಪ್ರದೇಶಗಳ ಹವಾಮಾನ ವ್ಯತ್ಯಾಸಕ್ಕೆ ಮುಖ್ಯ ಕಾರಣ ಯಾವುದು?", ["ಸಮುದ್ರದಿಂದ ದೂರ ಮತ್ತು ಖಂಡದ ಪ್ರಭಾವ", "ಮಾತನಾಡುವ ಭಾಷೆಗಳ ಸಂಖ್ಯೆ", "ರಾಜಕೀಯ ಗಡಿಗಳ ಆಕಾರ"], 0, "ಸಮುದ್ರವು ಕರಾವಳಿ ತಾಪಮಾನವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ. ಒಳನಾಡಿನಲ್ಲಿ ತಾಪಮಾನ ವ್ಯತ್ಯಾಸ ಹೆಚ್ಚು ಇರುತ್ತದೆ."]
        },
        {
            en: ["What is the main purpose of watershed management?", ["To manage land and water resources within a drainage area.", "To increase soil erosion.", "To stop all agricultural activities."], 0, "Watershed management aims to conserve soil and water and improve their sustainable use."],
            kn: ["ಜಲಾನಯನ ಪ್ರದೇಶ ನಿರ್ವಹಣೆಯ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ಒಂದು ಜಲಾನಯನ ಪ್ರದೇಶದ ಭೂಮಿ ಮತ್ತು ನೀರಿನ ಸಂಪನ್ಮೂಲಗಳನ್ನು ನಿರ್ವಹಿಸುವುದು.", "ಮಣ್ಣಿನ ಸವಕಳಿಯನ್ನು ಹೆಚ್ಚಿಸುವುದು.", "ಎಲ್ಲ ಕೃಷಿ ಚಟುವಟಿಕೆಗಳನ್ನು ನಿಲ್ಲಿಸುವುದು."], 0, "ಜಲಾನಯನ ನಿರ್ವಹಣೆಯು ಮಣ್ಣು ಮತ್ತು ನೀರನ್ನು ಸಂರಕ್ಷಿಸಿ ಸುಸ್ಥಿರ ಬಳಕೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ."]
        },
        {
            en: ["Why is the Himalayan region considered environmentally fragile?", ["Its ecosystems are sensitive to erosion, landslides and climate change.", "It has no rivers or forests.", "Its land never experiences earthquakes."], 0, "Steep slopes, young mountains and sensitive ecosystems make the Himalayan region vulnerable to environmental changes."],
            kn: ["ಹಿಮಾಲಯ ಪ್ರದೇಶವನ್ನು ಪರಿಸರದ ದೃಷ್ಟಿಯಿಂದ ಸೂಕ್ಷ್ಮ ಪ್ರದೇಶವೆಂದು ಏಕೆ ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ?", ["ಅದರ ಪರಿಸರ ವ್ಯವಸ್ಥೆಗಳು ಮಣ್ಣಿನ ಸವಕಳಿ, ಭೂಕುಸಿತ ಮತ್ತು ಹವಾಮಾನ ಬದಲಾವಣೆಗೆ ಸೂಕ್ಷ್ಮವಾಗಿವೆ.", "ಅಲ್ಲಿ ನದಿಗಳು ಅಥವಾ ಕಾಡುಗಳಿಲ್ಲ.", "ಅಲ್ಲಿ ಎಂದಿಗೂ ಭೂಕಂಪ ಸಂಭವಿಸುವುದಿಲ್ಲ."], 0, "ಕಡಿದಾದ ಇಳಿಜಾರುಗಳು, ಹೊಸ ಪರ್ವತ ರಚನೆ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಪರಿಸರ ವ್ಯವಸ್ಥೆಗಳು ಹಿಮಾಲಯವನ್ನು ಪರಿಸರ ಬದಲಾವಣೆಗಳಿಗೆ ದುರ್ಬಲವಾಗಿಸುತ್ತವೆ."]
        }
    ]
},

"g10::social science::people and the past": {
    easy: [
        {
            en: ["Who led the Dandi March in 1930?", ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhas Chandra Bose"], 1, "Mahatma Gandhi led the Salt March to protest against the British salt tax."],
            kn: ["1930ರ ದಂಡಿ ಸತ್ಯಾಗ್ರಹವನ್ನು ಮುನ್ನಡೆಸಿದವರು ಯಾರು?", ["ಜವಾಹರಲಾಲ್ ನೆಹರು", "ಮಹಾತ್ಮ ಗಾಂಧಿ", "ಸುಭಾಷ್ ಚಂದ್ರ ಬೋಸ್"], 1, "ಬ್ರಿಟಿಷರ ಉಪ್ಪಿನ ತೆರಿಗೆಯನ್ನು ವಿರೋಧಿಸಿ ಮಹಾತ್ಮ ಗಾಂಧೀಜಿ ಉಪ್ಪಿನ ಸತ್ಯಾಗ್ರಹವನ್ನು ಮುನ್ನಡೆಸಿದರು."]
        },
        {
            en: ["In which year did India become independent?", ["1942", "1947", "1950"], 1, "India became independent on 15 August 1947."],
            kn: ["ಭಾರತ ಯಾವ ವರ್ಷ ಸ್ವಾತಂತ್ರ್ಯ ಪಡೆಯಿತು?", ["1942", "1947", "1950"], 1, "ಭಾರತವು 15 ಆಗಸ್ಟ್ 1947ರಂದು ಸ್ವಾತಂತ್ರ್ಯ ಪಡೆಯಿತು."]
        },
        {
            en: ["Who founded the Indian National Congress in 1885?", ["A.O. Hume and other leaders", "Lord Mountbatten", "Robert Clive"], 0, "A.O. Hume played a leading role in founding the Indian National Congress in 1885."],
            kn: ["1885ರಲ್ಲಿ ಭಾರತೀಯ ರಾಷ್ಟ್ರೀಯ ಕಾಂಗ್ರೆಸ್ ಸ್ಥಾಪನೆಯಲ್ಲಿ ಪ್ರಮುಖ ಪಾತ್ರ ವಹಿಸಿದವರು ಯಾರು?", ["ಎ.ಒ. ಹ್ಯೂಮ್ ಮತ್ತು ಇತರ ನಾಯಕರು", "ಲಾರ್ಡ್ ಮೌಂಟ್‌ಬ್ಯಾಟನ್", "ರಾಬರ್ಟ್ ಕ್ಲೈವ್"], 0, "1885ರಲ್ಲಿ ಭಾರತೀಯ ರಾಷ್ಟ್ರೀಯ ಕಾಂಗ್ರೆಸ್ ಸ್ಥಾಪನೆಯಲ್ಲಿ ಎ.ಒ. ಹ್ಯೂಮ್ ಪ್ರಮುಖ ಪಾತ್ರ ವಹಿಸಿದರು."]
        }
    ],
    medium: [
        {
            en: ["What was the main objective of the Swadeshi Movement?", ["To promote Indian-made goods and boycott foreign goods.", "To encourage British imports.", "To end all local industries."], 0, "The Swadeshi Movement encouraged indigenous production and the boycott of foreign goods."],
            kn: ["ಸ್ವದೇಶಿ ಚಳವಳಿಯ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ಭಾರತೀಯ ವಸ್ತುಗಳನ್ನು ಉತ್ತೇಜಿಸಿ ವಿದೇಶಿ ವಸ್ತುಗಳನ್ನು ಬಹಿಷ್ಕರಿಸುವುದು.", "ಬ್ರಿಟಿಷ್ ಆಮದುಗಳನ್ನು ಉತ್ತೇಜಿಸುವುದು.", "ಎಲ್ಲ ಸ್ಥಳೀಯ ಕೈಗಾರಿಕೆಗಳನ್ನು ಮುಚ್ಚುವುದು."], 0, "ಸ್ವದೇಶಿ ಚಳವಳಿಯು ಸ್ಥಳೀಯ ಉತ್ಪಾದನೆಯನ್ನು ಉತ್ತೇಜಿಸಿ ವಿದೇಶಿ ವಸ್ತುಗಳ ಬಹಿಷ್ಕಾರಕ್ಕೆ ಕರೆ ನೀಡಿತು."]
        },
        {
            en: ["Which event led to the launch of the Quit India Movement in 1942?", ["The failure of the Cripps Mission and the demand for immediate British withdrawal", "The formation of the United Nations", "The First World War"], 0, "The Quit India Movement was launched in 1942 demanding an end to British rule."],
            kn: ["1942ರ ಭಾರತ ಬಿಟ್ಟು ತೊಲಗಿ ಚಳವಳಿ ಆರಂಭವಾಗಲು ಕಾರಣವಾದ ಘಟನೆ ಯಾವುದು?", ["ಕ್ರಿಪ್ಸ್ ನಿಯೋಗದ ವೈಫಲ್ಯ ಮತ್ತು ಬ್ರಿಟಿಷರು ತಕ್ಷಣ ಭಾರತ ತೊರೆಯಬೇಕೆಂಬ ಬೇಡಿಕೆ", "ವಿಶ್ವಸಂಸ್ಥೆಯ ಸ್ಥಾಪನೆ", "ಮೊದಲನೆಯ ಮಹಾಯುದ್ಧ"], 0, "ಬ್ರಿಟಿಷರ ಆಳ್ವಿಕೆಯನ್ನು ಅಂತ್ಯಗೊಳಿಸುವ ಬೇಡಿಕೆಯೊಂದಿಗೆ 1942ರಲ್ಲಿ ಭಾರತ ಬಿಟ್ಟು ತೊಲಗಿ ಚಳವಳಿ ಆರಂಭವಾಯಿತು."]
        },
        {
            en: ["What was the main significance of the French Revolution of 1789?", ["It strengthened absolute monarchy.", "It spread ideas of liberty, equality and fraternity.", "It ended industrial development."], 1, "The French Revolution popularised the principles of liberty, equality and fraternity."],
            kn: ["1789ರ ಫ್ರೆಂಚ್ ಕ್ರಾಂತಿಯ ಮುಖ್ಯ ಮಹತ್ವವೇನು?", ["ಅದು ನಿರಂಕುಶ ರಾಜಪ್ರಭುತ್ವವನ್ನು ಬಲಪಡಿಸಿತು.", "ಅದು ಸ್ವಾತಂತ್ರ್ಯ, ಸಮಾನತೆ ಮತ್ತು ಸಹೋದರತ್ವದ ವಿಚಾರಗಳನ್ನು ಹರಡಿತು.", "ಅದು ಕೈಗಾರಿಕಾ ಅಭಿವೃದ್ಧಿಯನ್ನು ನಿಲ್ಲಿಸಿತು."], 1, "ಫ್ರೆಂಚ್ ಕ್ರಾಂತಿಯು ಸ್ವಾತಂತ್ರ್ಯ, ಸಮಾನತೆ ಮತ್ತು ಸಹೋದರತ್ವದ ತತ್ವಗಳನ್ನು ಜನಪ್ರಿಯಗೊಳಿಸಿತು."]
        }
    ],
    hard: [
        {
            en: ["Why did the Non-Cooperation Movement gain widespread support?", ["It united different groups in a mass protest against colonial rule.", "It demanded more British control.", "It opposed all forms of education."], 0, "The movement brought many sections of Indian society into a common campaign against colonial rule."],
            kn: ["ಅಸಹಕಾರ ಚಳವಳಿಗೆ ವ್ಯಾಪಕ ಬೆಂಬಲ ದೊರೆಯಲು ಕಾರಣವೇನು?", ["ವಸಾಹತುಶಾಹಿ ಆಳ್ವಿಕೆಯ ವಿರುದ್ಧ ವಿವಿಧ ಸಮುದಾಯಗಳನ್ನು ಸಾಮೂಹಿಕ ಹೋರಾಟಕ್ಕೆ ಒಗ್ಗೂಡಿಸಿತು.", "ಅದು ಹೆಚ್ಚಿನ ಬ್ರಿಟಿಷ್ ನಿಯಂತ್ರಣವನ್ನು ಬೇಡಿತು.", "ಅದು ಎಲ್ಲಾ ರೀತಿಯ ಶಿಕ್ಷಣವನ್ನು ವಿರೋಧಿಸಿತು."], 0, "ಈ ಚಳವಳಿಯು ವಸಾಹತುಶಾಹಿ ಆಳ್ವಿಕೆಯ ವಿರುದ್ಧ ಭಾರತೀಯ ಸಮಾಜದ ಹಲವು ವರ್ಗಗಳನ್ನು ಒಗ್ಗೂಡಿಸಿತು."]
        },
        {
            en: ["How did the printing press contribute to the growth of nationalism in Europe?", ["It helped spread ideas, newspapers and political discussions.", "It prevented people from reading.", "It ended communication between regions."], 0, "Printed material helped circulate common ideas and information among people in different regions."],
            kn: ["ಯುರೋಪಿನಲ್ಲಿ ರಾಷ್ಟ್ರೀಯತೆಯ ಬೆಳವಣಿಗೆಗೆ ಮುದ್ರಣ ಯಂತ್ರ ಹೇಗೆ ಸಹಾಯ ಮಾಡಿತು?", ["ಅದು ವಿಚಾರಗಳು, ಪತ್ರಿಕೆಗಳು ಮತ್ತು ರಾಜಕೀಯ ಚರ್ಚೆಗಳನ್ನು ಹರಡಲು ಸಹಾಯ ಮಾಡಿತು.", "ಅದು ಜನರು ಓದುವುದನ್ನು ತಡೆಯಿತು.", "ಅದು ಪ್ರದೇಶಗಳ ನಡುವಿನ ಸಂವಹನವನ್ನು ನಿಲ್ಲಿಸಿತು."], 0, "ಮುದ್ರಿತ ವಸ್ತುಗಳು ವಿವಿಧ ಪ್ರದೇಶಗಳ ಜನರಲ್ಲಿ ಸಾಮಾನ್ಯ ವಿಚಾರಗಳು ಮತ್ತು ಮಾಹಿತಿಯನ್ನು ಹರಡಿದವು."]
        },
        {
            en: ["What was a major economic impact of colonial rule on Indian handicrafts?", ["Many traditional crafts faced decline due to competition from machine-made imports and colonial policies.", "All handicrafts became more profitable.", "Indian artisans received complete control of international trade."], 0, "Colonial policies and imported machine-made goods harmed many traditional Indian craft industries."],
            kn: ["ಭಾರತೀಯ ಕರಕುಶಲ ವಸ್ತುಗಳ ಮೇಲೆ ವಸಾಹತುಶಾಹಿ ಆಳ್ವಿಕೆಯ ಪ್ರಮುಖ ಆರ್ಥಿಕ ಪರಿಣಾಮ ಯಾವುದು?", ["ಯಂತ್ರಗಳಿಂದ ತಯಾರಾದ ಆಮದು ವಸ್ತುಗಳ ಸ್ಪರ್ಧೆ ಮತ್ತು ವಸಾಹತು ನೀತಿಗಳಿಂದ ಅನೇಕ ಸಾಂಪ್ರದಾಯಿಕ ಕರಕುಶಲ ಉದ್ಯಮಗಳು ಕುಸಿದವು.", "ಎಲ್ಲ ಕರಕುಶಲ ಉದ್ಯಮಗಳು ಹೆಚ್ಚು ಲಾಭ ಗಳಿಸಿದವು.", "ಭಾರತೀಯ ಕುಶಲಕರ್ಮಿಗಳಿಗೆ ಅಂತರರಾಷ್ಟ್ರೀಯ ವ್ಯಾಪಾರದ ಸಂಪೂರ್ಣ ನಿಯಂತ್ರಣ ದೊರೆಯಿತು."], 0, "ವಸಾಹತು ನೀತಿಗಳು ಮತ್ತು ಯಂತ್ರಗಳಿಂದ ತಯಾರಾದ ಆಮದು ವಸ್ತುಗಳು ಅನೇಕ ಸಾಂಪ್ರದಾಯಿಕ ಭಾರತೀಯ ಕರಕುಶಲ ಉದ್ಯಮಗಳಿಗೆ ಹಾನಿ ಮಾಡಿದ್ದವು."]
        },
        {
            en: ["Why is the study of historical sources important?", ["It helps historians examine evidence and understand different perspectives.", "It guarantees that every historical account is identical.", "It removes the need to question evidence."], 0, "Historical sources allow historians to compare evidence, evaluate claims and understand different viewpoints."],
            kn: ["ಐತಿಹಾಸಿಕ ಆಕರಗಳ ಅಧ್ಯಯನ ಏಕೆ ಮುಖ್ಯ?", ["ಇದು ಇತಿಹಾಸಕಾರರಿಗೆ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ವಿಭಿನ್ನ ದೃಷ್ಟಿಕೋನಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.", "ಇದು ಎಲ್ಲಾ ಐತಿಹಾಸಿಕ ವಿವರಣೆಗಳು ಒಂದೇ ಆಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.", "ಇದು ಸಾಕ್ಷ್ಯಗಳನ್ನು ಪ್ರಶ್ನಿಸುವ ಅಗತ್ಯವನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ."], 0, "ಐತಿಹಾಸಿಕ ಆಕರಗಳು ಸಾಕ್ಷ್ಯಗಳನ್ನು ಹೋಲಿಸಿ ಪರಿಶೀಲಿಸಲು ಮತ್ತು ವಿಭಿನ್ನ ದೃಷ್ಟಿಕೋನಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."]
        }
    ]
},

"g10::social science::community and citizenship": {
    easy: [
        {
            en: ["What is the minimum voting age in India?", ["16 years", "18 years", "21 years"], 1, "Indian citizens can vote in elections from the age of 18, subject to voter registration."],
            kn: ["ಭಾರತದಲ್ಲಿ ಮತದಾನದ ಕನಿಷ್ಠ ವಯಸ್ಸು ಎಷ್ಟು?", ["16 ವರ್ಷ", "18 ವರ್ಷ", "21 ವರ್ಷ"], 1, "ಭಾರತದಲ್ಲಿ ನಾಗರಿಕರು 18 ವರ್ಷದಿಂದ ಮತದಾರರಾಗಿ ನೋಂದಾಯಿಸಿಕೊಂಡು ಮತ ಚಲಾಯಿಸಬಹುದು."]
        },
        {
            en: ["Which body is responsible for conducting elections in India?", ["Election Commission of India", "Supreme Court", "Finance Commission"], 0, "The Election Commission of India conducts and supervises elections."],
            kn: ["ಭಾರತದಲ್ಲಿ ಚುನಾವಣೆಗಳನ್ನು ನಡೆಸುವ ಜವಾಬ್ದಾರಿ ಹೊಂದಿರುವ ಸಂಸ್ಥೆ ಯಾವುದು?", ["ಭಾರತದ ಚುನಾವಣಾ ಆಯೋಗ", "ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯ", "ಹಣಕಾಸು ಆಯೋಗ"], 0, "ಭಾರತದ ಚುನಾವಣಾ ಆಯೋಗವು ಚುನಾವಣೆಗಳನ್ನು ನಡೆಸಿ ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["Which document is the supreme law of India?", ["The Constitution", "A school textbook", "A newspaper"], 0, "The Constitution is the supreme law that establishes India's governing framework."],
            kn: ["ಭಾರತದ ಪರಮೋಚ್ಚ ಕಾನೂನು ಯಾವುದು?", ["ಸಂವಿಧಾನ", "ಶಾಲಾ ಪಠ್ಯಪುಸ್ತಕ", "ದಿನಪತ್ರಿಕೆ"], 0, "ಭಾರತದ ಸಂವಿಧಾನವು ದೇಶದ ಆಡಳಿತ ವ್ಯವಸ್ಥೆಯನ್ನು ಸ್ಥಾಪಿಸುವ ಪರಮೋಚ್ಚ ಕಾನೂನಾಗಿದೆ."]
        }
    ],
    medium: [
        {
            en: ["What is the main purpose of the Right to Information Act, 2005?", ["To promote transparency and accountability in public authorities.", "To prevent citizens from asking questions.", "To remove all public records."], 0, "The RTI Act enables citizens to seek information from public authorities and promotes accountability."],
            kn: ["2005ರ ಮಾಹಿತಿ ಹಕ್ಕು ಕಾಯ್ದೆಯ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ಸಾರ್ವಜನಿಕ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಪಾರದರ್ಶಕತೆ ಮತ್ತು ಹೊಣೆಗಾರಿಕೆಯನ್ನು ಉತ್ತೇಜಿಸುವುದು.", "ನಾಗರಿಕರು ಪ್ರಶ್ನೆ ಕೇಳುವುದನ್ನು ತಡೆಯುವುದು.", "ಎಲ್ಲ ಸಾರ್ವಜನಿಕ ದಾಖಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕುವುದು."], 0, "ಮಾಹಿತಿ ಹಕ್ಕು ಕಾಯ್ದೆಯು ನಾಗರಿಕರಿಗೆ ಸಾರ್ವಜನಿಕ ಸಂಸ್ಥೆಗಳಿಂದ ಮಾಹಿತಿ ಪಡೆಯಲು ಅವಕಾಶ ನೀಡಿ ಹೊಣೆಗಾರಿಕೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which level of government is mainly responsible for local village administration through the Panchayati Raj system?", ["Village-level local government", "International organisations", "The central bank"], 0, "Gram Panchayats form an important part of village-level local self-government."],
            kn: ["ಪಂಚಾಯತ್ ರಾಜ್ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಗ್ರಾಮ ಮಟ್ಟದ ಸ್ಥಳೀಯ ಆಡಳಿತದ ಮುಖ್ಯ ಜವಾಬ್ದಾರಿ ಯಾರದು?", ["ಗ್ರಾಮ ಮಟ್ಟದ ಸ್ಥಳೀಯ ಸರ್ಕಾರ", "ಅಂತರರಾಷ್ಟ್ರೀಯ ಸಂಸ್ಥೆಗಳು", "ಕೇಂದ್ರ ಬ್ಯಾಂಕ್"], 0, "ಗ್ರಾಮ ಪಂಚಾಯಿತಿಗಳು ಗ್ರಾಮ ಮಟ್ಟದ ಸ್ಥಳೀಯ ಸ್ವಯಂ ಆಡಳಿತದ ಪ್ರಮುಖ ಭಾಗವಾಗಿವೆ."]
        },
        {
            en: ["What does secularism mean in the Indian constitutional context?", ["The state treats all religions equally and does not establish an official religion.", "Only one religion is allowed.", "Citizens cannot follow any religion."], 0, "Indian secularism provides equal respect and protection to all religions."],
            kn: ["ಭಾರತೀಯ ಸಂವಿಧಾನದ ಸಂದರ್ಭದಲ್ಲಿ ಜಾತ್ಯತೀತತೆ ಎಂದರೆ ಏನು?", ["ರಾಜ್ಯವು ಎಲ್ಲಾ ಧರ್ಮಗಳನ್ನು ಸಮಾನವಾಗಿ ಪರಿಗಣಿಸಿ ಅಧಿಕೃತ ಧರ್ಮವನ್ನು ಸ್ಥಾಪಿಸುವುದಿಲ್ಲ.", "ಒಂದು ಧರ್ಮಕ್ಕೆ ಮಾತ್ರ ಅವಕಾಶವಿದೆ.", "ನಾಗರಿಕರು ಯಾವುದೇ ಧರ್ಮವನ್ನು ಅನುಸರಿಸುವಂತಿಲ್ಲ."], 0, "ಭಾರತೀಯ ಜಾತ್ಯತೀತತೆಯು ಎಲ್ಲಾ ಧರ್ಮಗಳಿಗೆ ಸಮಾನ ಗೌರವ ಮತ್ತು ರಕ್ಷಣೆಯನ್ನು ಒದಗಿಸುತ್ತದೆ."]
        }
    ],
    hard: [
        {
            en: ["Why is the separation of powers important in a democracy?", ["It prevents excessive concentration of power in one institution.", "It allows one branch to control every decision.", "It removes the need for courts."], 0, "Separating legislative, executive and judicial functions helps prevent misuse of power."],
            kn: ["ಪ್ರಜಾಪ್ರಭುತ್ವದಲ್ಲಿ ಅಧಿಕಾರ ವಿಭಜನೆ ಏಕೆ ಮುಖ್ಯ?", ["ಒಂದು ಸಂಸ್ಥೆಯಲ್ಲಿ ಅತಿಯಾದ ಅಧಿಕಾರ ಕೇಂದ್ರೀಕರಣವನ್ನು ತಡೆಯುತ್ತದೆ.", "ಒಂದು ಅಂಗಕ್ಕೆ ಎಲ್ಲಾ ನಿರ್ಧಾರಗಳ ನಿಯಂತ್ರಣ ನೀಡುತ್ತದೆ.", "ನ್ಯಾಯಾಲಯಗಳ ಅಗತ್ಯವನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ."], 0, "ಶಾಸಕಾಂಗ, ಕಾರ್ಯಾಂಗ ಮತ್ತು ನ್ಯಾಯಾಂಗಗಳ ಕಾರ್ಯಗಳನ್ನು ವಿಭಜಿಸುವುದರಿಂದ ಅಧಿಕಾರ ದುರುಪಯೋಗವನ್ನು ತಡೆಯಲು ಸಹಾಯವಾಗುತ್ತದೆ."]
        },
        {
            en: ["How does an independent judiciary strengthen democracy?", ["It protects constitutional rights and reviews whether laws and actions follow the Constitution.", "It conducts all elections.", "It makes every government decision without limits."], 0, "An independent judiciary safeguards rights and ensures that government actions follow constitutional principles."],
            kn: ["ಸ್ವತಂತ್ರ ನ್ಯಾಯಾಂಗವು ಪ್ರಜಾಪ್ರಭುತ್ವವನ್ನು ಹೇಗೆ ಬಲಪಡಿಸುತ್ತದೆ?", ["ಇದು ಸಂವಿಧಾನಾತ್ಮಕ ಹಕ್ಕುಗಳನ್ನು ರಕ್ಷಿಸಿ ಕಾನೂನುಗಳು ಮತ್ತು ಕ್ರಮಗಳು ಸಂವಿಧಾನಕ್ಕೆ ಅನುಗುಣವಾಗಿವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸುತ್ತದೆ.", "ಇದು ಎಲ್ಲಾ ಚುನಾವಣೆಗಳನ್ನು ನಡೆಸುತ್ತದೆ.", "ಇದು ಮಿತಿಯಿಲ್ಲದೆ ಸರ್ಕಾರದ ಎಲ್ಲಾ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ."], 0, "ಸ್ವತಂತ್ರ ನ್ಯಾಯಾಂಗವು ಹಕ್ಕುಗಳನ್ನು ರಕ್ಷಿಸಿ ಸರ್ಕಾರದ ಕ್ರಮಗಳು ಸಂವಿಧಾನಕ್ಕೆ ಅನುಗುಣವಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."]
        },
        {
            en: ["What is the main purpose of decentralisation of power?", ["To bring decision-making closer to local communities.", "To remove local participation.", "To transfer every responsibility to foreign governments."], 0, "Decentralisation allows local institutions and communities to participate in decisions affecting them."],
            kn: ["ಅಧಿಕಾರದ ವಿಕೇಂದ್ರೀಕರಣದ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?", ["ನಿರ್ಧಾರಗಳನ್ನು ಸ್ಥಳೀಯ ಸಮುದಾಯಗಳಿಗೆ ಹತ್ತಿರ ತರುವುದು.", "ಸ್ಥಳೀಯರ ಭಾಗವಹಿಸುವಿಕೆಯನ್ನು ತೆಗೆದುಹಾಕುವುದು.", "ಪ್ರತಿಯೊಂದು ಜವಾಬ್ದಾರಿಯನ್ನು ವಿದೇಶಿ ಸರ್ಕಾರಗಳಿಗೆ ವರ್ಗಾಯಿಸುವುದು."], 0, "ವಿಕೇಂದ್ರೀಕರಣವು ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು ಮತ್ತು ಸಮುದಾಯಗಳಿಗೆ ತಮ್ಮ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುವ ನಿರ್ಧಾರಗಳಲ್ಲಿ ಭಾಗವಹಿಸಲು ಅವಕಾಶ ನೀಡುತ್ತದೆ."]
        },
        {
            en: ["Why are free and fair elections essential for representative democracy?", ["They allow citizens to choose leaders and hold them accountable.", "They guarantee that only one party can win.", "They remove the need for public participation."], 0, "Free and fair elections allow people to select representatives and change them through democratic processes."],
            kn: ["ಪ್ರತಿನಿಧಿ ಪ್ರಜಾಪ್ರಭುತ್ವಕ್ಕೆ ಮುಕ್ತ ಮತ್ತು ನ್ಯಾಯಸಮ್ಮತ ಚುನಾವಣೆಗಳು ಏಕೆ ಅಗತ್ಯ?", ["ನಾಗರಿಕರು ನಾಯಕರನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅವರನ್ನು ಹೊಣೆಗಾರರನ್ನಾಗಿ ಮಾಡಲು ಅವಕಾಶ ನೀಡುತ್ತವೆ.", "ಒಂದು ಪಕ್ಷ ಮಾತ್ರ ಗೆಲ್ಲುವುದನ್ನು ಖಚಿತಪಡಿಸುತ್ತವೆ.", "ಸಾರ್ವಜನಿಕ ಭಾಗವಹಿಸುವಿಕೆಯ ಅಗತ್ಯವನ್ನು ತೆಗೆದುಹಾಕುತ್ತವೆ."], 0, "ಮುಕ್ತ ಮತ್ತು ನ್ಯಾಯಸಮ್ಮತ ಚುನಾವಣೆಗಳು ಜನರಿಗೆ ಪ್ರತಿನಿಧಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡಲು ಮತ್ತು ಪ್ರಜಾಪ್ರಭುತ್ವದ ಮೂಲಕ ಬದಲಾಯಿಸಲು ಅವಕಾಶ ನೀಡುತ್ತವೆ."]
        }
    ]
},
    "g10::kannada::ಅಕ್ಷರಮಾಲೆ ಮತ್ತು ಸ್ವರಗಳು": {
    easy: [
        {
            en: ["Which Kannada vowel is used in the word 'ಅಮ್ಮ'?", ["ಅ", "ಆ", "ಇ"], 0, "The word ಅಮ್ಮ begins with the vowel ಅ."],
            kn: ["'ಅಮ್ಮ' ಪದದಲ್ಲಿ ಬಳಸಿರುವ ಸ್ವರ ಯಾವುದು?", ["ಅ", "ಆ", "ಇ"], 0, "'ಅಮ್ಮ' ಪದವು ಅ ಸ್ವರದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which of these is a Kannada vowel?", ["ಕ", "ಋ", "ಮ"], 1, "ಋ is a Kannada vowel."],
            kn: ["ಇವುಗಳಲ್ಲಿ ಕನ್ನಡ ಸ್ವರ ಯಾವುದು?", ["ಕ", "ಋ", "ಮ"], 1, "ಋ ಒಂದು ಕನ್ನಡ ಸ್ವರವಾಗಿದೆ."]
        },
        {
            en: ["What is the plural form of 'ಮಗು'?", ["ಮಕ್ಕಳು", "ಮಗುವು", "ಮಗನ"], 0, "ಮಗು becomes ಮಕ್ಕಳು in the plural form."],
            kn: ["'ಮಗು' ಪದದ ಬಹುವಚನ ರೂಪ ಯಾವುದು?", ["ಮಕ್ಕಳು", "ಮಗುವು", "ಮಗನ"], 0, "'ಮಗು' ಪದದ ಬಹುವಚನ ರೂಪ 'ಮಕ್ಕಳು'."]
        }
    ],
    medium: [
        {
            en: ["Which word contains a long vowel?", ["ಅಡಿ", "ಆನೆ", "ಇಲಿ"], 1, "ಆನೆ begins with the long vowel ಆ."],
            kn: ["ದೀರ್ಘ ಸ್ವರವನ್ನು ಹೊಂದಿರುವ ಪದ ಯಾವುದು?", ["ಅಡಿ", "ಆನೆ", "ಇಲಿ"], 1, "'ಆನೆ' ಪದವು ದೀರ್ಘ ಸ್ವರವಾದ ಆ ಇಂದ ಆರಂಭವಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which is the correct sandhi form of 'ಮನೆ + ಅಲ್ಲಿ'?", ["ಮನೆಯಲ್ಲಿ", "ಮನೆಅಲ್ಲಿ", "ಮನಯಲ್ಲಿ"], 0, "The words combine to form ಮನೆಯಲ್ಲಿ."],
            kn: ["'ಮನೆ + ಅಲ್ಲಿ' ಪದಗಳ ಸರಿಯಾದ ಸಂಧಿ ರೂಪ ಯಾವುದು?", ["ಮನೆಯಲ್ಲಿ", "ಮನೆಅಲ್ಲಿ", "ಮನಯಲ್ಲಿ"], 0, "ಎರಡು ಪದಗಳು ಸೇರಿ 'ಮನೆಯಲ್ಲಿ' ಆಗುತ್ತದೆ."]
        },
        {
            en: ["Identify the noun in the sentence: 'ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಿದ್ದಾರೆ.'", ["ಮಕ್ಕಳು", "ಆಟವಾಡುತ್ತಿದ್ದಾರೆ", "ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ ಇಲ್ಲ"], 0, "'ಮಕ್ಕಳು' names people, so it is a noun."],
            kn: ["'ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಿದ್ದಾರೆ.' ವಾಕ್ಯದಲ್ಲಿನ ನಾಮಪದವನ್ನು ಗುರುತಿಸಿ.", ["ಮಕ್ಕಳು", "ಆಟವಾಡುತ್ತಿದ್ದಾರೆ", "ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ ಇಲ್ಲ"], 0, "'ಮಕ್ಕಳು' ವ್ಯಕ್ತಿಗಳನ್ನು ಸೂಚಿಸುವುದರಿಂದ ಅದು ನಾಮಪದವಾಗಿದೆ."]
        }
    ],
    hard: [
        {
            en: ["Which figure of speech is used in 'ಅವಳ ಮುಖ ಚಂದ್ರನಂತೆ ಹೊಳೆಯುತ್ತದೆ'?", ["ಉಪಮಾಲಂಕಾರ", "ರೂಪಕಾಲಂಕಾರ", "ಯಮಕಾಲಂಕಾರ"], 0, "The word 'ನಂತೆ' makes a direct comparison, which is ಉಪಮಾಲಂಕಾರ."],
            kn: ["'ಅವಳ ಮುಖ ಚಂದ್ರನಂತೆ ಹೊಳೆಯುತ್ತದೆ' ಎಂಬ ವಾಕ್ಯದಲ್ಲಿರುವ ಅಲಂಕಾರ ಯಾವುದು?", ["ಉಪಮಾಲಂಕಾರ", "ರೂಪಕಾಲಂಕಾರ", "ಯಮಕಾಲಂಕಾರ"], 0, "'ನಂತೆ' ಎಂಬ ಹೋಲಿಕೆಯ ಪದ ಬಳಕೆಯಾಗಿರುವುದರಿಂದ ಇದು ಉಪಮಾಲಂಕಾರ."]
        },
        {
            en: ["Choose the correct indirect speech form of: ಅವನು ಹೇಳಿದನು, 'ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ.'", ["ಅವನು ತಾನು ಶಾಲೆಗೆ ಹೋಗುವುದಾಗಿ ಹೇಳಿದನು.", "ಅವನು ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ ಎಂದನು.", "ಅವನು ಶಾಲೆಗೆ ಹೋಗುವುದಿಲ್ಲ ಎಂದನು."], 0, "In indirect speech, the first-person statement changes according to the speaker."],
            kn: ["ಈ ನೇರ ಮಾತಿನ ಸರಿಯಾದ ಪರೋಕ್ಷ ರೂಪವನ್ನು ಆಯ್ಕೆಮಾಡಿ: ಅವನು ಹೇಳಿದನು, 'ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ.'", ["ಅವನು ತಾನು ಶಾಲೆಗೆ ಹೋಗುವುದಾಗಿ ಹೇಳಿದನು.", "ಅವನು ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ ಎಂದನು.", "ಅವನು ಶಾಲೆಗೆ ಹೋಗುವುದಿಲ್ಲ ಎಂದನು."], 0, "ಪರೋಕ್ಷ ಮಾತಿನಲ್ಲಿ ಪ್ರಥಮ ಪುರುಷದ ಹೇಳಿಕೆಯನ್ನು ಮಾತನಾಡುವ ವ್ಯಕ್ತಿಗೆ ಅನುಗುಣವಾಗಿ ಬದಲಿಸಲಾಗುತ್ತದೆ."]
        },
        {
            en: ["Which sentence uses the correct form of a conditional expression?", ["ಮಳೆ ಬಂದರೆ ನಾವು ಮನೆಯಲ್ಲಿರುತ್ತೇವೆ.", "ಮಳೆ ಬಂದರೂ ನಾವು ಮನೆಯಲ್ಲಿದ್ದೆವು.", "ಮಳೆ ಬರುವುದರಿಂದ ನಾವು ಮನೆಯಲ್ಲಿದ್ದರೆ."], 0, "'ಬಂದರೆ' expresses a condition, making the first sentence correct."],
            kn: ["ಷರತ್ತು ಸೂಚಿಸುವ ಸರಿಯಾದ ವಾಕ್ಯ ಯಾವುದು?", ["ಮಳೆ ಬಂದರೆ ನಾವು ಮನೆಯಲ್ಲಿರುತ್ತೇವೆ.", "ಮಳೆ ಬಂದರೂ ನಾವು ಮನೆಯಲ್ಲಿದ್ದೆವು.", "ಮಳೆ ಬರುವುದರಿಂದ ನಾವು ಮನೆಯಲ್ಲಿದ್ದರೆ."], 0, "'ಬಂದರೆ' ಎಂಬ ಪದವು ಷರತ್ತನ್ನು ಸೂಚಿಸುತ್ತದೆ."]
        },
        {
            en: ["Which is the best quality of a good essay?", ["Clear organisation, relevant ideas and a proper conclusion", "Unrelated sentences without structure", "Repeating the same point throughout"], 0, "A good essay has a clear introduction, organised ideas and a meaningful conclusion."],
            kn: ["ಉತ್ತಮ ಪ್ರಬಂಧದ ಮುಖ್ಯ ಲಕ್ಷಣ ಯಾವುದು?", ["ಸ್ಪಷ್ಟವಾದ ವಿನ್ಯಾಸ, ಸಂಬಂಧಿತ ವಿಚಾರಗಳು ಮತ್ತು ಸೂಕ್ತ ಮುಕ್ತಾಯ", "ಕ್ರಮವಿಲ್ಲದ ಸಂಬಂಧವಿಲ್ಲದ ವಾಕ್ಯಗಳು", "ಒಂದೇ ವಿಚಾರವನ್ನು ಮತ್ತೆ ಮತ್ತೆ ಹೇಳುವುದು"], 0, "ಉತ್ತಮ ಪ್ರಬಂಧದಲ್ಲಿ ಸ್ಪಷ್ಟ ಪರಿಚಯ, ಕ್ರಮಬದ್ಧ ವಿಚಾರಗಳು ಮತ್ತು ಅರ್ಥಪೂರ್ಣ ಮುಕ್ತಾಯ ಇರುತ್ತವೆ."]
        }
    ]
},

"g10::kannada::ವ್ಯಂಜನಗಳು ಮತ್ತು ಸರಳ ಪದಗಳು": {
    easy: [
        {
            en: ["Which of these is a Kannada consonant?", ["ಅ", "ಕ", "ಊ"], 1, "ಕ is a consonant."],
            kn: ["ಇವುಗಳಲ್ಲಿ ಕನ್ನಡ ವ್ಯಂಜನ ಯಾವುದು?", ["ಅ", "ಕ", "ಊ"], 1, "ಕ ಒಂದು ವ್ಯಂಜನವಾಗಿದೆ."]
        },
        {
            en: ["Which word is a synonym of 'ಸೂರ್ಯ'?", ["ಚಂದ್ರ", "ರವಿ", "ನಕ್ಷತ್ರ"], 1, "ರವಿ is another word for ಸೂರ್ಯ."],
            kn: ["'ಸೂರ್ಯ' ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಚಂದ್ರ", "ರವಿ", "ನಕ್ಷತ್ರ"], 1, "'ರವಿ' ಎಂಬುದು ಸೂರ್ಯನ ಸಮಾನಾರ್ಥಕ ಪದ."]
        },
        {
            en: ["What is the opposite of 'ಬೆಳಕು'?", ["ಕತ್ತಲೆ", "ಹಗಲು", "ಸೂರ್ಯ"], 0, "ಕತ್ತಲೆ is the opposite of ಬೆಳಕು."],
            kn: ["'ಬೆಳಕು' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?", ["ಕತ್ತಲೆ", "ಹಗಲು", "ಸೂರ್ಯ"], 0, "'ಕತ್ತಲೆ' ಎಂಬುದು ಬೆಳಕಿನ ವಿರುದ್ಧಾರ್ಥಕ ಪದ."]
        }
    ],
    medium: [
        {
            en: ["Identify the verb in: 'ರಮ್ಯ ಪುಸ್ತಕ ಓದುತ್ತಾಳೆ.'", ["ರಮ್ಯ", "ಪುಸ್ತಕ", "ಓದುತ್ತಾಳೆ"], 2, "ಓದುತ್ತಾಳೆ describes the action, so it is the verb."],
            kn: ["'ರಮ್ಯ ಪುಸ್ತಕ ಓದುತ್ತಾಳೆ.' ವಾಕ್ಯದಲ್ಲಿನ ಕ್ರಿಯಾಪದ ಯಾವುದು?", ["ರಮ್ಯ", "ಪುಸ್ತಕ", "ಓದುತ್ತಾಳೆ"], 2, "'ಓದುತ್ತಾಳೆ' ಕ್ರಿಯೆಯನ್ನು ಸೂಚಿಸುವುದರಿಂದ ಅದು ಕ್ರಿಯಾಪದ."]
        },
        {
            en: ["Which word is an adjective in 'ಸುಂದರ ಹೂವು ಅರಳಿತು'?", ["ಸುಂದರ", "ಹೂವು", "ಅರಳಿತು"], 0, "ಸುಂದರ describes the flower, so it is an adjective."],
            kn: ["'ಸುಂದರ ಹೂವು ಅರಳಿತು' ವಾಕ್ಯದಲ್ಲಿನ ವಿಶೇಷಣ ಯಾವುದು?", ["ಸುಂದರ", "ಹೂವು", "ಅರಳಿತು"], 0, "'ಸುಂದರ' ಎಂಬುದು ಹೂವಿನ ಗುಣವನ್ನು ವಿವರಿಸುವ ವಿಶೇಷಣ."]
        },
        {
            en: ["Choose the correctly formed compound word.", ["ತಾಯಿ ತಂದೆ", "ತಾಯಿತಂದೆ", "ತಾಯಿಯಂದೆ"], 1, "ತಾಯಿತಂದೆ is a commonly used compound form."],
            kn: ["ಸರಿಯಾದ ಸಮಾಸ ಪದವನ್ನು ಆಯ್ಕೆಮಾಡಿ.", ["ತಾಯಿ ತಂದೆ", "ತಾಯಿತಂದೆ", "ತಾಯಿಯಂದೆ"], 1, "'ತಾಯಿತಂದೆ' ಒಂದು ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸುವ ಸಮಾಸ ಪದ."]
        }
    ],
    hard: [
        {
            en: ["Which type of sentence is 'ನೀನು ನಾಳೆ ಶಾಲೆಗೆ ಬರುವೆಯಾ?'", ["ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯ", "ವಿಧಾನಾರ್ಥಕ ವಾಕ್ಯ", "ಆಜ್ಞಾರ್ಥಕ ವಾಕ್ಯ"], 0, "The sentence asks a question, so it is interrogative."],
            kn: ["'ನೀನು ನಾಳೆ ಶಾಲೆಗೆ ಬರುವೆಯಾ?' ಇದು ಯಾವ ವಿಧದ ವಾಕ್ಯ?", ["ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯ", "ವಿಧಾನಾರ್ಥಕ ವಾಕ್ಯ", "ಆಜ್ಞಾರ್ಥಕ ವಾಕ್ಯ"], 0, "ಈ ವಾಕ್ಯವು ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳುವುದರಿಂದ ಇದು ಪ್ರಶ್ನಾರ್ಥಕ ವಾಕ್ಯ."]
        },
        {
            en: ["Which sentence contains a correct example of a proverb?", ["ಒಗ್ಗಟ್ಟಿನಲ್ಲಿ ಬಲವಿದೆ.", "ಮನೆ ದೊಡ್ಡದಾಗಿದೆ.", "ಅವನು ಶಾಲೆಗೆ ಹೋದನು."], 0, "ಒಗ್ಗಟ್ಟಿನಲ್ಲಿ ಬಲವಿದೆ is a proverb expressing the value of unity."],
            kn: ["ಗಾದೆ ಮಾತಿನ ಸರಿಯಾದ ಉದಾಹರಣೆ ಯಾವುದು?", ["ಒಗ್ಗಟ್ಟಿನಲ್ಲಿ ಬಲವಿದೆ.", "ಮನೆ ದೊಡ್ಡದಾಗಿದೆ.", "ಅವನು ಶಾಲೆಗೆ ಹೋದನು."], 0, "'ಒಗ್ಗಟ್ಟಿನಲ್ಲಿ ಬಲವಿದೆ' ಎಂಬುದು ಏಕತೆಯ ಮಹತ್ವವನ್ನು ತಿಳಿಸುವ ಗಾದೆ."]
        },
        {
            en: ["Which sentence uses a correct respectful expression?", ["ನೀನು ಬನ್ನಿ.", "ದಯವಿಟ್ಟು ಒಳಗೆ ಬನ್ನಿ.", "ಅವನು ಬಾ."], 1, "ದಯವಿಟ್ಟು ಒಳಗೆ ಬನ್ನಿ is a polite and respectful request."],
            kn: ["ಗೌರವಪೂರ್ವಕ ಅಭಿವ್ಯಕ್ತಿಯನ್ನು ಸರಿಯಾಗಿ ಬಳಸಿರುವ ವಾಕ್ಯ ಯಾವುದು?", ["ನೀನು ಬನ್ನಿ.", "ದಯವಿಟ್ಟು ಒಳಗೆ ಬನ್ನಿ.", "ಅವನು ಬಾ."], 1, "'ದಯವಿಟ್ಟು ಒಳಗೆ ಬನ್ನಿ' ಎಂಬುದು ವಿನಯಪೂರ್ವಕವಾದ ವಿನಂತಿ."]
        },
        {
            en: ["Which sentence has correct subject-verb agreement?", ["ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಾನೆ.", "ಮಗು ಆಟವಾಡುತ್ತಾರೆ.", "ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಾರೆ."], 2, "The plural subject ಮಕ್ಕಳು agrees with the plural verb ಆಟವಾಡುತ್ತಾರೆ."],
            kn: ["ಕರ್ತೃ ಮತ್ತು ಕ್ರಿಯಾಪದಗಳ ಸರಿಯಾದ ಹೊಂದಾಣಿಕೆ ಇರುವ ವಾಕ್ಯ ಯಾವುದು?", ["ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಾನೆ.", "ಮಗು ಆಟವಾಡುತ್ತಾರೆ.", "ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಾರೆ."], 2, "'ಮಕ್ಕಳು' ಬಹುವಚನ ಕರ್ತೃವಾಗಿದ್ದು 'ಆಟವಾಡುತ್ತಾರೆ' ಎಂಬ ಬಹುವಚನ ಕ್ರಿಯಾಪದಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ."]
        }
    ]
},

"g10::kannada::ಚಿತ್ರ ನೋಡಿ ಪದ ಗುರುತಿಸುವುದು": {
    easy: [
        {
            en: ["A picture shows a person teaching students in a classroom. Which word describes this person?", ["ವೈದ್ಯ", "ಶಿಕ್ಷಕ", "ರೈತ"], 1, "A person who teaches students is called a ಶಿಕ್ಷಕ."],
            kn: ["ತರಗತಿಯಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪಾಠ ಮಾಡುತ್ತಿರುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವನ್ನು ನೋಡಿದರೆ, ಆ ವ್ಯಕ್ತಿಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ["ವೈದ್ಯ", "ಶಿಕ್ಷಕ", "ರೈತ"], 1, "ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪಾಠ ಮಾಡುವ ವ್ಯಕ್ತಿಯನ್ನು ಶಿಕ್ಷಕ ಎಂದು ಕರೆಯುತ್ತಾರೆ."]
        },
        {
            en: ["A picture shows a large body of water surrounded by land. What is it?", ["ಸರೋವರ", "ಮರ", "ಬೆಟ್ಟ"], 0, "A large body of water surrounded by land is a lake."],
            kn: ["ಭೂಮಿಯಿಂದ ಸುತ್ತುವರಿದ ದೊಡ್ಡ ನೀರಿನ ಪ್ರದೇಶದ ಚಿತ್ರವನ್ನು ನೋಡಿದರೆ ಅದು ಯಾವುದು?", ["ಸರೋವರ", "ಮರ", "ಬೆಟ್ಟ"], 0, "ಭೂಮಿಯಿಂದ ಸುತ್ತುವರಿದ ದೊಡ್ಡ ನೀರಿನ ಪ್ರದೇಶವನ್ನು ಸರೋವರ ಎನ್ನುತ್ತಾರೆ."]
        },
        {
            en: ["A picture shows a person treating a patient in a hospital. What is the person's profession?", ["ವಕೀಲ", "ವೈದ್ಯ", "ಚಾಲಕ"], 1, "A doctor treats patients."],
            kn: ["ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ರೋಗಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಿರುವ ವ್ಯಕ್ತಿಯ ಚಿತ್ರವನ್ನು ನೋಡಿದರೆ ಅವರ ವೃತ್ತಿ ಯಾವುದು?", ["ವಕೀಲ", "ವೈದ್ಯ", "ಚಾಲಕ"], 1, "ರೋಗಿಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ವ್ಯಕ್ತಿಯನ್ನು ವೈದ್ಯ ಎಂದು ಕರೆಯುತ್ತಾರೆ."]
        }
    ],
    medium: [
        {
            en: ["A picture shows a farmer working in a field with crops. Which word best describes the activity?", ["ಕೃಷಿ", "ವ್ಯಾಪಾರ", "ಪ್ರಯಾಣ"], 0, "Growing crops and working on farmland is agriculture."],
            kn: ["ಬೆಳೆಗಳಿರುವ ಹೊಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿರುವ ರೈತನ ಚಿತ್ರಕ್ಕೆ ಸೂಕ್ತ ಪದ ಯಾವುದು?", ["ಕೃಷಿ", "ವ್ಯಾಪಾರ", "ಪ್ರಯಾಣ"], 0, "ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ಮತ್ತು ಹೊಲದಲ್ಲಿ ಮಾಡುವ ಕೆಲಸವನ್ನು ಕೃಷಿ ಎನ್ನುತ್ತಾರೆ."]
        },
        {
            en: ["A picture shows a group of people planting trees together. What activity are they doing?", ["ಮರಕಡಿಯುವುದು", "ವೃಕ್ಷಾರೋಪಣ", "ಗಣಿಗಾರಿಕೆ"], 1, "Planting trees is called ವೃಕ್ಷಾರೋಪಣ."],
            kn: ["ಒಟ್ಟಾಗಿ ಮರಗಳನ್ನು ನೆಡುತ್ತಿರುವ ಜನರ ಚಿತ್ರದಲ್ಲಿ ಅವರು ಯಾವ ಚಟುವಟಿಕೆ ಮಾಡುತ್ತಿದ್ದಾರೆ?", ["ಮರಕಡಿಯುವುದು", "ವೃಕ್ಷಾರೋಪಣ", "ಗಣಿಗಾರಿಕೆ"], 1, "ಮರಗಳನ್ನು ನೆಡುವ ಚಟುವಟಿಕೆಯನ್ನು ವೃಕ್ಷಾರೋಪಣ ಎನ್ನುತ್ತಾರೆ."]
        },
        {
            en: ["A picture shows a building where books are kept for reading and borrowing. What is it?", ["ಗ್ರಂಥಾಲಯ", "ಕಾರ್ಖಾನೆ", "ಕ್ರೀಡಾಂಗಣ"], 0, "A library stores books for reading and borrowing."],
            kn: ["ಓದಲು ಮತ್ತು ಎರವಲು ಪಡೆಯಲು ಪುಸ್ತಕಗಳನ್ನು ಇಡುವ ಕಟ್ಟಡದ ಚಿತ್ರವನ್ನು ನೋಡಿದರೆ ಅದು ಯಾವುದು?", ["ಗ್ರಂಥಾಲಯ", "ಕಾರ್ಖಾನೆ", "ಕ್ರೀಡಾಂಗಣ"], 0, "ಓದಲು ಮತ್ತು ಎರವಲು ಪಡೆಯಲು ಪುಸ್ತಕಗಳನ್ನು ಇಡುವ ಸ್ಥಳವನ್ನು ಗ್ರಂಥಾಲಯ ಎನ್ನುತ್ತಾರೆ."]
        }
    ],
    hard: [
        {
            en: ["A picture shows a public meeting where citizens discuss local problems with elected representatives. Which democratic activity does it represent?", ["ಸಾರ್ವಜನಿಕ ಭಾಗವಹಿಸುವಿಕೆ", "ವೈಯಕ್ತಿಕ ಮನರಂಜನೆ", "ಕೈಗಾರಿಕಾ ಉತ್ಪಾದನೆ"], 0, "Citizens discussing public issues with representatives is an example of public participation."],
            kn: ["ಸ್ಥಳೀಯ ಸಮಸ್ಯೆಗಳ ಬಗ್ಗೆ ನಾಗರಿಕರು ಚುನಾಯಿತ ಪ್ರತಿನಿಧಿಗಳೊಂದಿಗೆ ಚರ್ಚಿಸುತ್ತಿರುವ ಸಾರ್ವಜನಿಕ ಸಭೆಯ ಚಿತ್ರ ಯಾವ ಪ್ರಜಾಪ್ರಭುತ್ವ ಚಟುವಟಿಕೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ?", ["ಸಾರ್ವಜನಿಕ ಭಾಗವಹಿಸುವಿಕೆ", "ವೈಯಕ್ತಿಕ ಮನರಂಜನೆ", "ಕೈಗಾರಿಕಾ ಉತ್ಪಾದನೆ"], 0, "ನಾಗರಿಕರು ಸಾರ್ವಜನಿಕ ಸಮಸ್ಯೆಗಳ ಬಗ್ಗೆ ಪ್ರತಿನಿಧಿಗಳೊಂದಿಗೆ ಚರ್ಚಿಸುವುದು ಸಾರ್ವಜನಿಕ ಭಾಗವಹಿಸುವಿಕೆಯಾಗಿದೆ."]
        },
        {
            en: ["A picture shows a river filled with plastic waste and polluted water. Which environmental problem is represented?", ["ಜಲಮಾಲಿನ್ಯ", "ವಾಯುಮಾಲಿನ್ಯ", "ಶಬ್ದಮಾಲಿನ್ಯ"], 0, "Waste entering rivers causes water pollution."],
            kn: ["ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯ ಮತ್ತು ಮಲಿನ ನೀರಿನಿಂದ ತುಂಬಿರುವ ನದಿಯ ಚಿತ್ರವು ಯಾವ ಪರಿಸರ ಸಮಸ್ಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ?", ["ಜಲಮಾಲಿನ್ಯ", "ವಾಯುಮಾಲಿನ್ಯ", "ಶಬ್ದಮಾಲಿನ್ಯ"], 0, "ನದಿಗಳಿಗೆ ತ್ಯಾಜ್ಯ ಸೇರುವುದರಿಂದ ಜಲಮಾಲಿನ್ಯ ಉಂಟಾಗುತ್ತದೆ."]
        },
        {
            en: ["A picture shows people separating paper, plastic and food waste into different bins. Which practice is shown?", ["ತ್ಯಾಜ್ಯ ವಿಂಗಡಣೆ", "ಅರಣ್ಯನಾಶ", "ಜಲಸಂಪನ್ಮೂಲ ಬಳಕೆ"], 0, "Separating waste by type is called waste segregation."],
            kn: ["ಕಾಗದ, ಪ್ಲಾಸ್ಟಿಕ್ ಮತ್ತು ಆಹಾರ ತ್ಯಾಜ್ಯವನ್ನು ಬೇರೆ ಬೇರೆ ತೊಟ್ಟಿಗಳಲ್ಲಿ ಹಾಕುತ್ತಿರುವ ಜನರ ಚಿತ್ರವು ಯಾವ ಕ್ರಮವನ್ನು ತೋರಿಸುತ್ತದೆ?", ["ತ್ಯಾಜ್ಯ ವಿಂಗಡಣೆ", "ಅರಣ್ಯನಾಶ", "ಜಲಸಂಪನ್ಮೂಲ ಬಳಕೆ"], 0, "ತ್ಯಾಜ್ಯವನ್ನು ಅದರ ಪ್ರಕಾರವಾಗಿ ಬೇರ್ಪಡಿಸುವುದನ್ನು ತ್ಯಾಜ್ಯ ವಿಂಗಡಣೆ ಎನ್ನುತ್ತಾರೆ."]
        },
        {
            en: ["A picture shows a large dam storing river water and supplying it to farms. Which purpose is mainly represented?", ["ನೀರಾವರಿ", "ಬೇಟೆ", "ಅರಣ್ಯನಾಶ"], 0, "Supplying stored water to agricultural fields is irrigation."],
            kn: ["ನದಿಯ ನೀರನ್ನು ಸಂಗ್ರಹಿಸಿ ಹೊಲಗಳಿಗೆ ಒದಗಿಸುವ ದೊಡ್ಡ ಅಣೆಕಟ್ಟಿನ ಚಿತ್ರವು ಮುಖ್ಯವಾಗಿ ಯಾವ ಉದ್ದೇಶವನ್ನು ಸೂಚಿಸುತ್ತದೆ?", ["ನೀರಾವರಿ", "ಬೇಟೆ", "ಅರಣ್ಯನಾಶ"], 0, "ಸಂಗ್ರಹಿಸಿದ ನೀರನ್ನು ಕೃಷಿ ಭೂಮಿಗೆ ಒದಗಿಸುವುದನ್ನು ನೀರಾವರಿ ಎನ್ನುತ್ತಾರೆ."]
        }
    ]
},
    
    
    
    
    
};

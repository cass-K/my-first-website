const backgroundMusic =
    document.getElementById(
        "backgroundMusic"
    );


const musicButton =
    document.getElementById(
        "musicButton"
    ); 


const startButton =
    document.getElementById(
        "startButton"
    );


const welcomeScreen =
    document.getElementById(
        "welcomeScreen"
    );


const monthsScreen =
    document.getElementById(
        "monthsScreen"
    );


const heartContainer =
    document.getElementById(
        "heartContainer"
    );


const memoryModal =
    document.getElementById(
        "memoryModal"
    );


const closeMemory =
    document.getElementById(
        "closeMemory"
    );


const memoryNumber =
    document.getElementById(
        "memoryNumber"
    );


const memoryTitle =
    document.getElementById(
        "memoryTitle"
    );


const memoryText =
    document.getElementById(
        "memoryText"
    );


const memoryImage =
    document.getElementById(
        "memoryImage"
    );


const photoPlaceholder =
    document.getElementById(
        "photoPlaceholder"
    );


const previousButton =
    document.getElementById(
        "previousButton"
    );


const nextButton =
    document.getElementById(
        "nextButton"
    );


const finalScreen =
    document.getElementById(
        "finalScreen"
    );


const letterButton =
    document.getElementById(
        "letterButton"
    );


const letterScreen =
    document.getElementById(
        "letterScreen"
    );


const letterText =
    document.getElementById(
        "letterText"
    );


const letterCursor =
    document.getElementById(
        "letterCursor"
    );


const finishButton =
    document.getElementById(
        "finishButton"
    );


const surpriseScreen =
    document.getElementById(
        "surpriseScreen"
    );


const restartButton =
    document.getElementById(
        "restartButton"
    );


const floatingHearts =
    document.getElementById(
        "floatingHearts"
    );


const sparkles =
    document.getElementById(
        "sparkles"
    );

let currentMonth = 1;

let musicPlaying = false;

const memories = [

    {
        title: "The Beginning 💗",

        text:
        "This was where our beautiful journey began. Every story has a beginning, and I am grateful that ours became one of my favorite stories."
    },


    {
        title: "Month 2 💕",

        text:
        "Another month of getting to know each other, sharing little moments, and creating memories that became special to me."
    },


    {
        title: "Month 3 💖",

        text:
        "Three months already. Looking back, even the simple moments became memories that I would never want to forget."
    },


    {
        title: "Month 4 💓",

        text:
        "Another chapter of our story. Thank you for every smile, every conversation, and every little moment."
    },


    {
        title: "Month 5 💞",

        text:
        "Five months of memories. Some moments were simple, but somehow they became some of the most meaningful ones."
    },


    {
        title: "Month 6 💗",

        text:
        "Six months of our journey. Half a year filled with moments that I will always remember."
    },


    {
        title: "Month 7 💕",

        text:
        "Seven months and still so many things to remember. Thank you for being part of my story."
    },


    {
        title: "Month 8 💖",

        text:
        "Another month, another collection of memories. I hope we continue creating moments like these."
    },


    {
        title: "Month 9 💓",

        text:
        "Nine months of laughter, conversations, memories, and moments that made our journey special."
    },


    {
        title: "Month 10 💞",

        text:
        "Ten months already. Every month added another page to our little story."
    },


    {
        title: "Month 11 💗",

        text:
        "Almost one year. It is amazing how many memories can fit into eleven months."
    },


    {
        title: "Month 12 💕",

        text:
        "One whole year. Twelve months of memories, moments, and a journey worth celebrating."
    },


    {
        title: "Month 13 💖",

        text:
        "A new chapter after our first year. And somehow, there were still so many memories waiting for us."
    },


    {
        title: "Month 14 💓",

        text:
        "Fourteen months of our story. Thank you for every little moment that made this journey meaningful."
    },


    {
        title: "Month 15 💞",

        text:
        "Fifteen months. More memories, more stories, and more moments that became part of us."
    },


    {
        title: "Month 16 💗",

        text:
        "Sixteen months of our journey. The little moments continue to be some of the best ones."
    },


    {
        title: "Month 17 💕",

        text:
        "Seventeen months. Thank you for every memory and every moment that made this journey special."
    },


    {
        title: "Month 18 💖",

        text:
        "Eighteen months. Another beautiful milestone in our story."
    },


    {
        title: "Month 19 💓",

        text:
        "Nineteen months of memories. Every chapter continues to make our story more special."
    },


    {
        title: "Month 20 💞",

        text:
        "Twenty months. So many memories already, and still so many more chapters ahead."
    },


    {
        title: "Month 21 💗",

        text:
        "Twenty-one months of our journey. Thank you for being part of all these memories."
    },


    {
        title: "Month 22 💕",

        text:
        "Twenty-two months. Another chapter filled with little moments that became unforgettable."
    },


    {
        title: "Month 23 💖",

        text:
        "Twenty-three months. We were getting closer and closer to another beautiful milestone."
    },


    {
        title: "Month 24 💓",

        text:
        "Two years of memories. Twenty-four months of moments that became part of our story."
    },


    {
        title: "Month 25 💞",

        text:
        "Twenty-five months. One month away from celebrating another special milestone."
    },


    {
        title: "Month 26 💗",

        text:
        "And now we are here. Twenty-six months of memories, laughter, lessons, and beautiful moments. Happy 26th monthsary!"
    }

];

const finalLetter =

`Happy 26th Monthsary !!

I made this little because I wanted to give you something different for our special day.

Twenty six months may sound like just a number, YOU GET IT?but behind those months are so many memories, conversations, laughs, challenges, and little moments that became important to me.

Thank you for being part of this journey and for all the memories we have created together.

I hope when you look back at these little memories, you remember not only the big moments, but also the simple ones that made our story special.

This may only be made of pictures, words, hearts, and animations, but every part of it was made especial. You know every little detail, every grief, every sacrifice, every laugh, every smile, and every moment but still, we stay together. And that is what makes our story special.

Please know that I am grateful for every moment we have shared, and I look forward to creating many more memories with you in the future.

You're my First Diane, the first time in my life I felt complete. Being with you Love ko, I feel like I am home. You are my safe place, my comfort, and my happiness. I love you more than words can express.

Happy 26th monthsary Love ko !💜

And here's to the next chapter of our story. ✨`;

startButton.addEventListener(
    "click",
    function() {


        startMusic();


        welcomeScreen.classList.add(
            "hidden"
        );


        monthsScreen.classList.remove(
            "hidden"
        );


        window.scrollTo(
            0,
            0
        );

    }
);

function startMusic() {

    backgroundMusic
        .play()
        .then(
            function() {

                musicPlaying = true;

                musicButton.textContent =
                    "🔊";

            }
        )
        .catch(
            function(error) {

                console.log(
                    "Music error:",
                    error
                );

            }
        );

}

musicButton.addEventListener(
    "click",
    function() {


        if (
            musicPlaying
        ) {


            backgroundMusic.pause();

            musicPlaying = false;

            musicButton.textContent =
                "🔇";


        } else {


            backgroundMusic
                .play()
                .then(
                    function() {

                        musicPlaying = true;

                        musicButton.textContent =
                            "🔊";

                    }
                );

        }

    }
);
for (
    let month = 1;
    month <= 26;
    month++
) {


    const heart =
        document.createElement(
            "button"
        );


    heart.className =
        "month-heart";


    heart.innerHTML =
        "♥";


    heart.setAttribute(
        "aria-label",
        "Open month " + month
    );


    heart.dataset.month =
        month;
    const number =
        document.createElement(
            "span"
        );


    number.className =
        "month-number";


    number.textContent =
        month;


    heart.appendChild(
        number
    );

    heart.addEventListener(
        "click",
        function() {


            currentMonth =
                month;


            /*
               Month 26 is the
               special ending.
            */


            if (
                month === 26
            ) {


                openFinalScreen();


            } else {


                openMemory(
                    month
                );

            }

        }
    );


    heartContainer.appendChild(
        heart
    );

}
function openMemory(
    month
) {


    const memory =
        memories[
            month - 1
        ];


    currentMonth =
        month;



    memoryNumber.textContent =
        "MONTH " + month;



    memoryTitle.textContent =
        memory.title;



    memoryText.textContent =
        memory.text;



    const imagePath =
        "images/month"
        + month
        + ".jpg";



    memoryImage.src =
        imagePath;



    memoryImage.onload =
        function() {

            memoryImage.style.display =
                "block";

            photoPlaceholder.style.display =
                "none";

        };



    memoryImage.onerror =
        function() {

            memoryImage.style.display =
                "none";

            photoPlaceholder.style.display =
                "flex";

        };



    memoryModal.classList.remove(
        "hidden"
    );

}
closeMemory.addEventListener(
    "click",
    closeMemoryModal
);



function closeMemoryModal() {

    memoryModal.classList.add(
        "hidden"
    );

}
memoryModal.addEventListener(
    "click",
    function(event) {


        if (
            event.target ===
            memoryModal
        ) {


            closeMemoryModal();

        }

    }
);

previousButton.addEventListener(
    "click",
    function() {


        if (
            currentMonth <= 1
        ) {


            currentMonth =
                25;


        } else {


            currentMonth--;

        }


        openMemory(
            currentMonth
        );

    }
);

nextButton.addEventListener(
    "click",
    function() {


        if (
            currentMonth >= 25
        ) {


            closeMemoryModal();


            openFinalScreen();


        } else {


            currentMonth++;

            openMemory(
                currentMonth
            );

        }

    }
);

function openFinalScreen() {


    memoryModal.classList.add(
        "hidden"
    );


    monthsScreen.classList.add(
        "hidden"
    );


    finalScreen.classList.remove(
        "hidden"
    );


    window.scrollTo(
        0,
        0
    );

}

letterButton.addEventListener(
    "click",
    function() {


        finalScreen.classList.add(
            "hidden"
        );


        letterScreen.classList.remove(
            "hidden"
        );


        typeLetter();

    }
);
function typeLetter() {


    letterText.textContent =
        "";


    letterCursor.classList.remove(
        "hidden"
    );


    finishButton.classList.add(
        "hidden"
    );


    let index = 0;


    const speed = 25;



    function typeCharacter() {


        if (
            index <
            finalLetter.length
        ) {


            letterText.textContent +=
                finalLetter.charAt(
                    index
                );


            index++;


            setTimeout(
                typeCharacter,
                speed
            );


        } else {


            letterCursor.classList.add(
                "hidden"
            );


            finishButton.classList.remove(
                "hidden"
            );

        }

    }


    typeCharacter();

}
finishButton.addEventListener(
    "click",
    function() {


        letterScreen.classList.add(
            "hidden"
        );


        surpriseScreen.classList.remove(
            "hidden"
        );


        window.scrollTo(
            0,
            0
        );

    }
);
restartButton.addEventListener(
    "click",
    function() {


        surpriseScreen.classList.add(
            "hidden"
        );


        welcomeScreen.classList.remove(
            "hidden"
        );


        currentMonth =
            1;


        window.scrollTo(
            0,
            0
        );

    }
);
function createFloatingHeart() {


    const heart =
        document.createElement(
            "div"
        );


    heart.className =
        "floating-heart";


    heart.textContent =
        "♥";


    heart.style.left =
        Math.random() * 100
        + "%";


    heart.style.setProperty(
        "--size",
        (15 + Math.random() * 25)
        + "px"
    );


    heart.style.setProperty(
        "--duration",
        (6 + Math.random() * 7)
        + "s"
    );


    floatingHearts.appendChild(
        heart
    );


    setTimeout(
        function() {

            heart.remove();

        },
        14000
    );

}

setInterval(
    createFloatingHeart,
    900
);

function createSparkle() {


    const sparkle =
        document.createElement(
            "div"
        );


    sparkle.className =
        "sparkle";


    sparkle.style.left =
        Math.random() * 100
        + "%";


    sparkle.style.top =
        Math.random() * 100
        + "%";


    sparkle.style.animationDelay =
        Math.random() * 2
        + "s";


    sparkles.appendChild(
        sparkle
    );


    setTimeout(
        function() {

            sparkle.remove();

        },
        4000
    );

} 

setInterval(
    createSparkle,
    500
);
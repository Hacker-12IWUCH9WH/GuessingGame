const guessNumber = document.querySelector(".myText");
const submitButton = document.querySelector(".submitBtn");
const resultShow = document.getElementById("resultSection");

let currentAttempt = 1;
let maxAttempt = 5;

//random number generate function
const systemRandomNum = () => {

    return Math.floor(Math.random() * 10 + 1)
}

const isValidNum = () => {

    alert("❗অনুগ্রহ করে একটি বৈধ নম্বর লিখুন");
    return textOutMsg();
}

const isRightInput = () => {

    alert("⚠️ অনুগ্রহ করে ১–১০ এর মধ্যে একটি নম্বর দিন।");
    return textOutMsg()
}


// Time out for text to get it previously message
const textOutMsg = () => {

    setTimeout(() => {
        guessNumber.value = ""
    }, 3000);
}


// Time out for Result section to get it previously message
const resultOutMsg = () => {

    setTimeout(() => {
        resultShow.innerText = "রেজাল্ট সেকশন"
    }, 3000);
}

// main game function

const checkguessNum = () => {


    submitButton.addEventListener("click", function (event) {
    event.preventDefault();

    const randomNumber = systemRandomNum();
    const guessNumberVal = Number(guessNumber.value)

        // Guess number logic start

        if (guessNumber.value === "" || isNaN(guessNumberVal)) {
            isValidNum();
        }

        else if (guessNumberVal < 1 || guessNumberVal > 10) {
            isRightInput();
        }

    else {
        if (currentAttempt != maxAttempt) {

            if (guessNumberVal !== randomNumber) {
                textOutMsg();
                maxAttempt--;
                resultShow.innerHTML = `❌তোমার অনুমানকৃত নম্বরটি সঠিক নয়। <br>তোমার অবশিষ্ট লাইফ রয়েছে ${maxAttempt} টি`
                resultOutMsg();

                console.log(randomNumber);
            }

        else {
            textOutMsg();
            resultShow.innerHTML = `✅অভিনন্দন ! তুমি গেমটি জিতে গিয়েছো।`
            submitButton.disabled = true;
            guessNumber.disabled = true;


            console.log(randomNumber);
            // resultOutMsg();
        }
        //Guess number logic end
     }

    else {
        resultShow.innerHTML = `তোমার সব লাইফ শেষ।<br>গেম ওভার`;
        submitButton.disabled = true;
        guessNumber.disabled = true;
        textOutMsg()

        console.log(randomNumber);
    }
        }
    })
}

checkguessNum();









    



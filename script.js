let btn = document.querySelector('#btn')
let content = document.querySelector('#content')
let voice = document.querySelector("#voice");

function speak(text) {
  let text_speak = new SpeechSynthesisUtterance(text)
  text_speak.rate = 1
  text_speak.pitch = 1
  text_speak.volume = 1
  text_speak.lang="hi-IN"
  window.speechSynthesis.speak(text_speak)
}

function wishMe() {
    let day = new Date()
    let hours = day.getHours()
    if (hours >= 0 && hours < 12) {
        speak("Good Morning ")
    }
    else if (hours >= 12 && hours < 16) {
        speak("Good Afternoon")
    }
    else {
        speak("Good Evening ")
    }
}

// window.addEventListener('load', () => {
//     wishMe()
// })


let speechRecognition= window.SpeechRecognition || window.webkitSpeechRecognition
let recognition =new speechRecognition()
recognition.onresult = (event) => {
    let currentIndex = event.resultIndex
    let transcript = event.results[currentIndex][0].transcript
    content.innerText=transcript
   takeCommand(transcript.toLowerCase())
}

btn.addEventListener("click", () => {
  recognition.start()
  btn.style.display = "none"
  voice.style.display="block"
})


function takeCommand(message) {
  btn.style.display = "flex";
    voice.style.display = "none";
  if (message.includes("hello")) {
    speak("Hello Shikha, how i can i help you?");
  } else if (message.includes("introduce yourself")) {
    speak(
      "My name is shifra and i am virtual assistant created by shikha singh"
    );
  }  else if (message.includes("how are you")) {
    speak("I am a good and  How about you shikha?");
  } else if (message.includes("who is our class incharge")) {
    speak("your class incharge is Aakansha Jain mam");
  } else if (message.includes("who is our hod")) {
    speak("your hod is Prateek Gupta sir");
  } else if (message.includes("who are the team members of this project")) {
    speak(
      "Shivangi gupta, Khushi Bachkaiya and Shikha singh are the team members of this project"
    );
  } else if (message.includes("which college do we study in")) {
    speak("you study in Shri ram institute of science an technology jabalpur");
  } else if (message.includes("what is my name")) {
    speak(
      "Kya bas itna hi kaam hai mujhse? jab dekho to mere se kaam karwati rhti hai.. "
    );
  } else if (message.includes("Thank you byee")) {
    speak("Thankyou Shikha , have a nice day byee byee");
  } else if (message.includes("you are very helpful ")) {
    speak("Thankyou so much Shikha, i am always here to help you");
  } else if (message.includes("sad")) {
    speak("Aww, Acha batao kisne dukhi kiya? Main unke Wi-Fi hack karwa du ");
  } else if (message.includes("open youtube")) {
    speak("opening youtube....");
    window.open("https://www.youtube.com/", "_blank");
  } else if (message.includes("open google")) {
    speak("opening google....");
    window.open("https://www.google.com/", "_blank");
  } else if (message.includes("open facebook")) {
    speak("opening facebook....");
    window.open("https://www.facebook.com/", "_blank");
  } else if (message.includes("open instagram")) {
    speak("opening instagram....");
    window.open("https://www.instagram.com/", "_blank");
  } else if (message.includes("open chrome")) {
    speak("opening chrome....");
    window.open("https://www.chrome.com/", "_blank");
  } else if (message.includes("open meesho")) {
    speak("opening meesho....");
    window.open("https://www.meesho.com/", "_blank");
  } else if (message.includes("open code with harry")) {
    speak("opening code with harry....");
    window.open("https://www.codewithharry.com/", "_blank");
  } else if (message.includes("open calculator")) {
    speak("opening calculator....");
    window.open("calculator://");
  } else if (message.includes("open whatsapp")) {
    speak("opening whatsapp....");
    window.open("whatsapp://");
  } else if (message.includes("open spotify")) {
    speak("opening spotify");
    window.open("spotify://");
  } else if (message.includes("open flipkart")) {
    speak("opening flipkart....");
    window.open("https://www.flipkart.com/", "_blank");
  } else if (message.includes("play music")) {
    speak("Opening YouTube for you to enjoy some music!");
    window.open(
      "https://www.youtube.com/results?search_query=trending+songs",
      "_blank"
    );
  } else if (message.includes("i am bored")) {
    speak(
      "Let's change that mood! How about watching something fun on YouTube?"
    );
    window.open(
      "https://www.youtube.com/results?search_query=funny+videos",
      "_blank"
    );
  } else if (message.includes("who created you")) {
    speak("I was created by the  Shikha Singh!");
  } else if (message.includes("time")) {
    let time = new Date().toLocaleString(undefined, {
      hour: "numeric",
      minute: "numeric",
    });
    speak(time);
  } else if (message.includes("Date")) {
    let date = new Date().toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
    });
    speak(date);
  } else {
    let finalText =
      "This is what i found on internet regarding" +
        message.replace("shifra", "") || message.replace("shifra", "");
    speak(finalText);
    window.open(
      `https://www.google.com/search?q=${message.replace("shipra", "")}`,
      "_blank"
    );
  }
}
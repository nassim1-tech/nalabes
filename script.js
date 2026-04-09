
// ====== DATA ======
let clothes = JSON.parse(localStorage.getItem("clothes")) || {
    tops: [],
    pants: [],
    shoes: []
};

let likes = JSON.parse(localStorage.getItem("likes")) || [];

// ====== CAMERA ======
let video = document.getElementById("video");
let canvas = document.getElementById("canvas");

navigator.mediaDevices.getUserMedia({ video: true })
.then(stream => video.srcObject = stream);

// ====== TAKE PHOTO ======
function takePhoto() {
    let ctx = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);

    let img = canvas.toDataURL("image/png");

    let types = ["tops","pants","shoes"];
    let type = types[Math.floor(Math.random()*3)];

    clothes[type].push(img);
    localStorage.setItem("clothes", JSON.stringify(clothes));
}

// ====== WEATHER ======
let weather = "hot";

fetch("https://api.open-meteo.com/v1/forecast?latitude=33.57&longitude=-7.59&current_weather=true")
.then(res => res.json())
.then(data => {
    let temp = data.current_weather.temperature;

    if (temp > 25) weather = "hot";
    else if (temp < 15) weather = "cold";
    else weather = "mild";
});

// ====== SMART MATCH ======
function generateOutfit() {

    if (!clothes.tops.length || !clothes.pants.length || !clothes.shoes.length) {
        alert("صور كلشي 👕👖👟");
        return;
    }

    let top = pickSmart(clothes.tops);
    let pants = pickSmart(clothes.pants);
    let shoes = pickSmart(clothes.shoes);

    document.getElementById("topImg").src = top;
    document.getElementById("pantsImg").src = pants;
    document.getElementById("shoesImg").src = shoes;
}

// ====== AI PICK ======
function pickSmart(arr) {

    // إذا عندو likes يرجع منهم بزاف
    if (likes.length > 0 && Math.random() > 0.5) {
        return likes[Math.floor(Math.random()*likes.length)];
    }

    return arr[Math.floor(Math.random()*arr.length)];
}

// ====== LIKE SYSTEM ======
function likeOutfit() {
    let top = document.getElementById("topImg").src;
    let pants = document.getElementById("pantsImg").src;
    let shoes = document.getElementById("shoesImg").src;

    likes.push(top, pants, shoes);
    localStorage.setItem("likes", JSON.stringify(likes));

    alert("تعلمت ستايلك 😎");
}

// ====== CHAT AI ======
function sendMessage() {
    let input = document.getElementById("userInput");
    let msg = input.value;
    let box = document.getElementById("messages");

    box.innerHTML += "<div>👤: "+msg+"</div>";

    let reply = "🤖: ";

    if (msg.includes("شنو نلبس")) {
        reply += "دير generate outfit 👕🔥";
    }
    else if (msg.includes("برد")) {
        reply += "الجو بارد 🧥 لبس ثقيل";
    }
    else if (msg.includes("حر")) {
        reply += "الجو حار 👕 خفيف";
    }
    else if (msg.includes("ستايل")) {
        reply += "دير mix بين الأبيض والأسود 😎";
    }
    else {
        reply += "قول ليا شنو باغي بالضبط 👀";
    }

    box.innerHTML += "<div>"+reply+"</div>";
    input.value = "";
}

// ====== VOICE 🎤 ======
function startVoice() {
    let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "ar";

    recognition.start();

    recognition.onresult = function(event) {
        let text = event.results[0][0].transcript;
        document.getElementById("userInput").value = text;
        sendMessage();
    }
}
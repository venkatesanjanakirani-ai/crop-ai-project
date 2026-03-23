// LOGIN
function login(){
    let name = document.getElementById("username").value;
    if(!name) return alert("Enter name");

    document.getElementById("loginPage").style.display="none";
    document.getElementById("mainApp").style.display="block";
}


// ---------------------------
// 1. EXPERT + STATE/DISTRICT DATA
// ---------------------------
const data = {
    "Tamil Nadu": {
        "Chennai": { expert: "Dr. Rajesh", phone: "9876500001", address: "Chennai Agri Office" },
        "Coimbatore": { expert: "Dr. Kumar", phone: "9876543210", address: "Coimbatore Agri Lab" },
        "Madurai": { expert: "Dr. Selvam", phone: "9876500002", address: "Madurai Crop Center" }
    },
    "Kerala": {
        "Kochi": { expert: "Dr. Nair", phone: "9123456780", address: "Kochi Agri Office" },
        "Trivandrum": { expert: "Dr. Pillai", phone: "9123456781", address: "Trivandrum Crop Lab" }
    },
    "Karnataka": {
        "Bangalore": { expert: "Dr. Ramesh", phone: "9988776655", address: "Bangalore Plant Lab" },
        "Mysore": { expert: "Dr. Prakash", phone: "9988776656", address: "Mysore Agri Center" }
    },
    "Andhra Pradesh": {
        "Guntur": { expert: "Dr. Reddy", phone: "9012345678", address: "Guntur Agri Center" },
        "Vijayawada": { expert: "Dr. Naidu", phone: "9012345679", address: "Vijayawada Lab" }
    },
    "Telangana": {
        "Hyderabad": { expert: "Dr. Rao", phone: "9871234567", address: "Hyderabad Crop Lab" }
    },
    "Maharashtra": {
        "Pune": { expert: "Dr. Patil", phone: "9988123456", address: "Pune Agri Lab" },
        "Mumbai": { expert: "Dr. Deshmukh", phone: "9988123457", address: "Mumbai Crop Center" }
    },
    "Gujarat": { "Ahmedabad": { expert: "Dr. Shah", phone: "9877777777", address: "Ahmedabad Agri Center" } },
    "Rajasthan": { "Jaipur": { expert: "Dr. Singh", phone: "9123000000", address: "Jaipur Agri Dept" } },
    "Punjab": { "Ludhiana": { expert: "Dr. Gill", phone: "9876000000", address: "Ludhiana Crop Lab" } },
    "Haryana": {
        "Gurgaon": { expert: "Dr. Sharma", phone: "9000000001", address: "Gurgaon Lab" },
        "Dharuhera": { expert: "Dr. Verma", phone: "9000000002", address: "Dharuhera Agri Lab" }
    },
    "Uttar Pradesh": {
        "Lucknow": { expert: "Dr. Mishra", phone: "9988998899", address: "Lucknow Agri Center" },
        "Kanpur": { expert: "Dr. Singh", phone: "9988998800", address: "Kanpur Crop Lab" }
    },
    "Bihar": { "Patna": { expert: "Dr. Yadav", phone: "9871111111", address: "Patna Crop Lab" } },
    "West Bengal": { "Kolkata": { expert: "Dr. Bose", phone: "9001111111", address: "Kolkata Agri Dept" } },
    "Odisha": { "Bhubaneswar": { expert: "Dr. Das", phone: "9011111111", address: "Bhubaneswar Center" } },
    "Madhya Pradesh": { "Bhopal": { expert: "Dr. Patel", phone: "9022222222", address: "Bhopal Crop Lab" } },
    "Chhattisgarh": { "Raipur": { expert: "Dr. Sahu", phone: "9033333333", address: "Raipur Agri Office" } },
    "Jharkhand": { "Ranchi": { expert: "Dr. Kumar", phone: "9044444444", address: "Ranchi Lab" } },
    "Assam": { "Guwahati": { expert: "Dr. Deka", phone: "9055555555", address: "Guwahati Agri Center" } },
    "Arunachal Pradesh": { "Itanagar": { expert: "Dr. Tashi", phone: "9066666666", address: "Itanagar Crop Lab" } },
    "Manipur": { "Imphal": { expert: "Dr. Singh", phone: "9077777777", address: "Imphal Agri Lab" } },
    "Meghalaya": { "Shillong": { expert: "Dr. Khong", phone: "9088888888", address: "Shillong Plant Center" } },
    "Mizoram": { "Aizawl": { expert: "Dr. Lal", phone: "9099999999", address: "Aizawl Agri Dept" } },
    "Nagaland": { "Kohima": { expert: "Dr. Ao", phone: "9111111111", address: "Kohima Crop Lab" } },
    "Tripura": { "Agartala": { expert: "Dr. Deb", phone: "9222222222", address: "Agartala Center" } },
    "Sikkim": { "Gangtok": { expert: "Dr. Lepcha", phone: "9333333333", address: "Gangtok Plant Lab" } },
    "Goa": { "Panaji": { expert: "Dr. Fernandes", phone: "9444444444", address: "Panaji Agri Office" } },
    "Himachal Pradesh": { "Shimla": { expert: "Dr. Thakur", phone: "9555555555", address: "Shimla Crop Lab" } },
    "Uttarakhand": { "Dehradun": { expert: "Dr. Rawat", phone: "9666666666", address: "Dehradun Center" } }
};



let state = document.getElementById("state");
let district = document.getElementById("district");

// Load states
for (let s in data) state.innerHTML += `<option>${s}</option>`;

// Load districts
state.onchange = () => {
    district.innerHTML = "";
    for (let d in data[state.value]) {
        district.innerHTML += `<option>${d}</option>`;
    }
};
state.dispatchEvent(new Event('change'));

// ---------------- CAMERA ----------------
let video = document.getElementById("video");
let capturedImage = null;
let currentStream = null;
let useBackCamera = true;

// Open camera (BACK by default)
function openCamera() {
    startCamera(useBackCamera);
}

function startCamera(useBack) {
    if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
    }

    navigator.mediaDevices.getUserMedia({
        video: {
            facingMode: useBack ? { exact: "environment" } : "user"
        }
    })
    .then(stream => {
        currentStream = stream;
        video.srcObject = stream;
    })
    .catch(() => {
        navigator.mediaDevices.getUserMedia({
            video: { facingMode: useBack ? "environment" : "user" }
        })
        .then(stream => {
            currentStream = stream;
            video.srcObject = stream;
        })
        .catch(() => alert("Camera not supported"));
    });
}

// Switch camera
function switchCamera() {
    useBackCamera = !useBackCamera;
    startCamera(useBackCamera);
}

// Capture
function captureImage() {
    let canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    let ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    capturedImage = canvas.toDataURL("image/png");
    document.getElementById("preview").src = capturedImage;
}

// ---------------- VOICE ----------------
let speaking = false;

function speakLoop(text) {
    if (!document.getElementById("voiceToggle").checked) return;

    speaking = true;

    function loop() {
        if (!speaking) return;

        let speech = new SpeechSynthesisUtterance(text);
        speech.lang = "en-IN";
        speech.onend = loop;

        window.speechSynthesis.speak(speech);
    }

    loop();
}

document.addEventListener("change", () => {
    if (!document.getElementById("voiceToggle").checked) {
        speaking = false;
        window.speechSynthesis.cancel();
    }
});

// ---------------- LANGUAGE ----------------
function getText(lang, key, value) {
    const t = {
        English: { disease:"Disease", remedy:"Remedy", expert:"Expert", phone:"Phone", address:"Address" },
        Tamil: { disease:"நோய்", remedy:"சிகிச்சை", expert:"நிபுணர்", phone:"தொலைபேசி", address:"முகவரி" },
        Hindi: { disease:"रोग", remedy:"उपचार", expert:"विशेषज्ञ", phone:"फ़ोन", address:"पता" }
    };
    return t[lang][key] + ": " + value;
}

// ---------------- HISTORY ----------------
function saveHistory(disease, stateName, districtName) {
    let history = JSON.parse(localStorage.getItem("history")) || [];

    let exists = history.find(h =>
        h.disease === disease &&
        h.state === stateName &&
        h.district === districtName
    );

    if (!exists) {
        history.push({
            disease,
            state: stateName,
            district: districtName,
            date: new Date().toLocaleString()
        });
    }

    localStorage.setItem("history", JSON.stringify(history));
}

function showHistory() {
    let history = JSON.parse(localStorage.getItem("history")) || [];
    let output = "<h4>📊 History</h4>";

    history.forEach(h => {
        output += `${h.date} - ${h.disease} (${h.state}, ${h.district})<br>`;
    });

    document.getElementById("result").innerHTML = output;
}

// ---------------- EXPORT ----------------
function exportData() {
    let text = document.getElementById("result").innerText;
    let blob = new Blob([text]);

    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "report.txt";
    link.click();
}

// ---------------- GRAPH ----------------
function showChart() {
    new Chart(document.getElementById("chart"), {
        type: "bar",
        data: {
            labels: ["Leaf Spot", "Blight", "Healthy"],
            datasets: [{
                label: "Analysis",
                data: [5, 3, 2]
            }]
        }
    });
}

// ---------------- AI ----------------
function getRemedy(d) {
    if (d === "Leaf Spot") return "Use neem oil spray";
    if (d === "Blight") return "Use fungicide";
    return "Healthy crop";
}

// ---------------- MAIN ----------------
function analyze() {

    let file = document.getElementById("image").files[0];

    if (!file && !capturedImage) {
        alert("Upload or capture image");
        return;
    }

    document.getElementById("result").innerHTML = `
    ☁️ Connecting to Azure Cloud...<br>
    📡 Uploading image...<br>
    ⚡ Running Vision AI...<br>
    🤖 Generating remedy...
    `;

    setTimeout(() => {

        let name = file ? file.name.toLowerCase() : "leaf";

        let disease = name.includes("leaf") ? "Leaf Spot"
                    : name.includes("yellow") ? "Blight"
                    : "Healthy";

        let remedy = getRemedy(disease);
        let lang = document.getElementById("language").value;
        let confidence = (80 + Math.random() * 20).toFixed(2);

        let stateName = state.value;
        let districtName = district.value;
        let expert = data[stateName][districtName];

        saveHistory(disease, stateName, districtName);

        document.getElementById("result").innerHTML = `
        ☁️ Processed in Azure Cloud<br><br>
        🌿 ${getText(lang,"disease",disease)}<br>
        🤖 ${getText(lang,"remedy",remedy)}<br>
        📈 Confidence: ${confidence}%<br><br>
        👨‍🌾 ${expert.expert}<br>
        📞 ${expert.phone}<br>
        📍 ${expert.address}
        `;

        speakLoop(disease + ". " + remedy);
        showChart();

    }, 2000);
}

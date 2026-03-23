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


// DROPDOWN
let state=document.getElementById("state");
let district=document.getElementById("district");

for(let s in data) state.innerHTML+=`<option>${s}</option>`;
state.onchange=()=>{
district.innerHTML="";
for(let d in data[state.value]) district.innerHTML+=`<option>${d}</option>`;
};
state.dispatchEvent(new Event("change"));

// SPEAKER
document.getElementById("voiceToggle").addEventListener("change",function(){
document.getElementById("speakerLabel").innerText=this.checked?"ON":"OFF";
});

// LANGUAGE TEXT
const langText={
en:{d:"Disease",r:"Remedy",e:"Expert",p:"Phone",a:"Address"},
ta:{d:"நோய்",r:"சிகிச்சை",e:"நிபுணர்",p:"தொலைபேசி",a:"முகவரி"},
hi:{d:"रोग",r:"उपचार",e:"विशेषज्ञ",p:"फ़ोन",a:"पता"},
te:{d:"రోగం",r:"చికిత్స",e:"నిపుణుడు",p:"ఫోన్",a:"చిరునామా"},
kn:{d:"ರೋಗ",r:"ಚಿಕಿತ್ಸೆ",e:"ತಜ್ಞ",p:"ಫೋನ್",a:"ವಿಳಾಸ"},
ml:{d:"രോഗം",r:"ചികിത്സ",e:"വിദഗ്ധൻ",p:"ഫോൺ",a:"വിലാസം"},
mr:{d:"रोग",r:"उपाय",e:"तज्ञ",p:"फोन",a:"पत्ता"},
bn:{d:"রোগ",r:"চিকিৎসা",e:"বিশেষজ্ঞ",p:"ফোন",a:"ঠিকানা"},
gu:{d:"રોગ",r:"ઉપચાર",e:"નિષ્ણાત",p:"ફોન",a:"સરનામું"},
pa:{d:"ਬਿਮਾਰੀ",r:"ਇਲਾਜ",e:"ਮਾਹਰ",p:"ਫੋਨ",a:"ਪਤਾ"}
};

const diseaseData = {
    "Leaf Spot": {
        en: "Leaf Spot",
        ta: "இலை புள்ளி நோய்",
        hi: "पत्ती धब्बा रोग",
        te: "ఆకు మచ్చ వ్యాధి",
        kn: "ಎಲೆ ಕಲೆ ರೋಗ",
        ml: "ഇല പുള്ളി രോഗം",
        mr: "पानांवरील डाग रोग",
        bn: "পাতার দাগ রোগ",
        gu: "પાન પર ડાઘ રોગ",
        pa: "ਪੱਤੇ ਦਾ ਦਾਗ ਰੋਗ"
    },
    "Blight": {
        en: "Blight",
        ta: "பிளைட் நோய்",
        hi: "ब्लाइट रोग",
        te: "బ్లైట్ వ్యాధి",
        kn: "ಬ್ಲೈಟ್ ರೋಗ",
        ml: "ബ്ലൈറ്റ് രോഗം",
        mr: "ब्लाइट रोग",
        bn: "ব্লাইট রোগ",
        gu: "બ્લાઇટ રોગ",
        pa: "ਬਲਾਈਟ ਰੋਗ"
    },
    "Rust": {
        en: "Rust",
        ta: "ரஸ்ட் நோய்",
        hi: "रस्ट रोग",
        te: "రస్ట్ వ్యాధి",
        kn: "ರಸ್ಟ್ ರೋಗ",
        ml: "റസ്റ്റ് രോഗം",
        mr: "रस्ट रोग",
        bn: "রস্ট রোগ",
        gu: "રસ્ટ રોગ",
        pa: "ਰਸਟ ਰੋਗ"
    },
    "Healthy": {
        en: "Healthy Crop",
        ta: "ஆரோக்கியமான பயிர்",
        hi: "स्वस्थ फसल",
        te: "ఆరోగ్యకరమైన పంట",
        kn: "ಆರೋಗ್ಯಕರ ಬೆಳೆ",
        ml: "ആരോഗ്യകരമായ വിള",
        mr: "निरोगी पीक",
        bn: "সুস্থ ফসল",
        gu: "સ્વસ્થ પાક",
        pa: "ਤੰਦਰੁਸਤ ਫਸਲ"
    }
};

const remedyData = {
    "Leaf Spot": {
        en: "Use neem oil spray",
        ta: "வேப்பெண்ணெய் தெளிக்கவும்",
        hi: "नीम तेल का छिड़काव करें",
        te: "వేప నూనె స్ప్రే చేయండి",
        kn: "ಬೆವು ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ",
        ml: "വേപ്പെണ്ണ തളിക്കുക",
        mr: "निंब तेल फवारणी करा",
        bn: "নিম তেল স্প্রে করুন",
        gu: "લીંબડાનું તેલ છાંટો",
        pa: "ਨੀਮ ਤੇਲ ਦਾ ਛਿੜਕਾਅ ਕਰੋ"
    },
    "Blight": {
        en: "Apply fungicide spray",
        ta: "பூஞ்சைநாசினி தெளிக்கவும்",
        hi: "फफूंदनाशक का उपयोग करें",
        te: "ఫంగిసైడ్ స్ప్రే చేయండి",
        kn: "ಫಂಗಿಸೈಡ್ ಬಳಸಿ",
        ml: "ഫംഗിസൈഡ് തളിക്കുക",
        mr: "बुरशीनाशक फवारणी करा",
        bn: "ফাঙ্গিসাইড ব্যবহার করুন",
        gu: "ફંગિસાઇડ છાંટો",
        pa: "ਫੰਗੀਸਾਈਡ ਵਰਤੋ"
    },
    "Rust": {
        en: "Use sulfur spray",
        ta: "சல்பர் தெளிக்கவும்",
        hi: "सल्फर स्प्रे करें",
        te: "సల్ఫర్ స్ప్రే చేయండి",
        kn: "ಸಲ್ಫರ್ ಸ್ಪ್ರೇ ಬಳಸಿ",
        ml: "സൾഫർ തളിക്കുക",
        mr: "सल्फर फवारणी करा",
        bn: "সালফার স্প্রে করুন",
        gu: "સલ્ફર સ્પ્રે કરો",
        pa: "ਗੰਧਕ ਦਾ ਛਿੜਕਾਅ ਕਰੋ"
    },
    "Healthy": {
        en: "No treatment needed",
        ta: "சிகிச்சை தேவையில்லை",
        hi: "कोई उपचार आवश्यक नहीं",
        te: "చికిత్స అవసరం లేదు",
        kn: "ಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿಲ್ಲ",
        ml: "ചികിത്സ ആവശ്യമില്ല",
        mr: "उपचार आवश्यक नाही",
        bn: "চিকিৎসার দরকার নেই",
        gu: "ઉપચાર જરૂરી નથી",
        pa: "ਕੋਈ ਇਲਾਜ ਦੀ ਲੋੜ ਨਹੀਂ"
    }
};

// VOICE
function speak(text){
if(!document.getElementById("voiceToggle").checked) return;
let lang=document.getElementById("language").value+"-IN";
let u=new SpeechSynthesisUtterance(text);
u.lang=lang;
speechSynthesis.speak(u);
}

// CAMERA
let video=document.getElementById("video");
function openCamera(){
navigator.mediaDevices.getUserMedia({video:true})
.then(s=>video.srcObject=s);
}

function captureImage(){
let c=document.createElement("canvas");
c.width=224;c.height=224;
c.getContext("2d").drawImage(video,0,0,224,224);
document.getElementById("preview").src=c.toDataURL();
}

// HISTORY
function saveHistory(disease,stateName,districtName){
let h=JSON.parse(localStorage.getItem("history"))||[];
let now=new Date();
h.push({
disease,state:stateName,district:districtName,
date:now.toLocaleDateString(),
time:now.toLocaleTimeString()
});
localStorage.setItem("history",JSON.stringify(h));
}

function showHistory(){
let h=JSON.parse(localStorage.getItem("history"))||[];
let out="<h4>📊 History</h4>";
h.forEach(x=>{
out+=`📅 ${x.date}<br>🕒 ${x.time}<br>🌿 ${x.disease}<br>📍 ${x.state}-${x.district}<hr>`;
});
document.getElementById("result").innerHTML=out;
}

// GRAPH
let chart;
function showChart(){
let h=JSON.parse(localStorage.getItem("history"))||[];
let count={"Leaf Spot":0,"Healthy":0};
h.forEach(x=>count[x.disease]++);

if(chart) chart.destroy();

chart=new Chart(document.getElementById("chart"),{
type:"bar",
data:{
labels:["Leaf Spot","Healthy"],
datasets:[{data:[count["Leaf Spot"],count["Healthy"]]}]
}
});
}

// ANALYZE
function analyze(){

let lang=document.getElementById("language").value;
let t=langText[lang];

// RANDOM DISEASE (simulate AI)
let diseases = ["Leaf Spot", "Blight", "Rust", "Healthy"];
let baseDisease = diseases[Math.floor(Math.random() * diseases.length)];

let disease = diseaseData[baseDisease][lang];
let remedy = remedyData[baseDisease][lang];

let stateName=state.value;
let districtName=district.value;
let expert=data[stateName][districtName];

let output=`
🕒 ${new Date().toLocaleString()}<br>
🌿 ${t.d}: ${disease}<br>
🤖 ${t.r}: ${remedy}<br><br>
👨‍🔬 ${t.e}: ${expert.expert}<br>
📞 ${t.p}: ${expert.phone}<br>
📍 ${t.a}: ${expert.address}
`;

document.getElementById("result").innerHTML=output;

saveHistory(disease,stateName,districtName);
speak(`${disease}. ${remedy}`);
showChart();
}

// EXPORT
function exportData(){
let text=document.getElementById("result").innerText;
let blob=new Blob([text],{type:"text/plain"});
let a=document.createElement("a");
a.href=URL.createObjectURL(blob);
a.download="report.txt";
a.click();
}



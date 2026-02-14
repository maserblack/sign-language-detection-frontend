const video = document.getElementById("video");

const predictionText =
document.getElementById("prediction");

const confidenceText =
document.getElementById("confidence");

navigator.mediaDevices.getUserMedia({
video: true
})

.then(stream => {

video.srcObject = stream;

startPrediction();

});


function startPrediction() {

setInterval(() => {

if (!video.videoWidth) return;

const canvas = document.createElement("canvas");

canvas.width = video.videoWidth;

canvas.height = video.videoHeight;

const ctx = canvas.getContext("2d");

ctx.drawImage(video, 0, 0);

canvas.toBlob(blob => {

const formData = new FormData();

formData.append("file", blob);

fetch("http://127.0.0.1:8000/predict", {

method: "POST",

body: formData

})

.then(res => res.json())

.then(data => {

predictionText.innerText =
data.prediction;

confidenceText.innerText =
"Confidence: " +
(data.confidence * 100).toFixed(2) + "%";

});

});

}, 300);

}

import { HandLandmarker, FilesetResolver } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";

const vision = await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm");
const handLandmarker = await HandLandmarker.createFromOptions(vision, {
  baseOptions: {
    modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"
  },
  runningMode: "VIDEO",
  numHands: 2
});
const video = document.getElementById("cam");
const handCanvas = document.getElementById("hand");
const handCtx = handCanvas.getContext("2d");
async function startCamera(){
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream
}
function countFingers(hand){
    const tips = [8, 12, 16, 20];
    let count = 0;
    for (const tip of tips){
        const tipDot = hand[tip]
        const jointDot = hand[tip - 2]
        if (tipDot.y < jointDot.y){
            count = count + 1
        }
    }
    return count;
}

function trackHands(){
    if (video.readyState >= 2) {
        const result = handLandmarker.detectForVideo(video, performance.now());
        handCanvas.width = video.videoWidth
        handCanvas.height = video.videoHeight
        handCtx.fillStyle = "white";
        handCtx.strokeStyle = "white";
        handCtx.lineWidth = 4;
        for (const hand of result.landmarks){
            const fingers = countFingers(hand);
            if (fingers === 4){
                growth += 0.01;
            }
            if (fingers === 0){
                growth -= 0.01;
                lightLevel -=0.01;
                presentLevel -= 0.01;
                reindeerLevel -= 0.01;
            }
            if (fingers === 1){
                lightLevel += 0.01;
            }
            if (fingers ===2){
                presentLevel += 0.01;
            }
            if (fingers ===3){
                reindeerLevel +=0.01
            }
            reindeerLevel = Math.min(reindeerLevel,1);
            reindeerLevel = Math.max(reindeerLevel,0);
            presentLevel = Math.min(presentLevel,1);
            presentLevel = Math.max(presentLevel,0);
            lightLevel = Math.min(lightLevel,1);
            lightLevel = Math.max(lightLevel,0);
            growth = Math.min(growth,1);
            growth = Math.max(growth, 0);
            for (const dots of hand){
                handCtx.beginPath();
                handCtx.arc(dots.x * video.videoWidth, dots.y * video.videoHeight, 8, 0, Math.PI * 2);
                handCtx.fill();
            }
            for (const connection of HandLandmarker.HAND_CONNECTIONS){
                const first = hand[connection.start];
                const second = hand[connection.end];
                handCtx.beginPath();
                handCtx.moveTo(first.x * video.videoWidth, first.y * video.videoHeight);
                handCtx.lineTo(second.x * video.videoWidth, second.y * video.videoHeight);
                handCtx.stroke()
            }
        }
    }
    requestAnimationFrame(trackHands);  
}
startCamera();
trackHands();

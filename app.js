let state = {
  goal: "corporate",
  photo: null,
  imageElement: null,
  faceMesh: null,
  landmarks: null,
  geometry: null
};

function go(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo(0,0);
}

function setGoal(e,goal){
  state.goal = goal;
  document.querySelectorAll(".choice").forEach(b=>b.classList.remove("active"));
  e.currentTarget.classList.add("active");
}

function handlePhoto(e){
  const file = e.target.files[0];
  if(!file) return;

  const url = URL.createObjectURL(file);
  state.photo = url;

  const img = new Image();
  img.onload = () => { state.imageElement = img; };
  img.src = url;

  const preview = document.getElementById("uploadPreview");
  preview.src = url;
  preview.style.display = "block";
  document.getElementById("dropText").style.display = "none";
  document.getElementById("scanBtn").classList.remove("disabled");
}

function initFaceMesh(){
  if(state.faceMesh) return state.faceMesh;

  if(typeof FaceMesh === "undefined"){
    return null;
  }

  const faceMesh = new FaceMesh({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
  });

  faceMesh.setOptions({
    maxNumFaces: 1,
    refineLandmarks: true,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5
  });

  faceMesh.onResults((results)=>{
    if(results.multiFaceLandmarks && results.multiFaceLandmarks.length){
      state.landmarks = results.multiFaceLandmarks[0];
      state.geometry = LooxRules.inferGeometryFromLandmarks(state.landmarks);
    } else {
      state.landmarks = null;
      state.geometry = LooxRules.inferGeometryFromLandmarks(null);
    }
  });

  state.faceMesh = faceMesh;
  return faceMesh;
}

async function runFreeFaceScan(){
  const mesh = initFaceMesh();
  if(mesh && state.imageElement){
    try {
      await mesh.send({image: state.imageElement});
    } catch(e) {
      state.geometry = LooxRules.inferGeometryFromLandmarks(null);
    }
  } else {
    state.geometry = LooxRules.inferGeometryFromLandmarks(null);
  }
}

async function startScan(){
  if(!state.photo) return;

  document.getElementById("scanImg").src = state.photo;
  go("scanning");

  const texts = [
    "Detecting face landmarks.",
    "Estimating geometry.",
    "Running decision engine.",
    "Building visual board.",
    "Preparing action layer."
  ];
  let i = 0;
  const el = document.getElementById("scanText");
  const interval = setInterval(()=>{
    i++;
    el.textContent = texts[i % texts.length];
  }, 700);

  await runFreeFaceScan();

  setTimeout(()=>{
    clearInterval(interval);
    populatePreview();
    go("preview");
  }, 2600);
}

function populatePreview(){
  const rec = LooxRules.getRecommendation(state.goal, state.geometry);
  document.getElementById("previewTitle").textContent = rec.title;
  document.getElementById("previewGap").textContent = rec.gap;
  document.getElementById("beforeImg").src = state.photo;
  document.getElementById("afterImg").src = state.photo;
}

function unlockBoard(){
  populateBoard();
  go("board");
}

function populateBoard(){
  const rec = LooxRules.getRecommendation(state.goal, state.geometry);

  document.getElementById("boardTitle").textContent = rec.title;
  document.getElementById("boardIntro").textContent = rec.intro;
  document.getElementById("faceShapeLabel").textContent = rec.faceShape;
  document.getElementById("hairLogicLabel").textContent = rec.hairLogic;
  document.getElementById("frameLogicLabel").textContent = rec.frameLogic;
  document.getElementById("paletteName").textContent = rec.paletteName;
  document.getElementById("bookingCopy").textContent = rec.booking;

  document.getElementById("best1").textContent = rec.best[0];
  document.getElementById("best2").textContent = rec.best[1];
  document.getElementById("good1").textContent = rec.good[0];
  document.getElementById("good2").textContent = rec.good[1];
  document.getElementById("avoid1").textContent = rec.avoid[0];
  document.getElementById("avoid2").textContent = rec.avoid[1];

  document.getElementById("parameters").innerHTML = rec.params.map(p=>`<li>${p}</li>`).join("");
  document.getElementById("swatches").innerHTML = rec.colors.map(c=>`<span style="background:${c}"></span>`).join("");

  [
    "faceImg","hair1","hair2","hair3","hair4","hair5","hair6",
    "g1","g2","g3","color1","color2","color3"
  ].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.src = state.photo;
  });

  setTimeout(drawLandmarks, 100);
}

function drawLandmarks(){
  const canvas = document.getElementById("landmarkCanvas");
  const board = document.querySelector(".face-board");
  if(!canvas || !board) return;

  canvas.width = board.clientWidth;
  canvas.height = board.clientHeight;

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);

  if(state.landmarks && state.landmarks.length){
    ctx.fillStyle = "rgba(201,170,104,.95)";
    state.landmarks.forEach((p,idx)=>{
      if(idx % 6 !== 0) return;
      ctx.beginPath();
      ctx.arc(p.x*canvas.width, p.y*canvas.height, 2, 0, Math.PI*2);
      ctx.fill();
    });
  } else {
    ctx.strokeStyle = "rgba(255,255,255,.75)";
    ctx.lineWidth = 2;
    ctx.fillStyle = "rgba(201,170,104,.95)";
    const pts = [[.5,.18],[.36,.28],[.64,.28],[.33,.42],[.67,.42],[.5,.50],[.38,.62],[.62,.62],[.5,.78]];
    pts.forEach(([x,y])=>{
      ctx.beginPath();
      ctx.arc(x*canvas.width,y*canvas.height,4,0,Math.PI*2);
      ctx.fill();
    });
  }
}

function openBooking(){
  const q = encodeURIComponent("barber fade haircut");
  window.open(`https://www.treatwell.de/orte/behandlung-haarschnitt/?q=${q}`,"_blank");
}

function exportReference(){
  alert("Production: export current board as PNG/PDF barber reference.");
}

function openPaidPlan(){
  alert("Production flow: Stripe checkout → serverless function → image generation API → generated looks.");
}

function openPack(){
  alert("Production flow: upsell checkout → 8-12 generated images + export cards.");
}

window.addEventListener("resize", drawLandmarks);
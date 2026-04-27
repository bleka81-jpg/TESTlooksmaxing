const LooxRules = {
  contexts: {
    corporate: {
      title: "Quiet Authority",
      intro: "Your best path is sharper structure, controlled hair volume, angular frames, and deeper contrast.",
      gap: "Your current signal reads competent but approachable. Your stronger direction needs sharper structure and cleaner visual authority.",
      hairLogic: "Lift + Texture",
      frameLogic: "Angular",
      faceShape: "Balanced Oval",
      paletteName: "Deep Cool Contrast",
      booking: "Book a barber for a controlled lift / textured crop haircut.",
      best: ["Textured Lift", "Structured Crop"],
      good: ["Side Part", "Classic Taper"],
      avoid: ["Heavy Fringe", "Long + Flat"],
      colors: ["#061a33","#007174","#113f2a","#141414","#782443","#f2eee6","#273b82","#4b155f"],
      params: ["Goal: corporate presence", "Signal target: authority", "Hair: add lift, remove visual noise", "Frames: angular structure", "Colors: deep cool contrast"]
    },
    dating: {
      title: "Refined Edge",
      intro: "Your best path is controlled edge: texture, sharper silhouette, one signature element, and memorable contrast.",
      gap: "Your current look has presence, but it needs more distinction and tension to become memorable in first-impression contexts.",
      hairLogic: "Texture + Edge",
      frameLogic: "Bold",
      faceShape: "Balanced Oval",
      paletteName: "Sharp Social Contrast",
      booking: "Book a barber for a textured, memorable, face-framing cut.",
      best: ["Textured Fringe Lift", "Soft Messy Crop"],
      good: ["Side Part", "Low Taper"],
      avoid: ["Flat Long Hair", "Overly Clean Corporate"],
      colors: ["#111111","#7a0030","#264653","#e9c46a","#f4f1de","#2a2a2a","#9b2226","#005f73"],
      params: ["Goal: dating upgrade", "Signal target: memorability", "Hair: texture and controlled tension", "Frames: bold but wearable", "Colors: social contrast"]
    },
    luxury: {
      title: "Controlled Intensity",
      intro: "Your best path is premium restraint: darker palette, sharper silhouette, controlled hair, and intentional accessories.",
      gap: "Your current look has stronger potential than it communicates. The elevated version needs restraint, contrast, and fewer distractions.",
      hairLogic: "Controlled Structure",
      frameLogic: "Architectural",
      faceShape: "Balanced Oval",
      paletteName: "Premium Dark Neutral",
      booking: "Book a premium barber for controlled structure and polished finish.",
      best: ["Controlled Crop", "Sharp Taper"],
      good: ["Clean Side Part", "Soft Volume"],
      avoid: ["Messy Uncontrolled", "Heavy Fringe"],
      colors: ["#0b0b0b","#1f2933","#c7a96b","#e7dfd1","#3b3a36","#111827","#7c2d12","#2f3e46"],
      params: ["Goal: luxury aesthetic", "Signal target: restraint", "Hair: controlled finish", "Frames: architectural", "Colors: premium dark neutral"]
    },
    general: {
      title: "Structured Minimalist",
      intro: "Your best path is clean minimal structure: sharper hair, angular frames, and a compact color palette.",
      gap: "Right now your aesthetic communicates reliability without distinction. The better version needs clarity, fit, and intentional face-framing.",
      hairLogic: "Clean Structure",
      frameLogic: "Rectangular",
      faceShape: "Balanced Oval",
      paletteName: "Clean Minimal Contrast",
      booking: "Book a barber for a structured, low-maintenance upgrade cut.",
      best: ["Structured Crop", "Clean Taper"],
      good: ["Side Part", "Soft Volume"],
      avoid: ["Heavy Fringe", "Long + Flat"],
      colors: ["#111111","#f4efe7","#334155","#64748b","#0f766e","#1e293b","#475569","#e5e7eb"],
      params: ["Goal: general upgrade", "Signal target: clarity", "Hair: structure without effort", "Frames: rectangular", "Colors: compact minimal contrast"]
    }
  },

  inferGeometryFromLandmarks(landmarks) {
    if (!landmarks || !landmarks.length) {
      return {
        faceShape: "Balanced Oval",
        ratio: 1.3,
        landmarkSource: "mock"
      };
    }

    const leftJaw = landmarks[234];
    const rightJaw = landmarks[454];
    const top = landmarks[10];
    const chin = landmarks[152];

    const width = Math.abs(leftJaw.x - rightJaw.x);
    const height = Math.abs(top.y - chin.y);
    const ratio = height / Math.max(width, 0.001);

    let faceShape = "Balanced Oval";
    if (ratio > 1.45) faceShape = "Long / Oblong";
    if (ratio < 1.18) faceShape = "Wide / Compact";

    return { faceShape, ratio, landmarkSource: "mediapipe" };
  },

  getRecommendation(goal, geometry) {
    const base = this.contexts[goal] || this.contexts.general;
    const result = JSON.parse(JSON.stringify(base));
    if (geometry?.faceShape) result.faceShape = geometry.faceShape;

    if (geometry?.faceShape === "Long / Oblong") {
      result.hairLogic = "Avoid excessive height";
      result.frameLogic = "Balanced / slightly rounded";
      result.params.push("Geometry override: avoid too much vertical lift");
    }

    if (geometry?.faceShape === "Wide / Compact") {
      result.hairLogic = "Add vertical lift";
      result.frameLogic = "Angular / taller frames";
      result.params.push("Geometry override: add height and reduce side width");
    }

    return result;
  }
};
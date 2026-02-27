import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const seedDiseases = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if diseases already exist
    const existingDiseases = await ctx.db.query("diseases").collect();
    if (existingDiseases.length > 0) {
      return "Diseases already seeded";
    }

    const diseases = [
      {
        name: "Bacterial Blight",
        nameInTelugu: "బ్యాక్టీరియల్ బ్లైట్",
        symptoms: "Water-soaked lesions on leaves, yellowing, wilting of leaves and stems",
        symptomsInTelugu: "ఆకులపై నీటి వంటి మచ్చలు, పసుపు రంగు మారడం, ఆకులు మరియు కాండాలు వాడిపోవడం",
        pesticide: "Copper Oxychloride 50% WP @ 2-3g/L or Streptomycin Sulphate 90% + Tetracycline Hydrochloride 10% @ 0.5g/L",
        pesticideInTelugu: "కాపర్ ఆక్సిక్లోరైడ్ 50% WP @ 2-3g/L లేదా స్ట్రెప్టోమైసిన్ సల్ఫేట్ 90% + టెట్రాసైక్లిన్ హైడ్రోక్లోరైడ్ 10% @ 0.5g/L",
        prevention: "Use disease-free seeds, avoid overhead irrigation, crop rotation, remove infected plant debris",
        preventionInTelugu: "వ్యాధి లేని విత్తనాలు వాడండి, తలపై నీటిపోత నివారించండి, పంట మార్పిడి, వ్యాధిగ్రస్త మొక్కల అవశేషాలను తొలగించండి",
        cropType: "rice"
      },
      {
        name: "Leaf Spot",
        nameInTelugu: "ఆకు మచ్చ వ్యాధి",
        symptoms: "Small, circular brown spots on leaves, may have yellow halos, premature leaf drop",
        symptomsInTelugu: "ఆకులపై చిన్న, గుండ్రని గోధుమ రంగు మచ్చలు, పసుపు వలయాలు ఉండవచ్చు, ముందుగానే ఆకులు రాలిపోవడం",
        pesticide: "Mancozeb 75% WP @ 2g/L or Propiconazole 25% EC @ 1ml/L",
        pesticideInTelugu: "మాంకోజెబ్ 75% WP @ 2g/L లేదా ప్రొపికోనజోల్ 25% EC @ 1ml/L",
        prevention: "Improve air circulation, avoid wet foliage, remove infected leaves, balanced fertilization",
        preventionInTelugu: "గాలి ప్రసరణ మెరుగుపరచండి, తడి ఆకులను నివారించండి, వ్యాధిగ్రస్త ఆకులను తొలగించండి, సమతుల్య ఎరువులు వేయండి",
        cropType: "tomato"
      },
      {
        name: "Powdery Mildew",
        nameInTelugu: "పొడి బూజు వ్యాధి",
        symptoms: "White powdery coating on leaves and stems, stunted growth, yellowing of leaves",
        symptomsInTelugu: "ఆకులు మరియు కాండాలపై తెల్లని పొడి పూత, వృద్ధి ఆగిపోవడం, ఆకులు పసుపు రంగులోకి మారడం",
        pesticide: "Sulfur 80% WP @ 2-3g/L or Hexaconazole 5% SC @ 2ml/L",
        pesticideInTelugu: "సల్ఫర్ 80% WP @ 2-3g/L లేదా హెక్సాకోనజోల్ 5% SC @ 2ml/L",
        prevention: "Ensure good air circulation, avoid overhead watering, resistant varieties, proper spacing",
        preventionInTelugu: "మంచి గాలి ప్రసరణ నిర్ధారించండి, తలపై నీరు పోయడం నివారించండి, నిరోధక రకాలు, సరైన అంతరం",
        cropType: "wheat"
      },
      {
        name: "Aphid Infestation",
        nameInTelugu: "అఫిడ్ దాడి",
        symptoms: "Small green or black insects on leaves, sticky honeydew, yellowing and curling of leaves",
        symptomsInTelugu: "ఆకులపై చిన్న ఆకుపచ్చ లేదా నల్లని కీటకాలు, అంటుకునే తేనె చుక్కలు, ఆకులు పసుపు రంగులోకి మారి వంగిపోవడం",
        pesticide: "Imidacloprid 17.8% SL @ 0.5ml/L or Thiamethoxam 25% WG @ 0.5g/L",
        pesticideInTelugu: "ఇమిడాక్లోప్రిడ్ 17.8% SL @ 0.5ml/L లేదా థయామెథాక్సామ్ 25% WG @ 0.5g/L",
        prevention: "Regular monitoring, encourage beneficial insects, reflective mulches, proper sanitation",
        preventionInTelugu: "క్రమం తప్పకుండా పరిశీలన, మంచి కీటకాలను ప్రోత్సహించండి, ప్రతిబింబ మల్చ్‌లు, సరైన పరిశుభ్రత",
        cropType: "cotton"
      },
      {
        name: "Late Blight",
        nameInTelugu: "ఆలస్య బ్లైట్",
        symptoms: "Dark brown lesions on leaves with white fuzzy growth on undersides, rapid plant death",
        symptomsInTelugu: "ఆకులపై ముదురు గోధుమ రంగు గాయాలు, కింది భాగంలో తెల్లని మెత్తని పెరుగుదల, వేగంగా మొక్క చనిపోవడం",
        pesticide: "Metalaxyl 8% + Mancozeb 64% WP @ 2.5g/L or Cymoxanil 8% + Mancozeb 64% WP @ 2g/L",
        pesticideInTelugu: "మెటలాక్సిల్ 8% + మాంకోజెబ్ 64% WP @ 2.5g/L లేదా సైమోక్సానిల్ 8% + మాంకోజెబ్ 64% WP @ 2g/L",
        prevention: "Avoid overhead irrigation, ensure good drainage, crop rotation, resistant varieties",
        preventionInTelugu: "తలపై నీటిపోత నివారించండి, మంచి నీటి నిష్కాసన నిర్ధారించండి, పంట మార్పిడి, నిరోధక రకాలు",
        cropType: "potato"
      }
    ];

    for (const disease of diseases) {
      await ctx.db.insert("diseases", disease);
    }

    return `Seeded ${diseases.length} diseases successfully`;
  },
});

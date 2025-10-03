import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Field from './src/models/Field.js';
import Detection from './src/models/Detection.js';
import Disease from './src/models/Disease.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/AgriTechDB';

async function seedData() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Field.deleteMany({});
    await Detection.deleteMany({});
    await Disease.deleteMany({});

    // Create sample fields
    const fields = await Field.create([
      {
        name: "North Field A",
        location: "North Sector, Plot 1",
        area: 2.5,
        variety: "IR64",
        plantedDate: "2024-01-15",
        status: "At Risk",
        lastScanned: "2024-01-20",
        diseasesDetected: 3,
        healthScore: 75,
        notes: "Recent bacterial blight detection. Treatment applied."
      },
      {
        name: "South Field B",
        location: "South Sector, Plot 2",
        area: 3.2,
        variety: "Basmati",
        plantedDate: "2024-01-10",
        status: "Healthy",
        lastScanned: "2024-01-21",
        diseasesDetected: 0,
        healthScore: 92,
        notes: "Excellent growth. No issues detected."
      },
      {
        name: "East Field C",
        location: "East Sector, Plot 1",
        area: 1.8,
        variety: "Jasmine",
        plantedDate: "2024-01-20",
        status: "Healthy",
        lastScanned: "2024-01-22",
        diseasesDetected: 1,
        healthScore: 88,
        notes: "Minor brown spot detected. Monitoring closely."
      }
    ]);

    // Create sample diseases
    const diseases = await Disease.create([
      {
        name: "Bacterial Blight",
        knName: "ಬ್ಯಾಕ್ಟೀರಿಯಲ್ ಬ್ಲೈಟ್",
        scientificName: "Xanthomonas oryzae",
        severity: "High",
        category: "Bacterial",
        description: "A serious bacterial disease that affects rice plants, causing significant yield losses if not managed properly.",
        knDescription: "ಭತ್ತದ ಗಿಡಗಳನ್ನು ಪರಿಣಾಮಗೊಳಿಸುವ ಗಂಭೀರ ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗ, ಸರಿಯಾದ ನಿರ್ವಹಣೆ ಇಲ್ಲದೆ ಇದ್ದರೆ ಹೆಚ್ಚಿನ ಉತ್ಪಾದನಾ ನಷ್ಟವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ.",
        symptoms: [
          "Water-soaked lesions on leaves",
          "Yellow streaks along leaf veins",
          "Wilting of infected plants",
          "Brown spots with yellow halos"
        ],
        knSymptoms: [
          "ಎಲೆಗಳ ಮೇಲೆ ನೀರಿನಿಂದ ತುಂಬಿದ ಗಾಯಗಳು",
          "ಎಲೆ ಶಿರೆಗಳ ಜೊತೆಗೆ ಹಳದಿ ಗರಿಗಳು",
          "ಪೀಡಿತ ಗಿಡಗಳ ಒಣಗುವುದು",
          "ಹಳದಿ ವಲಯಗಳೊಂದಿಗೆ ಕಂದು ಚುಕ್ಕೆಗಳು"
        ],
        causes: [
          "Bacterial pathogen Xanthomonas oryzae",
          "High humidity conditions",
          "Wounded plant tissues",
          "Contaminated water or tools"
        ],
        knCauses: [
          "ಬ್ಯಾಕ್ಟೀರಿಯಾ ಪಾಥೋಜನ್ Xanthomonas oryzae",
          "ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ ಪರಿಸ್ಥಿತಿಗಳು",
          "ಗಾಯಗೊಂಡ ಗಿಡ ಭಾಗಗಳು",
          "ಕಲುಷಿತ ನೀರು ಅಥವಾ ಉಪಕರಣಗಳು"
        ],
        treatment: [
          "Apply copper-based bactericides",
          "Remove and destroy infected plants",
          "Improve field drainage",
          "Use resistant varieties"
        ],
        knTreatment: [
          "ತಾಮ್ರ ಆಧಾರಿತ ಬ್ಯಾಕ್ಟೀರಿಸೈಡ್ ಬಳಸಿ",
          "ಪೀಡಿತ ಗಿಡಗಳನ್ನು ತೆಗೆದು ನಾಶಮಾಡಿ",
          "ಹೊಲದ ನೀರು ಹರಿವು ಸುಧಾರಿಸಿ",
          "ಪ್ರತಿರೋಧಕ ಜಾತಿಗಳನ್ನು ಬಳಸಿ"
        ],
        prevention: [
          "Plant resistant cultivars",
          "Maintain proper field sanitation",
          "Avoid overhead irrigation",
          "Use certified disease-free seeds"
        ],
        knPrevention: [
          "ಪ್ರತಿರೋಧಕ ಜಾತಿಗಳನ್ನು ನೆಡಿ",
          "ಸರಿಯಾದ ಹೊಲ ಸ್ವಚ್ಛತೆ ಕಾಯ್ದುಕೊಳ್ಳಿ",
          "ಮೇಲಿನಿಂದ ನೀರಾವರಿ ತಪ್ಪಿಸಿ",
          "ಪ್ರಮಾಣಿತ ರೋಗರಹಿತ ಬೀಜಗಳನ್ನು ಬಳಸಿ"
        ],
        conditions: {
          temperature: "25-30°C",
          humidity: ">80%",
          season: "Rainy season"
        }
      },
      {
        name: "Brown Spot",
        knName: "ಕಂದು ಚುಕ್ಕೆ",
        scientificName: "Bipolaris oryzae",
        severity: "Medium",
        category: "Fungal",
        description: "A fungal disease that causes brown spots on rice leaves, affecting photosynthesis and grain quality.",
        knDescription: "ಭತ್ತದ ಎಲೆಗಳಲ್ಲಿ ಕಂದು ಚುಕ್ಕೆಗಳನ್ನು ಉಂಟುಮಾಡುವ ಶಿಲೀಂಧ್ರ ರೋಗ, ಇದು ಪ್ರಕಾಶಸಂಶ್ಲೇಷಣೆ ಮತ್ತು ಧಾನ್ಯ ಗುಣಮಟ್ಟವನ್ನು ಪರಿಣಾಮಗೊಳಿಸುತ್ತದೆ.",
        symptoms: [
          "Small brown spots on leaves",
          "Circular lesions with dark borders",
          "Premature leaf senescence",
          "Reduced grain quality"
        ],
        knSymptoms: [
          "ಎಲೆಗಳ ಮೇಲೆ ಸಣ್ಣ ಕಂದು ಚುಕ್ಕೆಗಳು",
          "ಕತ್ತಲೆ ಗಡಿಗಳಿರುವ ವೃತ್ತಾಕಾರದ ಗಾಯಗಳು",
          "ಎಲೆಗಳ ಸಮಯಕ್ಕಿಂತ ಮುಂಚಿತ ವೃದ್ಧಿ",
          "ಧಾನ್ಯ ಗುಣಮಟ್ಟ ಕಡಿಮೆಯಾಗುವುದು"
        ],
        causes: [
          "Fungal pathogen Bipolaris oryzae",
          "Nutrient deficiency",
          "Water stress conditions",
          "Poor soil management"
        ],
        knCauses: [
          "ಶಿಲೀಂಧ್ರ ಪಾಥೋಜನ್ Bipolaris oryzae",
          "ಪೌಷ್ಟಿಕಾಂಶ ಕೊರತೆ",
          "ನೀರಿನ ಒತ್ತಡ ಪರಿಸ್ಥಿತಿಗಳು",
          "ಕೆಟ್ಟ ಮಣ್ಣಿನ ನಿರ್ವಹಣೆ"
        ],
        treatment: [
          "Apply fungicide sprays",
          "Improve nutrition management",
          "Ensure adequate water supply",
          "Remove infected debris"
        ],
        knTreatment: [
          "ಶಿಲೀಂಧ್ರನಾಶಕ ಸಿಂಪಡಿಸಿ",
          "ಪೌಷ್ಟಿಕ ನಿರ್ವಹಣೆಯನ್ನು ಸುಧಾರಿಸಿ",
          "ಸಾಕಷ್ಟು ನೀರಿನ ಪೂರೈಕೆ ಖಚಿತಪಡಿಸಿ",
          "ಪೀಡಿತ ಅವಶೇಷಗಳನ್ನು ತೆಗೆದುಹಾಕಿ"
        ],
        prevention: [
          "Balanced fertilization",
          "Proper water management",
          "Crop rotation practices",
          "Use of resistant varieties"
        ],
        knPrevention: [
          "ಸಮತೋಲನ ಗೊಬ್ಬರ ಬಳಕೆ",
          "ಸರಿಯಾದ ನೀರಿನ ನಿರ್ವಹಣೆ",
          "ಬೆಳೆ ಪರಿವರ್ತನೆ ಅಭ್ಯಾಸಗಳು",
          "ಪ್ರತಿರೋಧಕ ಜಾತಿಗಳ ಬಳಕೆ"
        ],
        conditions: {
          temperature: "20-25°C",
          humidity: "60-80%",
          season: "All seasons"
        }
      },
      {
        name: "Leaf Smut",
        knName: "ಆಕಳಿನ ಕರಿಕುಡುರೆ",
        scientificName: "Entyloma oryzae",
        severity: "Medium",
        category: "Fungal",
        description: "A fungal disease causing blackish smut on rice leaves, leading to reduced photosynthesis and yield.",
        knDescription: "ಭತ್ತದ ಎಲೆಗಳಲ್ಲಿ ಕಪ್ಪು ಬಣ್ಣದ ಕರಿಕುಡುರೆ ಉಂಟುಮಾಡುವ ಶಿಲೀಂಧ್ರ ರೋಗ, ಇದು ಪ್ರಕಾಶಸಂಶ್ಲೇಷಣೆ ಮತ್ತು ಉತ್ಪಾದನೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.",
        symptoms: [
          "Blackish smut on leaves",
          "Irregular lesions",
          "Leaf curling",
          "Reduced plant vigor"
        ],
        knSymptoms: [
          "ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು ಬಣ್ಣದ ಕರಿಕುಡುರೆ",
          "ಅನಿಯಮಿತ ಗಾಯಗಳು",
          "ಎಲೆಗಳ ಮುರಿದುಕೊಳ್ಳುವುದು",
          "ಗಿಡದ ಶಕ್ತಿಯ ಕಡಿತ"
        ],
        causes: [
          "Fungal pathogen Entyloma oryzae",
          "High humidity",
          "Dense planting",
          "Poor air circulation"
        ],
        knCauses: [
          "ಶಿಲೀಂಧ್ರ ಪಾಥೋಜನ್ Entyloma oryzae",
          "ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ",
          "ಘನವಾದ ನೆಡುವಿಕೆ",
          "ಕೆಟ್ಟ ಗಾಳಿಯ ಹರಿವು"
        ],
        treatment: [
          "Apply recommended fungicides",
          "Thin out dense crops",
          "Improve air circulation",
          "Remove infected leaves"
        ],
        knTreatment: [
          "ಶಿಫಾರಸು ಮಾಡಿದ ಶಿಲೀಂಧ್ರನಾಶಕ ಬಳಸಿ",
          "ಘನ ಬೆಳೆಗಳನ್ನು ತೆಗೆಯಿರಿ",
          "ಗಾಳಿಯ ಹರಿವನ್ನು ಸುಧಾರಿಸಿ",
          "ಪೀಡಿತ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ"
        ],
        prevention: [
          "Use disease-free seeds",
          "Avoid dense planting",
          "Maintain field hygiene",
          "Monitor humidity levels"
        ],
        knPrevention: [
          "ರೋಗರಹಿತ ಬೀಜಗಳನ್ನು ಬಳಸಿ",
          "ಘನವಾದ ನೆಡುವಿಕೆಯನ್ನು ತಪ್ಪಿಸಿ",
          "ಹೊಲದ ಸ್ವಚ್ಛತೆ ಕಾಯ್ದುಕೊಳ್ಳಿ",
          "ಆರ್ದ್ರತೆ ಮಟ್ಟವನ್ನು ಗಮನಿಸಿ"
        ],
        conditions: {
          temperature: "22-28°C",
          humidity: "70-90%",
          season: "Monsoon"
        }
      }
    ]);

    // Create sample detections
    await Detection.create([
      {
        fieldId: fields[0]._id,
        disease: "Bacterial Blight",
        severity: "High",
        date: "2024-01-20",
        status: "Completed",
        confidence: 95,
        notes: "Bacterial blight detected and treated successfully."
      },
      {
        fieldId: fields[1]._id,
        disease: "Healthy",
        severity: "None",
        date: "2024-01-21",
        status: "Completed",
        confidence: 91,
        notes: "Regular health check. No diseases detected."
      },
      {
        fieldId: fields[2]._id,
        disease: "Brown Spot",
        severity: "Medium",
        date: "2024-01-22",
        status: "Completed",
        confidence: 88,
        notes: "Brown spot detected and treated."
      },
      {
        fieldId: fields[0]._id,
        disease: "Bacterial Blight",
        severity: "High",
        date: "2024-01-23",
        status: "Completed",
        confidence: 92,
        notes: "Follow-up scan after treatment. Condition improving."
      },
      {
        fieldId: fields[1]._id,
        disease: "Healthy",
        severity: "None",
        date: "2024-01-24",
        status: "Completed",
        confidence: 94,
        notes: "Weekly health check. All plants healthy."
      },
      {
        fieldId: fields[2]._id,
        disease: "Leaf Smut",
        severity: "Medium",
        date: "2024-01-25",
        status: "Completed",
        confidence: 87,
        notes: "Leaf smut detected. Treatment applied."
      },
      {
        fieldId: fields[0]._id,
        disease: "Healthy",
        severity: "None",
        date: "2024-01-26",
        status: "Completed",
        confidence: 89,
        notes: "Post-treatment scan. Disease cleared."
      },
      {
        fieldId: fields[1]._id,
        disease: "Brown Spot",
        severity: "Low",
        date: "2024-01-27",
        status: "Completed",
        confidence: 76,
        notes: "Minor brown spot detected. Monitoring."
      },
      {
        fieldId: fields[2]._id,
        disease: "Healthy",
        severity: "None",
        date: "2024-01-28",
        status: "Completed",
        confidence: 93,
        notes: "Final health check. All clear."
      }
    ]);

    console.log('Sample data seeded successfully!');
    console.log(`Created ${fields.length} fields, ${diseases.length} diseases, and 9 detections`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedData(); 
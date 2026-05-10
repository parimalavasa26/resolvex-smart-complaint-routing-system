const INCIDENT_TYPES = ['Flood', 'Fire', 'Accident', 'Traffic', 'Power Failure', 'Water Leakage', 'Road Damage', 'Smoke Zones', 'Infrastructure Damage'];
const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];
const PREDICTIONS = [
  'Flood spread prediction: expanding 2km South',
  'Traffic growth prediction: gridlock in 15 mins',
  'Danger zone expansion: evacuate 500m radius',
  'Infrastructure stress forecasting: structural failure risk 85%'
];

const BASE_LAT = 17.3850;
const BASE_LNG = 78.4867;

function generateScanResult() {
  const isAnomaly = Math.random() > 0.4; // 60% chance of anomaly
  if (!isAnomaly) return { status: 'Clear', message: 'Sector scan complete. No anomalies.' };

  const type = INCIDENT_TYPES[Math.floor(Math.random() * INCIDENT_TYPES.length)];
  const severity = SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)];
  
  const latOffset = (Math.random() - 0.5) * 0.15;
  const lngOffset = (Math.random() - 0.5) * 0.15;

  return {
    status: 'Anomaly Detected',
    message: `Satellite AI detected possible ${type.toLowerCase()} anomaly.`,
    data: {
      type,
      severity,
      lat: BASE_LAT + latOffset,
      lng: BASE_LNG + lngOffset,
      confidence: Math.floor(Math.random() * 15) + 85, // 85-99%
      timestamp: new Date().toISOString()
    }
  };
}

function generatePrediction() {
  return PREDICTIONS[Math.floor(Math.random() * PREDICTIONS.length)];
}

module.exports = { generateScanResult, generatePrediction };

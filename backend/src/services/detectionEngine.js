const { generateScanResult, generatePrediction } = require('./satelliteAI');
const { processNewIncident } = require('./emergencyManager');

let scanInterval = null;
let ioInstance = null;

function getRecommendedAction(type) {
  switch(type) {
    case 'Flood': return 'Dispatch drainage clearing team; issue local alerts.';
    case 'Fire': return 'Dispatch fire brigade to location immediately.';
    case 'Accident': return 'Dispatch ambulance and traffic police.';
    case 'Traffic': return 'Reroute traffic via alternative corridors.';
    case 'Power Failure': return 'Notify local grid maintenance unit.';
    case 'Water Leakage': return 'Dispatch water works repair crew.';
    case 'Road Damage': return 'Schedule pothole repair; place warning cones.';
    case 'Smoke Zones': return 'Deploy drone surveillance to identify source.';
    case 'Infrastructure Damage': return 'Immediate structural assessment required.';
    default: return 'Investigate further.';
  }
}

function processAnomaly(data) {
  const incidentData = {
    id: `inc_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    ...data,
    status: 'Active',
    action: getRecommendedAction(data.type),
    impact: Math.floor(Math.random() * 1000) + ' citizens affected',
    zone: `Sector ${Math.floor(Math.random() * 99) + 1}X`
  };

  // Delegate to emergency manager to route and store
  return processNewIncident(incidentData);
}

function startSurveillance(io) {
  ioInstance = io;
  if (scanInterval) clearInterval(scanInterval);

  // Emit an initial set of incidents
  for(let i=0; i<10; i++) {
    const scan = generateScanResult();
    if (scan.status === 'Anomaly Detected') {
      processAnomaly(scan.data);
    }
  }

  // Periodic satellite sweep
  scanInterval = setInterval(() => {
    // 1. Radar Sweep Event
    ioInstance.emit('satellite_scan_update', { message: 'Initiating orbital sweep...', progress: Math.random() });

    setTimeout(() => {
      // 2. Scan Result
      const result = generateScanResult();
      ioInstance.emit('scan_result', { message: result.message, status: result.status });

      // 3. Process Anomaly into Incident
      if (result.status === 'Anomaly Detected') {
        const incident = processAnomaly(result.data);
        ioInstance.emit('new_incident', incident);
        
        // 4. Sometimes trigger Prediction or Cluster if Critical
        if (incident.severity === 'Critical') {
          setTimeout(() => {
            ioInstance.emit('ai_prediction', { 
              targetId: incident.id,
              prediction: generatePrediction() 
            });
          }, 2000);
          
          if (Math.random() > 0.5) {
             setTimeout(() => {
               ioInstance.emit('incident_cluster', {
                 message: 'High Risk Zone Created: Multiple anomalies clustered.',
                 lat: incident.lat,
                 lng: incident.lng,
                 radius: 1000 // meters
               });
             }, 4000);
          }
        }
      }
    }, 1500); // simulate processing delay
  }, 4500);
}

function stopSurveillance() {
  if (scanInterval) {
    clearInterval(scanInterval);
    scanInterval = null;
  }
}

function getIncidents() {
  return incidents;
}

module.exports = { startSurveillance, stopSurveillance, getIncidents, processAnomaly };

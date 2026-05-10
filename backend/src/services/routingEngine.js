const DEPARTMENTS = {
  'Flood': 'Disaster Management',
  'Fire': 'Fire Department',
  'Accident': 'Police',
  'Traffic': 'Traffic Police',
  'Power Failure': 'Electricity Board',
  'Water Leakage': 'Water Board',
  'Road Damage': 'Road Maintenance',
  'Smoke Zones': 'Fire Department',
  'Infrastructure Damage': 'Disaster Management'
};

function calculatePriority(severity, confidence) {
  if (severity === 'Critical') return 'Critical Emergency';
  if (severity === 'High') return 'High Risk';
  if (severity === 'Medium' && confidence > 90) return 'Urgent';
  return 'Normal';
}

function calculateETA(priority) {
  switch (priority) {
    case 'Critical Emergency': return Math.floor(Math.random() * 5) + 2; // 2-6 mins
    case 'High Risk': return Math.floor(Math.random() * 10) + 5; // 5-14 mins
    case 'Urgent': return Math.floor(Math.random() * 15) + 10; // 10-24 mins
    default: return Math.floor(Math.random() * 30) + 20; // 20-49 mins
  }
}

function routeIncident(incident) {
  const department = DEPARTMENTS[incident.type] || 'General Authority';
  const priority = calculatePriority(incident.severity, incident.confidence);
  const eta = calculateETA(priority);
  
  return {
    ...incident,
    assignedDepartment: department,
    priorityLevel: priority,
    responseETA: eta,
    routedAt: new Date().toISOString(),
    status: 'Routed',
    timeline: [
      { step: 'AI Detection', time: incident.timestamp, status: 'completed' },
      { step: 'Smart Routing', time: new Date().toISOString(), status: 'completed' },
      { step: 'Team Assignment', time: null, status: 'pending' },
      { step: 'Dispatch', time: null, status: 'pending' },
      { step: 'Response Started', time: null, status: 'pending' },
      { step: 'Resolved', time: null, status: 'pending' }
    ]
  };
}

module.exports = { routeIncident, DEPARTMENTS };

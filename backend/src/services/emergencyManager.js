const { routeIncident } = require('./routingEngine');

let departmentsState = {
  'Disaster Management': { available: 5, active: 2, efficiency: '94%', load: 'High' },
  'Fire Department': { available: 8, active: 4, efficiency: '98%', load: 'Medium' },
  'Police': { available: 20, active: 12, efficiency: '92%', load: 'High' },
  'Traffic Police': { available: 15, active: 8, efficiency: '88%', load: 'Medium' },
  'Electricity Board': { available: 6, active: 3, efficiency: '95%', load: 'Low' },
  'Water Board': { available: 4, active: 5, efficiency: '85%', load: 'Critical' },
  'Road Maintenance': { available: 10, active: 2, efficiency: '90%', load: 'Low' }
};

let activeEmergencies = [];
let managerInterval = null;
let ioInstance = null;

function processNewIncident(incident) {
  const routed = routeIncident(incident);
  activeEmergencies.unshift(routed);
  if (activeEmergencies.length > 50) activeEmergencies.pop();

  if (ioInstance) {
    ioInstance.emit('emergency_routed', routed);
    
    // Simulate team assignment after 3 seconds
    setTimeout(() => {
      const idx = activeEmergencies.findIndex(e => e.id === routed.id);
      if (idx !== -1) {
        activeEmergencies[idx].status = 'Team Assigned';
        activeEmergencies[idx].timeline[2].time = new Date().toISOString();
        activeEmergencies[idx].timeline[2].status = 'completed';
        
        // Update department stats
        if (departmentsState[routed.assignedDepartment]) {
          departmentsState[routed.assignedDepartment].available = Math.max(0, departmentsState[routed.assignedDepartment].available - 1);
          departmentsState[routed.assignedDepartment].active += 1;
        }

        ioInstance.emit('emergency_updated', activeEmergencies[idx]);
        ioInstance.emit('departments_update', departmentsState);
        
        // Broadcast notification
        ioInstance.emit('live_notification', {
          message: `Emergency Team Dispatched from ${routed.assignedDepartment}`,
          type: 'dispatch',
          incidentId: routed.id
        });
      }
    }, 3000);
  }
  return routed;
}

function startEmergencyManager(io) {
  ioInstance = io;
  
  if (managerInterval) clearInterval(managerInterval);
  
  managerInterval = setInterval(() => {
    // Escalate older unresolved incidents
    const now = Date.now();
    let escalated = false;

    activeEmergencies = activeEmergencies.map(e => {
      const timeSinceRouted = now - new Date(e.routedAt).getTime();
      if (e.status !== 'Resolved' && timeSinceRouted > 15000 && e.priorityLevel !== 'Critical Emergency' && !e.escalated) {
        e.escalated = true;
        e.priorityLevel = e.priorityLevel === 'Normal' ? 'Urgent' : e.priorityLevel === 'Urgent' ? 'High Risk' : 'Critical Emergency';
        e.status = 'Escalated';
        escalated = true;
        
        ioInstance.emit('live_notification', {
          message: `Incident Escalated: ${e.type} in ${e.zone}. Higher authority notified.`,
          type: 'escalation',
          incidentId: e.id
        });
      }
      return e;
    });

    if (escalated) {
      ioInstance.emit('emergencies_sync', activeEmergencies);
    }
  }, 5000);
}

function getActiveEmergencies() {
  return activeEmergencies;
}

function getDepartmentsState() {
  return departmentsState;
}

module.exports = { startEmergencyManager, processNewIncident, getActiveEmergencies, getDepartmentsState };

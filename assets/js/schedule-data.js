const scheduleData = [
  {"id":"B1","level":"Beginner","location":"North Pool","day":"Mon","time":"5:00–5:45 PM","instructor":"Maya","spots":6},
  {"id":"B2","level":"Beginner","location":"South Pool","day":"Wed","time":"6:00–6:45 PM","instructor":"Evan","spots":2},
  {"id":"I1","level":"Intermediate","location":"North Pool","day":"Tue","time":"5:00–5:45 PM","instructor":"Sam","spots":4},
  {"id":"A1","level":"Advanced","location":"South Pool","day":"Thu","time":"7:00–7:45 PM","instructor":"Lee","spots":1},
  {"id":"P1","level":"Private 1-on-1","location":"North Pool","day":"Sat","time":"Any (booked)","instructor":"Staff","spots":5},
  {"id":"PT1","level":"Parent & Tot","location":"Downtown Pool","day":"Sat","time":"9:00–9:30 AM","instructor":"Maya","spots":3},
  {"id":"AD1","level":"Adult Lessons","location":"North Pool","day":"Wed","time":"7:00–7:45 PM","instructor":"Jordan","spots":8},
  {"id":"L1","level":"Lifesaving","location":"South Pool","day":"Fri","time":"6:00–7:30 PM","instructor":"Avery","spots":2}
];

const locations = Array.from(new Set(scheduleData.map(item => item.location))).sort();
const levels = Array.from(new Set(scheduleData.map(item => item.level))).sort();

export { scheduleData, locations, levels };

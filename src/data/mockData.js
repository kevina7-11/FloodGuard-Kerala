export const mockDistricts = [
  { id: "tvm", name: "Thiruvananthapuram", risk: "Low", riverLevel: 2.1, rainfall: 15, coords: [8.5241, 76.9366] },
  { id: "klm", name: "Kollam", risk: "Low", riverLevel: 3.4, rainfall: 22, coords: [8.8932, 76.6141] },
  { id: "pta", name: "Pathanamthitta", risk: "High", riverLevel: 8.9, rainfall: 145, coords: [9.2648, 76.7870] },
  { id: "alp", name: "Alappuzha", risk: "Critical", riverLevel: 10.2, rainfall: 180, coords: [9.4981, 76.3388] },
  { id: "ktm", name: "Kottayam", risk: "High", riverLevel: 7.8, rainfall: 130, coords: [9.5916, 76.5222] },
  { id: "idk", name: "Idukki", risk: "Moderate", riverLevel: 6.5, rainfall: 85, coords: [9.8500, 76.9667] },
  { id: "ekm", name: "Ernakulam", risk: "Critical", riverLevel: 9.8, rainfall: 210, coords: [9.9816, 76.2999] },
  { id: "tcr", name: "Thrissur", risk: "Moderate", riverLevel: 5.2, rainfall: 65, coords: [10.5276, 76.2144] },
  { id: "pkd", name: "Palakkad", risk: "Low", riverLevel: 4.1, rainfall: 30, coords: [10.7867, 76.6548] },
  { id: "mpm", name: "Malappuram", risk: "Moderate", riverLevel: 6.8, rainfall: 95, coords: [11.0733, 76.0740] },
  { id: "koz", name: "Kozhikode", risk: "High", riverLevel: 8.2, rainfall: 155, coords: [11.2588, 75.7804] },
  { id: "wyd", name: "Wayanad", risk: "Critical", riverLevel: 9.5, rainfall: 195, coords: [11.6854, 76.1320] },
  { id: "knr", name: "Kannur", risk: "Moderate", riverLevel: 5.9, rainfall: 70, coords: [11.8745, 75.3704] },
  { id: "ksr", name: "Kasaragod", risk: "Low", riverLevel: 3.5, rainfall: 25, coords: [12.5102, 74.9852] }
];

export const mockAlerts = [
  { id: 1, type: "critical", message: "Red Alert issued for Ernakulam and Alappuzha. Evacuation in progress.", time: "10 mins ago" },
  { id: 2, type: "warning", message: "Pamba river water level rising dangerously.", time: "35 mins ago" },
  { id: 3, type: "info", message: "NDRF teams deployed to Wayanad hilly regions.", time: "1 hour ago" }
];

export const mockCamps = [
  { id: 1, name: "St. Mary's School, Aluva", district: "Ernakulam", occupancy: "450/500", food: "Available", medical: "Available", water: "Available", status: "Critical" },
  { id: 2, name: "Govt College, Kuttanad", district: "Alappuzha", occupancy: "320/400", food: "Low", medical: "Available", water: "Low", status: "Warning" },
  { id: 3, name: "Community Hall, Ranni", district: "Pathanamthitta", occupancy: "150/300", food: "Available", medical: "On Call", water: "Available", status: "Safe" },
  { id: 4, name: "Town Hall, Kalpetta", district: "Wayanad", occupancy: "580/600", food: "Available", medical: "Available", water: "Low", status: "Critical" },
  { id: 5, name: "KV High School, Chengannur", district: "Alappuzha", occupancy: "210/500", food: "Available", medical: "Available", water: "Available", status: "Safe" }
];

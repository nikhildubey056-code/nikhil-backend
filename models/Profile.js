const mongoose = require('mongoose');
const profileSchema = new mongoose.Schema({
  name: { type: String, default: 'Nikhil Dubey' },
  tagline: { type: String, default: 'Menace to Monk' },
  photo: { type: String, default: null },
  email: { type: String, default: 'nikhildubey056@gmail.com' },
  linkedin: { type: String, default: 'https://www.linkedin.com/in/nikhildubey01' },
  location: { type: String, default: 'Ranchi, Jharkhand, India' }
}, { timestamps: true });
module.exports = mongoose.model('Profile', profileSchema);

const mongoose = require('mongoose');
const articleSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  content: { type: String, required: true, trim: true },
  category: { type: String, enum: ['UPSC & Civil Services','Sociology','Technology & ML','Book Review','Personal Reflection','Governance & Policy','Menace to Monk','General Studies'], default: 'Personal Reflection' },
  status: { type: String, enum: ['published', 'draft'], default: 'draft' },
  coverImage: { type: String, default: null },
  views: { type: Number, default: 0 },
  readTime: { type: Number, default: 1 }
}, { timestamps: true });
articleSchema.pre('save', function(next) {
  this.readTime = Math.max(1, Math.ceil(this.content.split(/\s+/).length / 200));
  next();
});
module.exports = mongoose.model('Article', articleSchema);

// models/Report.js
import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  reportName: { type: String, required: true },
  dateGenerated: { type: Date, default: Date.now },
  audience: { type: String, required: true },
  keyMetricsSummary: { type: String, required: true },
});

const Report = mongoose.model('Report', reportSchema);
export default Report;

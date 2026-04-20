import mongoose, { Schema, Document } from 'mongoose';
import { IRequestHistory } from '../types';

export interface IRequestHistoryDocument extends IRequestHistory, Document {}

const RequestHistorySchema: Schema = new Schema({
  userId: { type: String, required: false, index: true },
  config: {
    method: { type: String, required: true },
    url: { type: String, required: true },
    headers: { type: Map, of: String },
    body: { type: Schema.Types.Mixed },
    queryParams: { type: Map, of: String },
    auth: {
      type: { type: String, enum: ['Bearer', 'ApiKey', 'Basic', 'None'], default: 'None' },
      token: String,
      key: String,
      value: String,
      username: String,
      password: String,
    }
  },
  response: {
    status: Number,
    statusText: String,
    headers: { type: Map, of: String },
    body: { type: Schema.Types.Mixed },
    responseTime: Number,
    size: Number,
  },
  createdAt: { type: Date, default: Date.now }
});

export const RequestHistory = mongoose.model<IRequestHistoryDocument>('RequestHistory', RequestHistorySchema);

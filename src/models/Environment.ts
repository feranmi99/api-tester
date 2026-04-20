import mongoose, { Schema, Document } from 'mongoose';
import { IEnvironment } from '../types';

export interface IEnvironmentDocument extends IEnvironment, Document {}

const EnvironmentSchema: Schema = new Schema({
  name: { type: String, required: true },
  userId: { type: String, required: false, index: true },
  variables: { type: Map, of: String, default: {} },
  isActive: { type: Boolean, default: false }
});

export const Environment = mongoose.model<IEnvironmentDocument>('Environment', EnvironmentSchema);

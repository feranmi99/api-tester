import mongoose, { Schema, Document } from 'mongoose';
import { ICollection } from '../types';

export interface ICollectionDocument extends ICollection, Document {}

const CollectionSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  userId: { type: String, required: false, index: true },
  requests: [{ type: Schema.Types.ObjectId, ref: 'RequestHistory' }],
}, {
  timestamps: true
});

export const Collection = mongoose.model<ICollectionDocument>('Collection', CollectionSchema);

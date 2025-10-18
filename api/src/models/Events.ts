import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  description?: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema: Schema<IEvent> = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    date: { type: Date, required: true }
  },
  { timestamps: true }
);

export const Event: Model<IEvent> = mongoose.model<IEvent>('Event', EventSchema);
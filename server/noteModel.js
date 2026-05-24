import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    roomId: { type: String, required: true, unique: true, index: true },
    title: { type: String, default: 'Untitled Note' },
    content: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Note = mongoose.model('Note', noteSchema);

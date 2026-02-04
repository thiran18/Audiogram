import mongoose, { Schema, Document, Types } from "mongoose";

export interface IResult {
  frequency: number;
  decibel: number;
  ear: "left" | "right";
  masking: "masked" | "unmasked";
}

export interface IAudiogram extends Document {
  patientName: string;
  date: string;
  results: IResult[];
  status: string;
  userId: Types.ObjectId;
}

const ResultSchema = new Schema<IResult>(
  {
    frequency: { type: Number, required: true },
    decibel: { type: Number, required: true },
    ear: { type: String, enum: ["left", "right"], required: true },
    masking: { type: String, enum: ["masked", "unmasked"], required: true },
  },
  { _id: false }
);

const AudiogramSchema = new Schema<IAudiogram>(
  {
    patientName: { type: String, required: true },
    date: { type: String, required: true },
    results: { type: [ResultSchema], required: true },
    status: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const Audiogram = mongoose.model<IAudiogram>("Audiogram", AudiogramSchema);

export default Audiogram;

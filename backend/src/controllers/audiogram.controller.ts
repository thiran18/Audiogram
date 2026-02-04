/*import Audiogram from "../models/Audiogram.js";

export const saveAudiogram = async (req: any, res: any) => {
  try {
    const audiogram = await Audiogram.create({
      patientName: req.body.patientName,
      date: req.body.date,
      results: req.body.results,
      status: req.body.status,
      userId: req.user.id,
    });

    res.json({ message: "Audiogram saved", audiogram });
  } catch (err) {
    res.status(500).json({ message: "Failed to save audiogram" });
  }
};

export const getMyAudiograms = async (req: any, res: any) => {
  try {
    const list = await Audiogram.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch audiograms" });
  }
};
*/
import { Request, Response } from "express";
import Audiogram from "../models/Audiogram.js";

export const saveAudiogram = async (req: Request, res: Response) => {
  try {
    const { patientName, date, results, status } = req.body;

    if (!patientName || !results) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // userId comes from auth middleware
    const userId = (req as any).user.id;

    const audiogram = await Audiogram.create({
      patientName,
      date,
      results,
      status,
      userId,
    });

    res.status(201).json({
      message: "Audiogram saved successfully",
      audiogram,
    });
  } catch (error) {
    console.error("❌ Save audiogram error:", error);
    res.status(500).json({ message: "Failed to save audiogram" });
  }
};

export const getAudiograms = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const audiograms = await Audiogram.find({ userId }).sort({ createdAt: -1 });

    res.json(audiograms);
  } catch (error) {
    console.error("❌ Fetch audiograms error:", error);
    res.status(500).json({ message: "Failed to fetch audiograms" });
  }
};

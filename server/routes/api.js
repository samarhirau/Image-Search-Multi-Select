import express from "express";
import axios from "axios";
import Search from "../models/Search.js";

const router = express.Router();

function ensureAuth(req, res, next) {
  if (req.user) return next();
  res.status(401).json({ ok: false, message: "Unauthorized" });
}

router.post("/search", ensureAuth, async (req, res) => {
  const { term } = req.body;
  if (!term) return res.status(400).json({ ok: false, message: "Missing term" });

  await Search.create({ userId: req.user._id, term });

  const unsplashUrl = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(term)}&per_page=30`;
  const unsplashRes = await axios.get(unsplashUrl, {
    headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` }
  });

  res.json({ ok: true, results: unsplashRes.data.results, total: unsplashRes.data.total });
});

router.get("/top-searches", ensureAuth, async (req, res) => {
  const data = await Search.aggregate([
    { $group: { _id: "$term", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 },
    { $project: { term: "$_id", count: 1, _id: 0 } }
  ]);
  res.json({ ok: true, top: data });
});

router.get("/history", ensureAuth, async (req, res) => {
  const history = await Search.find({ userId: req.user._id }).sort({ timestamp: -1 }).limit(100);
  res.json({ ok: true, history });
});

export default router;

import { Router } from "express";
import { z } from "zod";
import { Todo } from "../models/Todo.js";

const router = Router();

const createSchema = z.object({
  title: z.string().min(1),
  note: z.string().optional(),
  dueAt: z.coerce.date().optional()
});

const updateSchema = z.object({
  title: z.string().min(1).optional(),
  note: z.string().optional(),
  completed: z.boolean().optional(),
  dueAt: z.coerce.date().nullable().optional()
});

router.get("/", async (req, res) => {
  const { page = 1, limit = 10, q, completed } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: q, $options: "i" };
  if (completed !== undefined) filter.completed = completed === "true";
  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    Todo.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Todo.countDocuments(filter)
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

router.get("/:id", async (req, res) => {
  const item = await Todo.findById(req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

router.post("/", async (req, res, next) => {
  try {
    const data = createSchema.parse(req.body);
    const item = await Todo.create(data);
    res.status(201).json(item);
  } catch (e) { next(e); }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const data = updateSchema.parse(req.body);
    const item = await Todo.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (e) { next(e); }
});

router.delete("/:id", async (req, res) => {
  const item = await Todo.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json({ ok: true });
});

router.post("/:id/toggle", async (req, res) => {
  const item = await Todo.findById(req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  item.completed = !item.completed;
  await item.save();
  res.json(item);
});

export default router;

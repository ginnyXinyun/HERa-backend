import express from "express";
import { supabase } from "../lib/supabaseClient.js";
import { nanoid } from "nanoid";

export const router = express.Router();

// POST /letters → store encrypted message
router.post("/", async (req, res) => {
  const id = nanoid(8);
  const { encrypted_message } = req.body;

  const { error } = await supabase
    .from("letters")
    .insert({ id, encrypted_message });

  if (error) return res.status(400).json({ error: error.message });
  res.json({ id });
});

// GET /letters/:id → fetch encrypted message
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase
    .from("letters")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) return res.status(404).json({ error: "Not found" });
  res.json(data);
});

// DELETE /letters/:id → burn after read
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await supabase.from("letters").delete().eq("id", id);
  res.json({ message: "Letter burned" });
});

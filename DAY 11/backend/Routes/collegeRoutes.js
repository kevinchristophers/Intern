import express from "express";

const router = express.Router();
let colleges = [];
let nextId = 1;

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function findCollegeIndex(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return -1;
  }
  return colleges.findIndex((college) => college.id === id);
}

export function resetColleges() {
  colleges = [];
  nextId = 1;
}

// GET - Retrieve all college records
router.get("/", (req, res) => {
  res.status(200).json(colleges);
});

// POST - Add a new college record
router.post("/", (req, res) => {
  const { name, location } = req.body ?? {};

  if (!isNonEmptyString(name) || !isNonEmptyString(location)) {
    return res
      .status(400)
      .json({ message: "Name and location are required" });
  }

  const newCollege = {
    id: nextId++,
    name: name.trim(),
    location: location.trim(),
  };

  colleges.push(newCollege);
  res.status(201).json(newCollege);
});

// PUT - Update an existing college record
router.put("/:id", (req, res) => {
  const index = findCollegeIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "College not found" });
  }

  const { name, location } = req.body ?? {};
  const hasValidName = name !== undefined && isNonEmptyString(name);
  const hasValidLocation = location !== undefined && isNonEmptyString(location);

  if (
    (name !== undefined && !hasValidName) ||
    (location !== undefined && !hasValidLocation) ||
    (!hasValidName && !hasValidLocation)
  ) {
    return res
      .status(400)
      .json({ message: "Provide a valid name or location to update" });
  }

  const current = colleges[index];
  colleges[index] = {
    ...current,
    name: hasValidName ? name.trim() : current.name,
    location: hasValidLocation ? location.trim() : current.location,
  };

  res.status(200).json(colleges[index]);
});

// DELETE - Delete a college record
router.delete("/:id", (req, res) => {
  const index = findCollegeIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "College not found" });
  }

  const [deletedCollege] = colleges.splice(index, 1);
  res.status(200).json({
    message: "College deleted successfully",
    college: deletedCollege,
  });
});

export default router;

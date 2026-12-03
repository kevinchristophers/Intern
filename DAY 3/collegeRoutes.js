import express from "express";
import College from "./Collegeschema.js";
import checkRole from "./middleware/checkRole.js";

const router = express.Router();

// CREATE - POST
router.post("/", async (req, res) => {
    try {
        const college = new College(req.body);

        await college.save();

        res.status(201).json({
            message: "College member added successfully",
            data: college
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// READ ALL - GET
router.get("/", async (req, res) => {
    try {
        const colleges = await College.find();

        res.status(200).json(colleges);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// READ BY ID - GET
router.get("/:id", async (req, res) => {
    try {
        const college = await College.findById(req.params.id);

        if (!college) {
            return res.status(404).json({
                message: "College member not found"
            });
        }

        res.status(200).json(college);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// UPDATE - PUT
router.put("/:id", async (req, res) => {
    try {
        const college = await College.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!college) {
            return res.status(404).json({
                message: "College member not found"
            });
        }

        res.status(200).json({
            message: "Updated successfully",
            data: college
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// DELETE - DELETE
router.delete("/:id",checkRole, async (req, res) => {
    try {
        const college = await College.findByIdAndDelete(req.params.id);

        if (!college) {
            return res.status(404).json({
                message: "College member not found"
            });
        }

        res.status(200).json({
            message: "Deleted successfully",
            data: college
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

export default router;
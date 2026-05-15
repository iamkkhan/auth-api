const express = require("express");
const { z } = require("zod");
const {
  getMe,
  getUsers,
  getUserById,
  updateUserRole,
  deleteUser,
} = require("../controllers/userController");
const asyncHandler = require("../middleware/asyncHandler");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");

const router = express.Router();

const roleSchema = z.object({
  role: z.enum(["user", "admin"], {
    message: "Role must be either user or admin",
  }),
});

router.get("/me", protect, asyncHandler(getMe));

router.use(protect);
router.use(authorizeRoles("admin"));

router.get("/", asyncHandler(getUsers));
router.get("/:id", asyncHandler(getUserById));
router.patch("/:id/role", validate(roleSchema), asyncHandler(updateUserRole));
router.delete("/:id", asyncHandler(deleteUser));

module.exports = router;

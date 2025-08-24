const express = require("express");
const router = express.Router();
const { getAll, getOne, create, update, remove } = require("../controllers/productController");
const auth = require("../middleware/authMiddleware");

router.get("/all", getAll);
router.get("/:id", getOne);
router.post("/products/create", auth(["admin"]), create);
router.put("/products/update/:id", auth(["admin"]), update);
router.delete("/products/delete/:id", auth(["admin"]), remove);

module.exports = router;

const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedIn, isOwner ,validateListing } = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({storage });


router.route("/")   // index , create routes
  .get(wrapAsync(listingController.index))
  .post(isLoggedIn, validateListing,upload.single('listing[image]'), wrapAsync(listingController.createListing));

// New Route
router.get("/new", isLoggedIn , listingController.renderNewForm);

router.route("/:id") // show , update , delete routes
    .get(wrapAsync(listingController.showListing))
    .put(validateListing , isLoggedIn , isOwner ,  wrapAsync(listingController.updateListing))
    .delete(isLoggedIn , isOwner , wrapAsync(listingController.deleteListing));



// Show Route
// router.get("/:id" , wrapAsync(listingController.showListing));


// Edit Route
router.get("/:id/edit", isLoggedIn , isOwner , wrapAsync(listingController.editListing));

// Update Route
// router.put("/:id", validateListing , isLoggedIn , isOwner ,  wrapAsync(listingController.updateListing));

// Delete Route
// router.delete("/:id", isLoggedIn , isOwner , wrapAsync(listingController.deleteListing));

module.exports = router;
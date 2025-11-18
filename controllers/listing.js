const Listing = require("../models/listing");

module.exports.index = async(req , res) => {
    const allListings = await Listing.find({});
   res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs", { listing: { image: { url: "" } } });
};

module.exports.showListing = async (req , res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id).populate({path: "reviews" , populate:{path: "author",},}).populate("owner");
    if(!listing) {
      req.flash("error" , "Listing you requested does not exist");
      return res.redirect("/listings");
    }
    res.render("listings/show.ejs" , {listing});
};

module.exports.createListing = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;
  const newListing = new Listing(req.body.listing); // data send by the client , creates a new mongoose document , it just creates in memory
  newListing.owner = req.user._id;
  newListing.image = {url, filename};
  await newListing.save();                          // this saves it in the database
  req.flash("success" , "New Listing Created!");
  res.redirect("/listings");
};



module.exports.editListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if(!listing) {
      req.flash("error" , "Listing you requested does not exist");
      return res.redirect("/listings");
    }
  res.render("listings/edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  req.flash("success" , " Listing Updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success" , " Listing deleted!");
  res.redirect("/listings");
};
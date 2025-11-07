if(process.env.NODE_ENV != "production"){       // only during development pahse and not in prodution phase
    require("dotenv").config();
}
console.log(process.env);

const express = require("express");
const app = express();
const mongoose = require("mongoose");
// const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
// const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
// const {listingSchema , reviewSchema} = require("./schema.js");
// const Review = require("./models/review.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");


const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

// Connecting to databse
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });
    
async function main(){
    await mongoose.connect(MONGO_URL);
}

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.engine('ejs' , ejsMate);
app.use(express.static(path.join(__dirname , "/public")));

const sessionOptions = {
    secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: true,    
    cookie: {                                               // adding cookie options
        expires: Date.now() + 1000 * 60 * 60 * 24 * 3,
        maxAge: 1000 * 60 * 60 * 24 * 3,
        httpOnly: true,
    },
};

app.get("/" , (req , res) => {
    res.send("Hi I am root");
});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req , res , next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

// app.get("/demouser" , async(req , res) => {
//     let fakeuser = new User({
//         email: "student@gmial.com",
//         username: "Stricker"
//     });
//     let registeredUser = await User.register(fakeuser , "1234");
//     res.send(registeredUser);
// });


// const validateListing = (req , res , next) => {
//   let {error} = listingSchema.validate(req.body);
//   if(error) {
//     let errMsg = error.details.map((el) => el.message).join(","); // additional information
//     throw new ExpressError(400 , errMsg);
//   } else{
//     next();
//   }
// }

// const validateReview = (req , res , next) => {
//   let {error} = reviewSchema.validate(req.body);
//   if(error) {
//     let errMsg = error.details.map((el) => el.message).join(","); // additional information
//     throw new ExpressError(400 , errMsg);
//   } else{
//     next();
//   }
// }

app.use("/listings/:id/reviews", reviewRouter);
app.use("/listings", listingRouter);
app.use("/" , userRouter);


// // Index Route
// app.get("/listings" , wrapAsync(async(req , res) => {
//     const allListings = await Listing.find({});
//    res.render("listings/index.ejs", { allListings });
// }));

// // New Route
// app.get("/listings/new", (req, res) => {
//   res.render("listings/new.ejs", { listing: { image: { url: "" } } });
// });

// // Show Route
// app.get("/listings/:id" , wrapAsync(async (req , res) => {
//     let {id} = req.params;
//     const listing = await Listing.findById(id).populate("reviews");
//     res.render("listings/show.ejs" , {listing});
// }));

// // Create Route
// app.post("/listings", validateListing ,  wrapAsync(async (req, res) => {
//   // let {title , description , image , price , location , country} = req.body; // alternative below and better
//   // if(!req.body.listing){
//   //   throw new ExpressError(400 , "Send valid data for listing");  // if from postman , hoppscotch , direct-api request
//   // }
//   const newListing = new Listing(req.body.listing); // data send by the client , creates a new mongoose document , it just creates in memory

//   // if(!newListing.title){
//   //   throw new ExpressError(400 , "Title is missing!");  // if from postman , hoppscotch , direct-api request
//   // }
//   // if(!newListing.description){
//   //   throw new ExpressError(400 , "Description is missing!");  // if from postman , hoppscotch , direct-api request
//   // }
//   // if(!newListing.location){
//   //   throw new ExpressError(400 , "Location is missing!");  // if from postman , hoppscotch , direct-api request
//   // }
//   // if(!newListing.country){
//   //   throw new ExpressError(400 , "Country is missing!");  // if from postman , hoppscotch , direct-api request
//   // }
//   await newListing.save();                          // this saves it in the database
//   res.redirect("/listings");
// }));

// // Edit Route
// app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
//   let { id } = req.params;
//   const listing = await Listing.findById(id);
//   res.render("listings/edit.ejs", { listing });
// }));

// // Update Route
// app.put("/listings/:id", validateListing , wrapAsync(async (req, res) => {
//   let { id } = req.params;
//   await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//   res.redirect(`/listings/${id}`);
// }));

// // Delete Route
// app.delete("/listings/:id", wrapAsync(async (req, res) => {
//   let { id } = req.params;
//   let deletedListing = await Listing.findByIdAndDelete(id);
//   console.log(deletedListing);
//   res.redirect("/listings");
// }));

// // Reviews
// // Post Route
// app.post("/listings/:id/reviews" , validateReview ,  wrapAsync(async(req , res) => {
//   let listing = await Listing.findById(req.params.id);
//   let newReview = new Review(req.body.review);

//   listing.reviews.push(newReview);

//   await newReview.save();
//   await listing.save();

//   console.log("new review saved");
//   res.redirect(`/listings/${listing._id}`);
// }));

// // Delete Route
// app.delete("/listings/:id/reviews/:reviewId" , wrapAsync(async(req , res) => {
//   let{id , reviewId} = req.params;
//   await Listing.findByIdAndUpdate(id , {$pull: {reviews: reviewId}});
//   await Review.findByIdAndDelete(reviewId);
//   res.redirect(`/listings/${id}`);
// }));

// app.get("/testListing" , async (req , res) => {
//     let sampleListing = new Listing({
//         title:"My new villa",
//         description: "Beautiful place",
//         price: 1200,
//         location: "Calangute Goa",
//         country: "India",
//     });
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("Successful");
// });

// app.use((err , req , res , next) => {
//   res.send("Went Wrong");
// });

app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});

app.use((err , req , res , next) => {
  let {statusCode=500 , message="something went wrong!"} = err;
  res.status(statusCode).render("error.ejs" , {message});
  // res.status(statusCode).send(message);
});

app.listen(8080 , (req , res) => {
    console.log("server is listing to port 8080");
});
import {
  Login,
  Signup,
  Googlesignup,
  uploadMovie,
  getMovies,
  // GetSingleMovie,
} from "../Controller/controller.js";
import { upload } from "../Middlewire/middlewire.js";
import { Router } from "express";

const router = Router();

router.route("/signup").post(Signup);
router.route("/login").post(Login);
router.route("/googlesignup").post(Googlesignup);
router.post(
  "/upload-movie",
  upload.fields([
    { name: "cover", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  uploadMovie,
);
router.route("/getMovies").get(getMovies);
// router.get("/getMovie/:id", getSingleMovie);
// router.route("/getMovie/:id").get(GetSingleMovie);
export default router;

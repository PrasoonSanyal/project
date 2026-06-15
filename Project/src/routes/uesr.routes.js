import {Router} from "express"
import {verifyJwt} from "../middleware/auth.middleware.js"
import {registerUser} from "../controllers/user.controller.js"
import {refreshAccessToken} from "../controllers/user.controller.js"
import {loginUser} from "../controllers/user.controller.js"
import {logoutUser} from "../controllers/user.controller.js"
import {changePassword} from "../controllers/user.controller.js"
import {getCurrentUser} from "../controllers/user.controller.js"
import {updateAccountDetails} from "../controllers/user.controller.js"

const router = Router()
router.route("/register").post(registerUser)
router.route("/login").post(loginUser)
router.route("/logout").post(verifyJwt,logoutUser)
router.route("/change-password").post(verifyJwt,changePassword)
router.route("/current-user").get(verifyJwt,getCurrentUser)
router.route("/update-account").patch(verifyJwt,updateAccountDetails)
// router.route("/refresh-token").get(refreshToken)

export default router
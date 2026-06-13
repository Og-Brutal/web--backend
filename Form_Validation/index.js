import express from "express";
import { body, validationResult } from "express-validator";



const app=express();

app.set("view engine","ejs");
app.use(express.urlencoded({ extended: false }));
// Strong Password
// Minimum length: 8 characters

// At least 1 lowercase letter → a–z

// At least 1 uppercase letter → A–Z

// At least 1 number → 0–9

// At least 1 special character 

 
// if you apply multiple validators on one field you want to show that only one error use bail()

let chainObjects=[
    body("username").notEmpty()
    .withMessage("username is required").bail()
    .trim()
    .isAlpha().withMessage("username should be alphabatic").bail()
     .custom(value=> value !='admin').withMessage("admin name is not allowed")
     .customSanitizer(value => {
        return value+'ok ha '
     }),
    body("email").notEmpty().withMessage("email is required").bail()
    .trim()
    .isEmail().withMessage("valid email is required")
    .normalizeEmail(),
    body("password").notEmpty().withMessage("password is required!").bail()
    .isLength({max:8}).withMessage("max length should be 8 ").bail()//one more option of min
    .isStrongPassword().withMessage("password must be string (alphanumeric + special characters + atleast one capital +8 )"),
    body("age").notEmpty().withMessage("age is required!").bail()
    .isNumeric().withMessage("age should be numeric").bail()
    .isInt({min:18}).withMessage("age should be 18 or greater"),//one more option of max
    body("city").notEmpty().withMessage("city is required!").bail()
    .isIn(['fsd','isl','lhr']).withMessage("selected city is not in recomended")
]

app.get('/',(req,res)=>{
    res.render("form",{errors:null})
});


app.post('/submit',chainObjects, (req, res) => {
    const error=validationResult(req)
    res.render("form",{errors:error.errors})
});

app.listen(3000,()=>{
    console.log("Server Started Running Successfully at port:3000")
})







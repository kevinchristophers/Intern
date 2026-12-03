import jwt from jsonwebtoken
import { configDotenv } from "dotenv";
configDotenv();
const user={
    id:"12345",
    name:"Kevin",
    email:"kevin@gmail.com"
}
async function jwtDemo(){
    const token =jwt.sign(
        {
            id:user.id,
            email:user.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn:'1h'
        }
    )
    
}
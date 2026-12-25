import bcrypt from "bcrypt";
import { registerDTO } from "./dto";
import { createStudent, findByRollNo, findByRollNoAndEmail } from "./repository";


export const register = async (req, res) => {

    const result = registerDTO.parse(req.body)

    const {name, rollNo, password, email} = result;

    const exists = await findByRollNoAndEmail(email, rollNo);
    if (exists){
        throw new AppError("Already exists", 409)
    }

    const hashPass = await bcrypt.hash(password, 11)
    const student = await createStudent(name , email, rollNo, hashPass);


    if(!student){
        throw new AppError("some error occured! please try again");
    }

    return res.status(201).json({
        success: true,
        message: "Registeration Successfull!"
    })

}


export const login = async(rollNo, password) => {
    const {rollNo, password} = req.body;

    if (typeof rollNo !== "string" || !rollNo.trim()){
        throw new AppError("Enter valid roll number!", 400)
    }

    if (typeof password !== "string" || !password.trim()){
        throw new AppError("Enter valid Password!", 400)
    }

    const student = await findByRollNo(rollNo);
    if(!student){
        throw new AppError("Record not found, Enter correct credentials!", 404);
    }

    if(!await bcrypt.compare(password, student.hash_password)){
        throw new AppError("Invalid Crendentials!", 401)
    }

    return res.status(200).json({
        success: true,
        message: "Student logged in"
    })
}
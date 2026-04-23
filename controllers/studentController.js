const Student = require('../models/studentModel');
const bcrypt = require('bcrypt');

// creat a new student
exports.createStudent = async (req, res) => {
    try {
        const {name, email, age, password} = req.body;
        // hash the password before saving
        const hashedpassword = await bcrypt.hash(password, 10);
        const student = new Student({
            name,
            email,
            age,
            password: hashedpassword //save the hashed password
        });
        await student.save();
        // Return a success response
        res.status(201).send({ message: 'Student created successfully', student}); 
    } 
    catch (error) {
        res.student(400).json({message: error.message });
    }
};



// Read all students

exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();
        // Return a success response with the list of students
        res.status(200).send({ message: 'Students retrieved successfully', students});
    } 
    catch (error) {
        res.status(500).json({message: error.message});
    }
};



// Read a single student by ID

exports.getStudentById = async (req, res) =>{
    try{
        const student = await Student.findById(req.params.id);
        if(!student) {
            return res.status(404).json({message: 'Student not found'});
        }
        // Return a success response with the students details
        res.status(200).send({message: 'Student retrieved successfully', student});
    }
    catch (error){
       res.status(500).json({message: error.message});
    }

};



// Update a student

exports.updateStudent = async (req, res) =>{
    try{
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!student) {
            return res.status(404).json({ message: 'Student not found'});
        }

        // Return a success response with the update and details
        res.status(200).send({message: 'Student updated successfully', student});
    }

    catch (error) {
        res.status(400).json({message: error.message});
    }
}



// Delete a student

exports.deleteStudent = async (req, res) => {
    try{
        const student = await Student.findByIdAndDelete(req.params.id);
        if(!student) {
            return res.status(404).json({message: 'Student not found'});
        }
        // Return a success response indicating the studnet was deleted
        res.status(200).send({message: 'Student deleted successfully'});
    }

    catch(error) {
        res.status(500).json({message: error.message});
    }
}
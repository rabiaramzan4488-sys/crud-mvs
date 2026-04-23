const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');


router.post('/students', studentController.createStudent); //Create a new student
router.get('/students', studentController.getAllStudents); //Get all students
router.get('/students/:id', studentController.getStudentById); //Get a student by ID
router.put('/students/:id', studentController.updateStudent); //Update a student by ID
router.delete('/students/:id', studentController.deleteStudent); //Delete a student by ID
module.exports = router;
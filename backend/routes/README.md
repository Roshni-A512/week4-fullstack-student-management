Student Management REST API

A Student Management REST API built using Node.js, Express.js, and MySQL. This application allows users to manage student records through CRUD operations.

Technologies Used

- Node.js
- Express.js
- MySQL
- MySQL2
- JavaScript
- Postman

Features

- Add new student records
- Retrieve all student records
- Update existing student details
- Delete student records
- MySQL database integration
- REST API testing using Postman

Database Structure

Database Name: "student_management"

Table Name: "students"

Column| Description
id| Student ID (Primary Key)
name| Student Name
email| Student Email
phone| Student Phone
course| Student Course
year| Year of Study

API Endpoints

Method| Endpoint| Description
POST| "/api/students"| Add a student
GET| "/api/students"| Retrieve all students
PUT| "/api/students/:id"| Update student details
DELETE| "/api/students/:id"| Delete a student

Installation and Setup

1. Clone this repository.

2. Open the project folder in VS Code.

3. Install dependencies:
   
   "npm install"

4. Create a MySQL database named "student_management".

5. Create the "students" table.

6. Create a ".env" file using ".env.example" as a template.

7. Add your local MySQL credentials to ".env".

Run the Application

node server.js

Server URL: "http://localhost:5000"

API Testing

All four API operations were tested successfully using Postman.

Developer

Developed as part of the Week 3 internship project.

GitHub Repository

https://github.com/Roshni-A512/student-management-api
 let students=[{id:1,name:"Ravi",marks:85},
                    {id:2,name:"Priya",marks:90},
                     {id:3,name:"Kiran",marks:80},
                      {id:4,name:"Raju",marks:88},
                      ];
     console.log("----ALL STUDENT DETAILS----");
    students.forEach(student=>{console.log(
        student.id,
        student.name,
        student.marks
         );
    });
    let passedStudents=students.filter(
        student=>student.marks>85 );

        console.log(passedStudents);

        let studentNames=passedStudents.map(
            student=>student.name
        );

        console.log(studentNames);

        let totalMarks=passedStudents.reduce((total,student)=>total+student.marks,0);

        console.log(totalMarks);
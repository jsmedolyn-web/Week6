class Student{
     studentName: string
     course: string

constructor(studentName: string, course: string) // create constructor
{
console.log('constructor is executed here');
this.studentName = studentName // initializing properties
this.course = course
}

public DisplayDetails() // create method to display details
{
console.log(`student name is ${this.studentName}`);
console.log(`course enrolled is ${this.course}`)
}
}

const stud1 = new Student('Daniel', 'Playwright with Typescript')

const stud2 = new Student('Dhiv','Selenium with Java')
stud1.DisplayDetails()
stud2.DisplayDetails()
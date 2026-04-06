//--------------User Class----------------

class User {
  static totalUsers = 0;

  constructor(id, name, email) {
    this.id = id;
    this.name = name;
    this.email = email;

    User.totalUsers++;
  }


  login() {
    console.log(`${this.name} logged in`);
  }

  static getTotalUsers() {
    return User.totalUsers;
  }
  
}
// register user
const Nonso = new User(1, "Chinonso", "chinonso@gmail.com");
const James = new User(2, "James", "james@gmail.com")
console.log(Nonso);
console.log(James);

//login user
Nonso.login();
James.login();

//get all users
console.log(User.getTotalUsers())


//---------Course Class------------------------------
class Course {
   constructor(id, title, description) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.lessons = [];
  }

  addLesson(lesson) {
    this.lessons.push(lesson);
  }
}
//create a course
const backend = new Course(1, 'Backend Engineering', 'Nodejs and Express');
const frontend = new Course(1, 'Frontend Engineering', 'React and Html')

//add new lessons to course
backend.addLesson(['Introduction to Javascript', 'Git and Github']);
frontend.addLesson(['Introduction to HTML', 'React']);

//testing------------
console.log(backend);
console.log(frontend);




//-------------- Enrollment Class------------------
class Enrollment {
  constructor(id, user, course) {
    this.id = id;
    this.user = user;
    this.course = course;
  }

}

//backend enrollment
const backend_enrollment = new Enrollment(1, 'Nonso', 'Backend Engineering');
const frontend_enrollment = new Enrollment(2, 'James', 'Frontend Engineering');
console.log(backend_enrollment);
console.log(frontend_enrollment);

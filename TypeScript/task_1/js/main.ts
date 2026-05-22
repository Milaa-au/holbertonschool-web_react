interface Teacher {
    readonly firstName: string;
    readonly lastName: string;
    fullTimeEmployee: boolean;
    location: string;
    yearsOfExperience?: number;
    [key: string]: any;
  }
  
  const teacher3: Teacher = {
    firstName: 'Patrick',
    fullTimeEmployee: false,
    lastName: 'Bruel',
    location: 'Armenie',
    contract: false,
  };
  console.log(teacher3);
  
  interface Directors extends Teacher {
    numberOfReports: number;
  }
  
  const director1: Directors = {
    firstName: 'Celine',
    lastName: 'Dion',
    location: 'Canada',
    fullTimeEmployee: true,
    numberOfReports: 17,
  };
  console.log(director1);
  
  interface printTeacherFunction {
    (firstName: string, lastName: string): string;
  }
  
  function printTeacher(firstName: string, lastName: string): string {
    return `${firstName[0]}. ${lastName}`;
  }
  
  console.log(printTeacher("Patrick", "Bruel"));
  console.log(printTeacher("Celine", "Dion"));
  
  
  interface StudentClassInterface {
    workOnHomework(): string;
    displayName(): string;
  }
  
  class StudentClass implements StudentClassInterface {
    firstName: string;
    lastName: string;
    
    constructor(firstName: string, lastName: string) {
      this.firstName = firstName;
      this.lastName = lastName;
    }
    
    workOnHomework(): string {
      return "Currently working";
    }
    
    displayName(): string {
      return this.firstName;
    }
  }
  
  const student1 = new StudentClass("Patrick", "Bruel");
  console.log(student1.displayName());
  console.log(student1.workOnHomework());
import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Iresstudent, Istudent } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
studentsArr:Array<Istudent>= [
  {
    fname: "Megha",
    lname: "Wadle",
    email: "megha@gmail.com",
    contact: "9876543210",
    stdid: '101',
    isActive:true
  },
  {
    fname: "Rahul",
    lname: "Sharma",
    email: "rahul@gmail.com",
    contact: "9123456780",
    stdid: '102',
    isActive:false
  },
  {
    fname: "Priya",
    lname: "Patil",
    email: "priya@gmail.com",
    contact: "9988776655",
    stdid: '103',
    isActive:true
  }
];

EditObjSub$:Subject<Istudent>=new Subject();
  constructor() { }


  fetchAllStudent():Observable<Istudent[]>{
    return of(this.studentsArr)
  }

  createStudent(student:Istudent):Observable<Iresstudent>{
    this.studentsArr.push(student);
    let res={
      msg:'The student is Added Succesfully',
      data:student
    }
    return of(res)
  }

  onRemove(id:string):Observable<Iresstudent>{
    let getindex=this.studentsArr.findIndex(t=>t.stdid===id);
    let RemoveItem=this.studentsArr.splice(getindex,1);
    let res={
      msg:'the student is Removed Succesfully',
      data:RemoveItem[0]
    }
    return of(res)
  }

  onUpdate(student:Istudent){
    let getindex=this.studentsArr.findIndex(t=>t.stdid===student.stdid);
    this.studentsArr[getindex]=student;
    let res={
      msg:'the Student is Updated Succesfully',
      data:student
    }
    return of(res)
  }
}

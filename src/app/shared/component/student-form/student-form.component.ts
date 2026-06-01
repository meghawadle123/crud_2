import { Component, OnInit, ViewChild } from '@angular/core';
import { Istudent } from '../../models/student';
import { NgForm } from '@angular/forms';
import { StudentService } from '../../service/student.service';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
isIneditMode:boolean=false;
@ViewChild('stdForm')stdForm!:NgForm;

EditObj!:Istudent
  constructor(private _StdService:StudentService,
    private _matsnackbar:SnackBarService
  ) { }

  ngOnInit(): void {
    this.onedit();
  }

  OnStdAdd(){
    if(this.stdForm.valid){
    let NewObj:Istudent={
      ...this.stdForm.value,
      stdid:Date.now().toString()
    }
    this.stdForm.reset();
    this._StdService.createStudent(NewObj).subscribe({
      next:data=>{
        this._matsnackbar.OpenSnackbar(data.msg);
      },
      error:err=>{
        console.log(err.msg);
      }
    })
  }
  }


  onedit(){
    this._StdService.EditObjSub$.subscribe({
      next:data=>{
        this.isIneditMode=true;
        this.EditObj=data;
        this.stdForm.form.patchValue(data);
      }
    })
  }

  onUpdate(){
    if(this.stdForm.valid){
    let Updated_obj:Istudent={
      ...this.stdForm.value,
      stdid:this.EditObj.stdid
    }
    this.stdForm.reset();
    this.isIneditMode=false;
    this._StdService.onUpdate(Updated_obj).subscribe({
      next:data=>{
        this._matsnackbar.OpenSnackbar(data.msg);
      },
      error:err=>{
        this._matsnackbar.OpenSnackbar(err.msg);
      }
    })
  }
}
}

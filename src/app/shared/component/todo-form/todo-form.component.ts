import { Component, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../../models/todo';
import { NgForm } from '@angular/forms';
import { TodoService } from '../../service/todo.service';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  @ViewChild('todoForm')todoForm!:NgForm;
  EditObj!:Itodo
isInEditMode:boolean=false
  constructor(private _todoService:TodoService,
    private _snackbar:SnackBarService
  ) { }

  ngOnInit(): void {
  this.onEdit();
  }

  OntodoAdd(){
    if(this.todoForm.valid){
    let newTodo:Itodo={
      ...this.todoForm.value,
      todoId:Date.now().toString()
    }
    this.todoForm.reset();
    this._todoService.fetchTodo(newTodo).subscribe({
      next:data=>{
        this._snackbar.OpenSnackbar(data.msg)
      },
      error:err=>{
        this._snackbar.OpenSnackbar(err.msg)
      }
    })
  }
  }

  onEdit(){
    this._todoService.EditObjSub$.subscribe({
      next:data=>{
        this.EditObj=data;
        this.isInEditMode=true;
        this.todoForm.form.patchValue(this.EditObj);
      }
    })
  }

  OnUpdate(){
    if(this.todoForm.valid){
    let Updated_obj:Itodo={
      ...this.todoForm.value,
      todoId:this.EditObj.todoId
    }
    this.todoForm.reset();
    this.isInEditMode=false;
    this._todoService.onupdate(Updated_obj).subscribe({
      
    })
    }
  }

}

import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../service/todo.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
todoArr:Array<Itodo>=[];
  constructor(private _TodoService:TodoService,
    private _dialog:MatDialog,
    private _snackbar:SnackBarService
  ) { }

  ngOnInit(): void {
   this.fetchAlltodos()
  }

  fetchAlltodos(){
    this._TodoService.FetchAllTodo().subscribe({
      next:data=>{
        this.todoArr=data;
      },
      error:err=>{
        console.log(err);
      }
    })
  }

  Onremove(id:string){
    let config=new MatDialogConfig();
    config.width='450px';
    config.disableClose=true;
    config.data='are you sure?you want to remove it!!!'
   let confirm=this._dialog.open(GetconfirmComponent,config);
   confirm.afterClosed().subscribe({
    next:data=>{
      if(data){
        this._TodoService.onremove(id).subscribe({
           next:data=>{
            this._snackbar.OpenSnackbar(data.msg);
           },
           error:err=>{
            this._snackbar.OpenSnackbar(err.msg);
           }
        })
      }
    }
   })
   
  }

  onEdit(todo:Itodo){
    this._TodoService.EditObjSub$.next(todo)
  }

}

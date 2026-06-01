import { Injectable } from '@angular/core';
import { Itodo, ITodoRes } from '../models/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  constructor() { }

  EditObjSub$:Subject<Itodo>=new Subject();

  TodoArr:Array<Itodo>=[
    {
        todoItem:"js",
        todoId:"123"
    },
    {
        todoItem:"Angular",
        todoId:"124"
    },
    {
        todoItem:"Ts",
        todoId:"125"
    }
];

FetchAllTodo():Observable<Itodo[]>{
  return of(this.TodoArr);
}

fetchTodo(todo:Itodo):Observable<ITodoRes>{
  this.TodoArr.push(todo);
  let res={
    msg:'the todoItem is Added succesfully',
    data:todo
  }
  return of(res)
}

onremove(id:string):Observable<ITodoRes>{
  let getindex=this.TodoArr.findIndex(t=>t.todoId===id);
  let removedItem=this.TodoArr.splice(getindex,1);
  let res={
    msg:'The todoItem is removed msuccesfully',
    data:removedItem[0]
  }
  return of(res)
}

onupdate(todo:Itodo):Observable<ITodoRes>{
  let getindex=this.TodoArr.findIndex(t=>t.todoId===todo.todoId);
  this.TodoArr[getindex]=todo;
  let res={
    msg:'the TodoItem is Updated Succesfuuly',
    data:todo
  }
  return of(res)
}
}

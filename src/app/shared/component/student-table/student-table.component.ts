import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../models/student';
import { StudentService } from '../../service/student.service';
import { SnackBarService } from '../../service/snack-bar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { config, Subject } from 'rxjs';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
stdArr:Array<Istudent>=[];


  constructor(private _stdSrvice:StudentService,
    private _snackbar:SnackBarService,
    private _dialog:MatDialog
  ) { }

  ngOnInit(): void {
   this.fetchAllStudent();
  }

  trackbyfun(index:number,student:Istudent){
    return student.stdid
  }

  fetchAllStudent(){
     this._stdSrvice.fetchAllStudent().subscribe({
      next:data=>{
        this.stdArr=data
      }
     })
  }

  OnRemove(id:string){
    let config=new MatDialogConfig();
    config.width='450px';
    config.disableClose=true;
    config.data='Are You sure ?You Want to remove It !!!'
    let confirm=this._dialog.open(GetconfirmComponent,config);
    confirm.afterClosed().subscribe({
      next:data=>{
        if(data){
          this._stdSrvice.onRemove(data).subscribe({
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

  OnEdit(student:Istudent){
    this._stdSrvice.EditObjSub$.next(student);
  }

}

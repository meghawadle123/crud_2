import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getconfirm',
  templateUrl: './getconfirm.component.html',
  styleUrls: ['./getconfirm.component.scss']
})
export class GetconfirmComponent implements OnInit {
getmsg!:string;
  constructor(private _matdialogref:MatDialogRef<GetconfirmComponent>,
    @Inject(MAT_DIALOG_DATA)msg:string
  ) { 

    this.getmsg=msg;
  }

  ngOnInit(): void {

  }

  Onclick(flag:boolean){
    this._matdialogref.close(flag);
  }

}

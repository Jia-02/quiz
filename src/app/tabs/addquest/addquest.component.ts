import { DialogComponent } from './../dialog/dialog.component';
import { Component, inject } from '@angular/core';
import { DataService, quest} from '../../service/data.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';

@Component({
  selector: 'app-addquest',
  imports: [MatTableModule],
  templateUrl: './addquest.component.html',
  styleUrl: './addquest.component.scss'
})
export class AddquestComponent {

  constructor(private service:DataService,private router:Router){}

  readonly dialog = inject(MatDialog);

  displayedColumns: string[] = ['checkbox', 'content', 'type', 'needed','edit'];
  dataSource = new MatTableDataSource<quest>();

  questData!:quest[];

  ngOnInit(): void {
    if(this.service.data){
      this.dataSource.data = this.service.data.quest;
      this.questData = this.service.data.quest;
    }
  }

  addquest(type:string){
    const dialogRef = this.dialog.open(DialogComponent,{
      data: {type:type},
      width: 'auto',
      height: 'auto'
    });

    dialogRef.afterClosed().subscribe(res=>{
      console.log(res);
      if(!this.questData){
        this.questData = [];
      }
      if(res){
        this.questData.push(res);
      }
      this.dataSource.data = this.questData;

      // this.service.data.quest = this.questData;
      // console.log(this.service.data);
    })

  }

  check(){
    this.service.admin = true;
    this.service.data.quest = this.questData;
    this.service.admin = true;
    this.router.navigate(['/quest']);
  }

}


const DATA:quest[] = [];

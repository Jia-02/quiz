import { AddquestComponent } from './../tabs/addquest/addquest.component';
import { Component,inject } from '@angular/core';
import { Quest,DATA } from '../service/data.service';
import { DataService } from '../service/data.service'
import { Router } from '@angular/router';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { format, parseISO } from 'date-fns';
import { MatDialog } from '@angular/material/dialog';
import { DialogMsgComponent } from '../dialog-msg/dialog-msg.component';

@Component({
  selector: 'app-admin-list',
  imports: [MatTableModule, MatIconModule,FormsModule],
  templateUrl: './admin-list.component.html',
  styleUrl: './admin-list.component.scss'
})
export class AdminListComponent {

  constructor(private service: DataService, private router: Router) { }

  displayedColumns: string[] = ['check','id', 'subject', 'status', 'sdate', 'edate', 'result'];
  dataSource = new MatTableDataSource<Quest>(DATA);
  empty!:Quest;
  today!: string;
  search!:string;
  searchsDate!:string;
  searcheDate!:string;
  readonly dialog = inject(MatDialog);

  ngOnInit(): void {
    let today = new Date();
    this.today = today.toISOString();
    let test = format(this.today, 'yyyy-MM-dd');
    this.today = test;
    this.service.data = this.empty;
  }

  check(id:number) {
    this.service.data = DATA[id-1];
    this.service.changePage(1);
    this.router.navigate(['/tabs/subject']);
  }

  add(){
    this.router.navigate(['/tabs/subject']);
  }

  delete(){
    for(let i = 0 ;i < this.dataSource.data.length;){
      let flag = document.getElementById(this.dataSource.data[i].id) as HTMLInputElement;
      if(flag.checked){
        this.dataSource.data.splice(i,1);
      }
      else{
        i++;
      }
    }
    console.log(this.dataSource.data);
    this.dataSource.data = this.dataSource.data;
  }

  clear(){
    this.search = '';
    this.searchsDate = '';
    this.searcheDate = '';
    this.dataSource.data = DATA;
  }

  Search(){
    let res: Quest[] = [];
    if(this.searchsDate && this.searcheDate && this.search){
      for(let i = 0; i < this.dataSource.data.length;i++){
        let flag = this.dataSource.data[i].subject.indexOf(this.search);
        if(flag != -1 && this.dataSource.data[i].sdate >= this.searchsDate && this.dataSource.data[i].edate <= this.searcheDate){
          res.push(this.dataSource.data[i]);
        }
      }
    }else if(this.search){
      for(let i = 0; i < this.dataSource.data.length;i++){
        let flag = this.dataSource.data[i].subject.indexOf(this.search);
        if(flag != -1){
          res.push(this.dataSource.data[i]);
        }
      }
    }else if(this.searchsDate && this.searcheDate){
      for(let i = 0; i < this.dataSource.data.length;i++){
        if(this.dataSource.data[i].sdate >= this.searchsDate && this.dataSource.data[i].edate <= this.searcheDate){
          res.push(this.dataSource.data[i]);
        }
      }
    }
    if(res.length!=0){
      this.dataSource.data = res;
    }else{
      const dialogRef = this.dialog.open(DialogMsgComponent,{
            width: 'auto',
            height: 'auto'
          });
    }
  }

  compare(){
    if(this.searchsDate > this.searcheDate){
      let swap;
      swap = this.searcheDate;
      this.searcheDate = this.searchsDate;
      this.searchsDate = swap;
    }
    if(!this.searchsDate){
      this.searchsDate = this.searcheDate;
    }
    if(!this.searcheDate){
      this.searcheDate = this.searchsDate;
    }
  }

}





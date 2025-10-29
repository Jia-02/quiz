import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { DataService } from '../../service/data.service';
import { Router } from '@angular/router';
import { Quest } from '../../service/data.service';

@Component({
  selector: 'app-subject',
  imports: [FormsModule],
  templateUrl: './subject.component.html',
  styleUrl: './subject.component.scss'
})
export class SubjectComponent {

  constructor(private service:DataService,private router:Router){}
  id!:string;
  subject!:string;
  content!:string;
  sdate!:string;
  edate!:string;
  flag!:boolean;

  ngOnInit(): void {
    let today = new Date();
    let year = today.getFullYear();
    let month = String(today.getMonth() + 1).padStart(2, '0');
    let day = String(today.getDate()).padStart(2, '0');
    let res = year + '-' + month + '-' + day;
    this.sdate = res;
    this.edate = res;
    if(this.service.data){
      this.flag = true;
      this.subject = this.service.data.subject;
      this.content = this.service.data.content;
      this.sdate = this.service.data.sdate;
      this.edate = this.service.data.edate;
    }
  }


  next(){
    let res:Quest = {id:this.id,subject:this.subject,content:this.content,sdate:this.sdate,edate:this.edate,quest:[]};
    this.service.data = res;
    this.router.navigate(['tabs/addquest']);
  }

}

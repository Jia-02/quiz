import { Component } from '@angular/core';
import { DataService } from '../service/data.service';
import { Quest } from '../service/data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quest',
  imports: [],
  templateUrl: './quest.component.html',
  styleUrl: './quest.component.scss'
})
export class QuestComponent {

  constructor(private service:DataService,private router:Router){}

  data!:Quest;
  ans!:string [];
  admin!:boolean;

  ngOnInit(): void {
    this.data = this.service.data;
    this.admin = this.service.admin;
    if(!this.data){
      this.router.navigate(['/list']);
    }
  }

  home(){
    this.router.navigate(['/list'])
  }

  check(){
    this.ans = [];
    for(let i = 0; i < this.data.quest.length;i++){
      let check;
      check = document.getElementsByName(this.data.quest[i].id) as NodeListOf<HTMLInputElement>;
      for(let j = 0;j < check.length;j++){
        if(check[j].checked){
          this.ans.push(this.data.quest[i].options[j].optionName)
        }
      }
      if(check.length == 1){
        this.ans.push(check[0].value)
        this.data.quest[i].options[0].optionName = check[0].value
      }
    }
    console.log(this.ans);

    this.service.ans = this.ans;
    this.router.navigate(['/check']);
  }

  save(){
    this.router.navigate(['/adminlist']);
  }

  back(){
    this.router.navigate(['tabs/addquest']);
  }

}

import { Component } from '@angular/core';
import { DataService , Quest} from '../service/data.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-check',
  imports: [],
  templateUrl: './check.component.html',
  styleUrl: './check.component.scss'
})
export class CheckComponent {

  constructor(private service:DataService,private router:Router){}
  data!:Quest;
  ans!:string[];

  ngOnInit(): void {
    this.data = this.service.data;
    this.ans = this.service.ans;
  }

  home(){
    this.router.navigate(['/quest']);
  }
  submit(){
    this.router.navigate(['/list']);
  }


}

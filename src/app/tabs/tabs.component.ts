import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatTabsModule} from '@angular/material/tabs';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { DataService, Quest } from '../service/data.service';



@Component({
  selector: 'app-tabs',
  imports: [MatTabsModule, MatButtonModule, RouterLink, RouterOutlet],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss'
})
export class TabsComponent {

    links =
  [
    {path:'/tabs/subject',name:'問卷'},
    {path:'/tabs/addquest',name:'題目'},
    {path:'/tabs/feedback',name:'問卷回饋'},
    {path:'/tabs/count',name:'統計'},
    {path:'/adminlist',name:'回首頁'}
  ];

  data!:Quest;

  activeLink = this.links[0].name;

  constructor(private router:Router,private service:DataService){
    this.router.events.subscribe((event: any) => {
      // 當變換結束(End)抓取路由的url去做判斷別請更改tabs選項
      if (event instanceof NavigationEnd) {
        for (let link of this.links) {
          if (link.path == event.url) {
            this.activeLink = link.name;
          }
        }
      }
    });
  }

  home(){
    this.router.navigate(['/adminlist']);
  }

  ngOnInit(): void {
    if(this.service.data){
      this.data = this.service.data;
    }
  }



}

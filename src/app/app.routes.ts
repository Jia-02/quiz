import { Routes } from '@angular/router';
import { ListComponent } from './list/list.component';
import { QuestComponent } from './quest/quest.component';
import { TabsComponent } from './tabs/tabs.component';
import { SubjectComponent } from './tabs/subject/subject.component';
import { AddquestComponent } from './tabs/addquest/addquest.component';
import { CheckComponent } from './check/check.component';
import { AdminListComponent } from './admin-list/admin-list.component';


export const routes: Routes = [
  {path:'list',component:ListComponent},
  {path:"quest",component:QuestComponent},
  {path:'tabs',component:TabsComponent,
    children:
    [
      {path:'subject',component:SubjectComponent},
      {path:'addquest',component:AddquestComponent}
    ]
  },
  {path:'check',component:CheckComponent},
  {path:'adminlist',component:AdminListComponent},
  {path:'',redirectTo:'list',pathMatch:'full'},

];

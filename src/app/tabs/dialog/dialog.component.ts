import { quest, option, DataService } from './../../service/data.service';
import { Component , inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogTitle,MatDialogContent,MatDialogActions, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';



@Component({
  selector: 'app-dialog',
  imports: [FormsModule,MatDialogTitle,MatDialogContent,MatDialogActions],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss'
})
export class DialogComponent {

  constructor(private service:DataService){}

  readonly dialogRef = inject(MatDialogRef<DialogComponent>);
  readonly data = inject<any>(MAT_DIALOG_DATA);



  type!:string;
  quest!:quest;
  needed!:boolean;
  questName!:string;
  option1!:string;
  option2!:string;
  option!:option[];

  ngOnInit(): void {

    if(this.data.type == 's'){
      this.type = 's';
    }
    if(this.data.type == 'm'){
      this.type = 'm';
    }
    if(this.data.type == 't'){
      this.type = 't';
    }

  }

  cancel(){
    this.dialogRef.close();
  }
  add(){
    this.option = [{optionName:this.option1,code:'1'},{optionName:this.option2,code:'2'}]
    this.quest = {id:'1',type:this.type,need:this.needed,questName:this.questName,options:this.option};
    this.dialogRef.close(this.quest);
  }


}

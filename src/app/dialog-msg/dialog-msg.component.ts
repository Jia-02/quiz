import { Component,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogTitle,MatDialogContent,MatDialogActions, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-msg',
  imports: [FormsModule,MatDialogTitle,MatDialogContent,MatDialogActions],
  templateUrl: './dialog-msg.component.html',
  styleUrl: './dialog-msg.component.scss'
})
export class DialogMsgComponent {

  readonly dialogRef = inject(MatDialogRef<DialogMsgComponent>);
  readonly data = inject<any>(MAT_DIALOG_DATA);


  confirm(){
    this.dialogRef.close();
  }

}

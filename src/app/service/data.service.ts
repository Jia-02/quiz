import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';



@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor() { }

  private changePage$ = new Subject<number>();

  _changePage$ = this.changePage$.asObservable();


  changePage(page:number){
    this.changePage$.next(page);
  }

  data!:Quest;
  ans!:string[];
  admin!:boolean;

}


export interface Quest{
  id:string;
  subject:string;
  content:string;
  sdate:string;
  edate:string;
  quest:quest[]
}

export interface quest{
  id:string;
  type:string;
  need:boolean;
  questName:string;
  options:option[];
}

export interface option{
  optionName:string;
  code?:string;
}


export const DATA: Quest[] = [{
  id: '1',
  subject: '偶像團體大調查',
  content: '韓國偶像團體名氣',
  sdate: '2025-10-10',
  edate: '2025-10-30',
  quest:
    [
      {
        id: '1',
        type: 's',
        need: true,
        questName: '女團大調查',
        options:
          [
            {
              optionName: 'ILLIT',
              code: '1'
            },
            {
              optionName: 'aespa',
              code: '2'
            },
            {
              optionName: 'IVE',
              code: '3'
            },
          ]
      },
      {
        id: '2',
        type: 'm',
        need: true,
        questName: '女團成員大調查',
        options:
          [
            {
              optionName: 'karina',
              code: '1'
            },
            {
              optionName: 'winter',
              code: '2'
            },
            {
              optionName: 'Lisa',
              code: '3'
            },
          ]
      },
      {
        id: '3',
        type: 't',
        need: true,
        questName: '男團大調查',
        options:
          [
            {
              optionName: 'karina',
              code: '1'
            }
          ]
      }
    ]
},{
  id: '2',
  subject: '偶像團體調查',
  content: '韓國偶像團體名氣',
  sdate: '2025-09-15',
  edate: '2025-10-08',
  quest:
    [
      {
        id: '1',
        type: 's',
        need: true,
        questName: '女團調查',
        options:
          [
            {
              optionName: 'ILLIT',
              code: '1'
            },
            {
              optionName: 'aespa',
              code: '2'
            },
            {
              optionName: 'IVE',
              code: '3'
            },
          ]
      },
      {
        id: '2',
        type: 'm',
        need: true,
        questName: '女團成員調查',
        options:
          [
            {
              optionName: 'karina',
              code: '1'
            },
            {
              optionName: 'winter',
              code: '2'
            },
            {
              optionName: 'Lisa',
              code: '3'
            },
          ]
      }
    ]
}
]


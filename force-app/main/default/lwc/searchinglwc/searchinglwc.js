import { LightningElement, api, wire } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';
import getccount from '@salesforce/apex/SearchAccounts.getAccounts'



export default class Searchinglwc extends LightningElement {

    seatrchword = ''
    handlechange(event) {
        this.seatrchword = event.target.value;

    }

    @wire(getccount, { searchword: '$seatrchword' })
    Accoutndetails;





}
import { LightningElement, api, wire } from 'lwc';

import { ShowToastEvent, } from 'lightning/platformShowToastEvent';
import { getRecord, createRecord, deleteRecord } from 'lightning/uiRecordApi';
const FIELDS = ['Account.Name'];


export default class RealtimeAccountrecord extends LightningElement {


    @api recordId;
    editvalue = false;

    @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
    Account;






    handleedit() {
        this.editvalue = true;


    }
    canceledit() {
        this.editvalue = false;

    }


    handlesuccess(event) {
        this.editvalue = false;

        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'Account updated successfully',
                variant: 'success'
            })
        );
    }


    handleerror(event) {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Error',
                message: 'Error updating record',
                variant: 'error'
            })
        );
    }


}
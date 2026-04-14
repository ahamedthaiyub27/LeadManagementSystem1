import { LightningElement, wire } from 'lwc';
import My_Channel from '@salesforce/messageChannel/Demo4__c';

import { subscribe, MessageContext } from 'lightning/messageService';


export default class Lmscompoenentdemo2 extends LightningElement {
    @wire(MessageContext)
    messageContext;






    message_from_compoenent = '';



    connectedCallback() {
        //code
        subscribe(this.messageContext, My_Channel, (rsult) => this.message_from_compoenent = rsult.detail);

    }

}
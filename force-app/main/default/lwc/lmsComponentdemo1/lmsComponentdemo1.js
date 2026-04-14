import { LightningElement, wire } from 'lwc';

import My_Channel from '@salesforce/messageChannel/Demo4__c';
import { publish, MessageContext } from 'lightning/messageService';





export default class LmsComponentdemo1 extends LightningElement {
    @wire(MessageContext)
    messageContext

    message = '';
    handlechange(event) {
        this.message = event.target.value


    }
    sendData() {
        publish(this.messageContext, My_Channel, { detail: this.message });

    }
}
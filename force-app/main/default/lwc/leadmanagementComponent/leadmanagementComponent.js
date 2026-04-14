import { LightningElement } from 'lwc';
import uploadleadsdata from '@salesforce/apex/LeadmangeentProject.processleads';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class LeadmanagementComponent extends LightningElement {

    handleupload(event) {
        const filevalues = event.detail.files;
        const fileId = filevalues[0].documentId;
        const filename = filevalues[0].name;

        console.log(filevalues);
        console.log(fileId);
        console.log(filename);

        uploadleadsdata({ documentIds: fileId })
            .then((result) => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Result',
                        message: result,
                        variant: 'success'
                    })
                );
            })
            .catch((error) => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });
    }
}
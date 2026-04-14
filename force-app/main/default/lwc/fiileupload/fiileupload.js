import { LightningElement, api } from 'lwc';
import readfiles from '@salesforce/apex/Readcsv.readfiles';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class Fiileupload extends LightningElement {

    @api recordId;

    handleUploadFinished(event) {
        const files = event.detail.files;
        const fileId = files[0].documentId;
        console.log(files[0]);

        console.log('File Name:', files[0].name);
        console.log('Document Id:', fileId);

        readfiles({ documentId: fileId })
            .then(() => {
                this.showToast('Success', 'Leads uploaded successfully', 'success');
            })
            .catch((error) => {
                console.error(JSON.stringify(error));
                this.showToast('Error', 'An error occurred', 'error');
            });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({
                title,
                message,
                variant
            })
        );
    }
}
import { LightningElement, api } from 'lwc';
import Readcsvpart2 from '@salesforce/apex/Readcsvpart2.readfiles';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class Fileuploaderpart2 extends LightningElement {
    handleonupload(event) {
        const filesdetails = event.detail.files;
        const fileId = filesdetails[0].documentId;
        const filename = filesdetails[0].name;
        console.log(filename + '' + fileId);

        Readcsvpart2({ DocumentId: fileId })
            .then((result) => {
                console.log('result', result);
                this.showToast('Success', 'Records uploaded successfully', 'success');
            })
            .catch((error) => {
                console.error('Error uploading records', JSON.stringify(error));
                this.showToast('Error', 'An error occurred while uploading records', 'error');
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
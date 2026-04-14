import { LightningElement } from 'lwc';
import gettotalrecord from '@salesforce/apex/Pagination.gettotalrecord';
import getleads from '@salesforce/apex/Pagination.getleads';

export default class PaginationComp extends LightningElement {

    data = [];
    page = 1;
    pagesize = 5;
    totalpages = 0;
    totalrecord = 0;

    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Company', fieldName: 'Company' }
    ];

    connectedCallback() {
        this.loadTotal();
        this.loadData();
    }

    loadTotal() {
        gettotalrecord()
            .then((result) => {
                this.totalrecord = result;
                this.totalpages = Math.ceil(result / this.pagesize);
            })
            .catch(error => console.error(error));
    }

    loadData() {
        const offset = (this.page - 1) * this.pagesize;

        getleads({ pageSize: this.pagesize, offsetVal: offset })
            .then((result) => {
                this.data = result;
            })
            .catch((error) => console.error(JSON.stringify(error)));
    }

    nextpage() {
        if (this.page < this.totalpages) {
            this.page++;
            console.log(this.page)
            this.loadData();
        }
    }

    previouspage() {
        if (this.page > 1) {
            this.page--;
            console.log(this.page)
            this.loadData();
        }
    }
}
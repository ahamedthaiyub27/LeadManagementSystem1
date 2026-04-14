public with sharing class Readcsv {

    @AuraEnabled
    public static void readfiles(Id documentId){

        ContentVersion cv = [
            SELECT VersionData
            FROM ContentVersion
            WHERE ContentDocumentId = :documentId
            LIMIT 1
        ];

        String data = cv.VersionData.toString();
        List<String> rows = data.split('\n');

        List<Lead> leads = new List<Lead>();

        for(Integer i = 1; i < rows.size(); i++){

            if(String.isBlank(rows[i])) continue;

            List<String> cols = rows[i].split(',');

            if(cols.size() < 2) continue;

            Lead l = new Lead();
            l.FirstName = cols[0].trim();
            l.LastName = cols[1].trim();
            l.Company = 'CSV Import';

            leads.add(l);
        }

        if(!leads.isEmpty()){
            insert leads;
        }
    }
}
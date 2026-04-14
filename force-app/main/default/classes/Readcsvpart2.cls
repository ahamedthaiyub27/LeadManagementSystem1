public with sharing class Readcsvpart2 {
    @AuraEnabled
    public static String readfiles(String DocumentId) {
        // Validate input
        if (String.isBlank(DocumentId)) {
            throw new AuraHandledException('No DocumentId provided.');
        }

        // Query ContentVersion safely
        List<ContentVersion> cvs = [
            SELECT VersionData
            FROM ContentVersion
            WHERE ContentDocumentId = :DocumentId
            LIMIT 1
        ];
        if (cvs.isEmpty()) {
            throw new AuraHandledException('No ContentVersion found for provided DocumentId.');
        }
        ContentVersion cv = cvs[0];

        // Read CSV content
        String cvfiles = cv.VersionData != null ? cv.VersionData.toString() : null;
        if (String.isBlank(cvfiles)) {
            throw new AuraHandledException('Uploaded file has no content.');
        }

        // Split rows (handle both Windows and Unix line breaks)
        List<String> rows = cvfiles.replace('\r\n', '\n').split('\n');

        List<Lead> leads = new List<Lead>();
        // Assume first row is header; start from 1
        for (Integer i = 1; i < rows.size(); i++) {
            if (String.isBlank(rows[i])) continue;

            List<String> cols = rows[i].split(',');
            if (cols.size() < 2) continue;

            Lead l = new Lead();
            l.FirstName = cols[0].trim();
            l.LastName = cols[1].trim();
            l.Company = 'csv FILE upload part 2';
            leads.add(l);
        }

        if (!leads.isEmpty()) {
            insert leads;
            return 'Inserted ' + leads.size() + ' lead(s).';
        }

        return 'No rows to insert.';
    }
}

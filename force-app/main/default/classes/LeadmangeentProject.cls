    public with sharing class LeadmangeentProject {
        @AuraEnabled
        public static String processleads(String documentIds){

            ContentVersion cv = [
                SELECT VersionData 
                FROM ContentVersion 
                WHERE ContentDocumentId = :documentIds
                LIMIT 1
            ];

            String cvlist = cv.VersionData.toString();
            List<String> rows = cvlist.split('\n');

            List<Lead> leads = new List<Lead>();
            Set<String> nameSet = new Set<String>(); 

            for(Integer i = 1; i < rows.size(); i++){
                List<String> cols = rows[i].split(',');

                if(cols.size() >= 2){
                    String firstName = cols[0].trim();
                    String lastName  = cols[1].trim();

                    String key = firstName.toLowerCase() + '|' + lastName.toLowerCase(); 

                    Lead l = new Lead();
                    l.FirstName = firstName;
                    l.LastName  = lastName;
                    l.City      = 'METTUR';
                    l.Country = 'India';

                    if(l.Country=='India'){
                        l.OwnerId = '005gK00000x5uolQAA';

                    }
                    else{
                        l.OwnerId = '005gK00001aYLmPQAW';
                    }

                    leads.add(l);
                    nameSet.add(key);
                }
            }

            Map<String,Lead> existingleads = new Map<String, Lead>();

            for(Lead l :[select FirstName, LastName from lead ]){
                String kewysting = l.FirstName+'|'+l.LastName;
                existingleads.put(kewysting, l);

            }
            List<Lead> finalleads = new List<Lead>();
            Set<String> seen = new Set<String>();
            for(Lead l :leads){
                String keystring = l.FirstName+'|'+l.LastName;
                if(!existingleads.containsKey(keystring) && !seen.contains(keystring)){
                    finalleads.add(l);
                    seen.add(keystring);


                }

            }



            if(!finalleads.isEmpty()){
                insert finalLeads;
                System.debug('Unique leads inserted successfully');
                 return finalLeads.size() + ' Leads inserted successfully';
            }
           return 'duplicated finude buddy cant able to uopload leads';

        }
    }
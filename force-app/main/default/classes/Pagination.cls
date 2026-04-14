public with sharing class Pagination {

    @AuraEnabled(cacheable=true)
    public static List<Lead> getleads(Integer pageSize, Integer offsetVal){

        return [
            SELECT Id, Name, Company
            FROM Lead
            ORDER BY CreatedDate DESC
            LIMIT :pageSize
            OFFSET :offsetVal
        ];
    }

    @AuraEnabled(cacheable=true)
    public static Integer gettotalrecord(){
        return [SELECT COUNT() FROM Lead];
    }
}
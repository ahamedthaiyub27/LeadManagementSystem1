public with sharing class SearchAccounts {

    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts(String searchword) {
        
        String wordtosearch = '%' + searchword + '%';
        
        return [SELECT Id, Name, Phone 
                FROM Account 
                WHERE Name LIKE :wordtosearch];
    }
}
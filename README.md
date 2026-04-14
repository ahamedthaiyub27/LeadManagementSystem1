# Lead Management System (Salesforce LWC and Apex)

## Overview

This project is a Lead Management System built using Salesforce Lightning Web Components (LWC) and Apex. It enables users to upload a CSV file containing lead data, processes the file on the server, and inserts only unique records into Salesforce by eliminating duplicates.

---

## Features

* Upload CSV files using Lightning Web Components
* Process and parse file data using Apex
* Detect and prevent duplicate lead insertion
* Insert only unique lead records
* Display success and error messages in the UI
* Efficient data handling using Apex collections (List, Set, Map)

---

## Technology Stack

* Frontend: Lightning Web Components (LWC)
* Backend: Apex
* Platform: Salesforce

---

## Project Structure

```
lwc/
 └── leadmanagementComponent/
      ├── leadmanagementComponent.html
      ├── leadmanagementComponent.js
      └── leadmanagementComponent.js-meta.xml

apex/
 └── LeadmangeentProject.cls
```

---

## Workflow

1. User uploads a CSV file through the LWC interface
2. The file is stored in Salesforce as a ContentVersion record
3. Apex retrieves the file using ContentDocumentId
4. The CSV data is parsed into rows and columns
5. Lead records are created from the parsed data
6. Existing leads are queried from Salesforce
7. Duplicate records are identified using FirstName and LastName
8. Only unique leads are inserted into the database
9. A response message is returned to LWC and displayed to the user

---

## Sample CSV Format

```
FirstName,LastName
John,Doe
Jane,Smith
John,Doe
```

---

## Duplicate Detection Logic

Duplicate records are identified using a composite key:

```
FirstName + '|' + LastName
```

Example:

```
john|doe
```

---

## Key Concepts Implemented

* Apex @AuraEnabled methods
* File handling using ContentVersion
* Client-server communication using Promises
* Use of Apex collections:

  * List for storing records
  * Set for ensuring uniqueness
  * Map for efficient lookup
* CSV parsing and data transformation

---

## Output

* Successful insertion message returned to UI
* Duplicate records are ignored during processing
* Errors are handled and displayed appropriately

---

## Future Enhancements

* Display detailed upload summary (inserted and duplicate counts)
* Show processed records in a data table
* Add loading indicators during file processing
* Provide downloadable error or duplicate reports
* Implement Batch Apex for handling large datasets

---

## Author

Ahamed Thaiyub
Salesforce Developer

---

## Conclusion

This project demonstrates practical implementation of LWC and Apex integration, efficient data processing, and duplicate handling using optimized data structures in Salesforce.

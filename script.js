document.addEventListener("DOMContentLoaded", function() {
   // 1. Connect JavaScript to HTML elements
    const fullName  =
    document.getElementById("fullName");
    const identificationNumber =
    document.getElementById("identificationNumber");
    const programme =
    document.getElementById("programme");
    const button =
    document.getElementById("searchButton");
    const message =
    document.getElementById("message");
    // 2. Diagnose HTML element connections
    console.log("Full Name:", fullName);
    console.log("Identification Number:", identificationNumber);
    console.log("Programme:", programme);
    console.log("Search Button:", button);
    console.log("Message:", message);

    const requiredElements = {
      fullName: fullName,
      identificationNumber: identificationNumber,
      programme: programme,
      searchButton: button,
      message: message
    };
    const   missingElements =
    Object.entries(requiredElements)
    .filter(([name, element]) => element === null)
    .map(([name]) => name);
    if (missingElements.length > 0) {
      console.error("Missing HTML elements:", missingElements);
      return;
    }
    console.log("SUCCESS: All HTML elements have been connected!");
    // 3. Listen for button clicks
    button.addEventListener("click", function() {
      // Capture participant information
      const name  = fullName.value.trim();
      const idNumber = identificationNumber.value.trim();
      const selectedProgramme = programme.value;
      console.log("Programme value:", programme.value);
      console.log(
         "Programme displayed text:",
         programme.options[programme.selectedIndex].text
      );
      // 4. Validate all fields
      if (name === "" ||
         idNumber === "" ||
         selectedProgramme === "" 
      ) {
         message.textContent = 
         "Please complete all fields.";
         message.style.color = "red";
         return;
      }
      // 5.Search for certificate records
      const certificates = [
         {
            name: "John Vade",
            idNumber: "12398",
            programme: "ICT Training",
            certificateNumber: "DCGVS-001"
         }
      ];
      // Search for matching certificate
      console.log("Entered name:", name);
      console.log("Entered ID:", idNumber);
      console.log("Selected programme:", selectedProgramme);
      console.log("Available certificate records:", certificates);
      const foundCertificate = 
      certificates.find(function(cert) {
         console.log("Checking certificate:", cert);
         console.log("Name match:", 
             cert.name.trim().toLowerCase() === 
             name.trim().toLowerCase()
            );
      console.log("ID match:",
         String(cert.idNumber).trim() === 
         String(idNumber).trim()
      );
      console.log("Programme  match:", cert.programme.trim().toLowerCase() ===
   selectedProgramme.trim().toLowerCase()
);
return (
   cert.name.trim().toLowerCase() ===
   name.trim().toLowerCase() &&
   String(cert.idNumber).trim() ===
   String(idNumber).trim() &&
   cert.programme.trim().toLowerCase() ===
   selectedProgramme.trim().toLowerCase()
);
 });
      // Display search results
      if (foundCertificate) {
         message.textContent = 
         "Certificate found! Certificate Number;" +
         foundCertificate.certificateNumber;
         message.style.color = "green"; 
      } else {
         message.textContent = 
         "No  matching certificate record was found.";
         message.style.color = "red";
      }
      // 6. Display information in browser console
      console.log("Participant Name:", name);
      console.log("Identification Number:", idNumber);
      console.log("Training Programme:", selectedProgramme);
    });
});
function sendOTP() {
    const email = document.getElementById("email").value;
    const sendBtn = document.getElementById("sendBtn");
    const errorMsg = document.getElementById("email-error");

    if (!email.includes("@") || !email.includes(".")) {
        errorMsg.textContent = "Please enter a valid email.";
        return;
    }

    // Generate random 4-digit number
    generatedOTP = Math.floor(1000 + Math.random() * 9000);

    sendBtn.innerText = "Sending...";
    errorMsg.textContent = "";

    // --- THIS IS THE PART I CHANGED TO MATCH YOUR SCREENSHOT ---
    let templateParams = {
        email: email,             // Matches {{email}} in your "To Email" field
        passcode: generatedOTP,   // Matches {{passcode}} in your email body
        time: "15 minutes"        // Matches {{time}} in your email body
    };
    // -----------------------------------------------------------

    // REPLACE 'YOUR_SERVICE_ID' AND 'YOUR_TEMPLATE_ID' BELOW
    emailjs.send('service_92i8tdx', 'template_dxvj9u9', templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            document.getElementById("email-step").classList.add("hidden");
            document.getElementById("otp-step").classList.remove("hidden");
            document.getElementById("display-email").textContent = email;
        }, function(error) {
            console.log('FAILED...', error);
            sendBtn.innerText = "Send OTP";
            errorMsg.textContent = "Failed to send. Check console/API keys.";
        });
}
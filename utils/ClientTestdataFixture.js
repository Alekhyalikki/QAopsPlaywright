const base = require('@playwright/test');
exports.customTest = base.test.extend(
    {
    forOrderPlacement: {
        userEmail: "alekhyajagillapuramm4@gmail.com",
            password: "Alekhya@12345",
                productName: "ZARA COAT 3"
    }}
)
const express = require('express');
const axios = require('axios');
const router = express.Router();

const VALIDATE_URL = "http://localhost:5000/api/validate-code";
const WHATSAPP_URL = "https://demo.cloud.bitvoice.in/api/send-template";
const TEMPLATE_NAME = "coupon_status1";

router.post('/', async (req, res) => {
  try {
    const body = req.body;
    
    const entry = body?.entry?.[0];
    const changes = entry?.changes?.[0];
    const message = changes?.value?.messages?.[0];

    const phone = message?.from;
    const couponCode = message?.text?.body?.trim();

    if (!couponCode || !phone) return res.sendStatus(400);

    const validationResponse = await axios.post(VALIDATE_URL, { code: couponCode });
    const statusMessage = validationResponse.data.message || "Unknown status";

    await axios.post(WHATSAPP_URL, {
      phone: `+${phone}`,
      template_name: TEMPLATE_NAME,
      language_code: "en",
      components: [{
        type: "body",
        parameters: [{ type: "text", text: statusMessage }]
      }]
    });

    res.sendStatus(200);
  } catch (err) {
    console.error("Webhook error:", err.message);
    res.sendStatus(500);
  }
});

module.exports = router;

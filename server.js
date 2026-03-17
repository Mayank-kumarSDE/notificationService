import express from 'express'
import {serverConfig} from './src/config/index.js'
import pingRouter from './src/router/pingRouter.js'
import genricError from './src/middleware/error.middleware.js';
import logger from './src/config/logger.config.js';
import { attachCorrelationIdMiddleware} from './src/middleware/corelation.middleware.js'
import './src/processor/email.processor.js'; 
import { addEmailToQueue } from './src/producer/mailer.producer.js'; // Import the producer
const app = express();
app.use(express.json());
app.use(attachCorrelationIdMiddleware)
app.use(pingRouter)
app.use(genricError);
// --- TEST CODE: Add this block ---
// This will send a test job to the queue when the server starts
/*
const testPayload = {
  to: "psanjeevkumar334@gmail.com", // Put your real email here to test
  subject: "Booking Confirmation Test",
  templateId: "welcome",
  templateData: {
    userName: "Mayank Kumar",
    bookingId: "BK98765",
    hotelName: "Grand Plaza",
    checkInDate: "2026-04-01",
    checkOutDate: "2026-04-05"
  }
};
// Call the producer function with the test payload
addEmailToQueue(testPayload)
  .then(() => console.log("✅ Test job added to queue successfully!"))
  .catch(err => console.error("❌ Failed to add test job:", err));
  */

  app.listen(serverConfig.port, () => {
  logger.info(`Example app listening on localhost ${serverConfig.port} `)

})

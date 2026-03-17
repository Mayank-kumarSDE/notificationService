
/*
import { Worker } from 'bullmq';
import { mailerQueue, MAILER_QUEUE } from '../queues/mailer.queue.js';
import { redisClient } from '../config/redis.config.js';
import { MAIL_JOB_NAME } from '../producer/mailer.producer.js';

// Create the worker instance. It starts listening immediately.
const emailProcessor = new Worker(
  MAILER_QUEUE,
  async (job) => {
    console.log(`Processing job ${job.id} with data:`, job.data);

    // --- PLACE YOUR EMAIL SENDING LOGIC HERE ---
    // For example:
    // await sendEmail(job.data.to, job.data.subject, job.data.body);
    // -------------------------------------------

    return { success: true };
  },
  {
    connection: redisClient,
    concurrency: 5,
  }
);

// Attach event listeners
emailProcessor.on('failed', (job, err) => {
  console.error(`Job ${job.id} failed:`, err.message);
});

emailProcessor.on('completed', (job) => {
  console.log(`Job ${job.id} completed successfully!`);
});

console.log('Email processor worker started and listening for jobs...');

// No need to export anything. The side-effect of importing this file is starting the worker.
*/
// src/processor/email.processor.js
import { Worker } from 'bullmq';
import { mailerQueue, MAILER_QUEUE } from '../queues/mailer.queue.js';
import { redisClient } from '../config/redis.config.js';
import { MAIL_JOB_NAME } from '../producer/mailer.producer.js';
import logger from '../config/logger.config.js';
import { renderMailTemplate } from '../templates/templates.handler.js';
import { sendEmail } from '../services/email.service.js';

const emailProcessor = new Worker(
  MAILER_QUEUE,
  async (job) => {
    const { to, subject, templateId, templateData, body } = job.data;

    logger.info(`[Worker] Processing job ${job.id} for ${to}`);

    try {
      let htmlContent;

      // 1. Render Template if ID is provided
      if (templateId) {
        htmlContent = await renderMailTemplate(templateId, templateData);
      } else {
        // 2. Fallback to raw body if no template
        htmlContent = body;
      }

      // 3. Call the Service Layer to send the email
      await sendEmail({
        to,
        subject,
        html: htmlContent
      });

      logger.info(`[Worker] Job ${job.id} completed successfully`);
      return { success: true };

    } catch (error) {
      logger.error(`[Worker] Job ${job.id} failed: ${error.message}`);
      throw error; // Triggers BullMQ retry logic
    }
  },
  {
    connection: redisClient,
    concurrency: 5,
  }
);

emailProcessor.on('failed', (job, err) => {
  logger.error(`[Worker] Job ${job?.id} failed permanently: ${err.message}`);
});

emailProcessor.on('completed', (job) => {
  logger.info(`[Worker] Job ${job.id} finished.`);
});

logger.info('[Worker] Email processor started and listening...');
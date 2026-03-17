// src/templates/templates.handler.js
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url'; // 1. Import this helper
import Handlebars from 'handlebars';
import { InternalServerError } from '../utils/errors/app.error.js';

// 2. Manually define __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Renders an email template with the provided parameters
 */
export async function renderMailTemplate(templateId, params) {
  // Now __dirname works correctly
  const templatePath = path.join(__dirname, 'mailer', `${templateId}.hbs`);

  try {
    const content = await fs.readFile(templatePath, 'utf-8');
    const finalTemplate = Handlebars.compile(content);
    return finalTemplate(params);
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new InternalServerError(`Template not found: ${templateId}`);
    }
    throw error;
  }
}
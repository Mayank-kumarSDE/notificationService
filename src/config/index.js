import dotenv from 'dotenv';

dotenv.config();

export const serverConfig = {
  port: process.env.PORT || 3000,
  redis_server_url : process.env.REDIS_SERVER_URL || 'redis://localhost:6379',
  MAIL_PASS: process.env.MAIL_PASS ||'',
  MAIL_USER: process.env.MAIL_USER ||''
};


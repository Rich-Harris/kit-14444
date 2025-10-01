import config from '$lib/server/env';
import Redis from 'ioredis';
import { building } from '$app/environment';

const redisSession = new Redis(config.redis_session);


redisSession.on('connect', () => {
  if (building) return;
  console.info(`Redis session connected ${config.redis_session.host}:${config.redis_session.port}`);
}).on('error', (err) => {
  if (building) return;
  console.warn(`Redis session ${config.redis_session.host}:${config.redis_session.port} Error: ${err}`);
});


const redisSessionHealthCheck = () => {
  return redisSession.ping('ok');
}

export {
  redisSession,
  redisSessionHealthCheck,
};
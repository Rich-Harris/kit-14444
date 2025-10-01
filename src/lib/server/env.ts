const NODE_ENV = process.env.NODE_ENV!
const PROD_MODE = NODE_ENV === 'production'
export default {
  redis_session: PROD_MODE ? {
    port                : 6379, // Production
    host                : 'redis-session',
    maxRetriesPerRequest: 1
  } : {
    port                : 46322,  // Development
    host                : 'localhost',
    maxRetriesPerRequest: 1
  },
};
import { rateLimit } from 'express-rate-limit'

const rateLimiter = rateLimit({
	windowMs:60 * 1000, // 1 minute
	limit: 100, // Limit each IP to 100 requests per `window` (here, per 1 minute).
	message: { error: 'Too many requests, slow down!' }, // custom response
})

export default rateLimiter;

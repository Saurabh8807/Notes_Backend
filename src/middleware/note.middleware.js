import { ApiError } from "../utils/apiError.js";

const requestStore = new Map();

const MAX_REQUESTS = 10;
const WINDOW_TIME = 60 * 1000; 

const rateLimitMiddleware = (req, res, next) => {

  const userId = req.user._id.toString();
  const currentTime = Date.now();

  let userRequests = requestStore.get(userId) || [];

  userRequests = userRequests.filter(
    (timestamp) => currentTime - timestamp < WINDOW_TIME
  );

  if (userRequests.length >= MAX_REQUESTS) {
    throw new ApiError(429, "Rate limit exceeded. Try again later.");
  }

  userRequests.push(currentTime);

  requestStore.set(userId, userRequests);

  next();
};

export default rateLimitMiddleware;

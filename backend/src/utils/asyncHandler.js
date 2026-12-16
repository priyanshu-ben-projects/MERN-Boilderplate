const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

/**
 * @param {Function} fn - The async function to handle
 * @returns {Function} - The async handler function
 * @description - This function is used to handle async functions in express routes
 * @example - asyncHandler(async (req, res, next) => { ... })
 */
export default asyncHandler;
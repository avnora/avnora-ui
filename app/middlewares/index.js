export const noopMiddleware = (req, res, next) => (typeof next === 'function' ? next() : true);
export default noopMiddleware;

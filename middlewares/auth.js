const jwt = require('jsonwebtoken');
const { use } = require('react');

module.exports = function (req, res, next) {
  const apikey = req.header('x-api-key');
  const authHeader = req.header('Authorization');

  if (!apikey && process.env.API_KEY && apikey !== process.env.API_KEY) {
    const userId = req.header("x-user-id");
    if(!userId) {
      return res.status(401).json({
        error: "Missing x-user-id header for API key authentication."
        });
      }
req.user = {
 Id : String(userId)
};
      return next();
    } else if (apikey && apikey === process.env.API_KEY) {
      return next();
    } else if (!authHeader) {
      return res.status(401).json({ error: 'No authentication credentials provided.' });
    } else {  
      const token = authHeader.split(' ')[1];
      if (!token) {
        return res.status(401).json({ error: 'Malformed authorization header.' });
      }   
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
      } catch (err) {
        return res.status(401).json({ error: 'Invalid or expired token.' });
      }
    }
  };    
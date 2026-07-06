const jwt = require('jsonwebtoken');

const protectRoute = (req, res, next) => {
  // 1. Check if the user brought their wristband (token)
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  // 2. Isolate the token from the "Bearer <token>" string
  const token = authHeader.split(' ')[1];

  try {
    // 3. Verify the signature using our server's secret key
    // (If someone tampered with the token, this will throw an error)
    const decodedPayload = jwt.verify(token, process.env.JWT_SECRET);
    
    // 4. Attach the decoded user data to the request so the controller can use it!
    req.user = decodedPayload;
    
    // 5. Let them pass to the controller
    next(); 
  } catch (error) {
    return res.status(403).json({ error: "Invalid or expired token." });
  }
};

module.exports = { protectRoute };
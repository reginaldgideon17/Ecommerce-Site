import jwt from 'jsonwebtoken'
import { findUserById } from '../models/user.model.js'
export const protect = async (req, res, next) => {
  const header = req.headers.authorization || '';

  // 1. Check that the header starts with 'Bearer ' and extract the token
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorised' });
  }
  const token = header.slice(7);

  // 2. Ensure a token string actually exists after 'Bearer '
  if (!token) {
    return res.status(401).json({ message: 'Not authorised' });
  }

  try {
    // 3. Verify the token
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Find the user from the database
    const user = await findUserById(payload.id);
    if (!user) {
      return res.status(401).json({ message: 'Not authorised' });
    }

    // 5. Attach user to the request object and move to the next middleware
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Not authorised' });
  }
};
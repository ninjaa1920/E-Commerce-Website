import jwt from "jsonwebtoken";

export const protect = async (
  req,
  res,
  next
) => {

  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {

    try {

      token =
        req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(
        token,
        "secretkey"
      );

      req.user = decoded;

      next();

    }

    catch (error) {

      console.log(error);

      res.status(401).json({
        message: "Not authorized"
      });

    }

  }

  if (!token) {

    res.status(401).json({
      message: "No token"
    });

  }

};

export const admin = (
  req,
  res,
  next
) => {

  if (req.user.isAdmin) {

    next();

  }

  else {

    res.status(403).json({
      message: "Admin access only"
    });

  }

};
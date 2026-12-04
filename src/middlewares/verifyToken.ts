import type { NextFunction, Request, Response } from "express";
import { firebaseAuth } from "../lib/admin.ts";
import type { DecodedIdToken } from "firebase-admin/auth";

const verifyToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: No Token Provided",
      });
    }

    const token: string = authHeader.split(" ")[1];

    const decodedToken: DecodedIdToken =
      await firebaseAuth.verifyIdToken(token);

    req.user = {
      firebaseUid: decodedToken.uid,
      name: decodedToken.name || null,
      email: decodedToken.email,
      emailVerified: decodedToken.email_verified,
    };

    next();
  } catch (error: any) {
    console.log(error.message);
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid or expired token",
    });
  }
};

export default verifyToken;

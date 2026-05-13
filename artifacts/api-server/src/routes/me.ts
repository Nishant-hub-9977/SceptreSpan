import { Router, type IRouter, type Request, type Response } from "express";

const router: IRouter = Router();

router.get("/me", (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({
      ok: false,
      error: {
        code: "UNAUTHORIZED",
        message: "Authentication required",
      },
    });
    return;
  }

  const user = req.user;
  const displayName =
    [user.firstName, user.lastName].filter(Boolean).join(" ").trim() ||
    user.email ||
    "Operator";

  res.json({
    ok: true,
    data: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      displayName,
      profileImageUrl: user.profileImageUrl,
      provider: "replit",
    },
  });
});

export default router;

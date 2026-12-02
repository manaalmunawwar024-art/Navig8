import type { Request, Response } from "express";
import { getDashboardOverviewService } from "../services/dashboard.service";

export async function getDashboardOverviewController(req: Request, res: Response) {
  const user = req.authenticatedUser;
  if (!user) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const overview = await getDashboardOverviewService({
    role: user.role,
    universityId: user.universityId,
    facultyId: user.facultyId,
    departmentId: user.departmentId,
  });
  return res.status(200).json(overview);
}

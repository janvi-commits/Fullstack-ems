
import express from "express";
import { processAutoCheckout } from "../services/automationService.js";

const router = express.Router();

router.post("/auto-checkout", async (req, res) => {
    try {
        const cronSecret = process.env.CRON_SECRET;
        const authHeader = req.headers.authorization;

        // Check whether CRON_SECRET is configured
        if (!cronSecret) {
            return res.status(500).json({
                success: false,
                message: "Automation secret is not configured"
            });
        }

        // Protect the automation endpoint
        if (authHeader !== `Bearer ${cronSecret}`) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access"
            });
        }

        // Run auto checkout automation
        await processAutoCheckout();

        return res.status(200).json({
            success: true,
            message: "Auto checkout automation executed successfully"
        });

    } catch (error) {
        console.error("Auto checkout API error:", error);

        return res.status(500).json({
            success: false,
            message: "Auto checkout automation failed"
        });
    }
});

export default router;

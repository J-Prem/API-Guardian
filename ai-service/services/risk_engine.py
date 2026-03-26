class RiskEngine:
    def calculate(self, data):
        score = 0
        reasons = []

        # Zombie detection
        if data.last_used_days > 30:
            score += 30
            reasons.append("Zombie API (Not used for > 30 days)")
        elif data.last_used_days > 7:
            score += 10
            reasons.append("Inactive API (Not used for > 7 days)")

        # Auth check
        if not data.has_auth:
            score += 40
            reasons.append("No Authentication detected")

        # HTTPS/Security
        if not data.is_https:
            score += 20
            reasons.append("Not using HTTPS")
        
        if not data.has_rate_limiting:
            score += 15
            reasons.append("No Rate Limiting applied")

        # Sensitive data
        if data.sensitive_data_detected:
            score += 50
            reasons.append("Sensitive data exposure detected")

        # Normalize score to 100
        score = min(score, 100)

        return {
            "score": score,
            "reason": " + ".join(reasons) if reasons else "No significant risks detected"
        }

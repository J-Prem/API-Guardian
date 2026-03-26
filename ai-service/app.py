from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from services.risk_engine import RiskEngine

app = FastAPI(title="API Guardian AI Service")
risk_engine = RiskEngine()

class ApiData(BaseModel):
    id: int
    endpoint: str
    method: str
    last_used_days: int
    has_auth: bool
    is_https: bool
    has_rate_limiting: bool
    sensitive_data_detected: bool

@app.post("/risk-score")
async def calculate_risk(api_data: ApiData):
    try:
        result = risk_engine.calculate(api_data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

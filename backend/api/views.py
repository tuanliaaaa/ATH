from rest_framework.decorators import api_view
from rest_framework.response import Response

from .serializers import InvestmentEstimateSerializer


def _future_value(initial: int, payment: int, periods_per_year: int, years: int, annual_rate: float) -> int:
    r = annual_rate / 100 / periods_per_year
    n = periods_per_year * years
    if r == 0:
        return int(initial + payment * n)
    growth = (1 + r) ** n
    fv_initial = initial * growth
    if payment == 0:
        return int(round(fv_initial))
    fv_payments = payment * ((growth - 1) / r)
    return int(round(fv_initial + fv_payments))


@api_view(["GET"])
def health(request):
    return Response({"status": "ok", "service": "landing-api"})


@api_view(["POST"])
def investment_estimate(request):
    ser = InvestmentEstimateSerializer(data=request.data)
    ser.is_valid(raise_exception=True)
    d = ser.validated_data
    periods = 52 if d["recurring_period"] == "weekly" else 12
    fv = _future_value(
        d["initial_amount"],
        d["recurring_amount"],
        periods,
        d["years"],
        d["annual_rate_percent"],
    )
    invested = d["initial_amount"] + d["recurring_amount"] * periods * d["years"]
    gain = fv - invested
    gain_pct = (gain / invested * 100) if invested else 0.0
    return Response(
        {
            "future_value": fv,
            "total_contributed": invested,
            "gain": gain,
            "gain_percent": round(gain_pct, 2),
        }
    )

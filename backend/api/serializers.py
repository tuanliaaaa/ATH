from rest_framework import serializers


class InvestmentEstimateSerializer(serializers.Serializer):
    initial_amount = serializers.IntegerField(min_value=0)
    recurring_amount = serializers.IntegerField(min_value=0)
    recurring_period = serializers.ChoiceField(choices=["weekly", "monthly"])
    years = serializers.IntegerField(min_value=1, max_value=50)
    annual_rate_percent = serializers.FloatField(min_value=0, max_value=100)

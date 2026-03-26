def extract_features(api_data):
    # Logic to extract features from API data for ML model
    return {
        "len_endpoint": len(api_data.endpoint),
        "method_numeric": 1 if api_data.method == "POST" else 0
    }

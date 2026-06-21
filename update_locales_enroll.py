import json
import os

locales_dir = '/Users/shadyhussein/Developer/delta-international-schools/src/locales'

en_extras = {
    "enroll": {
        "optional": "(optional)",
        "dates": {
            "march31": "March 31, 2026",
            "june15": "June 15, 2026",
            "august1": "August 1, 2026",
            "december1": "December 1, 2026"
        }
    }
}

ar_extras = {
    "enroll": {
        "optional": "(اختياري)",
        "dates": {
            "march31": "31 مارس 2026",
            "june15": "15 يونيو 2026",
            "august1": "1 أغسطس 2026",
            "december1": "1 ديسمبر 2026"
        }
    }
}

fr_extras = {
    "enroll": {
        "optional": "(optionnel)",
        "dates": {
            "march31": "31 Mars 2026",
            "june15": "15 Juin 2026",
            "august1": "1er Août 2026",
            "december1": "1er Décembre 2026"
        }
    }
}

de_extras = {
    "enroll": {
        "optional": "(optional)",
        "dates": {
            "march31": "31. März 2026",
            "june15": "15. Juni 2026",
            "august1": "1. August 2026",
            "december1": "1. Dezember 2026"
        }
    }
}

locales = {
    'en': en_extras,
    'ar': ar_extras,
    'fr': fr_extras,
    'de': de_extras
}

for lang, extras in locales.items():
    file_path = os.path.join(locales_dir, f"{lang}.json")
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
            
        for key, value in extras["enroll"].items():
            if "enroll" not in data:
                data["enroll"] = {}
            if isinstance(value, dict):
                if key not in data["enroll"]:
                    data["enroll"][key] = {}
                data["enroll"][key].update(value)
            else:
                data["enroll"][key] = value
                
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
    else:
        print(f"File {file_path} not found.")

print("Updated locales with dates and optional texts.")

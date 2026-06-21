import json
import os

locales_dir = '/Users/shadyhussein/Developer/delta-international-schools/src/locales'

translations = {
    'en': "Delta International Language Schools",
    'ar': "مدارس الدلتا الدولية للغات",
    'fr': "Écoles Internationales de Langues Delta",
    'de': "Delta Internationale Sprachschulen"
}

for lang, brand in translations.items():
    file_path = os.path.join(locales_dir, f"{lang}.json")
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
            
        if "footer" not in data:
            data["footer"] = {}
        data["footer"]["brandName"] = brand
                
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
    else:
        print(f"File {file_path} not found.")

print("Updated locales with footer brand name.")

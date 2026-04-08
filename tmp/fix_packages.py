import json
import os

# Original destinations already in JSON (to be preserved/fixed)
# 1. Ladakh
# 2. Kashmir
# 3. Rajasthan
# 4. Goa
# 5. Kerala
# 6. Sikkim

# Missing destinations to be added:
# 7. Manali
# 8. Shimla
# 9. Sissu
# 10. Amritsar
# 11. Meghalaya

def fix_and_expand_packages():
    file_path = r"c:\PersonalProject\start-own\src\data\packages.json"
    with open(file_path, "r") as f:
        data = json.load(f)

    # 1. Fix Broken 404s (Identified by subagent)
    broken_fixes = {
        "The Goan Kitchen: Culinary Trail": "https://images.unsplash.com/photo-1512789172734-7b9803140b3a",
        "Tigers of Ranthambore & Forts": "https://images.unsplash.com/photo-1581026073740-97e33fbc1379",
        "Textiles & Crafts of Shekhawati": "https://images.unsplash.com/photo-1524230507669-5ff97982bb5e",
        "Leopard Trail of Jawai": "https://images.unsplash.com/photo-1663046036737-fb788c005b5f", # Verified working
        "Vembanad Lake Private Houseboat": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944",
        "Munnar Tea Trails & Shola Forests": "https://images.unsplash.com/photo-1590212151175-e58edd96185b",
        "The Periyar Tiger Trail": "https://images.unsplash.com/photo-1549495146-2b8344e24ee9",
        "Marari Beach Serenity": "https://images.unsplash.com/photo-1493246507139-91e8bef99c02"
    }

    for region in data:
        for dest in region["destinations"]:
            for pkg in dest["packages"]:
                if pkg["packageName"] in broken_fixes:
                    pkg["headerimg"] = f"{broken_fixes[pkg['packageName']]}?q=80&w=1200&auto=format&fit=crop"
                
                # Double check for plus.unsplash.com which failed
                if "plus.unsplash.com" in pkg.get("headerimg", ""):
                    pkg["headerimg"] = "https://images.unsplash.com/photo-1524413840003-058cb89710c2?q=80&w=1200&auto=format&fit=crop"

    # 2. Add Missing Destinations
    # Find North and East regions
    north_region = next(r for r in data if r["region"] == "North")
    east_region = next(r for r in data if r["region"] == "East")

    # Himachal - Manali
    if not any(d["name"] == "Manali" for d in north_region["destinations"]):
        north_region["destinations"].append({
            "name": "Manali",
            "description": "The Valley of Gods - Snow peaks and adventure hub.",
            "image": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
            "packages": [
                {
                    "packageId": "MAN-ADV-01",
                    "packageName": "Solang Valley Adventure Week",
                    "price": "$1,100",
                    "duration": "6 Days / 5 Nights",
                    "stay": "Riverside Adventure Camps",
                    "rating": 4.9,
                    "transfers": "Private 4x4 Mountain SUV",
                    "headerimg": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200",
                    "itinerary": [{"day": 1, "activity": "Arrival & Riverside Walk", "stay": "Riverside Camp", "time": "Evening"}]
                }
            ]
        })

    # Himachal - Shimla
    if not any(d["name"] == "Shimla" for d in north_region["destinations"]):
        north_region["destinations"].append({
            "name": "Shimla",
            "description": "The Queen of Hills - Colonial heritage and toy trains.",
            "image": "https://images.unsplash.com/photo-1597079910443-60c43fc4f729",
            "packages": [
                {
                    "packageId": "SHI-HER-01",
                    "packageName": "Colonial Heritage & Mall Road Stroll",
                    "price": "$950",
                    "duration": "5 Days / 4 Nights",
                    "stay": "Heritage Boutique Hotel",
                    "rating": 4.8,
                    "transfers": "Chauffeur Driven Sedan",
                    "headerimg": "https://images.unsplash.com/photo-1597079910443-60c43fc4f729?q=80&w=1200",
                    "itinerary": [{"day": 1, "activity": "Ridge Walk & Mall Road", "stay": "The Cecil", "time": "Evening"}]
                }
            ]
        })

    # Himachal - Sissu
    if not any(d["name"] == "Sissu" for d in north_region["destinations"]):
        north_region["destinations"].append({
            "name": "Sissu",
            "description": "The Gateway to Lahaul - Frozen waterfalls and tranquility.",
            "image": "https://images.unsplash.com/photo-1617653202545-931490e8d7e7",
            "packages": [
                {
                    "packageId": "SIS-FRO-01",
                    "packageName": "Sissu Lake & Frozen Waterfall Trail",
                    "price": "$800",
                    "duration": "4 Days / 3 Nights",
                    "stay": "Eco-Friendly Homestays",
                    "rating": 5.0,
                    "transfers": "Private 4x4 Mountain SUV",
                    "headerimg": "https://images.unsplash.com/photo-1617653202545-931490e8d7e7?q=80&w=1200",
                    "itinerary": [{"day": 1, "activity": "Atal Tunnel Drive & Sissu Arrival", "stay": "Goldrop Homestay", "time": "Full Day"}]
                }
            ]
        })

    # North - Amritsar
    if not any(d["name"] == "Amritsar" for d in north_region["destinations"]):
        north_region["destinations"].append({
            "name": "Amritsar",
            "description": "Spirit of Punjab - Golden Temple and historical pride.",
            "image": "https://images.unsplash.com/photo-1588186991477-01f5aeda450b",
            "packages": [
                {
                    "packageId": "AMR-SPI-01",
                    "packageName": "Golden Temple Spiritual Experience",
                    "price": "$750",
                    "duration": "4 Days / 3 Nights",
                    "stay": "5-Star Luxury Hotels",
                    "rating": 5.0,
                    "transfers": "Premium Personal Cab",
                    "headerimg": "https://images.unsplash.com/photo-1588186991477-01f5aeda450b?q=80&w=1200",
                    "itinerary": [{"day": 1, "activity": "Golden Temple Evening Palki Sahib", "stay": "Taj Swarna", "time": "Night"}]
                }
            ]
        })

    # East - Meghalaya
    if not any(d["name"] == "Meghalaya" for d in east_region["destinations"]):
        east_region["destinations"].append({
            "name": "Meghalaya",
            "description": "The Abode of Clouds - Living root bridges and crystal lakes.",
            "image": "https://images.unsplash.com/photo-1505438533816-77884878f72f",
            "packages": [
                {
                    "packageId": "MEG-CLD-01",
                    "packageName": "Double Decker Living Root Bridge Trek",
                    "price": "$1,300",
                    "duration": "6 Days / 5 Nights",
                    "stay": "Forest Eco-Lodges",
                    "rating": 4.9,
                    "transfers": "Private Mountain SUV",
                    "headerimg": "https://images.unsplash.com/photo-1505438533816-77884878f72f?q=80&w=1200",
                    "itinerary": [{"day": 1, "activity": "Shillong Arrival & Police Bazaar", "stay": "Polo Towers", "time": "Evening"}]
                }
            ]
        })

    with open(file_path, "w") as f:
        json.dump(data, f, indent=2)

    print("Success: 404 images fixed and missing destinations restored.")

if __name__ == "__main__":
    fix_and_expand_packages()

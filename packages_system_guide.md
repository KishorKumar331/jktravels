# Packages System Guide

This guide provides the necessary information to consume and manage travel packages across the **JournyRouters** portal. 

---

## 1. Frontend Consumption (S3)

For maximum performance and high availability, the frontend should consume static JSON files directly from S3. These files are automatically synchronized whenever the database changes.

### Base URLs
- **Bucket**: `subs-plans`
- **Region**: `ap-south-1`
- **Public URL Pattern**: `https://plans.infinitepackages.com/jk/`

### A. Destination Summaries (for Gallery/Cards)
Use these files to populate your "Package Cards" or "Search Results". They are optimized for size and only contain essential metadata.

- **URL**: `https://plans.infinitepackages.com/jk/packages/{destination}.min.json`
- **Example**: `https://plans.infinitepackages.com/jk/packages/bali.min.json`
- **Content**: An array of minified package objects.

> [!TIP]
> **Summary JSON Whitelist**: Only these keys are included: 
> `packageid`, `packagename`, `packagetitle`, `slug`, `destination`, `city`, `baseprice`, `sellingprice`, `days`, `nights`, `category`, `rating`, `herobanners`, `inclusionlist`, `exclusionlist`, `activitylist`.

### B. Full Package Details (for Detail Pages)
Use these files when a user clicks on a specific package to see the full itinerary, inclusions, and descriptions.

- **URL**: `https://plans.infinitepackages.com/jk/packages-collection/{slug}.json`
- **Example**: `https://plans.infinitepackages.com/jk/packages-collection/bali-special-tour-package-1.json`
- **Content**: A single object containing the complete itinerary and all metadata.

---

## 2. Backend Management (CRUD API)

Use this API to manage the "Packages" database. Any change made here will automatically trigger an update to the S3 files above via the Stream Lambda.

- **API Base URL**: `https://syr3a79f48.execute-api.ap-south-1.amazonaws.com`

### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/packages/{destination}/{slug}` | Get the full original JSON of a single package. |
| **GET** | `/packages/{destination}` | List all packages for a specific destination. |
| **POST** | `/packages` | Create a new package. (Requires `destination` and `slug` in body). |
| **PUT** | `/packages/{destination}/{slug}` | Update an existing package. |
| **DELETE**| `/packages/{destination}/{slug}`| Permanently remove a package. |
| **POST** | `/seed` | **Developer Tool**: Re-seeds the DB with 65 demo packages. |

> [!IMPORTANT]
> **Data Rules**: 
> 1. All keys are automatically converted to **lowercase** before saving.
> 2. `destinationname` and `packagerating` are globally stripped from all generated JSONs.

---

## 3. Example Request (cURL)

**Create a Package:**
```bash
curl -X POST https://syr3a79f48.execute-api.ap-south-1.amazonaws.com/packages \
     -H "Content-Type: application/json" \
     -d '{
       "destination": "bali",
       "slug": "luxury-4d3n-bali-treat",
       "days": 4,
       "nights": 3,
       "BasePrice": "25000",
       "SellingPrice": "19999"
     }'
```

**Get List for Destination:**
```bash
curl https://syr3a79f48.execute-api.ap-south-1.amazonaws.com/packages/bali
```

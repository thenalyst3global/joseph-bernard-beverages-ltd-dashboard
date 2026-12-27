# Beverages Ltd: Revenue Risk & Payment Intelligence Dashboard

A six-page Power BI report that shows where cash is tied up and which retailers to follow up first. By **Bernard Joseph**, Data Analyst | BI Analyst.

[Project PDF](assets/documents/Beverages_Ltd_BI_Portfolio.pdf) · [Video demonstration](https://youtu.be/g6XoKkZPKb8) · [LinkedIn](https://www.linkedin.com/in/bernard-joseph-oyakhilome)

![Overview dashboard](assets/images/dashboard-overview.jpg)

## Overview

Beverages Ltd is a beverage distributor selling across the West, Northeast and South of the United States, through retail partners including Walmart, Costco, Walgreens and Target. The analysis covers 288 sales and payment records.

| Total revenue | Revenue at risk | Share at risk | Avg days to pay | Units sold |
|---|---|---|---|---|
| £1.21M | £40.79K | 3.36% | 31 | 2.31M |

## Business problem

The company could not clearly see how quickly customers paid. Days to pay averaged 34 in January, some payments took up to 65 days, and brand and regional risk were not visible.

## Objectives

- Turn sales and payment data into a risk-management tool.
- Show revenue at risk by retailer, brand and region.
- Help finance and sales follow up overdue receivables before they age further.

## Tools

Excel · SQL · Power BI · DAX · Power Query (M) · Azure Maps

## Methodology

1. **Excel:** extraction, missing-value checks, VLOOKUP/XLOOKUP reconciliation.
2. **SQL:** duplicate removal, relationship checks, UNION, JOINs and aggregate reconciliation.
3. **Power BI:** star schema, DAX measures, six report pages, tooltips and drill-through.
4. **Interpretation:** prioritised recommendations.

## Key findings

- Average days to pay fell from **34 (January) to 30 (April)** and held through December.
- **Walmart and Costco** account for **68.2%** of revenue at risk (£27,825 of £40,787.50).
- **Costco** has the highest share of its own revenue at risk (**4.11%**); Target the lowest (2.23%).
- High-risk payments average **65 days for Diet Coke** and **57 days for Sprite** (averages of High-risk payments only, from three Very Late records). Both brands average about 31 days overall.
- The **West** contributes **48.01%** of revenue. Very Late payments appear in California and Texas.

## Recommendations (proposed, not reported as implemented)

1. Escalate Costco to a credit review.
2. Follow up Walmart's £14,200 Late balance.
3. Monitor Walgreens and Target with monthly check-ins and alerts.
4. Start regional follow-up in California and Texas.
5. Add brand-level payment velocity to monthly sales reviews.

## Dashboard preview

| Products | Retailers |
|---|---|
| ![Products](assets/images/dashboard-products.jpg) | ![Retailers](assets/images/dashboard-retailers.jpg) |
| **Geography** | **Retailer Details** |
| ![Geography](assets/images/dashboard-geography.jpg) | ![Retailer Details](assets/images/dashboard-retailer-details.jpg) |

## Repository structure

```text
├── index.html
├── README.md
├── _config.yml
├── .gitignore
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── images/      (five dashboard screenshots)
    ├── documents/Beverages_Ltd_BI_Portfolio.pdf
    └── icons/favicon.svg
```

## View locally

Run `python -m http.server` in this folder and open `http://localhost:8000`. The charts and video need an internet connection.

## Deploy with GitHub Pages

1. On GitHub, select **+** (top right) > **New repository**, name it `beverages-ltd-dashboard`, set it to **Public** and select **Create repository**.
2. Select the **uploading an existing file** link.
3. Unzip the project, open the folder, drag **its contents** into the browser and select **Commit changes**.
4. Open **Settings** > **Pages** (left sidebar).
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**, **Branch** to **main** and folder to **/ (root)**, then select **Save**.
6. Wait a few minutes. The site appears at `https://<your-username>.github.io/beverages-ltd-dashboard/`.

## Analyst

**Bernard Joseph**: [linkedin.com/in/bernard-joseph-oyakhilome](https://www.linkedin.com/in/bernard-joseph-oyakhilome)

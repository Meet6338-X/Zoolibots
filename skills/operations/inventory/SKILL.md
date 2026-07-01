---
name: inventory
description: Inventory management — stock levels, reorder points, ABC analysis, dead stock, inventory turnover, forecasting, warehousing. Use when managing stock, preventing stockouts, or optimizing inventory costs.
---

# Inventory Management

## Core Concepts
- **Stockout**: running out of product — lost sales + damaged reputation. Worse than excess inventory.
- **Overstock**: capital tied up in slow-moving goods. Dead stock = write-off risk.
- **Inventory turnover**: COGS / Average Inventory. Higher = more efficient. Retail target: 4–8x/year.
- **Days of inventory**: 365 / turnover rate. How many days stock lasts.

## ABC Analysis (prioritize attention)
- **A items** (10% of SKUs, 70–80% of revenue): tight control, frequent counts, safety stock.
- **B items** (20% of SKUs, 15–20% of revenue): moderate control.
- **C items** (70% of SKUs, 5–10% of revenue): minimal control, bulk ordering.

## Reorder Point Formula
Reorder Point = (Average Daily Demand × Lead Time) + Safety Stock

- **Average Daily Demand**: units sold per day (use 90-day average)
- **Lead Time**: days from order to delivery (be realistic — add buffer)
- **Safety Stock**: buffer for demand/lead time variability. Formula: Z × √(LT × σd² + d² × σLT²)
  - Simplified: 1.65 × average daily demand (for 95% service level)

## Safety Stock Rules
- Fast movers (A items): 7–14 days safety stock
- Slow movers (B/C): 30–60 days or order on demand
- Seasonal items: build before season, discount after
- New products: conservative initial order, adjust after 30–60 days data

## Dead Stock Management
- **90-day rule**: if no sales in 90 days, mark for clearance.
- **Markdown ladder**: 20% off → 40% → 60% → bundle → donate → write-off.
- **Root cause**: why didn't it sell? Bad forecast, wrong product, poor placement, pricing.
- **Prevention**: don't over-order new products, test with small batches first.

## Inventory Counting
- **Cycle counting**: count a few SKUs daily/weekly on rotation. More accurate than annual physical.
- **ABC approach**: count A items monthly, B quarterly, C annually.
- **Shrinkage**: track discrepancies — theft, damage, miscounting, receiving errors.

## Tools
- **Free**: Google Sheets + manual tracking (works for <100 SKUs)
- **Cheap**: Zoho Inventory, inFlow, Sortly, Vyapar (India)
- **Growing**: TradeGecko, Cin7, Fishbowl, Dear Systems
- **E-commerce integrated**: Shopify inventory, Amazon FBA inventory planning

## Forecasting Basics
- **Moving average**: simple, works for stable demand
- **Seasonal adjustment**: multiply by seasonal factor (holiday, summer, etc.)
- **Trend analysis**: growing/declining — adjust reorder points
- **Never forecast new products**: use analogous product or conservative estimate

## Common Mistakes
- Ordering based on gut feel instead of data
- Same safety stock for all SKUs
- Not accounting for lead time variability
- Ignoring seasonality
- No system for returns/defects inflating inventory numbers
- Ordering too much of new products "just in case"

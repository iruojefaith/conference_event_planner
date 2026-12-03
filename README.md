# Conference Expense Planner

An interactive React and Redux Toolkit web application for planning and calculating expenses for a conference event across venue rooms, audio/visual add-ons, and catered meals.

## Features
- **Landing Page:** Company introduction (BudgetEase Solutions) with a **Get Started** button.
- **Venue Room Selection (`venueSlice.js`):** Select quantities for 5 room types with live subtotals.
- **Add-ons Selection (`avSlice.js`):** Select quantities for 5 audio/visual equipment items with live subtotals.
- **Meals Selection (`mealsSlice.js`):** Enter participant count and toggle meals to compute catering subtotals.
- **Show Details Modal (`TotalCost.jsx`):** Displays a 4-column itemized expense summary table and total event cost.
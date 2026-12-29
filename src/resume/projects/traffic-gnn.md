---
id: "traffic-gnn"
title: "Traffic-GNN"
href: "https://github.com/atullchaurasia/graph-neural-network"
dates: "April 2026"
active: false
order: 4
status: "Completed"
category: "AI & research"
description: "Predicts city traffic on a 66,000-node street graph of Indore, then finds a route around the congestion it expects."
technologies:
  - "Python"
  - "PyTorch"
  - "GAT"
  - "LSTM"
  - "OpenStreetMap"
links:
  - label: "Source"
    url: "https://github.com/atullchaurasia/graph-neural-network"
    icon: "github"
metrics:
  - label: "Street graph nodes"
    value: 66000
---

## Overview

Most routing starts from distance. Traffic-GNN predicts how fast traffic will move, then routes on that prediction. It runs on the real street network of Indore, taken from OpenStreetMap.

## How it works

- **Space:** a graph attention network learns how roads affect their neighbors.
- **Time:** LSTM layers learn how traffic changes, with predictions at 15, 30 and 60 minutes.
- **Live data:** the system samples TomTom speeds at 15 anchor points along the trip, and the model estimates the rest of the city.
- **Routing:** A* search runs on edge weights taken from the predicted speeds.
- **Output:** an interactive map with the predictions and the chosen route.

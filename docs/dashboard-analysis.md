# Insight.IO Dashboard Analysis

## Overview

The dashboard consists of two primary views:

1. Camera View
2. Map View

Only one view is displayed as the primary viewport at a time.

The secondary view is shown as a miniature preview in the lower-left corner.

Users can swap the active view by interacting with the preview panel.

---

## Primary Components

### Status Bar

Position: Top center

Contains:

- Battery percentage
- Signal strength
- Failsafe status
- System status

Visual Style:

- Dark navy container
- Rounded corners
- Green status indicators

---

### Quick Goal Button

Position: Upper left

Purpose:

- Quick navigation/action trigger

Visual Style:

- White rounded pill button
- Arrow icon

---

### Mission Status

Position: Upper left

Contains:

- Status label
- Mission identifier
- Pause control

---

### Mode Toggle

Position: Upper right

Modes:

- Auto
- Manual

Visual Style:

- Segmented control
- Active mode highlighted

---

### Initiate Button

Position: Upper right

Purpose:

- Start mission or workflow

---

### Emergency Stop

Position: Right side

Purpose:

- Immediate halt action

Visual Style:

- Circular red/yellow emergency button

---

### Joystick Control

Position: Bottom right

Purpose:

- Directional movement control

Contains:

- W
- A
- S
- D

---

### Zoom Control

Position: Bottom left

Purpose:

- Adjust map zoom level

Contains:

- Zoom in
- Slider
- Zoom out

---

## Viewports

### Camera View

Displays:

- Warehouse video feed
- Simulated robot camera stream

Source:

- warehouse.mp4

---

### Map View

Displays:

- Point cloud visualization
- Robot position indicator

Source:

- sample.pcd

---

## Interactions

### Hover Preview

When hovering over the miniature viewport:

- Overlay becomes visible
- View label displayed
- Indicates swap action

---

### Click Swap

Clicking the miniature viewport:

- Main viewport and preview viewport swap positions
- Transition animation executed

---

### Mode Toggle

Selecting:

- Auto
- Manual

Updates active state.

---

### Zoom Control

Allows map zoom interaction.

---

## Technical Architecture

Frontend:

- React
- TypeScript
- Vite

Styling:

- TailwindCSS

Animation:

- Framer Motion

3D Visualization:

- Three.js
- React Three Fiber
- Drei

Future Robotics Integration:

- ROSLib.js
- ROS3D.js

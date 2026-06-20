# Insight.IO — ERIC Robotics Dashboard

**Name:** Abhishek Panda
**Email:** pandaabhishek34@gmail.com
**Contact Number:** +91 9147736885
**GitHub Username:** pandaabhishek38

## Repository

https://github.com/pandaabhishek38/eric-insight-dashboard

A faithful recreation of the Insight.IO robotics control dashboard built using React, TypeScript, Three.js, and Tailwind CSS. The application provides an interactive 3D point cloud map, camera feed visualization, mission controls, and system status indicators while maintaining a modular architecture suitable for future robotics integrations.

---

# Screenshots

| Map View                         | Camera View                            |
| -------------------------------- | -------------------------------------- |
| ![Map View](./docs/map-view.jpg) | ![Camera View](./docs/camera-view.jpg) |

---

# Overview

The goal of this assignment was to recreate the Insight.IO dashboard UI and interactions shown in the provided reference GIF while keeping the implementation modular, maintainable, and self-hosted.

The dashboard includes:

- Interactive 3D point cloud visualization
- Simulated robot camera feed
- View switching between map and camera
- Mission status controls
- Emergency stop controls
- Mode selection
- Zoom controls
- Navigation controls
- System health indicators

All functionality runs locally without requiring internet access after installation.

---

# Tech Stack

| Layer               | Technology                   | Reason                                           |
| ------------------- | ---------------------------- | ------------------------------------------------ |
| Frontend            | React 18 + TypeScript        | Component-based architecture with strong typing  |
| Build Tool          | Vite                         | Fast development experience and optimized builds |
| Styling             | Tailwind CSS v4              | Utility-first styling with minimal overhead      |
| Animation           | Framer Motion                | Smooth view transitions and UI animations        |
| 3D Rendering        | Three.js + React Three Fiber | Modern browser-based 3D visualization            |
| Point Cloud Loading | Three.js PCDLoader           | Native support for `.pcd` files                  |
| Controls            | Drei OrbitControls           | Camera orbiting and navigation                   |
| Icons               | Lucide React                 | Consistent iconography throughout the dashboard  |

---

# Features

## Camera View

- Warehouse video feed simulating a robot camera stream
- Full-screen primary viewport support
- Thumbnail preview when inactive

## 3D Map View

- Interactive point cloud rendering using a `.pcd` file
- Orbit controls for navigation
- Zoom controls
- Robot position marker
- Thumbnail preview when inactive

## View Switching

- Click the mini viewport to swap active views
- Smooth animated transition using Framer Motion

## Mission Controls

- Mission status display
- Pause / Resume functionality
- Emergency stop control
- Initiate button for mission start

## System Monitoring

- Battery status
- Signal strength
- Failsafe status
- System health indicators

## Navigation Controls

- Quick Goal button
- Zoom controls
- WASD-style joystick interface
- AUTO / MANUAL mode selection

---

# Project Structure

```text
src/
├── assets/
│   ├── icons/
│   └── video/
│
├── components/
│   ├── EmergencyStop/
│   ├── InitiateButton/
│   ├── JoystickControl/
│   ├── LeftNavigation/
│   ├── MiniViewport/
│   ├── ModeToggle/
│   ├── QuickGoalButton/
│   ├── StatusBar/
│   ├── TopCenterStatusBar/
│   └── ZoomControl/
│
├── features/
│   └── map/
│       ├── PointCloudViewer/
│       └── RobotMarker/
│
├── ros/
│   └── providers/
│       ├── MapDataProvider.ts
│       ├── StaticPCDProvider.ts
│       └── ROSProvider.ts
│
├── constants/
│   └── theme.ts
│
├── App.tsx
└── main.tsx

public/
└── sample.pcd

docs/
└── dashboard-analysis.md
```

---

# Architecture Decisions

## 1. Provider Pattern for Map Data

The map visualization does not directly depend on a specific data source.

Instead, it consumes a provider interface:

```ts
export interface MapDataProvider {
  getPointCloudPath(): Promise<string>;
}
```

This allows the rendering layer to remain unchanged regardless of whether data comes from:

- Static PCD files
- ROS topics
- WebSocket streams
- External APIs

---

## 2. Static Provider Implementation

The current implementation uses:

```text
StaticPCDProvider
```

which serves a local `.pcd` file for demonstration purposes.

This keeps the dashboard fully self-contained and easy to run locally.

---

## 3. Future ROS Integration Path

A stubbed `ROSProvider` is included.

Because rendering depends only on the provider interface, a future ROS implementation can be added with minimal changes.

Potential integration paths include:

- ROSLib.js
- rosbridge_server
- ROS2 Web Bridge
- WebSocket-based topic streaming

The visualization layer would remain unchanged.

---

## 4. View Switching Architecture

The dashboard uses a single source of truth:

```ts
activeView;
```

which determines:

- Main viewport content
- Mini viewport content
- View labels

Switching occurs through a simple state update and animated transition.

---

## 5. Robot Status State Management

Robot status is maintained centrally in `App.tsx`.

```ts
RUNNING;
STOPPED;
IDLE;
```

This state drives:

- Status bar
- Initiate button
- Emergency stop button

ensuring all components remain synchronized.

---

## 6. Dataset Selection

The assignment required both a camera feed and a 3D map.

A warehouse video was selected to simulate a robot camera feed.

For the point cloud visualization, a lightweight office environment PCD dataset was chosen because it provided:

- Fast loading
- Small repository size
- Reliable browser rendering

Although the map environment differs from the warehouse footage, it effectively demonstrates the visualization pipeline and interaction model required by the assignment.

---

## 7. Robot Marker Design

The robot marker is currently rendered as a static UI overlay.

In a production robotics environment this marker would typically be driven by:

- Localization
- Odometry
- TF transforms
- Navigation stack outputs

The current implementation keeps the architecture ready for future integration while maintaining visual parity with the reference dashboard.

---

## Design Analysis

A detailed component-by-component breakdown of the original dashboard design and implementation approach is included in:

```text
docs/dashboard-analysis.md
```

This document explains:

- Layout decisions
- Component responsibilities
- Interaction mapping
- Architectural reasoning

---

# Known Limitations

- The current implementation uses a static point cloud dataset.
- ROS integration is stubbed but not connected to a live ROS environment.
- The robot marker uses a fixed position rather than live localization data.
- The dashboard is optimized for desktop and laptop displays, matching the proportions of the provided reference dashboard.

---

# Future Improvements

- Live ROS2 integration through ROSLib.js or rosbridge.
- Dynamic robot positioning using odometry and localization topics.
- Multi-map support.
- Waypoint visualization and navigation paths.
- Real-time telemetry and mission logs.
- WebRTC-based camera streaming.
- Keyboard and gamepad robot control integration.

---

# Local Setup

## Prerequisites

- Node.js 18+
- npm

---

## Installation

```bash
git clone https://github.com/pandaabhishek38/eric-insight-dashboard.git

cd eric-insight-dashboard

npm install
```

---

## Development

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## Production Build

```bash
npm run build

npm run preview
```

---

# Notes

This implementation prioritizes:

- Clean component structure
- Reusability
- Separation of concerns
- Extensibility for future robotics integrations

while remaining faithful to the provided Insight.IO dashboard reference.

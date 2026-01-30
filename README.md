# OPD Token Allocation Engine

## Overview
Backend service for allocating OPD tokens in a hospital environment. The system manages fixed doctor time slots with hard capacity limits and supports multiple token sources while handling real-world scenarios such as cancellations, no-shows, delays, and emergency insertions.

## Problem Context
Doctors operate in predefined OPD time slots (e.g., 9–10, 10–11). Each slot has a maximum capacity. Tokens can originate from online booking, walk-ins (OPD desk), paid priority patients, and follow-up visits. The system dynamically reallocates tokens as conditions change.

## Assumptions
- Each doctor has fixed OPD time slots.
- Each slot enforces a hard capacity limit.
- One token represents one consultation.
- Emergency tokens have the highest priority.
- Cancelled or expired tokens free up capacity.

## Token Prioritization (High → Low)
1. Emergency  
2. Paid Priority  
3. Follow-up  
4. Online Booking  
5. Walk-in  

Higher-priority tokens can override lower-priority tokens when required.

## Tech Stack
- Node.js
- Express.js
- UUID
- In-memory data store (used for assignment simplicity)

## API Design

### Create Token
POST /api/token

Request:
{
  "slotId": "S1",
  "patientType": "NORMAL"
}

Response (Success):
{
  "id": "c2f1a8",
  "slotId": "S1",
  "patientType": "NORMAL",
  "status": "ACTIVE"
}

Response (Slot Full):
{
  "message": "Slot full, added to waiting list"
}

### Cancel Token
POST /api/token/{tokenId}/cancel

Response:
{
  "message": "Token cancelled"
}

### Get Slot Status
GET /api/slot/{slotId}

Response:
[
  {
    "id": "c2f1a8",
    "patientType": "NORMAL",
    "status": "ACTIVE"
  },
  {
    "id": "a9b3d2",
    "patientType": "EMERGENCY",
    "status": "ACTIVE"
  }
]

## Core Allocation Logic
- Validate slot availability.
- Allocate token if capacity allows.
- Emergency tokens can be inserted even when a slot is full.
- Handle cancellations and no-shows by freeing capacity.
- Prevent overbooking beyond defined limits.

## Edge Cases Handled
- Slot capacity reached
- Emergency insertion in full slots
- Token cancellation
- Patient no-show
- Invalid slot or token requests

## One-Day OPD Simulation
Simulated one OPD day with three doctors, multiple slots, mixed token sources, emergency insertions, and cancellations to validate dynamic token reallocation.

## Running the Project
npm install  
node index.js  

Server runs on:  
http://localhost:3000



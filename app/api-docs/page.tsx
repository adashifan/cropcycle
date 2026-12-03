
"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "CropCycle API",
    version: "1.0.0",
    description: "API documentation for the CropCycle agricultural management system.",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local development server",
    },
  ],
  paths: {
    "/api/farms": {
      get: {
        summary: "Get all farms",
        responses: {
          "200": {
            description: "List of registered farms",
          },
        },
      },
      post: {
        summary: "Register a new farm",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "location", "soilType", "area"],
                properties: {
                  name: { type: "string", example: "Green Valley Farm" },
                  location: { type: "string", example: "Kalaburagi" },
                  soilType: { type: "string", example: "Black Soil" },
                  area: { type: "number", example: 5 },
                },
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Farm created successfully",
          },
        },
      },
    },
    "/api/crops": {
      get: {
        summary: "Get crop history",
        responses: {
          "200": {
            description: "List of crop records",
          },
        },
      },
      post: {
        summary: "Add a crop record",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  cropName: { type: "string", example: "Cotton" },
                  family: { type: "string", example: "Fiber" },
                  season: { type: "string", example: "Kharif" },
                  plantedAt: { type: "string", format: "date", example: "2026-06-15" },
                  farmId: { type: "integer", example: 1 },
                },
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Crop record created successfully",
          },
        },
      },
    },
    "/api/recommendations": {
      get: {
        summary: "Get crop rotation recommendations",
        responses: {
          "200": {
            description: "Suggested crops and rotation scores",
          },
        },
      },
    },
  },
};

export default function ApiDocsPage() {
  return (
    <main className="min-h-screen bg-white p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-green-900">
          CropCycle API Documentation
        </h1>
        <p className="mb-6 text-gray-600">
          Explore and test the backend APIs of CropCycle.
        </p>
        <SwaggerUI spec={swaggerDocument} />
      </div>
    </main>
  );
}


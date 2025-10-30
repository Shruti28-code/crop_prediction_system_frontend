# Crop Prediction System

A **machine learning-based web application** that predicts the most suitable crop to grow based on environmental and soil parameters.  
This system integrates a **Random Forest model** trained on the **Crop Prediction Dataset from Kaggle**, with a modern **React + Tailwind CSS** frontend and a **Python (FastAPI)** backend.

---

## Features

- Predicts the best crop to cultivate using input parameters like:
- Nitrogen (N)
- Phosphorus (P)
- Potassium (K)
- Temperature
- Humidity
- pH
- Rainfall
- Machine Learning model trained using **Random Forest Classifier**
- Fast, lightweight API built with **FastAPI**
- Interactive UI built with **React** and **Tailwind CSS**
- Model trained on **Google Colab** using **Kaggle dataset**
- Real-time prediction with smooth frontend-backend integration

---

## Machine Learning Model

- **Algorithm:** Random Forest Classifier
- **Dataset:** [Crop Recommendation Dataset – Kaggle](https://www.kaggle.com/datasets/atharvaingle/crop-recommendation-dataset)
- **Training Environment:** Google Colab
- **Libraries Used:**
  - `pandas`, `numpy`
  - `scikit-learn`
  - `joblib` (for saving and loading model)

### Model Workflow

1. Load dataset and preprocess features(if required).
2. Split into training and testing sets.
3. Train the Random Forest model.
4. Evaluate performance using accuracy and classification metrics.
5. Save trained model using `joblib` for deployment.

---

## Tech Stack

| Layer              | Technology Used                    |
| ------------------ | ---------------------------------- |
| **Frontend**       | React, Tailwind CSS                |
| **Backend**        | FastAPI                            |
| **Model Training** | Python, Scikit-learn, Google Colab |
| **Deployment**     | FastAPI + React (Local/Cloud)      |

---

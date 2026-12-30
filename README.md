# 🌱 Smart Crop AI
### AI-Powered Smart Agriculture and Crop Management System

Smart Crop AI is a web-based intelligent agriculture system that uses **Machine Learning and Deep Learning** to assist with crop recommendation, plant disease detection, and crop yield prediction.

The project combines a Python Flask backend with a responsive frontend built using HTML, CSS, and JavaScript.

It aims to make agricultural decision-support tools more accessible through a simple, user-friendly interface.

---

## 🚀 Features

### 🌾 1. Crop Recommendation
- Recommends suitable crops using machine learning.
- Uses agricultural and environmental input parameters.
- Helps users explore crop selection options.

### 🍃 2. Plant Disease Detection
- Uses deep learning for plant disease classification.
- Accepts plant leaf images for analysis.
- Predicts disease categories using a trained model.
- Uses disease labels to display classification results.

### 📈 3. Crop Yield Prediction
- Uses a trained machine learning model to estimate crop yield.
- Processes relevant agricultural inputs.
- Provides predictions through the web application.

**Note:** Predictions are model-generated estimates and should not replace professional agricultural advice.

---

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Python, Flask |
| Machine Learning | Python, Scikit-learn |
| Deep Learning | TensorFlow, Keras |
| Data Processing | Pandas, NumPy |
| Model Storage | Pickle, Keras |
| Development Tools | VS Code, Git, GitHub |

---

## 📁 Project Structure

**Main project folders:**

- `backend/`: Flask application, training scripts, preprocessing utilities, and trained models.
- `frontend/`: HTML, CSS, and JavaScript files.
- `datasets/`: Crop recommendation and yield prediction datasets.
- `.gitignore`: Rules for excluding unnecessary and large files.

**Important backend files:**

- `app.py`: Flask application.
- `train_models.py`: Model training script.
- `requirements.txt`: Python dependencies.
- `utils/preprocess.py`: Data preprocessing utilities.

**Model files included in the repository:**

- `crop_model.pkl`
- `crop_encoder.pkl`
- `area_encoder.pkl`
- `best_disease_model.keras`
- `disease_model.keras`
- `disease_labels.json`

---

## ⚙️ Installation and Setup

### 1. Clone the repository

Open a terminal and run:

`git clone https://github.com/varshinickswamy-dot/smart-crop-ai.git`

Navigate to the project directory:

`cd smart-crop-ai`

### 2. Create a virtual environment

`python -m venv venv`

Activate it on Windows PowerShell:

`.\venv\Scripts\Activate.ps1`

### 3. Install dependencies

`pip install -r backend/requirements.txt`

### 4. Configure required models

Some large trained models are excluded from this repository to keep it manageable.

The excluded files include:

- `backend/models/yield_model.pkl`
- `backend/models/disease_model.h5`

If your application requires either file, place the appropriate model in `backend/models/` before running the application.

The PlantVillage image dataset is also excluded from the repository.

### 5. Run the Flask application

`python backend/app.py`

Open the local URL displayed in the terminal.

**Frontend note:** The frontend is stored separately in the `frontend/` directory. Depending on the Flask routing configuration, it may need to be served separately.

---

## 📊 Datasets

The project uses agricultural datasets for machine learning and deep learning tasks.

### Crop Recommendation Dataset
Contains agricultural data used for training the crop recommendation model.

### Crop Yield Dataset
Contains agricultural records used for yield prediction.

### PlantVillage Dataset
Contains plant leaf images used for plant disease classification.

The PlantVillage image dataset is not included in this repository because of its size.

Users should obtain datasets from their respective authorized sources and comply with applicable licenses.

---

## 🧠 Machine Learning Models

| Task | Model File |
|---|---|
| Crop Recommendation | `crop_model.pkl` |
| Crop Label Encoding | `crop_encoder.pkl` |
| Area Encoding | `area_encoder.pkl` |
| Plant Disease Detection | `disease_model.keras` |
| Additional Disease Model | `best_disease_model.keras` |
| Disease Labels | `disease_labels.json` |
| Crop Yield Prediction | `yield_model.pkl` (not included) |

Model performance depends on the training data, preprocessing, and evaluation results.

---

## 🔮 Future Enhancements

- Integrate real-time weather information.
- Add multilingual support.
- Improve crop yield model efficiency.
- Provide agricultural recommendations based on location.
- Add fertilizer recommendation features.
- Improve mobile responsiveness.
- Deploy the application online.

---

## 👩‍💻 Developer

**Varshini**

GitHub: *A potentially unsafe link has been removed*

Project Repository: *A potentially unsafe link has been removed*

---

## ⚠️ Disclaimer

Smart Crop AI is developed for educational and project demonstration purposes.

Its recommendations and predictions depend on the available training data and model accuracy. Users should verify important agricultural decisions with qualified professionals.

---

⭐ If you find this project useful, consider giving the repository a star!

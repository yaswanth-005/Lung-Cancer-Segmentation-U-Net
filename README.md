# 🫁 Lung Cancer Segmentation Using Deep Learning

🚀 [Live demo](https://lung-cancer-segmentation-using-deep.onrender.com/)

A deep learning-based web application designed to perform **lung image segmentation** using the **U-Net architecture**. The project combines medical image processing, deep learning, and a Flask-based web interface to demonstrate an AI-assisted image segmentation workflow.

> **Note:** This project is intended for educational and research purposes only and is not a substitute for professional medical diagnosis.

---

## 📌 Project Overview

Medical image segmentation is an important application of artificial intelligence in healthcare. This project explores the use of a **U-Net deep learning model** for identifying and segmenting regions of interest from lung images.

The trained model is integrated with a **Flask web application**, allowing users to interact with the segmentation system through a simple web interface.

---

## ✨ Key Features

- 🫁 Lung image segmentation using deep learning
- 🧠 U-Net-based image segmentation architecture
- 📤 Image upload functionality
- ⚙️ Image preprocessing before model prediction
- 🔍 AI-based segmentation prediction
- 🖼️ Visualization of segmentation results
- 🌐 Flask-based interactive web application
- 📱 Simple and user-friendly interface
- 📓 Jupyter Notebook included for model development and experimentation

---

## 🛠️ Technologies Used

### 💻 Programming Language

- Python

### 🧠 Deep Learning & Machine Learning

- TensorFlow
- Keras
- U-Net Architecture

### 👁️ Image Processing

- OpenCV
- NumPy

### 🌐 Web Development

- Flask
- HTML5
- CSS3
- JavaScript

### 🧰 Development Tools

- Jupyter Notebook
- VS Code
- Git
- GitHub

---

## 📊 Results

Dataset: [pidata-new-names (Kaggle)](https://www.kaggle.com/datasets/piyushsamant11/pidata-new-names). Trained for 20 epochs.

| Metric (final epoch) | Train | Validation |
|---|---|---|
| Dice score | 0.811 | 0.778 |
| IoU | 0.683 | 0.638 |

---

## 🧠 Model Architecture

This project uses the **U-Net architecture**, a convolutional neural network architecture commonly used for image segmentation tasks.

The architecture follows an encoder-decoder structure:

```text
Input Image
     ↓
Image Preprocessing
     ↓
Encoder
     ↓
Feature Extraction
     ↓
Bottleneck
     ↓
Decoder
     ↓
Segmentation Mask
     ↓
Result Visualization
```

Skip connections between the encoder and decoder help preserve important spatial information during the segmentation process.

---

## 🔄 Application Workflow

```text
User Uploads Lung Image
          ↓
Image Preprocessing
          ↓
Load Trained U-Net Model
          ↓
Model Prediction
          ↓
Generate Segmentation Mask
          ↓
Display Segmentation Result
```

---

## 📂 Project Structure

```text
Lung-Cancer-Segmentation-U-Net/
│
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
│
├── templates/
│   ├── about.html
│   ├── base.html
│   ├── index.html
│   ├── predict.html
│   └── resources.html
│
├── lung_cancer_segmentation.ipynb
├── app.py
├── requirements.txt
├── .gitignore
├── LICENSE
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yaswanth-005/Lung-Cancer-Segmentation-U-Net.git
```

### 2. Navigate to the Project Directory

```bash
cd Lung-Cancer-Segmentation-U-Net
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate the Virtual Environment

#### Windows

```bash
venv\Scripts\activate
```

#### Linux / macOS

```bash
source venv/bin/activate
```

### 5. Install Required Dependencies

```bash
pip install -r requirements.txt
```

### 6. Add the Trained Model

Place the trained model file in the location expected by `app.py`.

```text
unet_model.h5
```

> The trained model file may not be included in this repository if it exceeds GitHub's standard file-size limits.

### 7. Run the Flask Application

```bash
python app.py
```

Open the local address displayed in the terminal in your web browser.

---

## 📓 Model Development

The repository includes a Jupyter Notebook containing the model development and experimentation workflow:

```text
lung_cancer_segmentation.ipynb
```

The notebook can be used to explore the data processing, model architecture, training, and segmentation workflow implemented for the project.

---

## ⚠️ Important Note About the Model File

The Flask application requires the trained U-Net model file to perform predictions.

If `unet_model.h5` is not included in this repository due to GitHub's file-size restrictions, users must obtain or generate the trained model and place it in the path expected by the application before running predictions.

---

## 💡 Skills Demonstrated

- Python Programming
- Deep Learning
- Machine Learning
- U-Net Architecture
- Image Segmentation
- Computer Vision
- Medical Image Processing
- Flask Web Development
- Image Preprocessing
- AI Model Integration
- Frontend Development

---

## 🔮 Future Improvements

- Improve segmentation model accuracy
- Train the model using larger medical imaging datasets
- Add additional evaluation metrics
- Improve segmentation result visualization
- Add secure user authentication
- Optimize model inference performance
- Deploy the complete application online
- Explore additional medical image segmentation architectures

---

## ⚕️ Disclaimer

This application was developed as an **educational and research project**. Its predictions and segmentation results should not be used for medical diagnosis, treatment decisions, or other clinical purposes.

Always consult qualified healthcare professionals for medical advice and diagnosis.

---

## 👨‍💻 Author

### Yaswanth

💻 **GitHub:** [yaswanth-005](https://github.com/yaswanth-005)

---

<p align="center">
  🧠 Artificial Intelligence • Deep Learning • Medical Image Segmentation 🫁
</p>

<p align="center">
  ⭐ If you find this project interesting, consider giving the repository a star!
</p>

---
title: "EMCNet: Automated COVID-19 Diagnosis from X-rays"
summary: "Re-implemented a CNN + ensemble-of-classifiers paper: 90 % test accuracy and AUC 0.90, plus a GUI that returns a diagnosis with confidence."
date: "2023-03-01"
period: "2023"
context: "Personal project · paper re-implementation"
category: "Machine Learning"
order: 6
featured: true
tags: ["CNN", "TensorFlow", "SVM", "AdaBoost", "Random Forest", "Ensemble learning", "GUI"]
cover: "../../assets/projects/covid.png"
coverAlt: "The diagnosis GUI classifying a chest X-ray as Normal with 84 % confidence"
gallery:
  - { src: "../../assets/projects/covid-roc.png", alt: "ROC curves: SVM AUC 0.91, ensemble 0.90, Random Forest 0.89, AdaBoost and Decision Tree 0.88" }
  - { src: "../../assets/projects/covid-ensemble.png", alt: "Confusion matrix of the ensemble classifier on 300 test images" }
  - { src: "../../assets/projects/covid-training.png", alt: "CNN training and validation loss and accuracy over 50 epochs" }
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/Automated-COVID-19-diagnosis" }
---

I re-implemented the paper *Automated COVID-19 diagnosis from X-ray images using CNN and ensemble of machine learning classifiers* (EMCNet), training on all the publicly available X-ray data.

- Trained the paper's **CNN as a feature extractor**, then compared **SVM, AdaBoost, Random Forest and Decision Tree** classifiers on its features, plus their **ensemble**.
- Normalising the inputs with the dataset **mean and standard deviation** made training smoother and more stable than the original setup.
- Built a **GUI**: select an X-ray, press *Classify*, and get the predicted class with a confidence percentage.

## Results

On a balanced test set of **300 X-rays** (150 normal, 150 COVID-19):

| Classifier | ROC AUC |
|---|---|
| SVM | 0.91 |
| **Ensemble** | **0.90** |
| Random Forest | 0.89 |
| AdaBoost | 0.88 |
| Decision Tree | 0.88 |

The ensemble classified **271 of 300** images correctly (**90.3 % accuracy**, 134/150 COVID-19 cases detected), in line with the published results.

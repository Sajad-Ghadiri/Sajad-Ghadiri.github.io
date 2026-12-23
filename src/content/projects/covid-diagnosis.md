---
title: "EMCNet: Automated COVID-19 Diagnosis from X-rays"
summary: "Re-implemented a CNN + ensemble-of-classifiers paper, matched its ROC results, and built a GUI that returns a diagnosis with confidence."
date: "2023-03-01"
period: "2023"
context: "Personal project · paper re-implementation"
category: "Machine Learning"
order: 8
featured: true
tags: ["CNN", "TensorFlow", "SVM", "AdaBoost", "Random Forest", "Ensemble learning", "GUI"]
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/Automated-COVID-19-diagnosis" }
---

I re-implemented the paper *Automated COVID-19 diagnosis from X-ray images using CNN and ensemble of machine learning classifiers* (EMCNet).

- Trained the paper's CNN as a feature extractor, then compared **SVM, AdaBoost, Random Forest and Decision Tree** classifiers on its features, plus the **ensemble**.
- Normalising inputs with the dataset mean and standard deviation improved training stability over the original setup.
- The ensemble's confusion matrices and **ROC curve match the published results**; Random Forest outperformed the single Decision Tree.
- Built a **GUI**: upload an X-ray, get the predicted class and a confidence percentage.

<!-- TODO: add the ROC / confusion-matrix figure as cover, and your final accuracy number in the summary. -->

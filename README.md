# GPA Calculator

A simple GPA calculator app built with React Native and Expo. It lists the user's modules by semester, showing each module's code, grade and credit units. The user can add, edit and delete modules, and the app works out each semester's GPA and the cumulative GPA using RP's credit-weighted formula. All changes are saved on the phone, so they are still there after the app is closed.

## Features Highlight

### Features

* Modules grouped by semester (Year 1 Sem 1 to Year 2 Sem 2), each semester shown as one card
* Each semester header shows that semester's GPA, such as "GPA 3.58"
* A coloured grade box for every module: green for A and B+, orange for B to C, red for D+ and below
* An "Add Module" screen with a text box for the module code and dropdown lists for the semester, grade and credit units
* Tap any module to edit its code, grade or credit units, or delete it (with a "Yes / No" confirmation)
* A "Calculate GPA" button that shows the cumulative GPA and every semester's GPA, using GPA = sum of (credit units × grade point) ÷ sum of credit units
* An alert if the module code is left empty, and a short message such as "C257 added" after adding, saving or deleting
* Data is saved with AsyncStorage, so added, edited and deleted modules are kept after the app is closed and opened again

## ScreenShots of App

Screenshots:

<img alt="Screenshot_20261206_041504.png" height="600" src="screenshots/Screenshot_20261206_041504.png" width="300"/>
<img alt="Screenshot_20261206_041525.png" height="600" src="screenshots/Screenshot_20261206_041525.png" width="300"/>
<img alt="Screenshot_20261206_041531.png" height="600" src="screenshots/Screenshot_20261206_041531.png" width="300"/>
<img alt="Screenshot_20261206_041538.png" height="600" src="screenshots/Screenshot_20261206_041538.png" width="300"/>

## Demo Video

Demo Video Link: https://drive.google.com/file/d/19x6peU4339N6SL5Owh0Hjll4xykPMVsR/view?usp=sharing

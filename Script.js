// @ts-nocheck
// ===================================
// ELECTROLEARN
// MAIN JAVASCRIPT
// ===================================

console.log("ElectroLearn website loaded successfully!");


// ===================================
// RESISTOR EXPLORER
// ===================================

const componentModal = document.getElementById("componentModal");

let resistorAnimationPlaying = true;


// OPEN COMPONENT EXPLORER

function openComponent(componentName) {


  if (componentName === "led") {
    openLedExplorer();
    return;
  }

  if (componentName === "transistor") {
    openTransistorExplorer();
    return;
}

if (componentName === "ldr") {
    openLdrExplorer();
    return;
}

    // RESISTOR
    if (componentName === "resistor") {

        if (!componentModal) return;

        componentModal.classList.add("active");
        document.body.style.overflow = "hidden";

        const highlight = document.getElementById("resistorHighlight");

        if (highlight) {
            highlight.style.opacity = "1";
        }

        restartResistorAnimation();
        return;
    }

    // CAPACITOR
    if (componentName === "capacitor") {

        openCapacitorExplorer();
        return;
    }

if (componentName === "diode") {
    openDiodeExplorer();
    return;
}
  
}


// CLOSE RESISTOR EXPLORER

function closeComponent() {

    if (!componentModal) return;

    componentModal.classList.remove("active");
    document.body.style.overflow = "";

    const highlight = document.getElementById("resistorHighlight");

    if (highlight) {
        highlight.style.opacity = "0";
    }
}


// RESISTOR PLAY / PAUSE

function toggleResistorAnimation() {

    const svg = document.getElementById("resistorCircuit");
    const button = document.getElementById("animationToggle");

    if (!svg || !button) return;

    if (resistorAnimationPlaying) {

        svg.pauseAnimations();
        button.textContent = "Play Animation";
        resistorAnimationPlaying = false;

    } else {

        svg.unpauseAnimations();
        button.textContent = "Pause Animation";
        resistorAnimationPlaying = true;

    }
}


// RESTART RESISTOR ANIMATION

function restartResistorAnimation() {

    const svg = document.getElementById("resistorCircuit");
    const button = document.getElementById("animationToggle");

    if (!svg || !button) return;

    svg.setCurrentTime(0);
    svg.unpauseAnimations();

    resistorAnimationPlaying = true;
    button.textContent = "Pause Animation";
}


// RESISTOR MODAL OUTSIDE CLICK

if (componentModal) {

    componentModal.addEventListener("click", function(event) {

        if (event.target === componentModal) {
            closeComponent();
        }

    });

}


// ===================================
// CAPACITOR EXPLORER
// ===================================

const capacitorModal = document.getElementById("capacitorModal");

let capacitorCharge = 0;
let capacitorInterval = null;


// OPEN CAPACITOR EXPLORER

function openCapacitorExplorer() {

    if (!capacitorModal) return;

    capacitorModal.classList.add("active");
    document.body.style.overflow = "hidden";

    showCapacitorView("lab");
    resetCapacitorLab();
}


// CLOSE CAPACITOR EXPLORER

function closeCapacitorExplorer() {

    if (!capacitorModal) return;

    capacitorModal.classList.remove("active");
    document.body.style.overflow = "";

    stopCapacitorAnimation();
}


// SWITCH CAPACITOR TABS

function showCapacitorView(viewName, clickedButton) {

    document.querySelectorAll(".capacitor-view").forEach(view => {
        view.classList.remove("active");
    });

    document.querySelectorAll(".capacitor-tab").forEach(tab => {
        tab.classList.remove("active");
    });

    const selectedView = document.getElementById("cap-view-" + viewName);

    if (selectedView) {
        selectedView.classList.add("active");
    }

    if (clickedButton) {

        clickedButton.classList.add("active");

    } else {

        document.querySelectorAll(".capacitor-tab").forEach(tab => {

            const action = tab.getAttribute("onclick") || "";

            if (action.includes("'" + viewName + "'")) {
                tab.classList.add("active");
            }

        });

    }

    stopCapacitorAnimation();
}


// UPDATE CHARGING DISPLAY

function updateCapacitorDisplay() {

    const fill = document.getElementById("chargeFill");
    const percent = document.getElementById("chargePercent");
    const glow = document.getElementById("capacitorChargeGlow");

    if (fill) {
        fill.style.width = capacitorCharge + "%";
    }

    if (percent) {
        percent.textContent = capacitorCharge + "%";
    }

    if (glow) {

        glow.style.opacity = 0.2 + (capacitorCharge / 100) * 0.8;

        glow.setAttribute("r", 8 + capacitorCharge / 10);

    }
}


// STOP CHARGING / DISCHARGING

function stopCapacitorAnimation() {

    if (capacitorInterval !== null) {

        clearInterval(capacitorInterval);
        capacitorInterval = null;

    }
}


// START CHARGING

function startCapacitorCharging() {

    stopCapacitorAnimation();

    const status = document.getElementById("capacitorLabStatus");

    if (!status) return;

    if (capacitorCharge >= 100) {
        status.textContent = "Capacitor is already fully charged!";
        return;
    }

    status.textContent = "Capacitor is charging...";

    capacitorInterval = setInterval(function() {

        capacitorCharge = Math.min(100, capacitorCharge + 2);

        updateCapacitorDisplay();

        if (capacitorCharge >= 100) {

            stopCapacitorAnimation();

            status.textContent =
                "Capacitor is fully charged in this simplified model!";

        }

    }, 100);

}


// START DISCHARGING

function startCapacitorDischarging() {

    stopCapacitorAnimation();

    const status = document.getElementById("capacitorLabStatus");

    if (!status) return;

    if (capacitorCharge <= 0) {
        status.textContent = "Capacitor is already discharged!";
        return;
    }

    status.textContent = "Capacitor is releasing its stored energy...";

    capacitorInterval = setInterval(function() {

        capacitorCharge = Math.max(0, capacitorCharge - 2);

        updateCapacitorDisplay();

        if (capacitorCharge <= 0) {

            stopCapacitorAnimation();

            status.textContent =
                "Capacitor has discharged in this simplified model.";

        }

    }, 100);

}


// RESET CAPACITOR LAB

function resetCapacitorLab() {

    stopCapacitorAnimation();

    capacitorCharge = 0;

    updateCapacitorDisplay();

    const status = document.getElementById("capacitorLabStatus");

    if (status) {
        status.textContent =
            "Press Charge to see the capacitor charging.";
    }

}


// CAPACITOR OUTSIDE CLICK

if (capacitorModal) {

    capacitorModal.addEventListener("click", function(event) {

        if (event.target === capacitorModal) {
            closeCapacitorExplorer();
        }

    });

}


// ===================================
// GLOBAL ESCAPE KEY
// ===================================

document.addEventListener("keydown", function(event) {

    if (event.key !== "Escape") return;

    if (componentModal && componentModal.classList.contains("active")) {
        closeComponent();
    }

    if (capacitorModal && capacitorModal.classList.contains("active")) {
        closeCapacitorExplorer();
    }

});


console.log("ElectroLearn Component Explorers loaded successfully!");

/* =================================
   DIODE EXPLORER JAVASCRIPT
================================= */

const diodeModal = document.getElementById("diodeModal");

// OPEN DIODE EXPLORER

function openDiodeExplorer() {
    if (!diodeModal) return;

    diodeModal.classList.add("active");
    document.body.style.overflow = "hidden";

    showDiodeView("forward");
}

// CLOSE DIODE EXPLORER

function closeDiodeExplorer() {
    if (!diodeModal) return;

    diodeModal.classList.remove("active");
    document.body.style.overflow = "";
}

// SHOW DIODE TABS

function showDiodeView(viewName, clickedButton) {

    document.querySelectorAll(".diode-view").forEach(view => {
        view.classList.remove("active");
    });

    document.querySelectorAll(".diode-tab").forEach(tab => {
        tab.classList.remove("active");
    });

    const selectedView = document.getElementById("diode-view-" + viewName);

    if (selectedView) {
        selectedView.classList.add("active");
    }

    if (clickedButton) {
        clickedButton.classList.add("active");
    } else {
        document.querySelectorAll(".diode-tab").forEach(tab => {
            const action = tab.getAttribute("onclick") || "";

            if (action.includes("'" + viewName + "'")) {
                tab.classList.add("active");
            }
        });
    }
}

// CLOSE ON OUTSIDE CLICK

if (diodeModal) {
    diodeModal.addEventListener("click", function(event) {
        if (event.target === diodeModal) {
            closeDiodeExplorer();
        }
    });
}

// CONNECT DIODE TO MAIN COMPONENT FUNCTION

// Add this condition inside your existing openComponent()
// function, alongside the resistor and capacitor conditions.

// DIODE:
// if (componentName === "diode") {
//     openDiodeExplorer();
//     return;
// }

console.log("Diode Explorer loaded successfully!");



/* =================================
   LED EXPLORER JAVASCRIPT
================================= */

const ledModal = document.getElementById("ledModal");

let ledIsOn = true;

function openLedExplorer() {
    if (!ledModal) return;

    ledModal.classList.add("active");
    document.body.style.overflow = "hidden";

    showLedView("working");

    ledIsOn = true;
    updateLedLight();
}

function closeLedExplorer() {
    if (!ledModal) return;

    ledModal.classList.remove("active");
    document.body.style.overflow = "";
}

function showLedView(viewName, clickedButton) {

    document.querySelectorAll(".led-view").forEach(view => {
        view.classList.remove("active");
    });

    document.querySelectorAll(".led-tab").forEach(tab => {
        tab.classList.remove("active");
    });

    const selectedView = document.getElementById("led-view-" + viewName);

    if (selectedView) {
        selectedView.classList.add("active");
    }

    if (clickedButton) {
        clickedButton.classList.add("active");
    } else {
        document.querySelectorAll(".led-tab").forEach(tab => {
            const action = tab.getAttribute("onclick") || "";

            if (action.includes("'" + viewName + "'")) {
                tab.classList.add("active");
            }
        });
    }
}

function toggleLedLight() {
    ledIsOn = !ledIsOn;
    updateLedLight();
}

function updateLedLight() {

    const glow = document.getElementById("ledGlow");
    const rays = document.getElementById("ledRays");
    const button = document.getElementById("ledToggleBtn");
    const status = document.getElementById("ledStatus");

    if (!glow || !rays || !button || !status) return;

    if (ledIsOn) {
        glow.style.fill = "#38bdf8";
        glow.style.filter = "drop-shadow(0 0 15px #38bdf8)";
        rays.style.opacity = "1";

        button.textContent = "Turn LED OFF";
        status.textContent = "LED is ON. Current is flowing in forward bias.";
    } else {
        glow.style.fill = "#164e63";
        glow.style.filter = "none";
        rays.style.opacity = "0";

        button.textContent = "Turn LED ON";
        status.textContent = "LED is OFF. This is an illustrative visual toggle.";
    }
}

if (ledModal) {
    ledModal.addEventListener("click", function(event) {
        if (event.target === ledModal) {
            closeLedExplorer();
        }
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && ledModal && ledModal.classList.contains("active")) {
        closeLedExplorer();
    }
});

console.log("LED Explorer loaded successfully!");



/* =================================
   NPN TRANSISTOR EXPLORER
================================= */

const transistorModal = document.getElementById("transistorModal");
let npnIsOn = false;

function openTransistorExplorer() {
    if (!transistorModal) return;

    transistorModal.classList.add("active");
    document.body.style.overflow = "hidden";

    showNpnView("working");
    npnIsOn = false;
    updateNpnSwitch();
}

function closeTransistorExplorer() {
    if (!transistorModal) return;

    transistorModal.classList.remove("active");
    document.body.style.overflow = "";
}

function showNpnView(viewName, clickedButton) {
    document.querySelectorAll(".npn-view").forEach(view => {
        view.classList.remove("active");
    });

    document.querySelectorAll(".npn-tab").forEach(tab => {
        tab.classList.remove("active");
    });

    const selected = document.getElementById("npn-view-" + viewName);
    if (selected) selected.classList.add("active");

    if (clickedButton) {
        clickedButton.classList.add("active");
    } else {
        document.querySelectorAll(".npn-tab").forEach(tab => {
            if ((tab.getAttribute("onclick") || "").includes("'" + viewName + "'")) {
                tab.classList.add("active");
            }
        });
    }
}

function toggleNpnSwitch() {
    npnIsOn = !npnIsOn;
    updateNpnSwitch();
}

function updateNpnSwitch() {
    const output = document.getElementById("npnOutput");
    const button = document.getElementById("npnToggleBtn");
    const status = document.getElementById("npnStatus");

    if (!output || !button || !status) return;

    output.classList.toggle("active", npnIsOn);

    output.querySelector("strong").textContent =
        npnIsOn ? "OUTPUT ON" : "OUTPUT OFF";

    button.textContent =
        npnIsOn ? "Remove Base Signal" : "Apply Base Signal";

    status.textContent = npnIsOn
        ? "Base signal applied. Transistor is shown in ON state."
        : "No base signal. Transistor is shown in OFF state.";
}

if (transistorModal) {
    transistorModal.addEventListener("click", function(event) {
        if (event.target === transistorModal) closeTransistorExplorer();
    });
}


/* =================================
   LDR EXPLORER
================================= */

const ldrModal = document.getElementById("ldrModal");

function openLdrExplorer() {
    if (!ldrModal) return;

    ldrModal.classList.add("active");
    document.body.style.overflow = "hidden";

    showLdrView("lab");
    updateLdrSimulation(80);
}

function closeLdrExplorer() {
    if (!ldrModal) return;

    ldrModal.classList.remove("active");
    document.body.style.overflow = "";
}

function showLdrView(viewName, clickedButton) {
    document.querySelectorAll(".ldr-view").forEach(view => {
        view.classList.remove("active");
    });

    document.querySelectorAll(".ldr-tab").forEach(tab => {
        tab.classList.remove("active");
    });

    const selected = document.getElementById("ldr-view-" + viewName);
    if (selected) selected.classList.add("active");

    if (clickedButton) {
        clickedButton.classList.add("active");
    } else {
        document.querySelectorAll(".ldr-tab").forEach(tab => {
            if ((tab.getAttribute("onclick") || "").includes("'" + viewName + "'")) {
                tab.classList.add("active");
            }
        });
    }
}

function updateLdrSimulation(value) {
    const level = Number(value);

    const reading = document.getElementById("ldrReading");
    const resistance = document.getElementById("ldrResistance");
    const bar = document.getElementById("ldrResistanceBar");
    const status = document.getElementById("ldrStatus");
    const demo = document.getElementById("ldrDemo");

    if (!reading || !resistance || !bar || !status || !demo) return;

    const resistanceLevel = 100 - level;

    if (level < 30) {
        reading.textContent = "Dark Environment";
        resistance.textContent = "High";
        status.textContent = "Low light: LDR resistance is high.";
    } else if (level < 70) {
        reading.textContent = "Medium Light";
        resistance.textContent = "Medium";
        status.textContent = "Moderate light: LDR resistance is moderate.";
    } else {
        reading.textContent = "Bright Light";
        resistance.textContent = "Low";
        status.textContent = "Bright light: LDR resistance is low.";
    }

    bar.style.width = resistanceLevel + "%";
    demo.style.background =
        "rgba(56, 189, 248, " + (0.04 + level / 500) + ")";
}

if (ldrModal) {
    ldrModal.addEventListener("click", function(event) {
        if (event.target === ldrModal) closeLdrExplorer();
    });
}


/* =================================
   CONNECT TO MAIN COMPONENT FUNCTION
================================= */

// Add these two conditions inside your existing
// openComponent(componentName) function:
//
// if (componentName === "transistor") {
//     openTransistorExplorer();
//     return;
// }
//
// if (componentName === "ldr") {
//     openLdrExplorer();
//     return;
// }

console.log("Transistor and LDR Explorers loaded!");


// =================================
// OHM'S LAW CALCULATOR
// =================================

function calculateOhmsLaw() {
    const voltageInput = document.getElementById("ohmVoltage");
    const currentInput = document.getElementById("ohmCurrent");
    const resistanceInput = document.getElementById("ohmResistance");

    const resultValue = document.getElementById("ohmResultValue");
    const resultFormula = document.getElementById("ohmResultFormula");

    const voltage = voltageInput.value.trim();
    const current = currentInput.value.trim();
    const resistance = resistanceInput.value.trim();

    const entered = [
        voltage !== "",
        current !== "",
        resistance !== ""
    ];

    const count = entered.filter(Boolean).length;

    if (count !== 2) {
        resultValue.textContent = "Invalid Input";
        resultFormula.textContent =
            "Please enter exactly two values to calculate the third.";
        return;
    }

    const V = Number(voltage);
    const I = Number(current);
    const R = Number(resistance);

    if (
        (voltage !== "" && (!Number.isFinite(V) || V < 0)) ||
        (current !== "" && (!Number.isFinite(I) || I < 0)) ||
        (resistance !== "" && (!Number.isFinite(R) || R < 0))
    ) {
        resultValue.textContent = "Invalid Values";
        resultFormula.textContent =
            "Please enter valid non-negative numbers.";
        return;
    }

    if (voltage === "") {
        if (R === 0) {
            resultValue.textContent = "Cannot Calculate";
            resultFormula.textContent =
                "Resistance cannot be zero for this calculation.";
            return;
        }

        const answer = I * R;
        voltageInput.value = answer.toFixed(3);

        resultValue.textContent = answer.toFixed(3) + " V";
        resultFormula.textContent =
            "Voltage = Current × Resistance (V = I × R)";

    } else if (current === "") {
        if (R === 0) {
            resultValue.textContent = "Cannot Calculate";
            resultFormula.textContent =
                "Resistance cannot be zero for this calculation.";
            return;
        }

        const answer = V / R;
        currentInput.value = answer.toFixed(3);

        resultValue.textContent = answer.toFixed(3) + " A";
        resultFormula.textContent =
            "Current = Voltage ÷ Resistance (I = V ÷ R)";

    } else {
        if (I === 0) {
            resultValue.textContent = "Cannot Calculate";
            resultFormula.textContent =
                "Current cannot be zero for this calculation.";
            return;
        }

        const answer = V / I;
        resistanceInput.value = answer.toFixed(3);

        resultValue.textContent = answer.toFixed(3) + " Ω";
        resultFormula.textContent =
            "Resistance = Voltage ÷ Current (R = V ÷ I)";
    }
}

function resetOhmsLaw() {
    document.getElementById("ohmVoltage").value = "";
    document.getElementById("ohmCurrent").value = "";
    document.getElementById("ohmResistance").value = "";

    document.getElementById("ohmResultValue").textContent = "—";
    document.getElementById("ohmResultFormula").textContent =
        "Enter any two values to calculate the third.";
}

// =================================
// RESISTOR COLOR CODE CALCULATOR
// =================================

const resistorColors = {
    0: "#000000",
    1: "#8B4513",
    2: "#FF0000",
    3: "#FF8C00",
    4: "#FFFF00",
    5: "#008000",
    6: "#0000FF",
    7: "#8F00FF",
    8: "#808080",
    9: "#FFFFFF"
};

const multiplierColors = {
    "1": "#000000",
    "10": "#8B4513",
    "100": "#FF0000",
    "1000": "#FF8C00",
    "10000": "#FFFF00",
    "100000": "#008000",
    "1000000": "#0000FF",
    "10000000": "#8F00FF",
    "0.1": "#D4AF37",
    "0.01": "#C0C0C0"
};

const toleranceColors = {
    "1": "#8B4513",
    "2": "#FF0000",
    "0.5": "#008000",
    "0.25": "#0000FF",
    "0.1": "#8F00FF",
    "0.05": "#808080",
    "5": "#D4AF37",
    "10": "#C0C0C0"
};

function calculateResistorCode() {

    const digit1 = Number(
        document.getElementById("resistorBand1").value
    );

    const digit2 = Number(
        document.getElementById("resistorBand2").value
    );

    const multiplier = Number(
        document.getElementById("resistorBand3").value
    );

    const tolerance = Number(
        document.getElementById("resistorBand4").value
    );

    const resistance =
        (digit1 * 10 + digit2) * multiplier;

    let displayValue;

    if (resistance >= 1000000) {
        displayValue =
            (resistance / 1000000).toFixed(2) + " MΩ";

    } else if (resistance >= 1000) {
        displayValue =
            (resistance / 1000).toFixed(2) + " kΩ";

    } else {
        displayValue =
            resistance.toFixed(2) + " Ω";
    }

    document.getElementById("resistorResultValue")
        .textContent = displayValue;

    document.getElementById("resistorTolerance")
        .textContent = "Tolerance: ±" + tolerance + "%";

    // Update resistor color bands

    document.getElementById("band1").style.backgroundColor =
        resistorColors[digit1];

    document.getElementById("band2").style.backgroundColor =
        resistorColors[digit2];

    document.getElementById("band3").style.backgroundColor =
        multiplierColors[String(multiplier)];

    document.getElementById("band4").style.backgroundColor =
        toleranceColors[String(tolerance)];
}

function resetResistorCode() {

    document.getElementById("resistorBand1").value = "1";
    document.getElementById("resistorBand2").value = "0";
    document.getElementById("resistorBand3").value = "1";
    document.getElementById("resistorBand4").value = "1";

    calculateResistorCode();
}

// Set initial resistor display

document.addEventListener("DOMContentLoaded", function () {
    calculateResistorCode();
});


// =================================
// LED RESISTOR CALCULATOR
// =================================

function calculateLedResistor() {

    const supplyInput =
        document.getElementById("ledSupplyVoltage");

    const forwardInput =
        document.getElementById("ledForwardVoltage");

    const currentInput =
        document.getElementById("ledCurrent");

    const result =
        document.getElementById("ledResistorResult");

    const formula =
        document.getElementById("ledResistorFormula");

    const powerResult =
        document.getElementById("ledPowerResult");

    const supply = Number(supplyInput.value);
    const forward = Number(forwardInput.value);
    const current = Number(currentInput.value);

    // Validate inputs

    if (
        supplyInput.value.trim() === "" ||
        forwardInput.value.trim() === "" ||
        currentInput.value.trim() === "" ||
        !Number.isFinite(supply) ||
        !Number.isFinite(forward) ||
        !Number.isFinite(current) ||
        supply <= 0 ||
        forward < 0 ||
        current <= 0
    ) {
        result.textContent = "Invalid Input";
        formula.textContent =
            "Enter valid positive supply voltage and current, and a non-negative LED voltage.";
        powerResult.textContent = "";
        return;
    }

    if (supply <= forward) {
        result.textContent = "Not Possible";
        formula.textContent =
            "Supply voltage must be greater than LED forward voltage.";
        powerResult.textContent = "";
        return;
    }

    // Convert current from mA to A

    const currentAmps = current / 1000;

    // Ohm's Law

    const resistance =
        (supply - forward) / currentAmps;

    // Resistor power

    const power =
        (supply - forward) * currentAmps;

    // Round resistor up to the next whole ohm
    // to avoid selecting a lower resistance.

    const recommendedResistance = Math.ceil(resistance);

    result.textContent =
        recommendedResistance + " Ω";

    formula.textContent =
        "R = (" + supply + " − " + forward +
        ") ÷ " + currentAmps.toFixed(3) +
        " = " + resistance.toFixed(2) + " Ω";

    powerResult.textContent =
        "Calculated Resistor Power: " +
        power.toFixed(3) + " W. Choose a suitably rated resistor with margin.";
}

function resetLedCalculator() {

    document.getElementById("ledSupplyVoltage").value = "5";

    document.getElementById("ledForwardVoltage").value = "2";

    document.getElementById("ledCurrent").value = "20";

    calculateLedResistor();
}

// Initial calculation

document.addEventListener("DOMContentLoaded", function () {
    calculateLedResistor();
});


// =================================
// ELECTRONICS QUIZ
// =================================

const electronicsQuestions = [
    {
        question: "Which component is used to limit current in a circuit?",
        options: ["Capacitor", "Resistor", "Transformer", "Diode"],
        answer: 1,
        explanation: "A resistor opposes the flow of electric current."
    },
    {
        question: "What is the SI unit of capacitance?",
        options: ["Ohm", "Volt", "Farad", "Ampere"],
        answer: 2,
        explanation: "Capacitance is measured in Farads (F)."
    },
    {
        question: "Which semiconductor device allows current mainly in one direction?",
        options: ["Diode", "Resistor", "Capacitor", "Inductor"],
        answer: 0,
        explanation: "A diode conducts mainly in forward bias."
    },
    {
        question: "What is the full form of LED?",
        options: [
            "Low Energy Device",
            "Light Emitting Diode",
            "Light Electric Display",
            "Linear Emitting Device"
        ],
        answer: 1,
        explanation: "LED stands for Light Emitting Diode."
    },
    {
        question: "Which law is represented by V = I × R?",
        options: [
            "Faraday's Law",
            "Kirchhoff's Law",
            "Ohm's Law",
            "Newton's Law"
        ],
        answer: 2,
        explanation: "Ohm's Law states that V = I × R."
    },
    {
        question: "Which component is commonly used as an electronic switch?",
        options: ["Transistor", "Resistor", "Fuse", "Capacitor"],
        answer: 0,
        explanation: "A transistor can operate as an electronic switch."
    },
    {
        question: "What happens to the resistance of an LDR when light intensity increases?",
        options: [
            "Resistance increases",
            "Resistance decreases",
            "Resistance stays constant",
            "Resistance becomes infinite"
        ],
        answer: 1,
        explanation: "An LDR's resistance generally decreases as light increases."
    },
    {
        question: "Which instrument is used to measure voltage?",
        options: ["Ammeter", "Wattmeter", "Voltmeter", "Ohmmeter"],
        answer: 2,
        explanation: "A voltmeter measures the potential difference between two points."
    }
];

let currentQuizQuestion = 0;
let quizTotalScore = 0;
let quizAnswered = false;

function loadQuizQuestion() {

    const questionData =
        electronicsQuestions[currentQuizQuestion];

    const questionElement =
        document.getElementById("quizQuestion");

    const optionsElement =
        document.getElementById("quizOptions");

    const feedbackElement =
        document.getElementById("quizFeedback");

    const nextButton =
        document.getElementById("quizNextBtn");

    questionElement.textContent = questionData.question;

    optionsElement.innerHTML = "";

    feedbackElement.textContent = "";

    nextButton.disabled = true;

    quizAnswered = false;

    document.getElementById("quizProgress").textContent =
        "QUESTION " + (currentQuizQuestion + 1) +
        " OF " + electronicsQuestions.length;

    document.getElementById("quizScore").textContent =
        "SCORE: " + quizTotalScore;

    document.getElementById("quizProgressBar").style.width =
        ((currentQuizQuestion + 1) /
        electronicsQuestions.length * 100) + "%";

    questionData.options.forEach(function(option, index) {

        const button = document.createElement("button");

        button.className = "quiz-option";

        button.textContent =
            String.fromCharCode(65 + index) + ". " + option;

        button.addEventListener("click", function() {
            checkQuizAnswer(index);
        });

        optionsElement.appendChild(button);
    });

    nextButton.textContent =
        currentQuizQuestion === electronicsQuestions.length - 1
        ? "View Results →"
        : "Next Question →";
}

function checkQuizAnswer(selectedIndex) {

    if (quizAnswered) return;

    quizAnswered = true;

    const questionData =
        electronicsQuestions[currentQuizQuestion];

    const options =
        document.querySelectorAll(".quiz-option");

    const feedback =
        document.getElementById("quizFeedback");

    options.forEach(function(option, index) {

        option.disabled = true;

        if (index === questionData.answer) {
            option.classList.add("correct");
        }

        if (
            index === selectedIndex &&
            selectedIndex !== questionData.answer
        ) {
            option.classList.add("incorrect");
        }
    });

    if (selectedIndex === questionData.answer) {

        quizTotalScore++;

        feedback.textContent =
            "Correct! " + questionData.explanation;

    } else {

        feedback.textContent =
            "Incorrect. " + questionData.explanation;
    }

    document.getElementById("quizScore").textContent =
        "SCORE: " + quizTotalScore;

    document.getElementById("quizNextBtn").disabled = false;
}

function nextQuizQuestion() {

    if (!quizAnswered) return;

    currentQuizQuestion++;

    if (currentQuizQuestion < electronicsQuestions.length) {

        loadQuizQuestion();

    } else {

        showQuizResults();
    }
}

function showQuizResults() {

    document.getElementById("quizQuestionArea").style.display =
        "none";

    document.querySelector(".quiz-top").style.display =
        "none";

    document.querySelector(".quiz-progress-track").style.display =
        "none";

    document.getElementById("quizResultScreen").style.display =
        "block";

    document.getElementById("quizFinalScore").textContent =
        quizTotalScore + " / " + electronicsQuestions.length;

    let message;

    if (quizTotalScore === electronicsQuestions.length) {
        message = "Outstanding! You answered every question correctly.";

    } else if (quizTotalScore >= 6) {
        message = "Excellent work! You have a strong understanding of electronics.";

    } else if (quizTotalScore >= 4) {
        message = "Good effort! Keep practising to improve your score.";

    } else {
        message = "Keep learning! Review the topics and try again.";
    }

    document.getElementById("quizFinalMessage").textContent =
        message;
}

function restartElectronicsQuiz() {

    currentQuizQuestion = 0;
    quizTotalScore = 0;
    quizAnswered = false;

    document.getElementById("quizQuestionArea").style.display =
        "block";

    document.querySelector(".quiz-top").style.display =
        "flex";

    document.querySelector(".quiz-progress-track").style.display =
        "block";

    document.getElementById("quizResultScreen").style.display =
        "none";

    loadQuizQuestion();
}

// Load the first question when the page is ready.

document.addEventListener("DOMContentLoaded", function() {
    loadQuizQuestion();
});

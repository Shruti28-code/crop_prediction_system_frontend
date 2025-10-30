import React, { useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";

// Import all crop images
import apple from "../images/apple.jpeg";
import banana from "../images/banana.jpeg";
import blackgram from "../images/black_gram.jpeg";
import chickpea from "../images/chickpea.jpeg";
import coconut from "../images/coconut.jpeg";
import coffee from "../images/coffee.jpg";
import cotton from "../images/cotton.jpeg";
import grapes from "../images/grapes.jpeg";
import jute from "../images/jute.jpeg";
import kidneybeans from "../images/kidneybeans.jpeg";
import lentil from "../images/lentil.jpg";
import maize from "../images/maize.jpeg";
import mango from "../images/mango.jpeg";
import mothbeans from "../images/moth_beans.jpeg";
import mungbean from "../images/mung_beans.jpeg";
import muskmelon from "../images/muskmelon.jpeg";
import orange from "../images/orange.jpeg";
import papaya from "../images/papaya.jpg";
import pomegranate from "../images/pomegranate.jpeg";
import rice from "../images/rice.jpg";
import watermelon from "../images/watermelon.jpeg";

// Crop → image map
const cropImages = {
    apple,
    banana,
    "black gram": blackgram,
    chickpea,
    coconut,
    coffee,
    cotton,
    grapes,
    jute,
    kidneybeans,
    lentil,
    maize,
    mango,
    "moth beans": mothbeans,
    "mung bean": mungbean,
    muskmelon,
    orange,
    papaya,
    pomegranate,
    rice,
    watermelon,
};

// Standard importance (avg agronomic relevance)
const featureImportance = {
    rice: { nitrogen: 90, phosphorus: 70, potassium: 80, temperature: 75, humidity: 85, ph: 6.5, rainfall: 95 },
    maize: { nitrogen: 85, phosphorus: 60, potassium: 70, temperature: 80, humidity: 60, ph: 6.8, rainfall: 70 },
    wheat: { nitrogen: 80, phosphorus: 70, potassium: 60, temperature: 65, humidity: 55, ph: 6.5, rainfall: 60 },
    cotton: { nitrogen: 70, phosphorus: 65, potassium: 75, temperature: 85, humidity: 50, ph: 7, rainfall: 55 },
    sugarcane: { nitrogen: 85, phosphorus: 60, potassium: 70, temperature: 85, humidity: 75, ph: 6.5, rainfall: 90 },
    coffee: { nitrogen: 65, phosphorus: 60, potassium: 55, temperature: 70, humidity: 80, ph: 6, rainfall: 85 },
    apple: { nitrogen: 60, phosphorus: 55, potassium: 65, temperature: 20, humidity: 60, ph: 6, rainfall: 75 },
    banana: { nitrogen: 80, phosphorus: 70, potassium: 85, temperature: 90, humidity: 85, ph: 6.5, rainfall: 100 },
    "black gram": { nitrogen: 70, phosphorus: 60, potassium: 60, temperature: 70, humidity: 60, ph: 6.8, rainfall: 65 },
    chickpea: { nitrogen: 65, phosphorus: 60, potassium: 55, temperature: 60, humidity: 50, ph: 6.5, rainfall: 55 },
    coconut: { nitrogen: 75, phosphorus: 65, potassium: 70, temperature: 85, humidity: 80, ph: 6.5, rainfall: 95 },
    grapes: { nitrogen: 65, phosphorus: 60, potassium: 75, temperature: 75, humidity: 55, ph: 6.8, rainfall: 70 },
    jute: { nitrogen: 70, phosphorus: 65, potassium: 60, temperature: 80, humidity: 80, ph: 6.4, rainfall: 85 },
    kidneybeans: { nitrogen: 70, phosphorus: 65, potassium: 60, temperature: 65, humidity: 55, ph: 6.5, rainfall: 60 },
    lentil: { nitrogen: 65, phosphorus: 60, potassium: 55, temperature: 60, humidity: 50, ph: 6.5, rainfall: 55 },
    mango: { nitrogen: 70, phosphorus: 60, potassium: 75, temperature: 85, humidity: 70, ph: 6.8, rainfall: 80 },
    "moth beans": { nitrogen: 65, phosphorus: 55, potassium: 50, temperature: 70, humidity: 45, ph: 6.6, rainfall: 50 },
    "mung bean": { nitrogen: 70, phosphorus: 60, potassium: 55, temperature: 70, humidity: 55, ph: 6.7, rainfall: 60 },
    muskmelon: { nitrogen: 75, phosphorus: 60, potassium: 70, temperature: 80, humidity: 65, ph: 6.5, rainfall: 65 },
    orange: { nitrogen: 65, phosphorus: 55, potassium: 70, temperature: 75, humidity: 60, ph: 6.5, rainfall: 70 },
    papaya: { nitrogen: 80, phosphorus: 65, potassium: 75, temperature: 85, humidity: 75, ph: 6.5, rainfall: 80 },
    pomegranate: { nitrogen: 70, phosphorus: 60, potassium: 70, temperature: 80, humidity: 60, ph: 6.6, rainfall: 60 },
    watermelon: { nitrogen: 75, phosphorus: 60, potassium: 70, temperature: 85, humidity: 65, ph: 6.5, rainfall: 70 },
};

export default function Predict() {
    const [values, setValues] = useState({
        nitrogen: 75,
        phosphorus: 50,
        potassium: 40,
        temperature: 25,
        humidity: 60,
        ph: 6.5,
        rainfall: 150,
    });

    const [prediction, setPrediction] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({ ...values, [name]: value });
    };

    const handlePredict = async () => {
        try {
            // const response = await fetch("http://127.0.0.1:8000/predict",
            const response = await fetch("https://crop-prediction-system-backend.onrender.com/predict",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(values),
                });

            const data = await response.json();
            setPrediction(data.predicted_crop);
        } catch (error) {
            console.error("Prediction failed:", error);
        }
    };

    // Prepare chart data if crop predicted
    const cropKey = prediction?.toLowerCase();
    const chartData =
        cropKey && featureImportance[cropKey]
            ? Object.entries(featureImportance[cropKey]).map(([k, v]) => ({
                feature: k,
                value: v,
            }))
            : [];

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 via-green-25 to-white flex flex-col items-center py-8 sm:py-12 px-3 sm:px-6 lg:px-8 text-gray-800">
            <div className="max-w-6xl w-full">
                <div className="text-center mb-8 sm:mb-12">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent mb-2">
                        Crop Prediction
                    </h1>
                    <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
                        Harnessing data to forecast your next harvest
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 w-full">
                    {/* Input Section */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-green-100 p-4 sm:p-6 hover:shadow-xl transition-shadow duration-300">
                        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-gray-800 flex items-center gap-2">
                            <span className="text-xl sm:text-2xl">🌱</span>
                            <span className="text-sm sm:text-base">Soil & Weather Parameters</span>
                        </h2>

                        {[
                            { label: "Nitrogen (N)", name: "nitrogen", max: 140, icon: "⚛️" },
                            { label: "Phosphorus (P)", name: "phosphorus", max: 145, icon: "💎" },
                            { label: "Potassium (K)", name: "potassium", max: 205, icon: "✨" },
                            { label: "Temperature (°C)", name: "temperature", max: 50, icon: "🌡️" },
                            { label: "Humidity (%)", name: "humidity", max: 100, icon: "💧" },
                            { label: "pH Level", name: "ph", max: 14, step: 0.1, icon: "⚗️" },
                            { label: "Rainfall (mm)", name: "rainfall", max: 300, icon: "🌧️" },
                        ].map((param, index) => (
                            <div key={index} className="mb-4 sm:mb-5">
                                <label className="flex items-center gap-1.5 text-gray-700 font-semibold mb-2 text-xs sm:text-sm">
                                    <span className="text-sm sm:text-base">{param.icon}</span>
                                    {param.label}
                                </label>
                                <input
                                    type="range"
                                    name={param.name}
                                    value={values[param.name]}
                                    min="0"
                                    max={param.max}
                                    step={param.step || 1}
                                    onChange={handleChange}
                                    className="w-full h-1.5 sm:h-2 bg-green-100 rounded-lg appearance-none cursor-pointer accent-green-500 hover:accent-green-600 transition-colors"
                                />
                                <div className="flex justify-between items-center mt-1.5">
                                    <p className="text-xs sm:text-sm font-medium text-green-600">
                                        {values[param.name]} {param.label.match(/\(([^)]+)\)/)?.[1] || ''}
                                    </p>
                                    <p className="text-xs text-gray-400">
                                        Max: {param.max}
                                    </p>
                                </div>
                            </div>
                        ))}

                        <button
                            onClick={handlePredict}
                            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-2.5 sm:py-3 rounded-xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 mt-4"
                        >
                            <span className="text-base sm:text-lg">💡</span>
                            Predict Crop
                        </button>
                    </div>

                    {/* Prediction Section */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-green-100 p-4 sm:p-6 flex flex-col items-center hover:shadow-xl transition-shadow duration-300">
                        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 text-center">
                            Predicted Crop
                        </h2>

                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 w-full text-center border-2 border-green-200">
                            <span className="text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text">
                                {prediction || "Awaiting Prediction..."}
                            </span>
                        </div>

                        {cropKey && cropImages[cropKey] && (
                            <div className="mb-4 sm:mb-6 transform hover:scale-105 transition-transform duration-300">
                                <img
                                    src={cropImages[cropKey]}
                                    alt={prediction}
                                    className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 object-cover rounded-2xl shadow-xl ring-2 sm:ring-4 ring-green-100"
                                />
                            </div>
                        )}

                        {chartData.length > 0 && (
                            <div className="w-full">
                                <h3 className="text-sm sm:text-base font-bold text-gray-700 text-center mb-3 sm:mb-4 flex items-center justify-center gap-2">
                                    <span className="text-base sm:text-lg">📊</span>
                                    <span className="text-xs sm:text-sm">Feature Importance for {prediction}</span>
                                </h3>
                                <div className="bg-gradient-to-br from-gray-50 to-green-50 rounded-xl p-3 sm:p-4 shadow-inner">
                                    <ResponsiveContainer width="100%" height={200}>
                                        <BarChart data={chartData}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                            <XAxis
                                                dataKey="feature"
                                                tick={{ fill: '#6b7280', fontSize: 10 }}
                                                angle={-45}
                                                textAnchor="end"
                                                height={60}
                                            />
                                            <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} width={30} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                                    borderRadius: '8px',
                                                    border: '2px solid #22c55e',
                                                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                                    fontSize: '12px'
                                                }}
                                            />
                                            <Bar
                                                dataKey="value"
                                                fill="url(#colorGradient)"
                                                radius={[6, 6, 0, 0]}
                                            />
                                            <defs>
                                                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="#10b981" />
                                                    <stop offset="100%" stopColor="#22c55e" />
                                                </linearGradient>
                                            </defs>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
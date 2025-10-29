import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import bgImage from "../assets/crop-image.jpg"; // use your exact file name

export default function LandingPage() {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col min-h-screen w-full text-gray-800">
            {/* Hero Section */}
            <section
                className="relative h-screen flex flex-col justify-center items-center text-center bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url(${bgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative z-10 px-4">
                    <h1 className="text-4xl md:text-6xl font-bold text-white">
                        Smart Crop Predictor
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mt-2">
                        Harnessing AI for a Bountiful Harvest.
                    </p>
                    <button
                        className="mt-6 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-full transition duration-300"
                        onClick={() => navigate("/predict")}
                    >
                        Use Now
                    </button>
                </div>
                <div
                    className="absolute bottom-6 animate-bounce text-white cursor-pointer"
                    onClick={() =>
                        document
                            .getElementById("how-it-works")
                            .scrollIntoView({ behavior: "smooth" })
                    }
                >
                    <ArrowDown size={28} />
                </div>
            </section >

            {/* How It Works Section */}
            < section section
                className="bg-gray-50 py-16 px-6 md:px-16"
                id="how-it-works"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                    How It Works
                </h2>
                <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
                    Our AI model predicts the most suitable crop for your land based on
                    key soil and climate parameters. Provide the following information to
                    get started.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {[
                        { title: "Nitrogen", desc: "Essential for plant growth and development." },
                        { title: "Phosphorus", desc: "Crucial for root development and energy transfer." },
                        { title: "Potassium", desc: "Important for overall plant health and disease resistance." },
                        { title: "Temperature", desc: "Affects plant growth and metabolic processes." },
                        { title: "Humidity", desc: "Influences water uptake and transpiration rates." },
                        { title: "pH", desc: "Impacts nutrient availability in the soil." },
                        { title: "Rainfall", desc: "The primary source of water for crop growth." },
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition"
                        >
                            <h3 className="text-lg font-semibold text-green-600 mb-2">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section >

            {/* Footer */}
            <footer footer className="bg-black text-gray-400 text-center py-4 text-sm" >
                © 2024 Smart Crop Predictor.All Rights Reserved.
            </footer >
        </div >
    );
}

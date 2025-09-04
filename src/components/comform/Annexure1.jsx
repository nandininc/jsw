import React, { useState } from "react";
import { motion } from "framer-motion";
import { Building2, MapPin, FileText, AlertTriangle, CheckCircle2, Clock } from "lucide-react";

function Annexure1({ formData, setFormData }) {
    const questions = [
        "Is the original design intent being changed",
        "Has the same change been unsuccessful elsewhere",
        "Have risks and hazards associated with this equipment been identified",
        "Has there been any change to material of construction",
        "Could this change hinders access to other equipment",
        "Has this design been previously changed",
        "Could this change impact the supply or consumption of utilities",
        "Could this change create any new hazards during construction or in later service",
        "Is there any change to procedures or operating conditions",
        "Is change unintended (unplanned)",
        "Are there any upstream or downstream effects as a result of this change",
        "Is over pressure protection required as a result of this change",
        "Are there any additional features for safety required",
        "Is there any impact on existing safety equipment (trips/alarms etc.)",
        "Is there any impact on fire protection / preventive facilities",
        "Will the performance characteristics of the equipment, facility or the system be altered",
        "Are there any changes required to training or procedures as a result of this change",
        "Is there any increase in hazardous or flammable material inventory",
        "Could this change increase or cause any impact on - Air, Water, Land, Flora and Fauna",
        "Will the change cause or increase housekeeping concern",
        "Will this change increase or cause consumption of resources including natural resources",
        "Will this change increase or cause wastage of any resources including natural resources",
        "Will the change increase the existing risk or create new risk to occupational health (acute or chronic)",
        "Will the change cause risk of damage of any equipment/property",
        "Will this change cause impact on energy performance",
        "Whether changes done to legal & other requirements"
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAnswerChange = (qIndex, value) => {
        setFormData(prev => ({
            ...prev,
            answers: { ...prev.answers, [qIndex]: value }
        }));
    };

    // Calculate completion statistics
    const getCompletionStats = () => {
        const answers = formData.answers || {};
        const totalQuestions = questions.length;
        const answeredQuestions = Object.keys(answers).length;
        const yesAnswers = Object.values(answers).filter(answer => answer === "Yes").length;
        const noAnswers = Object.values(answers).filter(answer => answer === "No").length;
        const completionPercentage = totalQuestions > 0 ? Math.round((answeredQuestions / totalQuestions) * 100) : 0;
        
        return {
            total: totalQuestions,
            answered: answeredQuestions,
            pending: totalQuestions - answeredQuestions,
            yesCount: yesAnswers,
            noCount: noAnswers,
            completionPercentage
        };
    };

    const stats = getCompletionStats();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
        >
            {/* Header */}
            <div className="text-center border-b border-gray-200 pb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Annexure I</h2>
                <p className="text-lg text-blue-600 font-medium">Management of Change Checklist</p>
                <div className="mt-4">
                    <div className="w-full bg-gray-200 rounded-full h-2 max-w-md mx-auto">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${stats.completionPercentage}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full"
                        />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{stats.completionPercentage}% Complete</p>
                </div>
            </div>

            {/* Basic Information */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Building2 className="w-5 h-5 mr-2 text-blue-600" />
                    Basic Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Building2 className="w-4 h-4 inline mr-1" />
                            Plant
                        </label>
                        <input
                            type="text"
                            name="plant"
                            value={formData.plant || ""}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            placeholder="Enter plant name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <MapPin className="w-4 h-4 inline mr-1" />
                            Area
                        </label>
                        <input
                            type="text"
                            name="area"
                            value={formData.area || ""}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            placeholder="Enter area"
                        />
                    </div>
                    <div className="md:col-span-2 lg:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <FileText className="w-4 h-4 inline mr-1" />
                            Change Title
                        </label>
                        <input
                            type="text"
                            name="changeTitle"
                            value={formData.changeTitle || ""}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            placeholder="Enter change title"
                        />
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-4 gap-4"
            >
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Questions</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                        </div>
                        <FileText className="w-8 h-8 text-blue-500" />
                    </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Answered</p>
                            <p className="text-2xl font-bold text-green-600">{stats.answered}</p>
                        </div>
                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Pending</p>
                            <p className="text-2xl font-bold text-orange-600">{stats.pending}</p>
                        </div>
                        <Clock className="w-8 h-8 text-orange-500" />
                    </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Yes Responses</p>
                            <p className="text-2xl font-bold text-red-600">{stats.yesCount}</p>
                        </div>
                        <AlertTriangle className="w-8 h-8 text-red-500" />
                    </div>
                </div>
            </motion.div>

            {/* Checklist */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">Assessment Checklist</h3>
                        <div className="text-sm text-gray-600">
                            {stats.answered} of {stats.total} completed
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <div className="min-w-full">
                        {/* Header */}
                        <div className="grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b border-gray-200 font-medium text-gray-700">
                            <div className="col-span-1 text-center">No.</div>
                            <div className="col-span-8">Checkpoint</div>
                            <div className="col-span-3 text-center">Response</div>
                        </div>

                        {/* Questions */}
                        <div className="divide-y divide-gray-100">
                            {questions.map((question, index) => {
                                const isAnswered = formData.answers?.[index];
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: index * 0.02 }}
                                        className={`grid grid-cols-12 gap-4 p-4 transition-colors duration-200 ${
                                            isAnswered 
                                                ? 'bg-green-50 hover:bg-green-100' 
                                                : 'hover:bg-gray-50'
                                        }`}
                                    >
                                        <div className="col-span-1 text-center font-medium text-gray-900 flex items-center justify-center">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                                                isAnswered 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : 'bg-gray-100 text-gray-600'
                                            }`}>
                                                {index + 1}
                                            </div>
                                        </div>
                                        <div className="col-span-8 text-gray-800 flex items-center">
                                            <div className="flex items-start space-x-3">
                                                {isAnswered && (
                                                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                                )}
                                                <span>{question}</span>
                                            </div>
                                        </div>
                                        <div className="col-span-3">
                                            <div className="flex justify-center space-x-2">
                                                {["Yes", "No"].map((option) => (
                                                    <motion.button
                                                        key={option}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        type="button"
                                                        onClick={() => handleAnswerChange(index, option)}
                                                        className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                                            formData.answers?.[index] === option
                                                                ? option === "Yes"
                                                                    ? "bg-green-500 text-white shadow-lg"
                                                                    : "bg-red-500 text-white shadow-lg"
                                                                : option === "Yes"
                                                                    ? "border border-green-300 text-green-600 hover:bg-green-50"
                                                                    : "border border-red-300 text-red-600 hover:bg-red-50"
                                                        }`}
                                                    >
                                                        {option}
                                                    </motion.button>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Summary Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6"
            >
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Assessment Summary</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Completion Rate</span>
                            <span className="font-semibold text-blue-600">{stats.completionPercentage}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Questions Answered</span>
                            <span className="font-semibold text-green-600">{stats.answered}/{stats.total}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Remaining</span>
                            <span className="font-semibold text-orange-600">{stats.pending}</span>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Yes Responses</span>
                            <span className="font-semibold text-red-600">{stats.yesCount}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">No Responses</span>
                            <span className="font-semibold text-green-600">{stats.noCount}</span>
                        </div>
                        {stats.yesCount > 0 && (
                            <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <div className="flex items-center space-x-2">
                                    <AlertTriangle className="w-4 h-4 text-yellow-600" />
                                    <span className="text-sm text-yellow-800">
                                        {stats.yesCount} item{stats.yesCount !== 1 ? 's' : ''} require{stats.yesCount === 1 ? 's' : ''} attention
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default Annexure1;
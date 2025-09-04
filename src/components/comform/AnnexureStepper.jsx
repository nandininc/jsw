import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Clock, AlertCircle, ArrowRight } from "lucide-react";

export default function AnnexureStepper({ steps, currentStep }) {
  const getStepStatus = (index) => {
    if (index < currentStep) return 'completed';
    if (index === currentStep) return 'current';
    return 'pending';
  };

  const getStepIcon = (index, status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6" />;
      case 'current':
        return <Clock className="w-6 h-6 animate-pulse" />;
      default:
        return <span className="text-lg font-bold">{index + 1}</span>;
    }
  };

  const getStepColors = (status) => {
    switch (status) {
      case 'completed':
        return {
          bg: "from-green-500 to-emerald-600",
          border: "border-green-500",
          text: "text-white",
          shadow: "shadow-green-500/30"
        };
      case 'current':
        return {
          bg: "from-blue-500 to-indigo-600",
          border: "border-blue-500",
          text: "text-white",
          shadow: "shadow-blue-500/40"
        };
      default:
        return {
          bg: "from-gray-100 to-gray-200",
          border: "border-gray-300",
          text: "text-gray-500",
          shadow: "shadow-gray-200/50"
        };
    }
  };

  const getConnectorColors = (index) => {
    if (index < currentStep) {
      return "from-green-500 to-blue-500";
    }
    return "from-gray-200 to-gray-300";
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-12">
      {/* Progress Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg border border-gray-200"
        >
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-600">Progress</span>
          </div>
          <div className="w-px h-4 bg-gray-300"></div>
          <span className="text-sm font-semibold text-blue-600">
            {currentStep + 1} of {steps.length}
          </span>
          <div className="w-px h-4 bg-gray-300"></div>
          <span className="text-sm text-gray-500">
            {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
          </span>
        </motion.div>
      </div>

      {/* Progress Bar */}
      <div className="relative mb-8">
        <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 rounded-full"></div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ 
            width: `${(currentStep / (steps.length - 1)) * 100}%` 
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute top-6 left-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full shadow-lg"
        />
        
        {/* Step Circles */}
        <div className="relative flex justify-between">
          {steps.map((step, index) => {
            const status = getStepStatus(index);
            const colors = getStepColors(status);
            
            return (
              <div key={index} className="flex flex-col items-center group">
                {/* Step Circle */}
                <motion.div
                  initial={false}
                  animate={{
                    scale: status === 'current' ? 1.15 : 1,
                    rotate: status === 'completed' ? [0, 360] : 0
                  }}
                  transition={{ 
                    scale: { duration: 0.3 },
                    rotate: { duration: 0.6, delay: 0.2 }
                  }}
                  className={`
                    relative w-12 h-12 rounded-full border-3 ${colors.border}
                    bg-gradient-to-br ${colors.bg} ${colors.text}
                    shadow-xl ${colors.shadow}
                    flex items-center justify-center
                    group-hover:scale-110 transition-all duration-300
                    ${status === 'current' ? 'ring-4 ring-blue-200 animate-pulse' : ''}
                  `}
                >
                  {/* Animated Background */}
                  {status === 'current' && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                  )}
                  
                  {/* Step Icon */}
                  <div className="relative z-10">
                    {getStepIcon(index, status)}
                  </div>

                  {/* Completion Sparkle Effect */}
                  <AnimatePresence>
                    {status === 'completed' && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center"
                      >
                        <div className="w-2 h-2 bg-yellow-200 rounded-full animate-ping"></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Step Label */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="mt-4 text-center max-w-32"
                >
                  <h3 className={`text-sm font-semibold transition-colors duration-300 ${
                    status === 'completed' ? 'text-green-600' :
                    status === 'current' ? 'text-blue-600' : 'text-gray-500'
                  }`}>
                    {step}
                  </h3>
                  
                  {/* Status Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className={`inline-flex items-center mt-1 px-2 py-1 rounded-full text-xs font-medium ${
                      status === 'completed' ? 'bg-green-100 text-green-700' :
                      status === 'current' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                    {status === 'current' && <Clock className="w-3 h-3 mr-1" />}
                    {status === 'pending' && <AlertCircle className="w-3 h-3 mr-1" />}
                    {status === 'completed' ? 'Done' : 
                     status === 'current' ? 'Active' : 'Pending'}
                  </motion.div>
                </motion.div>

                {/* Connection Line to Next Step */}
                {index < steps.length - 1 && (
                  <div className="absolute top-6 left-1/2 w-full h-1 flex items-center pointer-events-none">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ 
                        scaleX: index < currentStep ? 1 : 0,
                      }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className={`w-full h-1 bg-gradient-to-r ${getConnectorColors(index)} rounded-full origin-left shadow-sm`}
                    />
                    
                    {/* Animated Arrow */}
                    {index < currentStep && (
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.4 }}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      >
                        <ArrowRight className="w-3 h-3 text-blue-500" />
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Details Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Current Step: {steps[currentStep]}
                </h3>
                <p className="text-sm text-gray-600">
                  Step {currentStep + 1} of {steps.length} • {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {currentStep > 0 && (
                <div className="flex items-center space-x-1 text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">{currentStep} completed</span>
                </div>
              )}
              {currentStep < steps.length - 1 && (
                <div className="flex items-center space-x-1 text-gray-500">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">{steps.length - currentStep - 1} remaining</span>
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar in Card */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>Progress</span>
              <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full shadow-sm"
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
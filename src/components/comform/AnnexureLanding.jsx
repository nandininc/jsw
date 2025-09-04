import { useState } from "react";
import AnnexureStepper from "./AnnexureStepper";
import Annexure1 from "./Annexure1";
import Annexure2 from "./Annexure2";
import Annexure3Simple from "./Annexure3Simple";
import Annexure3Complex from "./Annexure3Complex";
import AnnexureIV from "./AnnexureIV";

export default function AnnexureLanding() {
  const steps = ["ANNEXURE - I", "ANNEXURE - II", "ANNEXURE - III (Simple)","ANNEXURE - III (Complex)","ANNEXURE - IV"];
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({ react: "", tailwind: "" });

  const nextStep = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-50 p-6">
      <AnnexureStepper steps={steps} currentStep={currentStep} />

      <div className="bg-white shadow rounded-2xl w-full max-w-full p-6">
        {currentStep === 0 && (
          <Annexure1 formData={formData} setFormData={setFormData} />
        )}
        {currentStep === 1 && (
          <Annexure2 formData={formData} setFormData={setFormData} />
        )}
        {currentStep === 2 && (
          <Annexure3Simple formData={formData} setFormData={setFormData} />
        )}
        {currentStep === 3 && (
          <Annexure3Complex formData={formData} setFormData={setFormData} />
        )}
        {currentStep === 4 && (
          <AnnexureIV formData={formData} setFormData={setFormData} />
        )}

        <div className="flex justify-between mt-6">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className="px-4 py-2 bg-gray-300 rounded-xl disabled:opacity-50"
          >
            Back
          </button>
          {currentStep < steps.length - 1 ? (
            <button
              onClick={nextStep}
              className="px-4 py-2 bg-blue-500 text-white rounded-xl"
            >
              Next
            </button>
          ) : (
            <button
              onClick={() => alert(JSON.stringify(formData))}
              className="px-4 py-2 bg-green-500 text-white rounded-xl"
            >
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

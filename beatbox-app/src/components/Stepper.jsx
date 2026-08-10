import { Check } from 'lucide-react';
import './Stepper.css';

const steps = ['INFORMATION', 'PAYMENT', 'SUCCESS'];

export default function Stepper({ currentStep }) {
  return (
    <div className="stepper-wrapper">
      {steps.map((step, index) => {
        const stepNum = index + 1;
        const isCompleted = stepNum < currentStep;
        const isActive = stepNum === currentStep;

        return (
          <div key={step} className="stepper-item">
            <div className={`step-circle ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
              {isCompleted ? <Check size={16} /> : stepNum}
            </div>
            <span className={`step-label ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
              {step}
            </span>
            {index < steps.length - 1 && (
              <div className={`step-connector ${isCompleted ? 'completed' : ''}`}></div>
            )}
          </div>
        );
      })}
    </div>
  );
}

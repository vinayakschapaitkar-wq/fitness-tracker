import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface PersonalDetails {
  name: string;
  email: string;
  age: string;
  height: string;
  weight: string;
  gender: string;
  activityLevel: string;
}

interface LoginOnboardingProps {
  onComplete: (details: PersonalDetails) => void;
}

export function LoginOnboarding({ onComplete }: LoginOnboardingProps) {
  const [step, setStep] = useState(1);
  const [details, setDetails] = useState<PersonalDetails>({
    name: "",
    email: "",
    age: "",
    height: "",
    weight: "",
    gender: "",
    activityLevel: ""
  });

  const handleInputChange = (field: keyof PersonalDetails, value: string) => {
    setDetails(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete(details);
    }
  };

  const isValidGmail = (email: string) => {
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return gmailRegex.test(email);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return details.name && details.email && isValidGmail(details.email);
      case 2:
        return details.age && details.height && details.weight && details.gender;
      case 3:
        return details.activityLevel;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/80 backdrop-blur-sm shadow-xl border-0">
        <CardHeader className="text-center space-y-2">
          <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-2">
            <span className="text-white text-2xl">💪</span>
          </div>
          <CardTitle className="text-2xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Welcome to FitLife
          </CardTitle>
          <p className="text-gray-600 text-sm">Let's set up your fitness journey</p>
          
          {/* Progress indicators */}
          <div className="flex justify-center gap-2 pt-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i <= step ? 'bg-gradient-to-r from-pink-500 to-purple-500' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Basic Information</h3>
                <p className="text-sm text-gray-600">Tell us about yourself</p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={details.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="bg-white/70 border-pink-200 focus:border-purple-400"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Gmail Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@gmail.com"
                  value={details.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={`bg-white/70 border-2 transition-colors ${
                    details.email && !isValidGmail(details.email) 
                      ? 'border-red-400 focus:border-red-500' 
                      : 'border-pink-200 focus:border-purple-400'
                  }`}
                />
                {details.email && !isValidGmail(details.email) && (
                  <p className="text-xs text-red-500 mt-1">Please enter a valid Gmail address (e.g., name@gmail.com)</p>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Physical Details</h3>
                <p className="text-sm text-gray-600">Just type your information</p>
              </div>

              {/* Gender Selection */}
              <div className="space-y-3">
                <Label>Gender</Label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "male", label: "Male", emoji: "👨" },
                    { value: "female", label: "Female", emoji: "👩" },
                    { value: "other", label: "Other", emoji: "🧑" }
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleInputChange("gender", option.value)}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        details.gender === option.value
                          ? 'border-purple-400 bg-purple-50'
                          : 'border-gray-200 bg-white/70 hover:border-pink-300'
                      }`}
                    >
                      <div className="text-xl mb-1">{option.emoji}</div>
                      <div className="text-xs text-gray-600">{option.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Age */}
              <div className="space-y-2">
                <Label htmlFor="age">Age (years)</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="e.g., 25"
                  value={details.age}
                  onChange={(e) => handleInputChange("age", e.target.value)}
                  className="bg-white/70 border-pink-200 focus:border-purple-400"
                  min="1"
                  max="120"
                />
              </div>
              
              {/* Height */}
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="e.g., 175"
                  value={details.height}
                  onChange={(e) => handleInputChange("height", e.target.value)}
                  className="bg-white/70 border-pink-200 focus:border-purple-400"
                  min="50"
                  max="300"
                />
              </div>
              
              {/* Weight */}
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="e.g., 70"
                  value={details.weight}
                  onChange={(e) => handleInputChange("weight", e.target.value)}
                  className="bg-white/70 border-pink-200 focus:border-purple-400"
                  min="20"
                  max="500"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Activity Level</h3>
                <p className="text-sm text-gray-600">How active are you currently?</p>
              </div>

              <div className="space-y-3">
                {[
                  { value: "sedentary", label: "Sedentary", desc: "Little to no exercise", emoji: "🪑" },
                  { value: "light", label: "Lightly Active", desc: "Light exercise 1-3 days/week", emoji: "🚶" },
                  { value: "moderate", label: "Moderately Active", desc: "Moderate exercise 3-5 days/week", emoji: "🏃" },
                  { value: "very", label: "Very Active", desc: "Hard exercise 6-7 days/week", emoji: "💪" }
                ].map((level) => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => handleInputChange("activityLevel", level.value)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      details.activityLevel === level.value
                        ? 'border-purple-400 bg-purple-50'
                        : 'border-gray-200 bg-white/70 hover:border-pink-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{level.emoji}</span>
                      <div>
                        <div className="font-medium text-gray-800">{level.label}</div>
                        <div className="text-sm text-gray-600">{level.desc}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-3 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 3 ? "Start Your Journey" : "Continue"}
          </Button>

          {step > 1 && (
            <Button
              onClick={() => setStep(step - 1)}
              variant="ghost"
              className="w-full text-gray-600 hover:text-gray-800"
            >
              Back
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

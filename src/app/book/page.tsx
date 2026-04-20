"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { listeners, pricingPlans } from "@/lib/data";
import { CheckCircle2, Loader2, ArrowRight, ShieldCheck, MessageCircle } from "lucide-react";

function BookingForm() {
  const searchParams = useSearchParams();
  const defaultListener = searchParams.get("listener") || "";
  const defaultPlan = searchParams.get("plan") || "";

  const [step, setStep] = useState(1);
  const [selectedListener, setSelectedListener] = useState(defaultListener);
  const [selectedPlan, setSelectedPlan] = useState(defaultPlan);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate Razorpay payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setStep(4); // Success step
    }, 2000);
  };

  const redirectToWhatsApp = () => {
    const businessNumber = "1234567890"; // Dummy number
    const plan = pricingPlans.find(p => p.id === selectedPlan);
    const text = encodeURIComponent(`Hi, I've booked a ${plan?.duration}-minute session. I'm ready to talk.`);
    window.location.href = `https://wa.me/${businessNumber}?text=${text}`;
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-bold mb-6">Choose Your Listener</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {listeners.map(listener => (
                <Card 
                  key={listener.id} 
                  className={`cursor-pointer transition-all ${selectedListener === listener.id ? 'border-indigo-500 ring-2 ring-indigo-500/20 bg-indigo-50/50 dark:bg-indigo-900/20' : 'hover:border-indigo-200'}`}
                  onClick={() => setSelectedListener(listener.id)}
                >
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 text-2xl bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm">
                      {listener.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold">{listener.name}</h3>
                      <p className="text-sm text-slate-500">⭐ {listener.rating} ({listener.reviews})</p>
                    </div>
                    {selectedListener === listener.id && <CheckCircle2 className="w-5 h-5 text-indigo-500 ml-auto" />}
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-8 flex justify-end">
              <Button onClick={() => setStep(2)} disabled={!selectedListener} className="rounded-xl px-8">
                Next <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-bold mb-6">Select Duration</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pricingPlans.map(plan => (
                <Card 
                  key={plan.id} 
                  className={`cursor-pointer transition-all ${selectedPlan === plan.id ? 'border-indigo-500 ring-2 ring-indigo-500/20 bg-indigo-50/50 dark:bg-indigo-900/20' : 'hover:border-indigo-200'}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  <CardContent className="p-4 text-center">
                    <h3 className="font-semibold text-lg">{plan.name}</h3>
                    <p className="text-2xl font-bold mt-2">₹{plan.price}</p>
                    <p className="text-sm text-slate-500 mt-1">{plan.duration} mins</p>
                    {selectedPlan === plan.id && <CheckCircle2 className="w-5 h-5 text-indigo-500 mx-auto mt-2" />}
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-8 flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)} className="rounded-xl">Back</Button>
              <Button onClick={() => setStep(3)} disabled={!selectedPlan} className="rounded-xl px-8">
                Continue to Payment <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        );
      case 3:
        const selectedPlanData = pricingPlans.find(p => p.id === selectedPlan);
        const selectedListenerData = listeners.find(l => l.id === selectedListener);
        
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-bold mb-6">Review & Pay</h2>
            <Card className="mb-6 bg-slate-50 dark:bg-slate-800/50 border-dashed">
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-4 pb-4 border-b">
                  <span className="text-slate-600 dark:text-slate-400">Listener</span>
                  <span className="font-medium">{selectedListenerData?.name} {selectedListenerData?.avatar}</span>
                </div>
                <div className="flex justify-between items-center mb-4 pb-4 border-b">
                  <span className="text-slate-600 dark:text-slate-400">Plan</span>
                  <span className="font-medium">{selectedPlanData?.name} ({selectedPlanData?.duration} mins)</span>
                </div>
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total Amount</span>
                  <span>₹{selectedPlanData?.price}</span>
                </div>
              </CardContent>
            </Card>
            
            <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 p-4 rounded-xl flex items-start gap-3 mb-8 text-sm">
              <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p>Your payment is secure. Your identity will remain 100% anonymous to the listener.</p>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)} className="rounded-xl" disabled={isProcessing}>Back</Button>
              <Button onClick={handlePayment} disabled={isProcessing} className="rounded-xl px-8 bg-indigo-600 hover:bg-indigo-700 text-white">
                {isProcessing ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
                ) : (
                  `Pay ₹${selectedPlanData?.price}`
                )}
              </Button>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
            <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Booking Confirmed!</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto">
              Your payment was successful. Your listener is ready and waiting for you.
            </p>
            <Button size="lg" onClick={redirectToWhatsApp} className="rounded-xl px-8 bg-[#25D366] hover:bg-[#20bd5a] text-white w-full sm:w-auto">
              <MessageCircle className="w-5 h-5 mr-2" /> Start Chat on WhatsApp
            </Button>
            <p className="mt-6 text-sm text-slate-500">
              Prefer a call? You can initiate an audio call directly from WhatsApp.
            </p>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl min-h-[70vh]">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-center mb-2">Book Your Session</h1>
        <p className="text-center text-slate-600 dark:text-slate-400">A safe space is just moments away.</p>
      </div>

      <div className="flex justify-center mb-12">
        <div className="flex items-center space-x-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= i ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'}`}>
                {i}
              </div>
              {i < 3 && <div className={`w-12 h-1 ${step > i ? 'bg-indigo-600' : 'bg-slate-100 dark:bg-slate-800'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-10 shadow-xl shadow-indigo-100/20 dark:shadow-none border border-slate-100 dark:border-slate-800">
        <AnimatePresence mode="wait">
          {renderStepContent()}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-24 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-indigo-600" /></div>}>
      <BookingForm />
    </Suspense>
  );
}

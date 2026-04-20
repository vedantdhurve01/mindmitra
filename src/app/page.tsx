"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, UserCheck, HeartHandshake, Lock, Clock, MessageCircle, Star, Sparkles } from "lucide-react";
import Link from "next/link";
import { listeners, pricingPlans, reviews } from "@/lib/data";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      
      {/* Hero Section */}
      <section className="w-full relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 py-24 md:py-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/10 dark:bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm rounded-full bg-white shadow-sm dark:bg-slate-800 border-indigo-100 dark:border-slate-700">
              <Sparkles className="w-4 h-4 mr-2 text-indigo-500" /> A Safe Conversation Space
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
              Talk Freely. <br className="hidden md:block" />
              <span className="text-indigo-600 dark:text-indigo-400">No Judgment.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Share anything on your mind with a trained listener. Office stress, loneliness, relationships, or life issues. Stay completely anonymous.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto rounded-full text-base font-semibold shadow-lg shadow-indigo-500/20" asChild>
                <Link href="/book">Start Free 5-Min Talk</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full text-base font-semibold bg-white dark:bg-transparent" asChild>
                <Link href="/book">Book a Session</Link>
              </Button>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-6 text-sm text-slate-500 dark:text-slate-400 font-medium">
              <div className="flex items-center"><ShieldCheck className="w-5 h-5 mr-2 text-emerald-500" /> 100% Anonymous</div>
              <div className="flex items-center"><Lock className="w-5 h-5 mr-2 text-indigo-500" /> Secure & Private</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="w-full py-24 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">Connecting with someone who understands is just a few clicks away.</p>
          </motion.div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-[16%] right-[16%] h-0.5 bg-indigo-100 dark:bg-slate-800 -translate-y-1/2 z-0" />
            
            {[
              { icon: UserCheck, title: "1. Choose Listener", desc: "Select a male or female listener you feel comfortable with." },
              { icon: Clock, title: "2. Select Plan", desc: "Choose a free trial or a paid deep talk session." },
              { icon: MessageCircle, title: "3. Start Talking", desc: "Connect instantly via WhatsApp or completely anonymous call." }
            ].map((step, i) => (
              <motion.div key={i} variants={fadeIn} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-white dark:bg-slate-800 shadow-xl shadow-indigo-100/50 dark:shadow-none border border-slate-100 dark:border-slate-700 flex items-center justify-center mb-6">
                  <step.icon className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="w-full py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">A Safe Space to Be Yourself</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
                We believe everyone deserves to be heard without judgment. MindMitra is built entirely around your comfort and privacy.
              </p>
              <div className="space-y-6">
                {[
                  { icon: ShieldCheck, title: "100% Anonymous", desc: "We never ask for your real name or personal details." },
                  { icon: HeartHandshake, title: "No Judgment Zone", desc: "Share anything. Our listeners are trained to support, not judge." },
                  { icon: Clock, title: "Instant Connection", desc: "Skip the waiting lists. Connect with someone right now." }
                ].map((feature, i) => (
                  <div key={i} className="flex items-start">
                    <div className="mt-1 w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center flex-shrink-0 mr-4">
                      <feature.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{feature.title}</h4>
                      <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="relative">
              <div className="aspect-square rounded-[3rem] bg-gradient-to-tr from-indigo-200 to-purple-100 dark:from-indigo-900 dark:to-purple-900 relative overflow-hidden shadow-2xl">
                {/* Abstract calming illustration/shapes */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 bg-white/40 dark:bg-white/10 backdrop-blur-3xl rounded-full mix-blend-overlay animate-pulse" style={{ animationDuration: '4s' }} />
                  <div className="absolute w-48 h-48 bg-indigo-400/30 dark:bg-indigo-500/30 rounded-full blur-2xl top-10 right-10" />
                  <div className="absolute w-56 h-56 bg-purple-400/30 dark:bg-purple-500/30 rounded-full blur-2xl bottom-10 left-10" />
                  <HeartHandshake className="w-32 h-32 text-indigo-700/50 dark:text-indigo-300/50 absolute" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Listeners Section */}
      <section id="listeners" className="w-full py-24 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Listener</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">Connect with someone you feel most comfortable sharing your thoughts with.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {listeners.map((listener) => (
              <motion.div key={listener.id} variants={fadeIn}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-slate-200 dark:border-slate-800 bg-gradient-to-b from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
                  <CardHeader className="flex flex-row items-center gap-4 pb-4">
                    <div className="w-16 h-16 text-4xl bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center shadow-inner">
                      {listener.avatar}
                    </div>
                    <div>
                      <CardTitle className="text-xl">{listener.name}</CardTitle>
                      <div className="flex items-center mt-1 text-sm text-slate-500">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400 mr-1" />
                        <span className="font-medium mr-2">{listener.rating}</span>
                        <span>({listener.reviews} reviews)</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">{listener.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {listener.specialties.map(s => (
                        <Badge key={s} variant="secondary" className="bg-white dark:bg-slate-800">{s}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full rounded-xl" asChild>
                      <Link href={`/book?listener=${listener.id}`}>Connect Now</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="w-full py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">No subscriptions. Pay only when you need someone to talk to.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <motion.div key={plan.id} variants={fadeIn} className="relative">
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center z-10">
                    <Badge className="bg-indigo-500 hover:bg-indigo-600 text-white border-none shadow-md">Most Popular</Badge>
                  </div>
                )}
                <Card className={`h-full relative overflow-hidden transition-all duration-300 ${plan.popular ? 'border-indigo-300 shadow-xl shadow-indigo-100/50 dark:border-indigo-700 dark:shadow-none' : 'border-slate-200 dark:border-slate-800 hover:shadow-lg'}`}>
                  {plan.popular && <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-bl-full pointer-events-none" />}
                  <CardHeader>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <div className="mt-4 flex items-baseline text-5xl font-extrabold tracking-tight">
                      ₹{plan.price}
                    </div>
                    <CardDescription className="mt-2 font-medium text-indigo-600 dark:text-indigo-400">
                      {plan.duration} minutes
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-4">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-slate-600 dark:text-slate-400 text-sm">
                          <ShieldCheck className="w-5 h-5 mr-3 text-emerald-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button variant={plan.popular ? "default" : "outline"} className="w-full rounded-xl" asChild>
                      <Link href={`/book?plan=${plan.id}`}>{plan.price === 0 ? "Start Free Trial" : "Choose Plan"}</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="w-full py-24 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stories of Relief</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">Real experiences from people who found a safe space here.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <motion.div key={review.id} variants={fadeIn}>
                <Card className="h-full border-slate-100 bg-slate-50 dark:bg-slate-800/50 dark:border-slate-800 shadow-sm">
                  <CardHeader className="pb-4">
                    <div className="flex text-amber-400 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <CardDescription className="text-base text-slate-700 dark:text-slate-300 italic">
                      "{review.text}"
                    </CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs">
                        👤
                      </div>
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{review.name}</span>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    </div>
  );
}

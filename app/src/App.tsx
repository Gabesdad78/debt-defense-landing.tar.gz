import { useState, useEffect, useRef } from 'react'
import { 
  Shield, 
  Clock, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  ChevronDown, 
  ChevronUp,
  Lock,
  Mail,
  Scale,
  Gavel,
  BookOpen,
  Users,
  Award,
  ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import './App.css'

// Email Capture Form Component - Using Formspree
function EmailCaptureForm({ 
  buttonText = "Get My Free Guide", 
  showPrivacy = true,
  variant = "hero"
}: { 
  buttonText?: string
  showPrivacy?: boolean
  variant?: "hero" | "inline" | "footer"
}) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    setLoading(true)
    setError('')
    
    try {
      // Using Formspree for form handling (free, works with static sites)
      // Sign up at: https://formspree.io
      // Replace 'YOUR_FORM_ID' with your actual Formspree form ID
      const FORMSPREE_ID = 'YOUR_FORM_ID' // <-- REPLACE THIS
      
      if (FORMSPREE_ID === 'YOUR_FORM_ID') {
        // Demo mode - simulate success for testing
        await new Promise(resolve => setTimeout(resolve, 1000))
        setSubmitted(true)
        return
      }
      
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ 
          email,
          source: 'landing_page',
          _subject: 'New Debt Defense Guide Subscriber'
        }),
      })
      
      if (response.ok) {
        setSubmitted(true)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch (err) {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
        <h4 className="text-lg font-semibold text-green-800 mb-2">Success!</h4>
        <p className="text-green-700">
          Check your inbox for your free guide. We've also sent you a bonus checklist!
        </p>
        <p className="text-sm text-green-600 mt-2">
          (Don't forget to check your spam folder!)
        </p>
      </div>
    )
  }

  const isHero = variant === "hero"

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className={`flex flex-col ${isHero ? 'sm:flex-row' : ''} gap-3`}>
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`pl-10 h-12 ${isHero ? 'sm:h-14' : ''} border-gray-300 focus:border-[#c9a227] focus:ring-[#c9a227]`}
            required
          />
        </div>
        <Button
          type="submit"
          disabled={loading}
          className={`h-12 ${isHero ? 'sm:h-14' : ''} px-6 bg-[#c9a227] hover:bg-[#a88820] text-white font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Sending...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              {buttonText}
              <ArrowRight className="w-4 h-4" />
            </span>
          )}
        </Button>
      </div>
      {error && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600 text-center">
          {error}
        </div>
      )}
      {showPrivacy && (
        <div className="flex items-center justify-center gap-4 mt-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3" />
            100% Secure
          </span>
          <span>No spam. Unsubscribe anytime.</span>
        </div>
      )}
    </form>
  )
}

// FAQ Accordion Item
function FAQItem({ 
  question, 
  answer, 
  isOpen, 
  onClick 
}: { 
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
}) {
  const contentRef = useRef<HTMLDivElement>(null)

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors px-2 -mx-2 rounded-lg"
      >
        <span className="font-semibold text-[#1e3a5f] pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-[#c9a227] flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
        )}
      </button>
      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{
          maxHeight: isOpen ? contentRef.current?.scrollHeight + 'px' : '0',
          opacity: isOpen ? 1 : 0
        }}
      >
        <div 
          className="pb-5 text-gray-600 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: answer }}
        />
      </div>
    </div>
  )
}

// Scroll reveal hook
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.2 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#1e3a5f] via-[#234876] to-[#1e3a5f] text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#c9a227] rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-in-up">
            <Shield className="w-4 h-4 text-[#c9a227]" />
            <span className="text-sm font-medium">Free Consumer Protection Guide</span>
          </div>
          
          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-in-up stagger-1">
            Being Sued for Debt?
            <span className="block text-[#c9a227] mt-2">Fight Back and Protect Your Rights</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fade-in-up stagger-2">
            Learn how to respond to a debt collection lawsuit, stop wage garnishment, 
            and use proven legal defenses that actually work.
          </p>
          
          {/* Trust Stats */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-sm animate-fade-in-up stagger-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#c9a227]" />
              <span>10,000+ people helped</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#c9a227]" />
              <span>100% Free Guide</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#c9a227]" />
              <span>Takes 2 minutes to get</span>
            </div>
          </div>
          
          {/* Email Form */}
          <div className="max-w-md mx-auto animate-fade-in-up stagger-4">
            <EmailCaptureForm buttonText="Get My Free Guide" />
          </div>
          
          {/* Urgency Note */}
          <p className="mt-6 text-sm text-red-300 flex items-center justify-center gap-2 animate-fade-in-up stagger-5">
            <AlertTriangle className="w-4 h-4" />
            <span>Most states give you only 20-30 days to respond to a lawsuit</span>
          </p>
        </div>
      </div>
      
      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full">
          <path 
            d="M0 80V40C240 80 480 0 720 0C960 0 1200 80 1440 40V80H0Z" 
            fill="#f8f9fa"
          />
        </svg>
      </div>
    </section>
  )
}

// Problem Section
function ProblemSection() {
  const { ref, isVisible } = useScrollReveal()
  
  const problems = [
    {
      icon: <Gavel className="w-8 h-8 text-red-500" />,
      title: "Default Judgment",
      description: "If you don't respond, the court automatically rules against you. You lose without ever presenting your side."
    },
    {
      icon: <Scale className="w-8 h-8 text-red-500" />,
      title: "Wage Garnishment",
      description: "Up to 25% of your paycheck can be taken directly from your employer - every single payday."
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-red-500" />,
      title: "Bank Account Freeze",
      description: "Debt collectors can freeze your bank accounts and take your money without warning."
    },
    {
      icon: <FileText className="w-8 h-8 text-red-500" />,
      title: "Property Liens",
      description: "Judgments can become liens on your home, making it impossible to sell or refinance."
    }
  ]

  return (
    <section ref={ref} className="section-padding bg-[#f8f9fa]">
      <div className="container mx-auto container-padding">
        <div className={`max-w-3xl mx-auto text-center mb-12 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">
            Ignoring a Debt Lawsuit Could Cost You Everything
          </h2>
          <p className="text-lg text-gray-600">
            Many people think ignoring a lawsuit makes it go away. The reality is much worse.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {problems.map((problem, index) => (
            <Card 
              key={index}
              className={`hover-lift border-l-4 border-l-red-500 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">{problem.icon}</div>
                  <div>
                    <h3 className="font-semibold text-[#1e3a5f] mb-2">{problem.title}</h3>
                    <p className="text-gray-600 text-sm">{problem.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className={`mt-10 text-center transition-all duration-500 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <p className="text-red-600 font-semibold flex items-center justify-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            A judgment stays on your record for 10+ years and can be renewed indefinitely.
          </p>
        </div>
      </div>
    </section>
  )
}

// Solution Section
function SolutionSection() {
  const { ref, isVisible } = useScrollReveal()
  
  const solutions = [
    {
      icon: <Clock className="w-8 h-8 text-[#c9a227]" />,
      title: "Statute of Limitations",
      description: "If the debt is too old (3-10 years depending on your state), they can't legally sue you. Many debt buyers try anyway."
    },
    {
      icon: <FileText className="w-8 h-8 text-[#c9a227]" />,
      title: "Debt Validation",
      description: "Debt buyers must prove they own your debt and the amount is correct. Most can't produce proper documentation."
    },
    {
      icon: <Shield className="w-8 h-8 text-[#c9a227]" />,
      title: "Improper Service",
      description: "If you weren't properly served with the lawsuit, the case can be dismissed entirely."
    },
    {
      icon: <Scale className="w-8 h-8 text-[#c9a227]" />,
      title: "Standing to Sue",
      description: "Debt buyers often lack the legal chain of assignment proving they own your specific debt."
    }
  ]

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container mx-auto container-padding">
        <div className={`max-w-3xl mx-auto text-center mb-12 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">
            You Have Legal Rights. We'll Help You Use Them.
          </h2>
          <p className="text-lg text-gray-600">
            There are proven defenses that stop debt collectors in their tracks. You just need to know what they are.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {solutions.map((solution, index) => (
            <Card 
              key={index}
              className={`hover-lift border-l-4 border-l-[#c9a227] transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">{solution.icon}</div>
                  <div>
                    <h3 className="font-semibold text-[#1e3a5f] mb-2">{solution.title}</h3>
                    <p className="text-gray-600 text-sm">{solution.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// Features Section
function FeaturesSection() {
  const { ref, isVisible } = useScrollReveal()
  
  const features = [
    {
      icon: <BookOpen className="w-10 h-10 text-[#c9a227]" />,
      title: "Step-by-Step Response Guide",
      description: "Learn exactly how to answer a summons for debt collection, including what to write and where to file."
    },
    {
      icon: <Scale className="w-10 h-10 text-[#c9a227]" />,
      title: "Proven Legal Defenses",
      description: "Discover the most common defenses that win debt collection cases, from statute of limitations to improper documentation."
    },
    {
      icon: <Clock className="w-10 h-10 text-[#c9a227]" />,
      title: "Statute of Limitations Chart",
      description: "Get the exact time limits for every state. Know if your debt is \"time-barred\" and legally uncollectible."
    },
    {
      icon: <Shield className="w-10 h-10 text-[#c9a227]" />,
      title: "Stop Garnishment Immediately",
      description: "Learn emergency tactics to stop wage garnishment and bank levies before they drain your accounts."
    },
    {
      icon: <FileText className="w-10 h-10 text-[#c9a227]" />,
      title: "Answer Templates",
      description: "Get fill-in-the-blank templates for responding to debt collection lawsuits in your state."
    },
    {
      icon: <Gavel className="w-10 h-10 text-[#c9a227]" />,
      title: "When to Hire a Lawyer",
      description: "Know when you can handle it yourself and when you need professional legal representation."
    }
  ]

  return (
    <section ref={ref} className="section-padding bg-[#f8f9fa]">
      <div className="container mx-auto container-padding">
        <div className={`max-w-3xl mx-auto text-center mb-12 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">
            What You'll Learn in Our Free Guide
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to defend yourself against debt collection lawsuits
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className={`hover-lift text-center p-6 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-0">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-[#1e3a5f] mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// Social Proof Section
function SocialProofSection() {
  const { ref, isVisible } = useScrollReveal()
  
  const stats = [
    { value: "10,000+", label: "People Helped" },
    { value: "87%", label: "Success Rate" },
    { value: "$50M+", label: "Debt Resolved" },
    { value: "4.9/5", label: "User Rating" }
  ]
  
  const testimonials = [
    {
      quote: "I was terrified when I got served. This guide showed me exactly what to do. I filed my answer and the debt collector dropped the case!",
      author: "Michael R.",
      location: "Texas"
    },
    {
      quote: "The statute of limitations defense worked perfectly. The debt was 7 years old and they had no right to sue. Case dismissed!",
      author: "Sarah K.",
      location: "California"
    },
    {
      quote: "I stopped a wage garnishment the same day I learned about the claim of exemption process. Saved my paycheck!",
      author: "James L.",
      location: "Florida"
    }
  ]

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container mx-auto container-padding">
        <div className={`max-w-3xl mx-auto text-center mb-12 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">
            Real People, Real Results
          </h2>
          <p className="text-lg text-gray-600">
            Join thousands who have successfully fought back against debt collectors
          </p>
        </div>
        
        {/* Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12 transition-all duration-500 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#c9a227] mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
        
        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className={`bg-[#1e3a5f] text-white transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: `${(index + 2) * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Award key={i} className="w-4 h-4 text-[#c9a227] fill-[#c9a227]" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">"{testimonial.quote}"</p>
                <div className="text-sm">
                  <span className="font-semibold text-white">{testimonial.author}</span>
                  <span className="text-gray-400"> • {testimonial.location}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// FAQ Section
function FAQSection() {
  const { ref, isVisible } = useScrollReveal()
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  
  const faqs = [
    {
      question: "How do I respond to a debt collection lawsuit?",
      answer: "To respond to a debt collection lawsuit, you must file an 'Answer' with the court before the deadline (usually 20-30 days). Your Answer should address each claim in the complaint and include any defenses you have. Our free guide provides step-by-step instructions and templates for your specific state. <strong>Never ignore a lawsuit</strong> - even if you owe the debt, responding gives you options."
    },
    {
      question: "What happens if I don't respond to a debt lawsuit?",
      answer: "If you don't respond, the court will enter a <strong>default judgment</strong> against you. This means the debt collector wins automatically without having to prove their case. With a judgment, they can garnish your wages (up to 25%), freeze your bank accounts, and place liens on your property. The judgment stays on your record for 10+ years and can be renewed indefinitely."
    },
    {
      question: "How long is the statute of limitations on debt?",
      answer: "The statute of limitations varies by state and debt type, ranging from <strong>3 to 10 years</strong> for most debts. For example, California has a 4-year limit for written contracts, while New York has 6 years. Once the statute expires, the debt becomes 'time-barred' and collectors cannot legally sue you. <strong>Important:</strong> Making a payment or acknowledging the debt can restart the clock in some states."
    },
    {
      question: "Can a debt collector sue me after 7 years?",
      answer: "In most states, <strong>no</strong> - if the statute of limitations has passed, they cannot successfully sue you. However, some states have longer limits (up to 10 years), and debt buyers often try to sue on time-barred debt hoping you won't respond. If sued on an old debt, you must raise the statute of limitations defense in your Answer. Our guide includes a complete state-by-state chart."
    },
    {
      question: "How do I stop wage garnishment?",
      answer: "To stop wage garnishment, you have several options: (1) <strong>File a Claim of Exemption</strong> if your income is protected (Social Security, disability, etc.), (2) <strong>Negotiate a settlement</strong> with the creditor, (3) <strong>File for bankruptcy</strong> which stops all collection activity immediately, or (4) <strong>Vacate the judgment</strong> if you were never properly served. Our guide explains each option in detail."
    },
    {
      question: "What is time-barred debt?",
      answer: "<strong>Time-barred debt</strong> is debt that has passed the statute of limitations, meaning the creditor or debt collector can no longer sue you to collect it. While they can still contact you and ask for payment, they cannot take legal action. If a collector sues you on time-barred debt, you have a complete defense. Our free guide shows you how to check if your debt is time-barred in your state."
    },
    {
      question: "Can I defend myself against a debt buyer lawsuit?",
      answer: "<strong>Yes, and you should.</strong> Debt buyers purchase old debts for pennies on the dollar and often lack proper documentation to prove they own your specific debt or that the amount is correct. Common defenses include: lack of standing (they can't prove ownership), statute of limitations, improper service, and failure to provide required documentation. Many debt buyer cases are dismissed when defendants fight back."
    },
    {
      question: "What debts can be discharged in bankruptcy?",
      answer: "Most <strong>unsecured debts</strong> can be discharged in bankruptcy, including credit cards, medical bills, personal loans, and utility bills. However, some debts cannot be discharged: recent taxes, student loans (in most cases), child support, alimony, and debts from fraud. Chapter 7 eliminates qualifying debts completely, while Chapter 13 creates a 3-5 year repayment plan. Our guide helps you understand if bankruptcy is right for your situation."
    }
  ]

  return (
    <section ref={ref} className="section-padding bg-[#f8f9fa]">
      <div className="container mx-auto container-padding">
        <div className={`max-w-3xl mx-auto text-center mb-12 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Get answers to the most common questions about debt collection lawsuits
          </p>
        </div>
        
        <div className={`max-w-3xl mx-auto bg-white rounded-xl shadow-sm p-6 md:p-8 transition-all duration-500 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// Final CTA Section
function FinalCTASection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section ref={ref} className="section-padding bg-[#1e3a5f] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-[#c9a227] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>
      
      <div className="container mx-auto container-padding relative">
        <div className={`max-w-2xl mx-auto text-center transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-400/30 rounded-full px-4 py-2 mb-6">
            <Clock className="w-4 h-4 text-red-400" />
            <span className="text-sm font-medium text-red-300">Time is Running Out</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Don't Wait - Your Response Deadline is Ticking
          </h2>
          
          <p className="text-lg text-gray-300 mb-8">
            Most states give you only <strong className="text-white">20-30 days</strong> to respond to a debt collection lawsuit. 
            Every day you wait makes your situation worse.
          </p>
          
          <div className={`max-w-md mx-auto transition-all duration-500 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <EmailCaptureForm buttonText="Get My Free Guide Now" />
          </div>
          
          <div className={`mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400 transition-all duration-500 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#c9a227]" />
              <span>Instant Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#c9a227]" />
              <span>100% Free</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#c9a227]" />
              <span>No Obligation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="bg-[#152a45] text-gray-400 py-12">
      <div className="container mx-auto container-padding">
        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Scale className="w-6 h-6 text-[#c9a227]" />
              <span className="text-white font-bold text-lg">Debt Defense Guide</span>
            </div>
            <p className="text-sm mb-4 max-w-sm">
              Empowering consumers with the knowledge and tools to defend themselves 
              against debt collection lawsuits and protect their financial future.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1">
                <Lock className="w-4 h-4" />
                Privacy Protected
              </span>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#c9a227] transition-colors">Free Guide</a></li>
              <li><a href="#" className="hover:text-[#c9a227] transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-[#c9a227] transition-colors">Statute of Limitations</a></li>
              <li><a href="#" className="hover:text-[#c9a227] transition-colors">Bankruptcy Info</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#c9a227] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#c9a227] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#c9a227] transition-colors">Disclaimer</a></li>
              <li><a href="#" className="hover:text-[#c9a227] transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center text-xs">
          <p className="mb-2">
            <strong>Disclaimer:</strong> The information provided is for educational purposes only and does not constitute legal advice. 
            We are not a law firm and do not provide legal representation.
          </p>
          <p>
            © {new Date().getFullYear()} Debt Defense Guide. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <SocialProofSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </div>
  )
}

export default App

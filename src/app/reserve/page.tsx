'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, Users, User, Mail, Phone, FileText, CheckCircle } from 'lucide-react'
import { generateReferenceCode } from '@/lib/auth'

type ReservationType = 'TABLE' | 'ROOM'
type Step = 'type' | 'details' | 'guest-info' | 'confirmation'

interface FormData {
  type: ReservationType
  date: string
  timeSlot: string
  guests: number
  rooms: number
  name: string
  phone: string
  email: string
  specialRequests: string
  dietaryNotes: string
}

const timeSlots = [
  { value: '11:00', label: '11:00 AM' },
  { value: '11:30', label: '11:30 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '12:30', label: '12:30 PM' },
  { value: '13:00', label: '1:00 PM' },
  { value: '13:30', label: '1:30 PM' },
  { value: '18:00', label: '6:00 PM' },
  { value: '18:30', label: '6:30 PM' },
  { value: '19:00', label: '7:00 PM' },
  { value: '19:30', label: '7:30 PM' },
  { value: '20:00', label: '8:00 PM' },
  { value: '20:30', label: '8:30 PM' },
]

export default function ReservePage() {
  const [step, setStep] = useState<Step>('type')
  const [formData, setFormData] = useState<FormData>({
    type: 'TABLE',
    date: '',
    timeSlot: '',
    guests: 2,
    rooms: 1,
    name: '',
    phone: '',
    email: '',
    specialRequests: '',
    dietaryNotes: '',
  })
  const [referenceCode, setReferenceCode] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleNext = () => {
    if (step === 'type') setStep('details')
    else if (step === 'details') setStep('guest-info')
    else if (step === 'guest-info') {
      setIsSubmitting(true)
      // Simulate API call
      setTimeout(() => {
        const code = generateReferenceCode()
        setReferenceCode(code)
        setStep('confirmation')
        setIsSubmitting(false)
      }, 1500)
    }
  }

  const handleBack = () => {
    if (step === 'details') setStep('type')
    else if (step === 'guest-info') setStep('details')
  }

  const updateField = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const getTomorrowDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }

  return (
    <div className="min-h-screen bg-neutral pt-24 pb-16">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary text-center mb-4">
            Make a Reservation
          </h1>
          <p className="text-center text-primary/70 mb-12 text-lg">
            Reserve your table or book a room at Kule Sekuwa Corner
          </p>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-12">
            {['type', 'details', 'guest-info', 'confirmation'].map((s, index) => (
              <div key={s} className="flex items-center">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300">
                  {step === s ? (
                    <div className="w-full h-full bg-secondary rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>
                  ) : (
                    <span className="text-primary/50 font-medium">{index + 1}</span>
                  )}
                </div>
                {index < 3 && (
                  <div className={`w-16 md:w-24 h-0.5 mx-2 transition-all duration-300 ${
                    ['type', 'details', 'guest-info', 'confirmation'].indexOf(step) > index
                      ? 'bg-secondary'
                      : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Choose Type */}
            {step === 'type' && (
              <motion.div
                key="type"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="card p-8"
              >
                <h2 className="text-2xl font-heading font-semibold mb-6 text-center">
                  What would you like to reserve?
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <button
                    onClick={() => updateField('type', 'TABLE')}
                    className={`p-8 rounded-xl border-2 transition-all duration-300 ${
                      formData.type === 'TABLE'
                        ? 'border-secondary bg-secondary/10'
                        : 'border-gray-200 hover:border-secondary/50'
                    }`}
                  >
                    <Users className="w-12 h-12 mx-auto mb-4 text-secondary" />
                    <h3 className="text-xl font-semibold mb-2">Table Reservation</h3>
                    <p className="text-primary/70">Dine with us for an unforgettable culinary experience</p>
                  </button>
                  <button
                    onClick={() => updateField('type', 'ROOM')}
                    className={`p-8 rounded-xl border-2 transition-all duration-300 ${
                      formData.type === 'ROOM'
                        ? 'border-secondary bg-secondary/10'
                        : 'border-gray-200 hover:border-secondary/50'
                    }`}
                  >
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-secondary" />
                    <h3 className="text-xl font-semibold mb-2">Room Booking</h3>
                    <p className="text-primary/70">Stay with us in comfort and luxury</p>
                  </button>
                </div>
                <div className="mt-8 flex justify-end">
                  <button onClick={handleNext} className="btn-primary">
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Select Date & Time */}
            {step === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="card p-8"
              >
                <h2 className="text-2xl font-heading font-semibold mb-6 text-center">
                  Select Date & Time
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Calendar className="inline w-4 h-4 mr-2" />
                      Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => updateField('date', e.target.value)}
                      min={getTomorrowDate()}
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Clock className="inline w-4 h-4 mr-2" />
                      Time Slot
                    </label>
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => updateField('timeSlot', e.target.value)}
                      className="input-field"
                      required
                    >
                      <option value="">Select a time slot</option>
                      {timeSlots.map(slot => (
                        <option key={slot.value} value={slot.value}>
                          {slot.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Users className="inline w-4 h-4 mr-2" />
                      {formData.type === 'TABLE' ? 'Number of Guests' : 'Guests'}
                    </label>
                    <input
                      type="number"
                      value={formData.guests}
                      onChange={(e) => updateField('guests', parseInt(e.target.value))}
                      min="1"
                      max="20"
                      className="input-field"
                      required
                    />
                  </div>

                  {formData.type === 'ROOM' && (
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Number of Rooms
                      </label>
                      <input
                        type="number"
                        value={formData.rooms}
                        onChange={(e) => updateField('rooms', parseInt(e.target.value))}
                        min="1"
                        max="10"
                        className="input-field"
                        required
                      />
                    </div>
                  )}
                </div>

                <div className="mt-8 flex justify-between">
                  <button onClick={handleBack} className="btn-secondary">
                    Back
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={!formData.date || !formData.timeSlot}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Guest Information */}
            {step === 'guest-info' && (
              <motion.div
                key="guest-info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="card p-8"
              >
                <h2 className="text-2xl font-heading font-semibold mb-6 text-center">
                  Guest Information
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <User className="inline w-4 h-4 mr-2" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="input-field"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Mail className="inline w-4 h-4 mr-2" />
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="input-field"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Phone className="inline w-4 h-4 mr-2" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="input-field"
                      placeholder="+977 98XXXXXXXX"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <FileText className="inline w-4 h-4 mr-2" />
                      Special Requests
                    </label>
                    <textarea
                      value={formData.specialRequests}
                      onChange={(e) => updateField('specialRequests', e.target.value)}
                      className="input-field"
                      rows={3}
                      placeholder="Any special requests..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Dietary Notes / Allergies
                    </label>
                    <textarea
                      value={formData.dietaryNotes}
                      onChange={(e) => updateField('dietaryNotes', e.target.value)}
                      className="input-field"
                      rows={3}
                      placeholder="Please let us know about any allergies..."
                    />
                  </div>
                </div>

                <div className="mt-8 flex justify-between">
                  <button onClick={handleBack} className="btn-secondary">
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!formData.name || !formData.email || !formData.phone || isSubmitting}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Processing...' : 'Confirm Reservation'}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Confirmation */}
            {step === 'confirmation' && (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card p-8 text-center"
              >
                <CheckCircle className="w-20 h-20 mx-auto mb-6 text-green-500" />
                <h2 className="text-3xl font-heading font-bold mb-4">
                  Reservation Confirmed!
                </h2>
                <p className="text-primary/70 mb-8 text-lg">
                  Thank you for your reservation. We look forward to welcoming you.
                </p>

                <div className="bg-neutral/50 rounded-lg p-6 mb-8">
                  <p className="text-sm text-primary/70 mb-2">Your Booking Reference Code</p>
                  <p className="text-3xl font-mono font-bold text-secondary mb-4">
                    {referenceCode}
                  </p>
                  <p className="text-sm text-primary/70">
                    Please save this code for future reference
                  </p>
                </div>

                <div className="text-left bg-white/50 rounded-lg p-6 mb-8 space-y-2">
                  <p className="font-semibold">Reservation Details:</p>
                  <p className="text-sm text-primary/80">
                    Type: <span className="font-medium">{formData.type === 'TABLE' ? 'Table Reservation' : 'Room Booking'}</span>
                  </p>
                  <p className="text-sm text-primary/80">
                    Date: <span className="font-medium">{formData.date}</span>
                  </p>
                  <p className="text-sm text-primary/80">
                    Time: <span className="font-medium">{formData.timeSlot}</span>
                  </p>
                  <p className="text-sm text-primary/80">
                    {formData.type === 'TABLE' ? 'Guests' : 'Guests & Rooms'}: <span className="font-medium">
                      {formData.guests} {formData.type === 'TABLE' ? 'guests' : `guests, ${formData.rooms} room(s)`}
                    </span>
                  </p>
                  <p className="text-sm text-primary/80">
                    Name: <span className="font-medium">{formData.name}</span>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="btn-secondary">
                    Add to Calendar
                  </button>
                  <button
                    onClick={() => {
                      setStep('type')
                      setFormData({
                        type: 'TABLE',
                        date: '',
                        timeSlot: '',
                        guests: 2,
                        rooms: 1,
                        name: '',
                        phone: '',
                        email: '',
                        specialRequests: '',
                        dietaryNotes: '',
                      })
                      setReferenceCode('')
                    }}
                    className="btn-primary"
                  >
                    New Reservation
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
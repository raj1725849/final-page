import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
    const [formState, setFormState] = useState({
        name: '',
        company: '',
        role: '',
        phone: '',
        problem: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            console.log('Form Submitted:', formState);

            // Reset after showing success
            setTimeout(() => {
                setIsSuccess(false);
                onClose();
                setFormState({ name: '', company: '', role: '', phone: '', problem: '' });
            }, 3000);
        }, 1500);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({
            ...formState,
            [e.target.name]: e.target.value
        });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[200]"
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.95 }}
                        className="fixed inset-0 z-[201] flex items-center justify-center p-4 pointer-events-none"
                    >
                        {/* Modal Content */}
                        <div className="bg-[#111111] border border-[#2A2A2A] w-full max-w-2xl max-h-[90vh] overflow-y-auto pointer-events-auto shadow-2xl relative">

                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 text-[#666] hover:text-amber transition-colors"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M18 6L6 18M6 6l12 12" />
                                </svg>
                            </button>

                            <div className="p-8 md:p-12">
                                {!isSuccess ? (
                                    <>
                                        <h2 className="font-bebas text-[48px] leading-[0.9] text-[#F0EDE8] mb-2">
                                            Start your <span className="text-amber">automation</span> journey.
                                        </h2>
                                        <p className="font-mono text-[13px] text-[#666] mb-10">
                                            Tell us about your business and what's slowing you down.
                                        </p>

                                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="flex flex-col gap-2">
                                                    <label className="font-mono text-[11px] text-amber uppercase tracking-[2px]">Name</label>
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        required
                                                        value={formState.name}
                                                        onChange={handleChange}
                                                        className="bg-[#080808] border border-[#2A2A2A] p-4 text-[#F0EDE8] font-mono text-[13px] focus:border-amber focus:outline-none transition-colors"
                                                        placeholder="John Doe"
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-2">
                                                    <label className="font-mono text-[11px] text-amber uppercase tracking-[2px]">Company</label>
                                                    <input
                                                        type="text"
                                                        name="company"
                                                        required
                                                        value={formState.company}
                                                        onChange={handleChange}
                                                        className="bg-[#080808] border border-[#2A2A2A] p-4 text-[#F0EDE8] font-mono text-[13px] focus:border-amber focus:outline-none transition-colors"
                                                        placeholder="Acme Inc."
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="flex flex-col gap-2">
                                                    <label className="font-mono text-[11px] text-amber uppercase tracking-[2px]">Role</label>
                                                    <input
                                                        type="text"
                                                        name="role"
                                                        value={formState.role}
                                                        onChange={handleChange}
                                                        className="bg-[#080808] border border-[#2A2A2A] p-4 text-[#F0EDE8] font-mono text-[13px] focus:border-amber focus:outline-none transition-colors"
                                                        placeholder="Founder, CEO, etc."
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-2">
                                                    <label className="font-mono text-[11px] text-amber uppercase tracking-[2px]">Phone Number</label>
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        required
                                                        value={formState.phone}
                                                        onChange={handleChange}
                                                        className="bg-[#080808] border border-[#2A2A2A] p-4 text-[#F0EDE8] font-mono text-[13px] focus:border-amber focus:outline-none transition-colors"
                                                        placeholder="+1 (555) 000-0000"
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex flex-col gap-2">
                                                <label className="font-mono text-[11px] text-amber uppercase tracking-[2px]">Your Problem</label>
                                                <textarea
                                                    name="problem"
                                                    rows={4}
                                                    required
                                                    value={formState.problem}
                                                    onChange={handleChange}
                                                    className="bg-[#080808] border border-[#2A2A2A] p-4 text-[#F0EDE8] font-mono text-[13px] focus:border-amber focus:outline-none transition-colors resize-none"
                                                    placeholder="Describe the manual tasks or inefficiencies you want to eliminate..."
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="bg-amber text-black font-bold uppercase tracking-[2px] py-5 mt-4 hover:bg-amber-dim transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                                        Sending...
                                                    </>
                                                ) : (
                                                    'Submit Request'
                                                )}
                                            </button>
                                        </form>
                                    </>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center text-center py-12"
                                    >
                                        <div className="w-20 h-20 bg-amber/10 rounded-full flex items-center justify-center text-amber text-4xl mb-6">
                                            ✓
                                        </div>
                                        <h3 className="font-bebas text-[48px] text-[#F0EDE8] mb-4">Message Received</h3>
                                        <p className="font-mono text-[#666] text-[13px] max-w-md">
                                            We've got your details. One of our automation architects will be in touch shortly to discuss your project.
                                        </p>
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ContactModal;

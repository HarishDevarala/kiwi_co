import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, Apple, Coffee } from 'lucide-react';
import './Guide.css';

const faqs = [
  {
    question: "When should I start giving solid foods to my baby?",
    answer: "Most pediatricians recommend starting solid foods around 6 months of age, when the baby can sit up with support and shows an interest in food. Always start with single-grain, easily digestible foods like our Sprouted Ragi Uggu."
  },
  {
    question: "How do I prepare the Ragi Uggu?",
    answer: "Add 2 tablespoons of Kiwi & Co. Ragi Uggu to a clean bowl. Mix with 1 cup of water or milk to ensure no lumps are formed. Cook on a low flame for 5-7 minutes while stirring continuously. Let it cool to a warm temperature before feeding."
  },
  {
    question: "Are your products free from preservatives?",
    answer: "Yes! All Kiwi & Co. products are 100% natural and free from preservatives, artificial colors, and added sugars. We believe in providing only the purest nutrition for your baby."
  },
  {
    question: "Which product is best for weight gain in toddlers?",
    answer: "Our Weight Gain Cereal and Dry Fruit Growth Mix are excellent choices. They are nutrient-dense and packed with healthy fats from nuts and seeds, designed specifically to aid in healthy weight gain for toddlers above 1 year."
  }
];

const Guide = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="guide-page">
      <div className="guide-header">
        <div className="container text-center fade-up">
          <BookOpen size={48} color="var(--color-green-dark)" className="mx-auto mb-4" />
          <h1 className="heading-1 mb-4">Baby Nutrition Guide</h1>
          <p className="text-lead mx-auto" style={{maxWidth: '600px'}}>
            Everything you need to know about feeding your little one, from first bites to toddler meals.
          </p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container">
          <div className="guide-grid">
            <div className="guide-card fade-up">
              <div className="guide-icon"><Apple size={32} color="var(--color-pink-dark)" /></div>
              <h3>6 Months: The First Bites</h3>
              <p>Start with single grains that are gentle on the tummy. Sprouted ragi and moong dal are excellent choices. Feed 1-2 tablespoons once a day, gradually increasing the quantity.</p>
            </div>
            
            <div className="guide-card fade-up" style={{animationDelay: '0.1s'}}>
              <div className="guide-icon"><Coffee size={32} color="var(--color-gold)" /></div>
              <h3>1 Year: Exploring Textures</h3>
              <p>Introduce mixed grains, nuts (if no allergies), and slightly thicker textures. This is a crucial time for immunity building and healthy weight gain.</p>
            </div>

            <div className="guide-card fade-up" style={{animationDelay: '0.2s'}}>
              <div className="guide-icon"><BookOpen size={32} color="var(--color-green-dark)" /></div>
              <h3>2+ Years: Active Toddlers</h3>
              <p>Toddlers need sustained energy. Incorporate oats, complex carbs, and dates. Make breakfast a nutrient-dense meal to fuel their active days.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{background: 'var(--color-white)'}}>
        <div className="container">
          <div className="text-center mb-8 fade-up">
            <h2 className="heading-2">Frequently Asked Questions</h2>
            <p className="text-lead mt-2">Answers to common questions from moms</p>
          </div>

          <div className="faq-container fade-up" style={{animationDelay: '0.1s'}}>
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openFaq === index ? 'open' : ''}`}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <div className="faq-question">
                  <h4>{faq.question}</h4>
                  {openFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Guide;

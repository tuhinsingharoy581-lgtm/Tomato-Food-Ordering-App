import React from 'react'
import './Highlights.css'

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    ),
    title: '30-Min Express Delivery',
    desc: 'Hot from the kitchen to your door, right on schedule.'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21c4.5-3.2 7-7 7-11a7 7 0 1 0-14 0c0 4 2.5 7.8 7 11z" />
        <path d="M9.5 10.5 11.5 12.5 15 8.5" />
      </svg>
    ),
    title: 'Freshly Prepared Daily',
    desc: 'Hand-picked produce and quality ingredients in every dish.'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="3" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
    title: 'Secure & Easy Checkout',
    desc: 'Fast, encrypted payments powered by Stripe.'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: '4.9★ Rated Kitchens',
    desc: 'Curated favourites loved by thousands of foodies.'
  }
]

const Highlights = () => {
  return (
    <section className='highlights' aria-label='Why order with Tomato'>
      {FEATURES.map((item) => (
        <div className='highlight-card' key={item.title}>
          <div className='highlight-icon' aria-hidden='true'>
            {item.icon}
          </div>
          <div className='highlight-text'>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        </div>
      ))}
    </section>
  )
}

export default Highlights

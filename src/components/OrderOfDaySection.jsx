import React, { useState } from 'react';
import { Clock, CheckCircle2 } from 'lucide-react';

export default function OrderOfDaySection() {
  const [activeTab, setActiveTab] = useState('traditional');

  const traditionalSchedule = [
    { time: '02:00 PM', title: 'Guest Arrival & Welcome', desc: 'Arrival of guests at The Nest Gardens Guzape, welcomed with traditional music.' },
    { time: '03:00 PM', title: 'Bride & Groom Entrance', desc: 'Grand entry of the families and couple in rich traditional regal attire.' },
    { time: '04:00 PM', title: 'Dowry & Marriage Rites', desc: 'Traditional blessing, exchange of gifts, and cultural marriage rites.' },
    { time: '05:30 PM', title: 'Buffet Feast & Refreshments', desc: 'Sumptuous local delicacies, fine wines, and cultural dance performances.' },
    { time: '07:00 PM', title: 'Photo Sessions & Toast', desc: 'Family photographs, cutting of traditional cake, and open floor dancing.' }
  ];

  const whiteSchedule = [
    { time: '10:00 AM', title: 'Holy Matrimony Ceremony', desc: 'Exchange of vows and rings at Christ Embassy Abuja Zonal Church, Loveworld Auditorium, Jabi.' },
    { time: '01:00 PM', title: 'Cocktail & Mocktail Hour', desc: 'Welcome cocktails, canapés, and photo sessions at Bolton White Event Centre.' },
    { time: '02:00 PM', title: 'Grand Reception Entry', desc: 'Reception doors open at Bolton White Event Centre with bridal party entrance and Deborah & Tom’s first dance.' },
    { time: '03:30 PM', title: 'Gourmet Banquet & Speeches', desc: 'Three-course dinner, family toasts, and cake cutting.' },
    { time: '05:30 PM', title: 'After-Party & Celebration', desc: 'DJ music, dancing, bouquet toss, and midnight snacks.' }
  ];

  const currentSchedule = activeTab === 'traditional' ? traditionalSchedule : whiteSchedule;

  return (
    <section id="order" className="section-padding" style={{ background: 'var(--section-bright)' }}>
      <div className="max-w-narrow text-center">
        
        <span className="section-eyebrow">
          <Clock size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px' }} />
          Program Schedule
        </span>``
        <h2 className="section-title-script">
          Order of the Day
        </h2>
        <p className="section-subtitle">
          Here is what to expect as we celebrate each milestone of our wedding weekend.
        </p>

        {/* Tab Selection */}
        <div className="schedule-tabs" style={{
          display: 'inline-flex',
          maxWidth: '100%',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '4px',
          background: 'rgba(252, 242, 239, 0.58)',
          padding: '6px',
          borderRadius: '40px',
          border: '1.5px solid var(--nude-border)',
          marginBottom: '2.5rem',
          boxShadow: '0 2px 10px rgba(38, 54, 34, 0.06)'
        }}>
          <button
            onClick={() => setActiveTab('traditional')}
            style={{
              padding: '10px 22px',
              borderRadius: '30px',
              border: activeTab === 'traditional' ? '1.5px solid var(--blush-muted)' : '1px solid transparent',
              background: activeTab === 'traditional' ? 'linear-gradient(135deg, var(--blush-soft), var(--cream))' : 'transparent',
              color: activeTab === 'traditional' ? 'var(--burgundy-dark)' : 'var(--text-muted)',
              fontWeight: 500,
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: activeTab === 'traditional' ? '0 4px 14px rgba(216, 161, 162, 0.18)' : 'none'
            }}
          >
            Traditional Schedule (Dec 17)
          </button>
          
          <button
            onClick={() => setActiveTab('white')}
            style={{
              padding: '10px 22px',
              borderRadius: '30px',
              border: activeTab === 'white' ? '1.5px solid var(--blush-muted)' : '1px solid transparent',
              background: activeTab === 'white' ? 'linear-gradient(135deg, var(--blush-soft), var(--cream))' : 'transparent',
              color: activeTab === 'white' ? 'var(--burgundy-dark)' : 'var(--text-muted)',
              fontWeight: 500,
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: activeTab === 'white' ? '0 4px 14px rgba(216, 161, 162, 0.18)' : 'none'
            }}
          >
            White Wedding Schedule (Dec 19)
          </button>
        </div>

        {/* Timeline Items */}
        <div style={{ position: 'relative', paddingLeft: '2.5rem', textAlign: 'left' }}>
          {/* Vertical Timeline Line */}
          <div style={{
            position: 'absolute',
            left: '14px',
            top: '10px',
            bottom: '10px',
            width: '2px',
            background: 'linear-gradient(180deg, var(--gold), var(--burgundy-medium), var(--olive))'
          }} />

          {currentSchedule.map((item, idx) => (
            <div key={item.title} style={{ position: 'relative', paddingBottom: '2.2rem' }}>
              {/* Dot */}
              <div style={{
                position: 'absolute',
                left: '-2.5rem',
                top: '2px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'var(--nude-card)',
                border: `2px solid ${activeTab === 'traditional' ? 'var(--burgundy)' : 'var(--olive)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <CheckCircle2 size={14} style={{ color: activeTab === 'traditional' ? 'var(--burgundy)' : 'var(--olive)' }} />
              </div>

              {/* Time Badge */}
              <span style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--gold-dark)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase'
              }}>
                {item.time}
              </span>

              {/* Title & Desc */}
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.25rem',
                color: 'var(--text-dark)',
                margin: '0.3rem 0'
              }}>
                {item.title}
              </h3>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

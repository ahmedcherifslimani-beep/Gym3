import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MUSCLES } from '../data/muscles.js';

const REGIONS = {
  front: [
    ['shoulders', 'M 92 105 C 75 96 62 104 59 124 L 72 145 L 97 137 Z'],
    ['shoulders', 'M 158 105 C 175 96 188 104 191 124 L 178 145 L 153 137 Z'],
    ['chest', 'M 100 130 C 112 120 127 123 133 135 L 130 166 C 117 171 101 163 96 150 Z'],
    ['chest', 'M 150 130 C 138 120 123 123 117 135 L 120 166 C 133 171 149 163 154 150 Z'],
    ['biceps', 'M 66 149 C 55 151 48 169 52 190 L 64 205 L 77 181 L 77 154 Z'],
    ['biceps', 'M 184 149 C 195 151 202 169 198 190 L 186 205 L 173 181 L 173 154 Z'],
    ['forearms', 'M 52 204 L 64 209 L 72 265 L 58 276 L 48 248 Z'],
    ['forearms', 'M 198 204 L 186 209 L 178 265 L 192 276 L 202 248 Z'],
    ['abs', 'M 108 171 L 142 171 L 145 245 L 105 245 Z'],
    ['obliques', 'M 94 169 L 105 174 L 102 231 L 91 223 L 86 189 Z'],
    ['obliques', 'M 156 169 L 145 174 L 148 231 L 159 223 L 164 189 Z'],
    ['quads', 'M 91 276 L 125 276 L 121 375 L 101 390 L 88 348 Z'],
    ['quads', 'M 159 276 L 125 276 L 129 375 L 149 390 L 162 348 Z'],
    ['calves', 'M 96 399 L 117 390 L 117 482 L 106 499 L 95 474 Z'],
    ['calves', 'M 154 399 L 133 390 L 133 482 L 144 499 L 155 474 Z'],
  ],
  back: [
    ['traps', 'M 99 112 L 125 123 L 150 112 L 145 151 L 125 165 L 105 151 Z'],
    ['shoulders', 'M 93 111 C 76 100 63 110 60 128 L 74 147 L 98 139 Z'],
    ['shoulders', 'M 157 111 C 174 100 187 110 190 128 L 176 147 L 152 139 Z'],
    ['triceps', 'M 65 151 C 55 154 49 173 53 194 L 65 205 L 78 180 L 77 154 Z'],
    ['triceps', 'M 185 151 C 195 154 201 173 197 194 L 185 205 L 172 180 L 173 154 Z'],
    ['forearms', 'M 52 205 L 65 211 L 72 263 L 59 275 L 48 247 Z'],
    ['forearms', 'M 198 205 L 185 211 L 178 263 L 191 275 L 202 247 Z'],
    ['lats', 'M 102 151 L 122 164 L 118 242 L 92 226 L 87 180 Z'],
    ['lats', 'M 148 151 L 128 164 L 132 242 L 158 226 L 163 180 Z'],
    ['lowerback', 'M 116 211 L 134 211 L 139 260 L 111 260 Z'],
    ['glutes', 'M 95 263 L 125 260 L 125 306 L 99 315 L 86 291 Z'],
    ['glutes', 'M 155 263 L 125 260 L 125 306 L 151 315 L 164 291 Z'],
    ['hamstrings', 'M 91 315 L 121 310 L 118 386 L 99 398 L 88 354 Z'],
    ['hamstrings', 'M 159 315 L 129 310 L 132 386 L 151 398 L 162 354 Z'],
    ['calves', 'M 97 402 L 117 395 L 116 478 L 105 498 L 95 468 Z'],
    ['calves', 'M 153 402 L 133 395 L 134 478 L 145 498 L 155 468 Z']
  ],
  side: [
    ['shoulders', 'M 118 110 C 98 104 87 121 95 143 L 117 154 L 133 137 Z'],
    ['chest', 'M 115 139 C 95 135 91 155 105 176 L 127 173 L 132 151 Z'],
    ['triceps', 'M 89 151 L 102 159 L 98 204 L 84 211 L 77 183 Z'],
    ['biceps', 'M 105 155 L 117 157 L 119 194 L 105 205 L 97 182 Z'],
    ['forearms', 'M 81 210 L 99 211 L 105 263 L 91 274 L 77 245 Z'],
    ['lats', 'M 123 168 L 145 175 L 143 231 L 121 247 L 113 203 Z'],
    ['obliques', 'M 107 178 L 126 178 L 124 245 L 104 232 Z'],
    ['glutes', 'M 114 252 L 147 255 L 148 299 L 121 310 L 105 284 Z'],
    ['quads', 'M 120 294 L 151 298 L 149 379 L 132 392 L 115 351 Z'],
    ['hamstrings', 'M 104 306 L 126 315 L 122 381 L 105 395 L 94 350 Z'],
    ['calves', 'M 121 397 L 143 389 L 141 481 L 128 497 L 115 469 Z'],
    ['lowerback', 'M 133 193 L 147 198 L 151 253 L 132 254 Z']
  ]
};

const VIEW_LABELS = { front: 'Front', back: 'Back', side: 'Side' };

export default function BodyMap({ selectedMuscle, onSelect }) {
  const [view, setView] = useState('front');
  const [showLabels, setShowLabels] = useState(true);

  return (
    <section className="panel body-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">INTERACTIVE ANATOMY</p>
          <h2>Choose a muscle</h2>
        </div>
        <button className="icon-button" title="Reset muscle selection" onClick={() => onSelect('chest')}><RotateCcw size={16} /></button>
      </div>
      <div className="view-switcher" role="group" aria-label="Body view">
        {Object.entries(VIEW_LABELS).map(([key, label]) => (
          <button key={key} className={view === key ? 'active' : ''} onClick={() => setView(key)}>{label}</button>
        ))}
      </div>

      <div className={`body-figure body-${view}`}>
        <svg viewBox="0 0 250 540" role="img" aria-label={`${VIEW_LABELS[view]} muscle map. Select a highlighted region to filter exercises.`}>
          <defs>
            <linearGradient id="bodyTone" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#dfe7df" />
              <stop offset="1" stopColor="#aebcaf" />
            </linearGradient>
          </defs>
          {view === 'side' ? (
            <g className="body-silhouette">
              <ellipse cx="126" cy="61" rx="27" ry="34" />
              <path d="M111 92 L143 92 L150 118 C166 138 160 175 151 207 L158 253 L151 286 L157 382 L148 501 L132 501 L128 394 L116 301 L103 381 L106 498 L91 498 L88 385 L91 294 L82 255 L91 212 L83 164 C79 135 91 111 111 92Z" />
              <path d="M91 128 C72 144 69 187 77 218 L88 266 L101 262 L96 211 L105 164Z" />
            </g>
          ) : (
            <g className="body-silhouette">
              <ellipse cx="125" cy="57" rx="27" ry="34" />
              <path d="M111 91 L139 91 L145 112 C165 116 183 130 186 151 L176 216 L158 258 L153 279 L163 359 L153 500 L134 500 L125 383 L116 500 L97 500 L87 359 L97 279 L92 258 L74 216 L64 151 C67 130 85 116 105 112Z" />
              <path d="M73 126 C56 132 49 151 52 180 L59 255 L74 275 L85 261 L76 203 L88 151Z" />
              <path d="M177 126 C194 132 201 151 198 180 L191 255 L176 275 L165 261 L174 203 L162 151Z" />
            </g>
          )}
          <g className="muscle-regions">
            {REGIONS[view].map(([id, d], index) => (
              <path
                key={`${view}-${id}-${index}`}
                d={d}
                className={`muscle-shape ${selectedMuscle === id ? 'selected' : ''}`}
                role="button"
                tabIndex="0"
                aria-label={`Select ${id}`}
                aria-pressed={selectedMuscle === id}
                onClick={() => onSelect(id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelect(id);
                  }
                }}
              />
            ))}
          </g>
          <g className="figure-details" pointerEvents="none">
            <path d="M 111 94 L 125 103 L 139 94" />
            <path d="M 125 106 L 125 258" />
            <path d="M 98 277 L 125 286 L 152 277" />
            <path d="M 100 389 L 118 395 M 150 389 L 132 395" />
          </g>
        </svg>
        {showLabels && <span className="figure-caption">Tap a colored muscle region</span>}
      </div>

      <div className="selected-muscle-row">
        <div>
          <span className="muted-label">SELECTED</span>
          <strong>{MUSCLES.find((muscle) => muscle.id === selectedMuscle)?.label || 'Chest'}</strong>
        </div>
        <button className="text-button" onClick={() => setShowLabels((current) => !current)}>{showLabels ? 'Hide hint' : 'Show hint'}</button>
      </div>
      <div className="muscle-chips">
        {MUSCLES.map((muscle) => (
          <button key={muscle.id} className={selectedMuscle === muscle.id ? 'selected' : ''} onClick={() => onSelect(muscle.id)}>{muscle.label}</button>
        ))}
      </div>
      <p className="microcopy">Illustrative training map, not a diagnostic anatomical model. Muscle contributions overlap between exercises.</p>
    </section>
  );
}

# Bengali Voice Typing App Design Guidelines

## Design Approach
**Utility-Focused Design System Approach** - Following Material Design principles for content-rich applications with strong visual feedback, adapted for Bengali language support and speech recognition workflows.

## Core Design Elements

### A. Color Palette
**Light Mode:**
- Primary: 63 69% 39% (deep blue-green for trust and technology)
- Secondary: 63 15% 25% (muted charcoal for text)
- Success: 142 76% 36% (green for active recording)
- Warning: 25 95% 53% (orange for processing states)
- Background: 0 0% 98% (near white)
- Surface: 0 0% 100% (pure white for cards)

**Dark Mode:**
- Primary: 63 69% 65% (lighter blue-green)
- Secondary: 0 0% 85% (light gray for text)
- Success: 142 69% 58% (brighter green)
- Warning: 25 95% 60% (brighter orange)
- Background: 220 13% 9% (dark blue-gray)
- Surface: 220 13% 13% (elevated dark surface)

### B. Typography
- **Primary Font:** 'Noto Sans Bengali' via Google Fonts for optimal Bengali script rendering
- **Secondary Font:** 'Inter' for English UI elements
- **Sizes:** text-sm (14px), text-base (16px), text-lg (18px), text-xl (20px), text-2xl (24px)
- **Weights:** font-normal (400), font-medium (500), font-semibold (600)

### C. Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, and 8 (p-2, m-4, h-6, gap-8)
- Compact spacing (2) for form elements
- Standard spacing (4) for component padding
- Medium spacing (6) for section gaps
- Large spacing (8) for major layout divisions

### D. Component Library

**Core Recording Interface:**
- Large circular record button with animated pulse during recording
- Visual waveform display showing voice input levels
- Status indicators with color-coded states (idle/recording/processing)
- Bengali text display area with proper line height for script clarity

**Navigation & Controls:**
- Minimal header with app title in Bengali and English
- Control panel with start/stop, clear, and copy functions
- Settings toggle for language preferences and sensitivity

**Text Management:**
- Large textarea with Bengali font optimization
- Character/word count display
- Export options (copy to clipboard, download as text)
- Edit mode toggle for manual corrections

**Feedback Elements:**
- Toast notifications for actions (recording started, text copied)
- Loading states with Bengali-appropriate spinners
- Error states with helpful Bengali messaging

### E. Animations
**Minimal and Purposeful:**
- Subtle pulse animation on record button (opacity 0.7 to 1.0)
- Smooth fade transitions between states (200ms duration)
- Gentle slide-in for toast notifications
- No distracting or complex animations that could interfere with voice input focus

## Key Design Principles
1. **Bengali Script Priority:** Ensure proper rendering, spacing, and readability of Bengali text
2. **Voice-First UX:** Large touch targets, clear visual feedback for audio states
3. **Accessibility:** High contrast ratios, screen reader support for voice app users
4. **Clean Interface:** Minimal distractions to maintain focus on voice input and text output
5. **Responsive Adaptation:** Mobile-first design for handheld voice typing scenarios
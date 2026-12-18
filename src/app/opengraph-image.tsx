import { ImageResponse } from 'next/og';

export const alt = 'Adam Troxell, Full-Stack Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          backgroundColor: '#0b1f3a',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: '#c9a84c', display: 'flex' }}>
          TROXELL ENDEAVORS
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24, display: 'flex' }}>
          Adam Troxell
        </div>
        <div style={{ fontSize: 36, marginTop: 16, color: '#d7deea', display: 'flex' }}>
          Full-Stack Engineer and Hands-On Former CTO
        </div>
        <div style={{ fontSize: 28, marginTop: 40, color: '#c9a84c', display: 'flex' }}>
          9 years in real estate technology · Now booking January 2027
        </div>
      </div>
    ),
    { ...size }
  );
}

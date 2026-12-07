import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 20,
          background: '#063d2f',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#f3faf6',
          borderRadius: '50%',
          fontWeight: 700,
          letterSpacing: '-0.04em',
        }}
      >
        r<span style={{ color: '#6ee7b7' }}>.</span>
      </div>
    ),
    {
      ...size,
    }
  );
}

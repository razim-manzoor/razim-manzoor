import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const profilePicData = await readFile(join(process.cwd(), 'public/profilepic.jpeg'), 'base64');
const profilePicSrc = `data:image/jpeg;base64,${profilePicData}`;

export const alt = 'Razim Manzoor Portfolio';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#063d2f',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#f3faf6',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profilePicSrc}
            alt="Razim Manzoor"
            width={230}
            height={230}
            style={{
              borderRadius: 115,
              border: '4px solid #047857',
              objectFit: 'cover',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                fontSize: 108,
                fontWeight: 700,
                lineHeight: 0.92,
                letterSpacing: '-0.03em',
              }}
            >
              razim<span style={{ color: '#6ee7b7' }}>.</span>
            </div>
            <div style={{ fontSize: 28, color: '#c3dece', letterSpacing: '-0.01em' }}>
              Dubai, UAE · Immediate Joiner
            </div>
          </div>
        </div>

        <div style={{ fontSize: 36, marginTop: 44, color: '#f3faf6', letterSpacing: '-0.02em' }}>
          Business Analysis, Power BI &amp; Workflow Automation
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

import { ImageResponse } from 'next/og'
import { siteConfig } from '@/data/site'

export const alt = `${siteConfig.name} — ${siteConfig.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '76px 84px',
          backgroundColor: '#0A0A09',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(201,168,106,0.22), transparent 50%)',
          color: '#F3EFE6',
          fontFamily: 'serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(243,239,230,0.14)',
            paddingBottom: 24,
            fontSize: 18,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#C9A86A',
            fontFamily: 'sans-serif',
          }}
        >
          <span>{siteConfig.location}</span>
          <span>Mobile Engineering · Flutter</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              fontSize: 92,
              fontWeight: 400,
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
            }}
          >
            <span>{siteConfig.name}</span>
          </div>
          <div
            style={{
              fontSize: 32,
              marginTop: 22,
              color: '#DFC592',
              fontFamily: 'sans-serif',
              fontWeight: 400,
            }}
          >
            {siteConfig.role}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(243,239,230,0.14)',
            paddingTop: 24,
            fontSize: 22,
            color: '#A39D92',
            fontFamily: 'sans-serif',
          }}
        >
          <span>Android &amp; iOS · Clean Architecture · Dubai, UAE</span>
          <span style={{ color: '#F3EFE6' }}>junaidkarimbil.in</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
